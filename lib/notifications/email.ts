import nodemailer from 'nodemailer';
import sgMail from '@sendgrid/mail';

// Configure SendGrid if available, fallback to nodemailer
const useSendGrid = !!process.env.SENDGRID_API_KEY;

if (useSendGrid) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY!);
}

const transporter = !useSendGrid
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    })
  : null;

export interface EmailTemplate {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail(template: EmailTemplate) {
  try {
    if (useSendGrid) {
      await sgMail.send({
        to: template.to,
        from: process.env.EMAIL_FROM || 'noreply@artofSavingmind.com',
        subject: template.subject,
        html: template.html,
        text: template.text,
      });
    } else if (transporter) {
      await transporter.sendMail({
        from: process.env.EMAIL_FROM || 'noreply@artofSavingmind.com',
        to: template.to,
        subject: template.subject,
        html: template.html,
        text: template.text,
      });
    }
    return { success: true };
  } catch (error) {
    console.error('Email sending error:', error);
    throw error;
  }
}

export function generateBookingConfirmationEmail(data: {
  patientName: string;
  appointmentDate: string;
  appointmentTime: string;
  sessionMode: 'online' | 'offline';
  psychologistName: string;
}): EmailTemplate {
  return {
    to: data.patientName,
    subject: 'Your Appointment is Confirmed - Art of Saving Mind',
    html: `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #6D8B74 0%, #D4A373 100%); padding: 30px; border-radius: 12px; color: white; text-align: center; margin-bottom: 30px;">
          <h1 style="margin: 0; font-size: 28px; font-weight: bold;">Appointment Confirmed</h1>
        </div>

        <div style="background: #F8F6F2; padding: 20px; border-radius: 12px; margin-bottom: 20px;">
          <p style="margin: 0 0 15px 0; font-size: 14px;">Dear ${data.patientName},</p>
          
          <p style="margin: 0 0 20px 0; font-size: 14px; color: #5C6770;">
            Your appointment has been confirmed! We look forward to supporting your wellness journey.
          </p>

          <div style="background: white; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0 0 10px 0; font-weight: 600; color: #2C3639;">Appointment Details</p>
            <p style="margin: 8px 0; font-size: 14px;"><strong>Date:</strong> ${data.appointmentDate}</p>
            <p style="margin: 8px 0; font-size: 14px;"><strong>Time:</strong> ${data.appointmentTime}</p>
            <p style="margin: 8px 0; font-size: 14px;"><strong>Mode:</strong> ${data.sessionMode === 'online' ? 'Online' : 'In-Person'}</p>
            <p style="margin: 8px 0; font-size: 14px;"><strong>Therapist:</strong> ${data.psychologistName}</p>
          </div>

          <p style="margin: 20px 0 10px 0; font-size: 14px; color: #5C6770;">
            If you need to reschedule or have questions, please contact us at support@artofSavingmind.com
          </p>
        </div>

        <div style="text-align: center; color: #5C6770; font-size: 12px; border-top: 1px solid #E8E3D8; padding-top: 15px;">
          <p style="margin: 0;">Art of Saving Mind</p>
          <p style="margin: 5px 0 0 0;">Supporting Your Mental Wellness</p>
        </div>
      </div>
    `,
  };
}

export function generatePaymentReceiptEmail(data: {
  patientName: string;
  appointmentId: string;
  amount: number;
  paymentId: string;
  transactionDate: string;
}): EmailTemplate {
  return {
    to: data.patientName,
    subject: `Payment Receipt - Appointment ${data.appointmentId}`,
    html: `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #2C3639; margin-bottom: 20px;">Payment Receipt</h2>
        
        <div style="background: white; border: 1px solid #E8E3D8; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
          <p><strong>Transaction Date:</strong> ${data.transactionDate}</p>
          <p><strong>Payment ID:</strong> ${data.paymentId}</p>
          <p><strong>Appointment ID:</strong> ${data.appointmentId}</p>
          <p style="font-size: 18px; font-weight: bold; color: #6D8B74; margin-top: 15px;">
            Amount Paid: ₹${(data.amount / 100).toFixed(2)}
          </p>
        </div>

        <p style="color: #5C6770; font-size: 12px;">
          Thank you for your payment. Your appointment is confirmed and you should receive further details shortly.
        </p>
      </div>
    `,
  };
}

export function generateAppointmentReminderEmail(data: {
  patientName: string;
  appointmentDate: string;
  appointmentTime: string;
  sessionMode: 'online' | 'offline';
  meetingLink?: string;
}): EmailTemplate {
  return {
    to: data.patientName,
    subject: 'Appointment Reminder - Art of Saving Mind',
    html: `
      <div style="font-family: Inter, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #2C3639; margin-bottom: 20px;">Appointment Reminder</h2>
        
        <p style="margin-bottom: 15px;">Dear ${data.patientName},</p>
        
        <p style="margin-bottom: 15px;">
          Your appointment with Miss Pooja Sunil Ghadge is coming up soon!
        </p>

        <div style="background: #F8F6F2; padding: 15px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Date:</strong> ${data.appointmentDate}</p>
          <p><strong>Time:</strong> ${data.appointmentTime}</p>
          ${data.sessionMode === 'online' && data.meetingLink ? `<p><strong>Join Link:</strong> <a href="${data.meetingLink}">${data.meetingLink}</a></p>` : ''}
        </div>

        <p style="color: #5C6770; font-size: 14px;">
          Please be ready 5 minutes before your appointment. We look forward to supporting you!
        </p>
      </div>
    `,
  };
}
