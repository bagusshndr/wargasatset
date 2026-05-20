import { Repository } from '../../../../shared/domain/repositories/repository.interface';
import { UserEntity } from '../entities/user.entity';

export interface UserRepository extends Repository<UserEntity> {
  findByEmail(email: string): Promise<UserEntity | null>;
}
