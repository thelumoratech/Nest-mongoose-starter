import { Global, Module, ValidationPipe } from '@nestjs/common';
import { HelpersModule } from './helpers/helpers.module';
import { RedisModule } from './infrastructure/redis/redis.module';
import { DatabaseModule } from './infrastructure/database/database.module';
import { PaymentModule } from './infrastructure/payments/payment.module';
import { FileUploadModule } from './infrastructure/file-upload/file-upload.module';
import { LoggerModule } from './infrastructure/logger/logger.module';
import { EmailModule } from './infrastructure/email/email.module';
import { APP_GLOBAL_PIPE } from './constants/providers.constants';
import { AppErrorService } from './errors/app-error.service';

@Global()
@Module({
  imports: [
    HelpersModule,
    RedisModule,
    DatabaseModule,
    PaymentModule.forRootAsync(),
    FileUploadModule,
    LoggerModule,
    EmailModule,
  ],
  providers: [
    {
      provide: APP_GLOBAL_PIPE,
      useValue: new ValidationPipe(),
    },
    AppErrorService,
  ],
  exports: [
    HelpersModule,
    RedisModule,
    DatabaseModule,
    PaymentModule,
    FileUploadModule,
    LoggerModule,
    EmailModule,
    AppErrorService,
  ],
})
export class CoreModule {}
