import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AccessScopeService } from '../../../../../src/shared/application/services/access-scope.service';
import { BaseCrudService } from '../../../../../src/shared/application/services/base-crud.service';
import { CsvService } from '../../../../../src/shared/application/services/csv.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';
import { DueBillGenerationService } from './due-bill-generation.service';
import { DuePaymentService } from './due-payment.service';

@Injectable()
export class DueService {
  private readonly dueTypes: BaseCrudService;
  private readonly bills: BaseCrudService;

  constructor(
    private readonly prisma: PrismaService,
    private readonly scope: AccessScopeService,
    private readonly csv: CsvService,
    private readonly generator: DueBillGenerationService,
    private readonly payments: DuePaymentService
  ) {
    this.dueTypes = new BaseCrudService(prisma, scope, 'dueType', { tenantScoped: true, areaFields: ['rtId'] });
    this.bills = new BaseCrudService(prisma, scope, 'dueBill', { tenantScoped: true, areaFields: ['rtId'] });
  }

  dueType() {
    return this.dueTypes;
  }

  dueBill() {
    return this.bills;
  }

  async listBills(query: Record<string, unknown>, user: AuthenticatedUser) {
    return this.prisma.dueBill.findMany({
      where: {
        ...this.scope.buildWhere(user, { tenantScoped: true, areaFields: ['rtId'] }),
        ...this.buildDueBillWhere(query)
      },
      include: {
        dueType: true,
        household: { include: { familyHead: true } },
        citizen: true,
        payments: true
      },
      orderBy: [{ periodYear: 'desc' }, { periodMonth: 'desc' }, { id: 'desc' }]
    });
  }

  recordPayment(body: Record<string, unknown>, user: AuthenticatedUser) {
    return this.payments.recordPayment(body, user);
  }

  async updatePayment(id: string, body: Record<string, unknown>, user: AuthenticatedUser) {
    const tenantId = user.activeAccess?.tenantId;
    const current = await this.prisma.duePayment.findFirst({
      where: {
        id,
        ...(user.activeAccess?.roleCode === 'SUPER_ADMIN'
          ? tenantId
            ? { tenantId }
            : {}
          : { tenantId: String(tenantId) })
      },
      include: { dueBill: { include: { payments: true } } }
    });
    if (!current) {
      throw new NotFoundException('Due payment not found');
    }
    const payment = await this.prisma.duePayment.update({
      where: { id },
      data: {
        dueBillId: (body.dueBillId as string) ?? current.dueBillId,
        amountPaid: body.amountPaid === undefined ? current.amountPaid : Number(body.amountPaid),
        paymentDate: body.paymentDate ? new Date(String(body.paymentDate)) : current.paymentDate,
        paymentMethod: (body.paymentMethod as string) ?? current.paymentMethod,
        proofFileAssetId: (body.proofFileAssetId as string) ?? current.proofFileAssetId,
        notes: (body.notes as string) ?? current.notes
      }
    });
    await this.recalculateBillStatus(payment.dueBillId);
    if (payment.dueBillId !== current.dueBillId) {
      await this.recalculateBillStatus(current.dueBillId);
    }
    return payment;
  }

  async listPayments(query: Record<string, unknown>, user: AuthenticatedUser) {
    const rows = await this.prisma.duePayment.findMany({
      where: {
        ...(user.activeAccess?.roleCode === 'SUPER_ADMIN'
          ? query.tenantId
            ? { tenantId: String(query.tenantId) }
            : {}
          : { tenantId: String(user.activeAccess?.tenantId) }),
        ...Object.fromEntries(Object.entries(query).filter(([key, value]) => !['tenantId'].includes(key) && value))
      },
      include: { dueBill: { include: { dueType: true, household: { include: { familyHead: true } }, citizen: true } } },
      orderBy: { createdAt: 'desc' }
    });
    return rows.map((row) => ({
      ...row,
      dueTypeName: row.dueBill.dueType.name,
      householdFamilyCardNumber: row.dueBill.household?.familyCardNumber ?? '-',
      familyHeadName: row.dueBill.household?.familyHead?.fullName ?? row.dueBill.citizen?.fullName ?? '-',
      billPeriod: `${row.dueBill.periodMonth ?? '-'}-${row.dueBill.periodYear ?? '-'}`,
      billAmount: row.dueBill.amount,
      billStatus: row.dueBill.status
    }));
  }

