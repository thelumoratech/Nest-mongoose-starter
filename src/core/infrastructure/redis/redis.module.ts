import { Module } from '@nestjs/common';
import { RedisModule as NestRedisModule } from '@nestjs-modules/ioredis';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule,
    NestRedisModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'single',
        options: {
          host: config.get<string>('REDIS_HOST', 'localhost'),
          port: config.get<number>('REDIS_PORT', 6379),
          password: config.get<string>('REDIS_PASSWORD'),
          db: config.get<number>('REDIS_DB', 0),
        },
      }),
    }),
  ],
  exports: [NestRedisModule],
})
export class RedisModule {}

// import { InjectRedis } from '@nestjs-modules/ioredis';
// import { Redis } from 'ioredis';

// @Injectable()
// export class SomeService {
//   constructor(@InjectRedis() private readonly redis: Redis) {}

//   async example() {
//     await this.redis.set('foo', 'bar');
//     return this.redis.get('foo');
//   }
// }
