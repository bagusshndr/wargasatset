import { Controller, Get } from '@nestjs/common';
import { Public } from '../../../../src/shared/presentation/decorators/public.decorator';

@Public()
@Controller({ path: 'health', version: '1' })
export class HealthController {
  @Get('check')
  check() {
    return {
      status: 'ok',
      service: 'wargasatset-api',
      timestamp: new Date().toISOString()
    };
  }
}