  async updateBillStatus(id: string, status: string, user: AuthenticatedUser) {
    if (!['UNPAID', 'PAID', 'PARTIAL', 'OVERDUE'].includes(status)) {
      throw new BadRequestException('Invalid due bill status');
    }
    const bill = await this.prisma.dueBill.findFirst({
      where: { id, ...this.scope.buildWhere(user, { tenantScoped: true, areaFields: ['rtId'] }) }
    });
    if (!bill) {
      throw new NotFoundException('Due bill not found');
    }
    return this.prisma.dueBill.update({ where: { id }, data: { status: status as never } });
  }

  generateMonthlyBills(body: Record<string, unknown>, user: AuthenticatedUser) {
    return this.generator.generateMonthlyBills(
      {
        rtId: body.rtId as string,
        month: Number(body.month),
        year: Number(body.year),
        dueTypeId: body.dueTypeId as string
      },
      user
    );
  }

  async paidUnpaid(query: Record<string, unknown>, user: AuthenticatedUser) {
    return this.prisma.dueBill.findMany({
      where: {
        ...this.scope.buildWhere(user, { tenantScoped: true, areaFields: ['rtId'] }),
        ...this.buildDueBillWhere(query)
      },
      include: { dueType: true, household: { include: { familyHead: true } }, citizen: true, payments: true },
      orderBy: [{ periodYear: 'desc' }, { periodMonth: 'desc' }, { id: 'desc' }]
    });
  }

  async monthlySummary(query: Record<string, unknown>, user: AuthenticatedUser) {
    const bills = await this.paidUnpaid(query, user);
    const totalBill = bills.reduce((sum, bill) => sum + Number(bill.amount), 0);
    const totalPaid = bills.reduce((sum, bill) => sum + bill.payments.reduce((pSum, payment) => pSum + Number(payment.amountPaid), 0), 0);
    return {
      totalBill,
      totalPaid,
      totalUnpaid: Math.max(totalBill - totalPaid, 0),
      paidCount: bills.filter((bill) => bill.status === 'PAID').length,
      unpaidCount: bills.filter((bill) => bill.status !== 'PAID').length
    };
  }

  async exportCsv(query: Record<string, unknown>, user: AuthenticatedUser) {
    const rows = await this.paidUnpaid(query, user);
    return this.csv.stringify(
      rows.map((bill) => ({
        id: bill.id,
        dueType: bill.dueType.name,
        householdId: bill.householdId,
        citizenId: bill.citizenId,
        amount: bill.amount,
        periodMonth: bill.periodMonth,
        periodYear: bill.periodYear,
        status: bill.status
      })) as never
    );
  }

  private buildDueBillWhere(query: Record<string, unknown>) {
    const where: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(query)) {
      if (!value || ['page', 'limit', 'search'].includes(key)) {
        continue;
      }
      if (['periodMonth', 'periodYear'].includes(key)) {
        where[key] = Number(value);
      } else {
        where[key] = value;
      }
    }
    return where;
  }

  private async recalculateBillStatus(dueBillId: string) {
    const bill = await this.prisma.dueBill.findUnique({ where: { id: dueBillId }, include: { payments: true } });
    if (!bill) return;
    const totalPaid = bill.payments.reduce((sum, payment) => sum + Number(payment.amountPaid), 0);
    await this.prisma.dueBill.update({
      where: { id: dueBillId },
      data: { status: totalPaid <= 0 ? 'UNPAID' : totalPaid >= Number(bill.amount) ? 'PAID' : 'PARTIAL' }
    });
  }
}
