import nodemailer from 'nodemailer';
import supabase from '../lib/supabase';

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

function generateOtp(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function generateAndSendOtp(email: string): Promise<void> {
  const otp = generateOtp();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 minutes

  // Mark any existing unused OTPs for this email as used
  await supabase
    .from('otp_tokens')
    .update({ used: true })
    .eq('email', email)
    .eq('used', false);

  // Insert new OTP
  const { error } = await supabase.from('otp_tokens').insert({
    email,
    otp,
    expires_at: expiresAt,
    used: false,
  });

  if (error) throw new Error('Failed to generate OTP');

  // Send email
  await transporter.sendMail({
    from: `"Block-11 Booking" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: 'Your OTP Code - Block-11 Booking',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 400px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #0d5f5f;">Block-11 Booking</h2>
        <p>Your OTP verification code is:</p>
        <div style="background: #f0f0f0; padding: 15px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 8px; border-radius: 8px; color: #0d5f5f;">
          ${otp}
        </div>
        <p style="color: #888; font-size: 13px; margin-top: 15px;">This code expires in 10 minutes.</p>
      </div>
    `,
  });
}

export async function verifyOtp(email: string, otp: string): Promise<boolean> {
  const otpStr = String(otp).trim();
  const { data, error } = await supabase
    .from('otp_tokens')
    .select('*')
    .eq('email', email)
    .eq('otp', otpStr)
    .eq('used', false)
    .order('expires_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error || !data) return false;

  // Check expiry — append 'Z' so JS parses the stored UTC timestamp correctly
  const expiresAt = data.expires_at.endsWith('Z') ? data.expires_at : data.expires_at + 'Z';
  if (new Date(expiresAt) < new Date()) return false;

  // Mark as used
  await supabase
    .from('otp_tokens')
    .update({ used: true })
    .eq('id', data.id);

  return true;
}
