import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../src/shared/infrastructure/database/prisma/prisma.service';

@Injectable()
export class DatabaseService {
  constructor(private readonly prisma: PrismaService) {}

  get client() {
    return this.prisma;
  }
}
