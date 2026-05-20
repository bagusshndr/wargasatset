import { BaseEntity } from '../../../../shared/domain/entities/base.entity';

export class CitizenEntity extends BaseEntity {
  constructor(
    id: string,
    public readonly tenantId: string,
    public readonly fullName: string,
    public readonly nik: string,
    public readonly rtId: string
  ) {
    super(id);
  }
}
