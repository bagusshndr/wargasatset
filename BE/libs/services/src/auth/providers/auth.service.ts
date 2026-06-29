import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { LoginDto } from '../../../../../src/modules/auth/application/dto/login.dto';
import { RegisterDto } from '../../../../../src/modules/auth/application/dto/register.dto';
import { SelectAccessDto } from '../../../../../src/modules/auth/application/dto/select-access.dto';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existing) {
      throw new BadRequestException('Email already registered');
    }

    const role = await this.prisma.role.findUniqueOrThrow({ where: { code: 'CITIZEN' } });
    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        tenantId: dto.tenantId ?? null,
        fullName: dto.fullName,
        email: dto.email,
        phoneNumber: dto.phoneNumber,
        passwordHash,
        status: 'PENDING_VERIFICATION',
        accesses: {
          create: {
            roleId: role.id,
            tenantId: dto.tenantId ?? null,
            rtId: dto.rtId,
            isDefault: true
          }
        }
      },
      include: { accesses: { include: { role: true } } }
    });

    return {
      message: 'Citizen registration submitted',
      data: this.toAuthPayload(user)
    };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
      include: { accesses: { include: { role: true } } }
    });
    if (!user || !(await bcrypt.compare(dto.password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid email or password');
    }
    if (user.status !== 'ACTIVE') {
      throw new UnauthorizedException('User is not active');
    }

    const authPayload = this.toAuthPayload(user);
    const activeAccess = authPayload.accesses.find((access) => access.isDefault) ?? authPayload.accesses[0] ?? null;
    const token = this.sign({ sub: user.id, email: user.email, tenantId: user.tenantId, accesses: authPayload.accesses, activeAccess });

    return {
      message: 'Login success',
      data: {
        token,
        user: authPayload.user,
        accesses: authPayload.accesses,
        activeAccess
      }
    };
  }

  async me(user: AuthenticatedUser) {
    const data = await this.prisma.user.findUnique({
      where: { id: user.sub },
      include: { accesses: { include: { role: true } } }
    });
    return data ? this.toAuthPayload(data) : null;
  }

  async accesses(user: AuthenticatedUser) {
    return this.prisma.userAccess.findMany({
      where: { userId: user.sub },
      include: { role: true, province: true, city: true, district: true, village: true, rw: true, rt: true, citizen: true }
    });
  }

  async selectAccess(user: AuthenticatedUser, dto: SelectAccessDto) {
    const access = await this.prisma.userAccess.findFirst({
      where: { id: dto.accessId, userId: user.sub },
      include: { role: true }
    });
    if (!access) {
      throw new BadRequestException('Access not found');
    }

    const accesses = await this.prisma.userAccess.findMany({
      where: { userId: user.sub },
      include: { role: true }
    });
    const normalizedAccesses = accesses.map((item) => this.normalizeAccess(item));
    const activeAccess = this.normalizeAccess(access);
    const token = this.sign({
      sub: user.sub,
      email: user.email,
      tenantId: access.tenantId,
      accesses: normalizedAccesses,
      activeAccess
    });

    return {
      message: 'Access selected',
      data: { token, activeAccess, accesses: normalizedAccesses }
    };
  }

  private sign(payload: Record<string, unknown>) {
    return this.jwtService.sign(payload, {
      secret: this.config.get('JWT_SECRET') ?? 'change-this-secret',
      expiresIn: this.config.get('JWT_EXPIRES_IN') ?? '1d'
    });
  }

  private toAuthPayload(user: any) {
    return {
      user: {
        id: user.id,
        tenantId: user.tenantId,
        fullName: user.fullName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        status: user.status
      },
      accesses: user.accesses.map((access: any) => this.normalizeAccess(access))
    };
  }

  private normalizeAccess(access: any) {
    return {
      id: access.id,
      roleCode: access.role.code,
      roleName: access.role.name,
      tenantId: access.tenantId,
      provinceId: access.provinceId,
      cityId: access.cityId,
      districtId: access.districtId,
      villageId: access.villageId,
      rwId: access.rwId,
      rtId: access.rtId,
      citizenId: access.citizenId,
      isDefault: access.isDefault
    };
  }
}
