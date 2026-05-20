import { Module } from '@nestjs/common';
import { LetterService } from './application/letter.service';
import { LettersController } from './presentation/controllers/letters.controller';

@Module({
  providers: [LetterService],
  controllers: [LettersController]
})
export class LettersModule {}
