import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';

@Injectable()
export class DuePaymentService {
  constructor(private readonly prisma: PrismaService) {}

  async recordPayment(input: Record<string, unknown>, user: AuthenticatedUser) {
    const tenantId = user.activeAccess?.tenantId;
    if (!tenantId) {
      throw new BadRequestException('Tenant access is required');
    }
    const dueBillId = String(input.dueBillId);
    const bill = await this.prisma.dueBill.findFirst({ where: { id: dueBillId, tenantId }, include: { payments: true } });
    if (!bill) {
      throw new NotFoundException('Due bill not found');
    }

    const amountPaid = Number(input.amountPaid);
    if (amountPaid <= 0) {
      throw new BadRequestException('Payment amount must be greater than zero');
    }

    const payment = await this.prisma.duePayment.create({
      data: {
        tenantId,
        dueBillId,
        amountPaid,
        paymentDate: input.paymentDate ? new Date(String(input.paymentDate)) : new Date(),
        paymentMethod: (input.paymentMethod as string) ?? null,
        proofFileAssetId: (input.proofFileAssetId as string) ?? null,
        notes: (input.notes as string) ?? null
      }
    });

    const previousPaid = bill.payments.reduce((sum, item) => sum + Number(item.amountPaid), 0);
    const totalPaid = previousPaid + amountPaid;
    await this.prisma.dueBill.update({
      where: { id: dueBillId },
      data: { status: totalPaid >= Number(bill.amount) ? 'PAID' : 'PARTIAL' }
    });

    return payment;
  }
}
