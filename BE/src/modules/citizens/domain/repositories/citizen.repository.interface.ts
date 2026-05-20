import { Repository } from '../../../../shared/domain/repositories/repository.interface';
import { CitizenEntity } from '../entities/citizen.entity';

export interface CitizenRepository extends Repository<CitizenEntity> {
  findByNik(tenantId: string, nik: string): Promise<CitizenEntity | null>;
}
