import { NextRequest, NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';
import { verify } from 'jsonwebtoken';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const VALID_MEAL_TYPES = ['breakfast', 'lunch', 'snacks', 'dinner'] as const;
type MealType = typeof VALID_MEAL_TYPES[number];

interface SuggestionEntry {
  dishes: string[];
  deviceId: string;
  timestamp: string;
}

function isValidMealType(value: string): value is MealType {
  return (VALID_MEAL_TYPES as readonly string[]).includes(value);
}

function verifyAdminToken(token: string | null): boolean {
  if (!token) return false;
  const SECRET_KEY = process.env.ADMIN_SECRET_KEY || 'default-secret-key';
  if (token === SECRET_KEY) return true;
  try {
    verify(token, SECRET_KEY);
    return true;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as { mealType?: string; dishes?: string[]; deviceId?: string };
    const { mealType, dishes, deviceId } = body;

    if (!mealType || !isValidMealType(mealType)) {
      return NextResponse.json(
        { success: false, message: 'Invalid or missing mealType' },
        { status: 400 }
      );
    }

    if (!deviceId || typeof deviceId !== 'string' || !deviceId.trim()) {
      return NextResponse.json(
        { success: false, message: 'Missing deviceId' },
        { status: 400 }
      );
    }

    if (!Array.isArray(dishes)) {
      return NextResponse.json(
        { success: false, message: 'dishes must be an array' },
        { status: 400 }
      );
    }

    const filteredDishes = dishes
      .filter((d): d is string => typeof d === 'string')
      .map(d => d.trim())
      .filter(d => d.length > 0);

    if (filteredDishes.length === 0) {
      return NextResponse.json(
        { success: false, message: 'At least one dish is required' },
        { status: 400 }
      );
    }

    const entry: SuggestionEntry = {
      dishes: filteredDishes,
      deviceId: deviceId.trim(),
      timestamp: new Date().toISOString(),
    };

    await redis.lpush('suggestions:' + mealType, JSON.stringify(entry));

    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '') || null;
    if (!verifyAdminToken(token)) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const mealType = searchParams.get('mealType');

    if (!mealType || !isValidMealType(mealType)) {
      return NextResponse.json(
        { success: false, message: 'Invalid or missing mealType query parameter' },
        { status: 400 }
      );
    }

    const raw = await redis.lrange('suggestions:' + mealType, 0, -1);
    const suggestions: SuggestionEntry[] = raw.map(item =>
      typeof item === 'string' ? JSON.parse(item) : item
    );

    return NextResponse.json({ success: true, suggestions });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, message },
      { status: 500 }
    );
  }
}
