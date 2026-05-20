import { Repository } from '../../../../shared/domain/repositories/repository.interface';
import { DueBillEntity } from '../entities/due-bill.entity';

export interface DueBillRepository extends Repository<DueBillEntity> {
  findMonthlyBills(tenantId: string, rtId: string, month: number, year: number): Promise<DueBillEntity[]>;
}
