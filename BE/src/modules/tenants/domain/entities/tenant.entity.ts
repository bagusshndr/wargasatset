import { BaseEntity } from '../../../../shared/domain/entities/base.entity';

export class TenantEntity extends BaseEntity {
  constructor(
    id: string,
    public readonly name: string,
    public readonly slug: string,
    public readonly status: string
  ) {
    super(id);
  }
}
