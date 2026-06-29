import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AccessScopeService } from '../../../../../src/shared/application/services/access-scope.service';
import { BaseCrudService } from '../../../../../src/shared/application/services/base-crud.service';
import { CsvService } from '../../../../../src/shared/application/services/csv.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';
import { ReportStatusService } from './report-status.service';

@Injectable()
export class ReportService {
  private readonly categories: BaseCrudService;
  private readonly reports: BaseCrudService;

  constructor(
    private readonly prisma: PrismaService,
    private readonly scope: AccessScopeService,
    private readonly csv: CsvService,
    private readonly statusService: ReportStatusService
  ) {
    this.categories = new BaseCrudService(prisma, scope, 'reportCategory', { tenantScoped: true });
    this.reports = new BaseCrudService(prisma, scope, 'report', {
      tenantScoped: true,
      areaFields: ['villageId', 'rwId', 'rtId']
    });
  }

  reportCategory() {
    return this.categories;
  }

  async createReport(body: Record<string, unknown>, user: AuthenticatedUser) {
    return this.reports.create(
      {
        ...body,
        submittedByUserId: user.sub,
        status: 'SUBMITTED'
      },
      user
    );
  }

  async listReports(query: Record<string, unknown>, user: AuthenticatedUser) {
    const rows = await this.prisma.report.findMany({
      where: {
        ...this.scope.buildWhere(user, { tenantScoped: true, areaFields: ['villageId', 'rwId', 'rtId'] }),
        ...Object.fromEntries(Object.entries(query).filter(([key, value]) => !['page', 'limit', 'search'].includes(key) && value))
      },
      include: { category: true },
      orderBy: { createdAt: 'desc' }
    });
    const userIds = [...new Set(rows.flatMap((row) => [row.submittedByUserId, row.handledByUserId]).filter(Boolean) as string[])];
    const users = await this.prisma.user.findMany({
      where: { id: { in: userIds } },
      select: { id: true, fullName: true, email: true, citizen: true }
    });
    const userMap = new Map(users.map((item) => [item.id, item]));
    return rows.map((row) => {
      const submitter = userMap.get(row.submittedByUserId);
      const handler = row.handledByUserId ? userMap.get(row.handledByUserId) : null;
      return {
        ...row,
        categoryName: row.category.name,
        submittedByName: submitter?.fullName ?? '-',
        submittedByFamilyCardNumber: submitter?.citizen?.familyCardNumber ?? '-',
        handledByName: handler?.fullName ?? '-'
      };
    });
  }

  async updateReport(id: string, body: Record<string, unknown>, user: AuthenticatedUser) {
    return this.reports.update(id, body, user);
  }

  updateStatus(id: string, body: Record<string, unknown>, user: AuthenticatedUser) {
    return this.statusService.updateStatus(id, body, user);
  }

  async exportCsv(query: Record<string, unknown>, user: AuthenticatedUser) {
    const rows = await this.listReports(query, user);
    return this.csv.stringify(
      rows.map((row) => ({
        id: row.id,
        title: row.title,
        reportType: row.reportType,
        status: row.status,
        location: row.location,
        createdAt: row.createdAt
      })) as never
    );
  }
}
