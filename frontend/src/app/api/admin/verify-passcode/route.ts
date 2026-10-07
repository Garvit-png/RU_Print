import { NextRequest, NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';
import { Ratelimit } from '@upstash/ratelimit';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

// Max 5 attempts per 15 minutes per IP
const ratelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.fixedWindow(5, '15m'),
  prefix: 'admin_passcode',
});

export async function POST(request: NextRequest) {
  try {
    // Rate limit by IP
    const ip = request.headers.get('x-forwarded-for') ??
               request.headers.get('x-real-ip') ??
               'unknown';

    const { success: allowed } = await ratelimit.limit(ip);

    if (!allowed) {
      return NextResponse.json(
        { success: false, message: 'Too many attempts. Try again in 15 minutes.' },
        { status: 429 }
      );
    }

    const { passcode } = await request.json();

    const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE;
    if (!ADMIN_PASSCODE) {
      return NextResponse.json(
        { success: false, message: 'Not configured' },
        { status: 500 }
      );
    }

    if (String(passcode).trim() !== String(ADMIN_PASSCODE).trim()) {
      return NextResponse.json(
        { success: false, message: 'Incorrect passcode' },
        { status: 401 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
