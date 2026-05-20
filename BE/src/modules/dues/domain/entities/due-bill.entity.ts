import { BaseEntity } from '../../../../shared/domain/entities/base.entity';

export class DueBillEntity extends BaseEntity {
  constructor(
    id: string,
    public readonly tenantId: string,
    public readonly dueTypeId: string,
    public readonly amount: number,
    public readonly status: string
  ) {
    super(id);
  }
}
