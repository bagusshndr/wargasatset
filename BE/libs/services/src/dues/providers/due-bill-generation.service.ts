import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';

@Injectable()
export class DueBillGenerationService {
  constructor(private readonly prisma: PrismaService) {}

  async generateMonthlyBills(input: { rtId?: string; month: number; year: number; dueTypeId?: string }, user: AuthenticatedUser) {
    const tenantId = user.activeAccess?.tenantId;
    const rtId = input.rtId ?? user.activeAccess?.rtId;
    if (!tenantId || !rtId) {
      throw new BadRequestException('Tenant and RT are required');
    }

    const dueTypes = await this.prisma.dueType.findMany({
      where: {
        tenantId,
        isActive: true,
        billingCycle: 'MONTHLY',
        ...(input.dueTypeId ? { id: input.dueTypeId } : { OR: [{ rtId }, { rtId: null }] })
      }
    });
    const households = await this.prisma.household.findMany({ where: { tenantId, rtId } });
    let created = 0;
    let skipped = 0;

    for (const dueType of dueTypes) {
      for (const household of households) {
        const exists = await this.prisma.dueBill.findFirst({
          where: {
            tenantId,
            dueTypeId: dueType.id,
            householdId: household.id,
            periodMonth: input.month,
            periodYear: input.year
          }
        });
        if (exists) {
          skipped += 1;
          continue;
        }
        await this.prisma.dueBill.create({
          data: {
            tenantId,
            dueTypeId: dueType.id,
            householdId: household.id,
            amount: dueType.defaultAmount,
            periodMonth: input.month,
            periodYear: input.year,
            rtId,
            status: 'UNPAID'
          }
        });
        created += 1;
      }
    }

    return { created, skipped, dueTypes: dueTypes.length, households: households.length };
  }
}
