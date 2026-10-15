import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { storeOTP } from '@/lib/otp-store';
import { Redis } from '@upstash/redis';
import { Ratelimit } from '@upstash/ratelimit';

// Generate 5-digit OTP
function generateOTP(): string {
  return Math.floor(10000 + Math.random() * 90000).toString();
}

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

// Max 3 OTP requests per hour per IP
const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(3, '1h'),
  prefix: 'admin_send_otp',
});

export async function POST(request: NextRequest) {
  try {
    // Rate limit by IP
    const ip = request.headers.get('x-forwarded-for') ?? 
                request.headers.get('x-real-ip') ?? 
                'unknown';

    const { success: allowed } = await ratelimit.limit(ip);

    if (!allowed) {
      console.warn(`Send OTP rate limit exceeded for IP: ${ip}`);
      return NextResponse.json(
        { success: false, message: 'Too many requests. Try again in 1 hour.' },
        { status: 429 }
      );
    }
    const { email } = await request.json();

    // Verify admin email - now supports multiple emails
    const ADMIN_EMAILS = [
      process.env.ADMIN_EMAIL,
      'niraj1998utl@gmail.com',
      'garvit.g25166@nst.rishihood.edu.in'
    ].filter((email): email is string => Boolean(email));
    
    if (ADMIN_EMAILS.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Admin email not configured' },
        { status: 500 }
      );
    }

    // Use first admin email from env (ignore client input for security)
    const targetEmail: string = ADMIN_EMAILS[0]!;

    // Generate OTP
    const otp = generateOTP();

    console.log('=== SEND OTP DEBUG ===');
    console.log('Target email:', targetEmail);
    console.log('Generated OTP:', otp);

    // Store OTP in Redis with 5 minute expiry
    await storeOTP(targetEmail, otp);

    // Send email using nodemailer
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: ADMIN_EMAILS[0],
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    // Send OTP to all admin emails
    const emailPromises = ADMIN_EMAILS.map(email => 
      transporter.sendMail({
        from: ADMIN_EMAILS[0],
        to: email,
        subject: 'RU Mess Menu - Admin Access Code',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2 style="color: #dc2626;">Admin Access Code</h2>
            <p>Your verification code is:</p>
            <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 8px; color: #1f2937;">
              ${otp}
            </div>
            <p style="color: #6b7280; margin-top: 20px;">This code will expire in 5 minutes.</p>
            <p style="color: #dc2626; font-size: 12px; margin-top: 20px;">If you didn't request this code, please ignore this email.</p>
          </div>
        `,
      })
    );

    await Promise.all(emailPromises);

    return NextResponse.json({ success: true, message: 'OTP sent successfully' });
  } catch (error: any) {
    console.error('OTP send error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to send OTP', error: error.message },
      { status: 500 }
    );
  }
}
