import { Module } from '@nestjs/common';
import { BcryptService } from './hashing/bcrypt.service';
import { HashingService } from './hashing/hashing.service';

@Module({
  providers: [{ useClass: BcryptService, provide: HashingService }],
})
export class AuthModule {}
