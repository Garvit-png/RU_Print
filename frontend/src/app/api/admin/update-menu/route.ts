import { NextRequest, NextResponse } from 'next/server';
import { verify } from 'jsonwebtoken';
import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

export async function POST(request: NextRequest) {
  try {
    const { token, day, meal, items } = await request.json();

    // Verify JWT token
    const SECRET_KEY = process.env.ADMIN_SECRET_KEY!;
    try {
      verify(token, SECRET_KEY);
    } catch {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    // Store menu override in Redis
    // Key format: menu_override:Monday:lunch
    const key = `menu_override:${day}:${meal}`;
    await redis.set(key, JSON.stringify(items));

    console.log(`Menu updated: ${key}`, items);

    return NextResponse.json({ success: true, message: 'Menu updated successfully' });
  } catch (error: any) {
    console.error('Menu update error:', error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const day = searchParams.get('day');
    const meal = searchParams.get('meal');

    if (!day || !meal) {
      return NextResponse.json({ success: false, message: 'Missing params' }, { status: 400 });
    }

    const key = `menu_override:${day}:${meal}`;
    const data = await redis.get<string>(key);

    return NextResponse.json({
      success: true,
      items: data ? JSON.parse(data as string) : null,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
