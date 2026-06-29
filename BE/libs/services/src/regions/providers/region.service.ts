import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../../src/shared/infrastructure/database/prisma/prisma.service';

const MODELS: Record<string, string> = {
  provinces: 'province',
  cities: 'city',
  districts: 'district',
  villages: 'village',
  rws: 'rW',
  rts: 'rT'
};

@Injectable()
export class RegionService {
  constructor(private readonly prisma: PrismaService) {}

  async list(resource: string, query: Record<string, unknown>) {
    return this.model(resource).findMany({
      where: this.where(query),
      orderBy: resource === 'provinces' ? { name: 'asc' } : { id: 'asc' }
    });
  }

  async create(resource: string, data: Record<string, unknown>) {
    return this.model(resource).create({ data });
  }

  async findOne(resource: string, id: string) {
    return this.model(resource).findUnique({ where: { id } });
  }

  async update(resource: string, id: string, data: Record<string, unknown>) {
    return this.model(resource).update({ where: { id }, data });
  }

  async remove(resource: string, id: string) {
    return this.model(resource).delete({ where: { id } });
  }

  private model(resource: string) {
    const model = MODELS[resource];
    if (!model) {
      throw new Error(`Unsupported region resource ${resource}`);
    }
    return (this.prisma as never as Record<string, any>)[model];
  }

  private where(query: Record<string, unknown>) {
    return Object.fromEntries(Object.entries(query).filter(([, value]) => value !== undefined && value !== ''));
  }
}
