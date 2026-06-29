import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AccessScopeService } from '../../../../../src/shared/application/services/access-scope.service';
import { BaseCrudService } from '../../../../../src/shared/application/services/base-crud.service';
import { CsvService } from '../../../../../src/shared/application/services/csv.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';
import { CashTransactionService } from './cash-transaction.service';

@Injectable()
export class CashFlowService {
  private readonly categories: BaseCrudService;

  constructor(
    private readonly prisma: PrismaService,
    private readonly scope: AccessScopeService,
    private readonly csv: CsvService,
    private readonly transactions: CashTransactionService
  ) {
    this.categories = new BaseCrudService(prisma, scope, 'cashCategory', { tenantScoped: true });
  }

  cashCategory() {
    return this.categories;
  }

  createTransaction(body: Record<string, unknown>, user: AuthenticatedUser) {
    return this.transactions.create(body, user);
  }

  async listTransactions(query: Record<string, unknown>, user: AuthenticatedUser) {
    const rows = await this.prisma.cashTransaction.findMany({
      where: {
        ...this.scope.buildWhere(user, { tenantScoped: true, areaFields: ['rwId', 'rtId'] }),
        ...Object.fromEntries(Object.entries(query).filter(([key, value]) => !['page', 'limit', 'search'].includes(key) && value))
      },
      include: { category: true },
      orderBy: { transactionDate: 'desc' }
    });
    const userIds = [...new Set(rows.map((row) => row.recordedByUserId).filter(Boolean))];
    const users = await this.prisma.user.findMany({
      where: { id: { in: userIds } },
      select: { id: true, fullName: true, email: true }
    });
    const userMap = new Map(users.map((item) => [item.id, item]));
    return rows.map((row) => ({
      ...row,
      categoryName: row.category.name,
      recordedByName: userMap.get(row.recordedByUserId)?.fullName ?? '-',
      recordedByEmail: userMap.get(row.recordedByUserId)?.email ?? '-'
    }));
  }

  async updateTransaction(id: string, body: Record<string, unknown>, user: AuthenticatedUser) {
    const current = await this.prisma.cashTransaction.findFirst({
      where: { id, ...this.scope.buildWhere(user, { tenantScoped: true, areaFields: ['rwId', 'rtId'] }) }
    });
    if (!current) {
      throw new NotFoundException('Cash transaction not found');
    }
    return this.prisma.cashTransaction.update({
      where: { id },
      data: {
        transactionType: (body.transactionType as never) ?? current.transactionType,
        categoryId: (body.categoryId as string) ?? current.categoryId,
        amount: body.amount === undefined ? current.amount : Number(body.amount),
        transactionDate: body.transactionDate ? new Date(String(body.transactionDate)) : current.transactionDate,
        description: (body.description as string) ?? current.description,
        proofFileAssetId: (body.proofFileAssetId as string) ?? current.proofFileAssetId
      }
    });
  }

  async monthlySummary(query: Record<string, unknown>, user: AuthenticatedUser) {
    const rows = await this.listTransactions(query, user);
    const totalIncome = rows.filter((row) => row.transactionType === 'INCOME').reduce((sum, row) => sum + Number(row.amount), 0);
    const totalExpense = rows.filter((row) => row.transactionType === 'EXPENSE').reduce((sum, row) => sum + Number(row.amount), 0);
    const openingBalance = Number(query.openingBalance ?? 0);
    return {
      openingBalance,
      totalIncome,
      totalExpense,
      closingBalance: openingBalance + totalIncome - totalExpense,
      transactionCount: rows.length
    };
  }

  async exportCsv(query: Record<string, unknown>, user: AuthenticatedUser) {
    const rows = await this.listTransactions(query, user);
    return this.csv.stringify(
      rows.map((row) => ({
        id: row.id,
        transactionType: row.transactionType,
        category: row.category.name,
        amount: row.amount,
        transactionDate: row.transactionDate,
        description: row.description
      })) as never
    );
  }
}
