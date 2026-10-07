import { NextRequest, NextResponse } from 'next/server';
import { sign } from 'jsonwebtoken';
import { getOTP, deleteOTP } from '@/lib/otp-store';

export async function POST(request: NextRequest) {
  try {
    const { otp } = await request.json();

    console.log('=== VERIFY OTP DEBUG ===');
    console.log('Received OTP:', otp);

    // Get admin email from env
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
    console.log('Admin email from env:', ADMIN_EMAIL);
    
    if (!ADMIN_EMAIL) {
      return NextResponse.json(
        { success: false, message: 'Admin not configured' },
        { status: 500 }
      );
    }

    // Check OTP from Redis
    const storedOTP = await getOTP(ADMIN_EMAIL);
    
    if (!storedOTP) {
      return NextResponse.json(
        { success: false, message: 'OTP expired or invalid. Please request a new code.' },
        { status: 400 }
      );
    }

    console.log('Comparing OTPs - Stored:', storedOTP, 'Received:', otp);
    console.log('Types - Stored:', typeof storedOTP, 'Received:', typeof otp);
    
    if (String(storedOTP).trim() !== String(otp).trim()) {
      return NextResponse.json(
        { success: false, message: 'Invalid OTP' },
        { status: 400 }
      );
    }

    // OTP verified - delete it and generate session token
    await deleteOTP(ADMIN_EMAIL);

    const SECRET_KEY = process.env.ADMIN_SECRET_KEY || 'default-secret-key';
    const token = sign(
      { email: ADMIN_EMAIL, role: 'admin', timestamp: Date.now() },
      SECRET_KEY,
      { expiresIn: '2h' }
    );

    console.log('✓ OTP verified successfully!');
    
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
