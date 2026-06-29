import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AccessScopeService } from '../../../../../src/shared/application/services/access-scope.service';
import { BaseCrudService } from '../../../../../src/shared/application/services/base-crud.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';
import { CsvService } from '../../../../../src/shared/application/services/csv.service';

@Injectable()
export class HouseholdService extends BaseCrudService {
  constructor(prisma: PrismaService, scope: AccessScopeService, private readonly csv: CsvService) {
    super(prisma, scope, 'household', {
      tenantScoped: true,
      areaFields: ['villageId', 'rwId', 'rtId']
    });
  }

  async list(query: Record<string, unknown>, user?: AuthenticatedUser) {
    const page = Math.max(Number(query.page ?? 1), 1);
    const limit = Math.min(Math.max(Number(query.limit ?? 100), 1), 500);
    const where = { ...this.scope.buildWhere(user, this.scopeOptions), ...this.filterWhere(query) };
    const [items, total] = await this.prisma.$transaction([
      this.prisma.household.findMany({
        where,
        include: { familyHead: true },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { id: 'desc' }
      }),
      this.prisma.household.count({ where })
    ]);
    return { items, meta: { page, limit, total, totalPages: Math.ceil(total / limit) } };
  }

  async create(data: Record<string, unknown>, user?: AuthenticatedUser) {
    const household = await super.create(data, user);
    await this.generateCurrentMonthBillsForHousehold(household);
    return household;
  }

  async linkCitizen(householdId: string, citizenId: string, user: AuthenticatedUser) {
    await this.findOne(householdId, user);
    return this.prisma.citizen.update({ where: { id: citizenId }, data: { householdId } });
  }

  async exportCsv(query: Record<string, unknown>, user: AuthenticatedUser) {
    const data = await this.prisma.household.findMany({
      where: { ...this.scope.buildWhere(user, this.scopeOptions), ...this.filterWhere(query) }
    });
    return this.csv.stringify(data as never);
  }

  private async generateCurrentMonthBillsForHousehold(household: { id: string; tenantId: string; rtId: string }) {
    const now = new Date();
    const periodMonth = now.getMonth() + 1;
    const periodYear = now.getFullYear();
    const dueTypes = await this.prisma.dueType.findMany({
      where: {
        tenantId: household.tenantId,
        isActive: true,
        billingCycle: 'MONTHLY',
        OR: [{ rtId: household.rtId }, { rtId: null }]
      }
    });

    for (const dueType of dueTypes) {
      const existing = await this.prisma.dueBill.findFirst({
        where: {
          tenantId: household.tenantId,
          dueTypeId: dueType.id,
          householdId: household.id,
          periodMonth,
          periodYear
        }
      });
      if (existing) {
        continue;
      }
      await this.prisma.dueBill.create({
        data: {
          tenantId: household.tenantId,
          dueTypeId: dueType.id,
          householdId: household.id,
          amount: dueType.defaultAmount,
          periodMonth,
          periodYear,
          rtId: household.rtId,
          status: 'UNPAID'
        }
      });
    }
  }
}
