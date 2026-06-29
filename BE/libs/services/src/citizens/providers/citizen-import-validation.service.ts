import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';

const REQUIRED_COLUMNS = ['fullName', 'nik', 'familyCardNumber', 'gender', 'address'];

@Injectable()
export class CitizenImportValidationService {
  constructor(private readonly prisma: PrismaService) {}

  async validate(rows: Record<string, string>[], tenantId: string) {
    const errors: Array<{ row: number; message: string }> = [];
    const niks = new Set<string>();

    rows.forEach((row, index) => {
      for (const column of REQUIRED_COLUMNS) {
        if (!row[column]) {
          errors.push({ row: index + 2, message: `Missing ${column}` });
        }
      }
      if (row.nik && niks.has(row.nik)) {
        errors.push({ row: index + 2, message: `Duplicate NIK in file: ${row.nik}` });
      }
      if (row.nik) {
        niks.add(row.nik);
      }
    });

    const existing = await this.prisma.citizen.findMany({
      where: { tenantId, nik: { in: [...niks] } },
      select: { nik: true }
    });
    const existingNiks = new Set(existing.map((item) => item.nik));
    rows.forEach((row, index) => {
      if (existingNiks.has(row.nik)) {
        errors.push({ row: index + 2, message: `NIK already exists: ${row.nik}` });
      }
    });

    if (errors.length) {
      throw new BadRequestException({ message: 'Citizen import validation failed', errors });
    }

    return rows;
  }
}
