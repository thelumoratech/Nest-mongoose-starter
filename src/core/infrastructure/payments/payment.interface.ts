export interface PaymentProvider {
  initializePayment(input: {
    amount: number;
    currency?: string;
    email: string;
    reference?: string;
    metadata?: Record<string, any>;
  }): Promise<{ authorizationUrl: string; reference: string }>;

  verifyPayment(reference: string): Promise<{
    status: 'success' | 'failed' | 'pending';
    raw: unknown;
  }>;
}

