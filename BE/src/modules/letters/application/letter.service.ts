import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../../shared/infrastructure/database/prisma/prisma.service';
import { AccessScopeService } from '../../../shared/application/services/access-scope.service';
import { BaseCrudService } from '../../../shared/application/services/base-crud.service';
import { CsvService } from '../../../shared/application/services/csv.service';
import { AuthenticatedUser } from '../../../shared/application/interfaces/authenticated-user.interface';

@Injectable()
export class LetterService {
  private readonly types: BaseCrudService;
  private readonly requests: BaseCrudService;

  constructor(
    private readonly prisma: PrismaService,
    private readonly scope: AccessScopeService,
    private readonly csv: CsvService
  ) {
    this.types = new BaseCrudService(prisma, scope, 'letterType', { tenantScoped: true });
    this.requests = new BaseCrudService(prisma, scope, 'letterRequest', {
      tenantScoped: true,
      areaFields: ['villageId', 'rwId', 'rtId']
    });
  }

  letterType() {
    return this.types;
  }

  async createRequest(body: Record<string, unknown>, user: AuthenticatedUser) {
    const tenantId = user.activeAccess?.tenantId;
    if (!tenantId) {
      throw new BadRequestException('Tenant access is required');
    }
    const requestNumber = body.requestNumber ?? `WSS-${Date.now()}`;
    return this.requests.create(
      {
        ...body,
        requestNumber,
        status: 'SUBMITTED'
      },
      user
    );
  }

  async listRequests(query: Record<string, unknown>, user: AuthenticatedUser) {
    const page = Math.max(Number(query.page ?? 1), 1);
    const limit = Math.min(Math.max(Number(query.limit ?? 20), 1), 100);
    const where = {
      ...this.scope.buildWhere(user, { tenantScoped: true, areaFields: ['villageId', 'rwId', 'rtId'] }),
      ...Object.fromEntries(Object.entries(query).filter(([key, value]) => !['page', 'limit', 'search'].includes(key) && value))
    };
    const [items, total] = await this.prisma.$transaction([
      this.prisma.letterRequest.findMany({
        where,
        include: { citizen: true, letterType: true },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      this.prisma.letterRequest.count({ where })
    ]);
    return {
      items: items.map((item) => ({
        ...item,
        citizenName: item.citizen.fullName,
        familyCardNumber: item.citizen.familyCardNumber,
        letterTypeName: item.letterType.name
      })),
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) }
    };
  }

  async updateRequest(id: string, body: Record<string, unknown>, user: AuthenticatedUser) {
    await this.requests.findOne(id, user);
    return this.prisma.letterRequest.update({
      where: { id },
      data: {
        citizenId: body.citizenId as string,
        letterTypeId: body.letterTypeId as string,
        purpose: body.purpose as string,
        notes: body.notes as string | undefined,
        status: body.status as never
      }
    });
  }

  async updateType(id: string, body: Record<string, unknown>, user: AuthenticatedUser) {
    return this.types.update(id, body, user);
  }

  async updateStatus(id: string, status: string, notes: string | undefined, user: AuthenticatedUser) {
    if (!['SUBMITTED', 'REVIEWED', 'APPROVED', 'REJECTED', 'COMPLETED'].includes(status)) {
      throw new BadRequestException('Invalid letter status');
    }
    await this.requests.findOne(id, user);
    return this.prisma.letterRequest.update({ where: { id }, data: { status: status as never, notes } });
  }

  async exportCsv(query: Record<string, unknown>, user: AuthenticatedUser) {
    const result = await this.listRequests({ ...query, limit: 1000 }, user);
    return this.csv.stringify(result.items as never);
  }
}
