import twilio from 'twilio';

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export interface WhatsAppMessage {
  to: string;
  message: string;
}

export async function sendWhatsAppMessage(
  phoneNumber: string,
  message: string
) {
  try {
    // Format phone number to E.164 format (e.g., +919876543210)
    const formattedPhone = phoneNumber.startsWith('+')
      ? phoneNumber
      : `+91${phoneNumber}`;

    const response = await client.messages.create({
      from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
      to: `whatsapp:${formattedPhone}`,
      body: message,
    });

    return {
      success: true,
      messageId: response.sid,
      status: response.status,
    };
  } catch (error) {
    console.error('WhatsApp message sending error:', error);
    throw error;
  }
}

export function generateBookingConfirmationMessage(data: {
  patientName: string;
  appointmentDate: string;
  appointmentTime: string;
  sessionMode: 'online' | 'offline';
  psychologistName: string;
  meetingLink?: string;
}): string {
  const mode = data.sessionMode === 'online' ? 'Online' : 'In-Person';
  const linkInfo =
    data.sessionMode === 'online' && data.meetingLink
      ? `\n\nJoin Link: ${data.meetingLink}`
      : '';

  return `
Hello ${data.patientName}! 🌿

Your appointment is confirmed with ${data.psychologistName}

📅 Date: ${data.appointmentDate}
⏰ Time: ${data.appointmentTime}
📱 Mode: ${mode}
${linkInfo}

We're here to support your wellness journey. See you soon!

Art of Saving Mind
  `.trim();
}

export function generateAppointmentReminderMessage(data: {
  patientName: string;
  appointmentTime: string;
  sessionMode: 'online' | 'offline';
}): string {
  const mode = data.sessionMode === 'online' ? 'online' : 'in-person';

  return `
Hi ${data.patientName}! 👋

Reminder: Your ${mode} session starts at ${data.appointmentTime}. Please be ready 5 minutes early.

If you need to reschedule, please let us know ASAP.

Art of Saving Mind
  `.trim();
}

export function generatePaymentConfirmationMessage(data: {
  patientName: string;
  amount: number;
  appointmentDate: string;
}): string {
  return `
Hi ${data.patientName}! 💚

Payment of ₹${(data.amount / 100).toFixed(2)} received successfully!

Your appointment on ${data.appointmentDate} is confirmed. You'll receive further details shortly.

Thank you for choosing Art of Saving Mind!
  `.trim();
}

export function generateCancellationMessage(data: {
  patientName: string;
  refundAmount: number;
}): string {
  return `
Hi ${data.patientName}! 

Your appointment has been cancelled. A refund of ₹${(data.refundAmount / 100).toFixed(2)} will be processed within 3-5 business days.

If you wish to reschedule, please visit our website.

Art of Saving Mind
  `.trim();
}
