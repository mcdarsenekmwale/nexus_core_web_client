export interface BillingInfo {
    plan: 'free' | 'starter' | 'professional' | 'enterprise';
    status: 'active' | 'canceled' | 'past_due' | 'trialing';
    nextBillingDate: string;
    amount: number;
    currency: string;
    billingCycle: 'monthly' | 'yearly';
    seats: number;
    usedSeats: number;
  }
  
 export interface PaymentMethod {
    id: string;
    type: 'card' | 'paypal' | 'bank';
    last4: string;
    brand: string;
    expiry: string;
    isDefault: boolean;
  }
  
export   interface Invoice {
    id: string;
    date: string;
    amount: number;
    status: 'paid' | 'pending' | 'failed';
    pdfUrl: string;
  
  
}