import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';

@Injectable()
export class AuditLogService {
  constructor(private readonly prisma: PrismaService) {}

  record(input: { action: string; module: string; entityId?: string; oldValue?: unknown; newValue?: unknown }, user?: AuthenticatedUser) {
    return this.prisma.auditLog.create({
      data: {
        tenantId: user?.activeAccess?.tenantId ?? null,
        userId: user?.sub ?? null,
        action: input.action,
        module: input.module,
        entityId: input.entityId,
        oldValue: input.oldValue as never,
        newValue: input.newValue as never
      }
    });
  }

  list(query: Record<string, unknown>, user: AuthenticatedUser) {
    return this.prisma.auditLog.findMany({
      where: {
        tenantId: user.activeAccess?.roleCode === 'SUPER_ADMIN' ? (query.tenantId as string | undefined) : user.activeAccess?.tenantId,
        ...(query.module ? { module: String(query.module) } : {})
      },
      orderBy: { createdAt: 'desc' },
      take: Math.min(Number(query.limit ?? 100), 200)
    });
  }
}
