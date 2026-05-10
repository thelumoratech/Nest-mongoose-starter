import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PaymentProvider } from './payment.interface';

@Injectable()
export class FlutterwavePaymentService implements PaymentProvider {
  constructor(private readonly configService: ConfigService) {}

  // NOTE: These methods are intentionally left as stubs so you can
  // fill in the exact Flutterwave API calls later without changing
  // anything in the rest of your codebase.

  async initializePayment(input: {
    amount: number;
    currency?: string;
    email: string;
    reference?: string;
    metadata?: Record<string, any>;
  }): Promise<{ authorizationUrl: string; reference: string }> {
    // TODO: Implement Flutterwave initialization call
    // Using FLUTTERWAVE_SECRET_KEY (or similar) from config:
    // const secretKey = this.configService.get<string>('FLUTTERWAVE_SECRET_KEY');
    return {
      authorizationUrl: '',
      reference: input.reference ?? '',
    };
  }

  async verifyPayment(reference: string): Promise<{
    status: 'success' | 'failed' | 'pending';
    raw: unknown;
  }> {
    // TODO: Implement Flutterwave verification call
    return {
      status: 'pending',
      raw: { reference },
    };
  }
}

