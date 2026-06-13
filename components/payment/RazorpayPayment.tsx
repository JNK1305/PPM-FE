'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import GlassCard from '@/components/shared/GlassCard';

interface RazorpayPaymentProps {
  appointmentId: string;
  patientEmail: string;
  patientName: string;
  amount?: number;
  onSuccess: (paymentData: any) => void;
}

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function RazorpayPayment({
  appointmentId,
  patientEmail,
  patientName,
  amount = 50000,
  onSuccess,
}: RazorpayPaymentProps) {
  const [isLoading, setIsLoading] = useState(false);
  const t = useTranslations('payment');

  const handlePayment = async () => {
    try {
      setIsLoading(true);

      // Create payment order
      const orderResponse = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appointmentId,
          patientEmail,
          patientName,
          amount,
        }),
      });

      if (!orderResponse.ok) {
        throw new Error('Failed to create payment order');
      }

      const { order } = await orderResponse.json();

      // Load Razorpay script
      if (!window.Razorpay) {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        document.body.appendChild(script);
        await new Promise((resolve) => {
          script.onload = resolve;
        });
      }

      // Initialize Razorpay checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: amount,
        currency: 'INR',
        name: 'Art of Saving Mind',
        description: `Therapy Session - ${appointmentId}`,
        order_id: order.id,
        customer_notification: 1,
        prefill: {
          name: patientName,
          email: patientEmail,
        },
        handler: async (response: any) => {
          try {
            // Verify payment on backend
            const verifyResponse = await fetch('/api/payment/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                appointmentId,
              }),
            });

            if (!verifyResponse.ok) {
              throw new Error('Payment verification failed');
            }

            const verifyData = await verifyResponse.json();
            toast.success(t('success'));
            onSuccess(verifyData);
          } catch (error: any) {
            toast.error(error.message || t('failed'));
          }
        },
        modal: {
          ondismiss: () => {
            toast.error('Payment cancelled');
            setIsLoading(false);
          },
        },
        theme: {
          color: '#6D8B74',
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error: any) {
      toast.error(error.message || 'Failed to initiate payment');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <GlassCard className="p-6 space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">
          {t('title')}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          {t('amount')}: ₹{(amount / 100).toFixed(2)}
        </p>
      </div>

      <button
        onClick={handlePayment}
        disabled={isLoading}
        className="w-full px-4 py-3 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? t('processing') : 'Pay Now'}
      </button>

      <p className="text-xs text-muted-foreground text-center">
        Secure payment powered by Razorpay
      </p>
    </GlassCard>
  );
}
