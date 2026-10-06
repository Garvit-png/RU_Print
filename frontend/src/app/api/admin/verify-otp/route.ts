import { NextRequest, NextResponse } from 'next/server';
import { sign } from 'jsonwebtoken';

// Import OTP store (shared with send-otp route)
const otpStore = new Map<string, { otp: string; expiresAt: number }>();

export async function POST(request: NextRequest) {
  try {
    const { email, otp } = await request.json();

    // Verify admin email
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
    if (!ADMIN_EMAIL || email !== ADMIN_EMAIL) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized access' },
        { status: 403 }
      );
    }

    // Check OTP
    const storedData = otpStore.get(email);
    if (!storedData) {
      return NextResponse.json(
        { success: false, message: 'OTP expired or invalid' },
        { status: 400 }
      );
    }

    if (storedData.expiresAt < Date.now()) {
      otpStore.delete(email);
      return NextResponse.json(
        { success: false, message: 'OTP expired' },
        { status: 400 }
      );
    }

    if (storedData.otp !== otp) {
      return NextResponse.json(
        { success: false, message: 'Invalid OTP' },
        { status: 400 }
      );
    }

    // OTP verified - delete it and generate session token
    otpStore.delete(email);

    const SECRET_KEY = process.env.ADMIN_SECRET_KEY || 'default-secret-key';
    const token = sign(
      { email, role: 'admin', timestamp: Date.now() },
      SECRET_KEY,
      { expiresIn: '2h' }
    );

    return NextResponse.json({
      success: true,
      message: 'Access granted',
      token,
    });
  } catch (error: any) {
    console.error('OTP verification error:', error);
    return NextResponse.json(
      { success: false, message: 'Verification failed', error: error.message },
      { status: 500 }
    );
  }
}
