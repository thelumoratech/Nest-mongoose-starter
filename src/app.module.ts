import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CoreModule } from './core/core.module';
import { AuthController } from './modules/auth/auth.controller';
import { UsersController } from './modules/users/users.controller';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';

@Module({
  imports: [
    // Core Holding Shared Logic
    CoreModule,

    // Modules (Domain)
    AuthModule,
    UsersModule,

    // Security
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // Time-to-live: 60 seconds
        limit: 10, // Allow 10 requests per 60 seconds per IP
      },
    ]),
  ],
  controllers: [AppController, AuthController, UsersController],
  providers: [AppService],
})
export class AppModule {}
