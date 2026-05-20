import { Repository } from '../../../../shared/domain/repositories/repository.interface';
import { TenantEntity } from '../entities/tenant.entity';

export interface TenantRepository extends Repository<TenantEntity> {
  findBySlug(slug: string): Promise<TenantEntity | null>;
}
