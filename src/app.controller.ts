import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

import { Logger } from '@nestjs/common';

const logger = new Logger('UserService');



@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    
    logger.log('普通日志');
    logger.warn('警告');
    // logger.error('错误', err.stack);
    logger.debug('调试');
    logger.verbose('详细信息');
    return this.appService.getHello();
  }
}
