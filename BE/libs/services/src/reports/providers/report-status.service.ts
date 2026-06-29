import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';
import { AuthenticatedUser } from '../../../../../src/shared/application/interfaces/authenticated-user.interface';

@Injectable()
export class ReportStatusService {
  constructor(private readonly prisma: PrismaService) {}

  async updateStatus(id: string, body: Record<string, unknown>, user: AuthenticatedUser) {
    const tenantId = user.activeAccess?.tenantId;
    if (!tenantId) {
      throw new BadRequestException('Tenant access is required');
    }
    const report = await this.prisma.report.findFirst({ where: { id, tenantId } });
    if (!report) {
      throw new NotFoundException('Report not found');
    }
    const status = String(body.status);
    if (!['SUBMITTED', 'IN_PROGRESS', 'RESOLVED', 'REJECTED'].includes(status)) {
      throw new BadRequestException('Invalid report status');
    }
    return this.prisma.report.update({
      where: { id },
      data: {
        status: status as never,
        handledByUserId: user.sub,
        resolutionNotes: (body.resolutionNotes as string) ?? report.resolutionNotes
      }
    });
  }
}
