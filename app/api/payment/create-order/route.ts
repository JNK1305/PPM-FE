import { NextRequest, NextResponse } from 'next/server';
import { createPaymentOrder } from '@/lib/razorpay';

export async function POST(request: NextRequest) {
  try {
    const { appointmentId, patientEmail, patientName, amount } =
      await request.json();

    if (!appointmentId || !patientEmail || !patientName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const order = await createPaymentOrder(
      appointmentId,
      patientEmail,
      patientName,
      amount || 50000
    );

    return NextResponse.json({
      success: true,
      order,
    });
  } catch (error: any) {
    console.error('Payment order creation error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create payment order' },
      { status: 500 }
    );
  }
}
