import { IsString } from 'class-validator';

export class SelectAccessDto {
  @IsString()
  accessId: string;
}
