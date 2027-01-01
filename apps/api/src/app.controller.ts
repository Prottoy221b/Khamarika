
import { Controller, Get } from '@nestjs/common';

@Controller('api')
export class AppController {
  @Get('health')
  getHealth() {
    return {
      success: true,
      message: 'KHAMARIKA API is running!',
      project: 'KHAMARIKA',
    };
  }
}
