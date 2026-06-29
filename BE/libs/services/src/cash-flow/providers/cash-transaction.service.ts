import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';

@Injectable()
export class CashTransactionService {
  constructor(private readonly prisma: PrismaService) {}

  async create(body: Record<string, unknown>, user: AuthenticatedUser) {
    const tenantId = user.activeAccess?.tenantId;
    if (!tenantId) {
      throw new BadRequestException('Tenant access is required');
    }
    return this.prisma.cashTransaction.create({
      data: {
        tenantId,
        rtId: (body.rtId as string) ?? user.activeAccess?.rtId ?? null,
        rwId: (body.rwId as string) ?? user.activeAccess?.rwId ?? null,
        transactionType: body.transactionType as never,
        categoryId: String(body.categoryId),
        amount: Number(body.amount),
        transactionDate: body.transactionDate ? new Date(String(body.transactionDate)) : new Date(),
        description: String(body.description),
        proofFileAssetId: (body.proofFileAssetId as string) ?? null,
        recordedByUserId: user.sub
      }
    });
  }
}
