import { BaseEntity } from '../../../../shared/domain/entities/base.entity';

export class UserEntity extends BaseEntity {
  constructor(
    id: string,
    public readonly fullName: string,
    public readonly email: string,
    public readonly tenantId?: string | null
  ) {
    super(id);
  }
}
