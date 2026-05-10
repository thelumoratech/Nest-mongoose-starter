import { DynamicModule, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PaymentProvider } from './payment.interface';
import { PAYMENT_PROVIDER_TOKEN } from './payment.tokens';
import { PaystackPaymentService } from './paystack-payment.service';
import { FlutterwavePaymentService } from './flutterwave-payment.service';

@Module({})
export class PaymentModule {
  static forRootAsync(): DynamicModule {
    return {
      module: PaymentModule,
      imports: [ConfigModule],
      providers: [
        PaystackPaymentService,
        FlutterwavePaymentService,
        {
          provide: PAYMENT_PROVIDER_TOKEN,
          inject: [
            ConfigService,
            PaystackPaymentService,
            FlutterwavePaymentService,
          ],
          useFactory: (
            configService: ConfigService,
            paystack: PaystackPaymentService,
            flutterwave: FlutterwavePaymentService,
          ): PaymentProvider => {
            const provider = configService.get<string>(
              'PAYMENT_PROVIDER',
              'paystack',
            );

            if (provider === 'flutterwave') {
              return flutterwave;
            }

            return paystack;
          },
        },
      ],
      exports: [PAYMENT_PROVIDER_TOKEN],
    };
  }
}
