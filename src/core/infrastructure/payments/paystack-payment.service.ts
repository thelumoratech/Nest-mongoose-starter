import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PaymentProvider } from './payment.interface';

@Injectable()
export class PaystackPaymentService implements PaymentProvider {
  constructor(private readonly configService: ConfigService) {}

  // NOTE: These methods are intentionally left as stubs so you can
  // fill in the exact Paystack API calls later without changing
  // anything in the rest of your codebase.

  async initializePayment(input: {
    amount: number;
    currency?: string;
    email: string;
    reference?: string;
    metadata?: Record<string, any>;
  }): Promise<{ authorizationUrl: string; reference: string }> {
    // TODO: Implement Paystack initialization call
    // Using PAYSTACK_SECRET_KEY from config:
    // const secretKey = this.configService.get<string>('PAYSTACK_SECRET_KEY');
    return {
      authorizationUrl: '',
      reference: input.reference ?? '',
    };
  }

  async verifyPayment(reference: string): Promise<{
    status: 'success' | 'failed' | 'pending';
    raw: unknown;
  }> {
    // TODO: Implement Paystack verification call
    return {
      status: 'pending',
      raw: { reference },
    };
  }
}

