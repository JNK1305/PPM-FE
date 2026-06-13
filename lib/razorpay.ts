import Razorpay from 'razorpay';

let rzp: any = null;

if (process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  rzp = new Razorpay({
    key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
}

export interface PaymentOrder {
  id: string;
  entity: string;
  amount: number;
  amount_paid: number;
  amount_due: number;
  currency: string;
  receipt: string;
  status: string;
  attempts: number;
  notes: Record<string, any>;
  created_at: number;
}

export interface PaymentVerification {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

export async function createPaymentOrder(
  appointmentId: string,
  patientEmail: string,
  patientName: string,
  consultationFee: number = 50000 // 500 INR in paise
) {
  try {
    if (!rzp) {
      throw new Error('Razorpay not configured. Please set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET environment variables.');
    }
    
    const order = await rzp.orders.create({
      amount: consultationFee,
      currency: 'INR',
      receipt: `appointment_${appointmentId}`,
      notes: {
        appointmentId,
        patientEmail,
        patientName,
      },
    });

    return order as PaymentOrder;
  } catch (error) {
    console.error('Error creating payment order:', error);
    throw new Error('Failed to create payment order');
  }
}

export async function verifyPaymentSignature(
  verification: PaymentVerification
): Promise<boolean> {
  try {
    const crypto = require('crypto');
    
    const generated_signature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
      .update(
        `${verification.razorpay_order_id}|${verification.razorpay_payment_id}`
      )
      .digest('hex');

    return generated_signature === verification.razorpay_signature;
  } catch (error) {
    console.error('Error verifying payment signature:', error);
    return false;
  }
}

export async function getPaymentDetails(paymentId: string) {
  try {
    if (!rzp) {
      throw new Error('Razorpay not configured');
    }
    const payment = await rzp.payments.fetch(paymentId);
    return payment;
  } catch (error) {
    console.error('Error fetching payment details:', error);
    throw new Error('Failed to fetch payment details');
  }
}

export async function refundPayment(paymentId: string, amount?: number) {
  try {
    if (!rzp) {
      throw new Error('Razorpay not configured');
    }
    const refund = await rzp.payments.refund(paymentId, {
      amount,
      notes: {
        refund_reason: 'Appointment cancellation',
      },
    });
    return refund;
  } catch (error) {
    console.error('Error creating refund:', error);
    throw new Error('Failed to process refund');
  }
}
