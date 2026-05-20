import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/database/prisma/prisma.service';
import { AuthenticatedUser } from '../interfaces/authenticated-user.interface';
import { AccessScopeService, ScopeOptions } from './access-scope.service';

export interface ListQuery {
  page?: string | number;
  limit?: string | number;
  search?: string;
  [key: string]: unknown;
}

@Injectable()
export class BaseCrudService {
  constructor(
    protected readonly prisma: PrismaService,
    protected readonly scope: AccessScopeService,
    protected readonly modelName: string,
    protected readonly scopeOptions: ScopeOptions = {}
  ) {}

  protected get model() {
    return (this.prisma as never as Record<string, any>)[this.modelName];
  }

  async list(query: ListQuery, user?: AuthenticatedUser) {
    const page = Math.max(Number(query.page ?? 1), 1);
    const limit = Math.min(Math.max(Number(query.limit ?? 20), 1), 100);
    const where = {
      ...this.scope.buildWhere(user, this.scopeOptions),
      ...this.filterWhere(query)
    };

    const [items, total] = await this.prisma.$transaction([
      this.model.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { id: 'desc' }
      }),
      this.model.count({ where })
    ]);

    return {
      items,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) }
    };
  }

  async findOne(id: string, user?: AuthenticatedUser) {
    const data = await this.model.findFirst({
      where: { id, ...this.scope.buildWhere(user, this.scopeOptions) }
    });
    if (!data) {
      throw new NotFoundException(`${this.modelName} not found`);
    }
    return data;
  }

  async create(data: Record<string, unknown>, user?: AuthenticatedUser) {
    return this.model.create({ data: this.scope.applyCreateScope(data, user, this.scopeOptions) });
  }

  async update(id: string, data: Record<string, unknown>, user?: AuthenticatedUser) {
    await this.findOne(id, user);
    return this.model.update({ where: { id }, data });
  }

  async remove(id: string, user?: AuthenticatedUser) {
    await this.findOne(id, user);
    return this.model.delete({ where: { id } });
  }

  protected filterWhere(query: ListQuery) {
    const ignored = new Set(['page', 'limit', 'search']);
    const where: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(query)) {
      if (!ignored.has(key) && value !== undefined && value !== '') {
        where[key] = value;
      }
    }
    return where;
  }
}
