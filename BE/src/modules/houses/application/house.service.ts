import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../shared/infrastructure/database/prisma/prisma.service';
import { AccessScopeService } from '../../../shared/application/services/access-scope.service';
import { BaseCrudService } from '../../../shared/application/services/base-crud.service';

@Injectable()
export class HouseService extends BaseCrudService {
  constructor(prisma: PrismaService, scope: AccessScopeService) {
    super(prisma, scope, 'house', {
      tenantScoped: true,
      areaFields: ['villageId', 'rwId', 'rtId']
    });
  }
}
