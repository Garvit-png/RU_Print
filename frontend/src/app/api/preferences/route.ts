import { NextRequest, NextResponse } from 'next/server';
import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

interface PreferenceResponse {
  deviceId: string;
  question: string;
  response: 'yes' | 'no';
  timestamp: string;
}

// POST - Submit preference response
export async function POST(request: NextRequest) {
  try {
    const { deviceId, question, response } = await request.json();

    if (!deviceId || !question || !response) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (response !== 'yes' && response !== 'no') {
      return NextResponse.json(
        { success: false, message: 'Response must be yes or no' },
        { status: 400 }
      );
    }

    const preferenceData: PreferenceResponse = {
      deviceId,
      question,
      response,
      timestamp: new Date().toISOString(),
    };

    // Store in Redis with key: preference_responses:{question_id}
    const questionId = question.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const key = `preference_responses:${questionId}`;
    
    // Get existing responses
    const existing = await redis.get<PreferenceResponse[]>(key) || [];
    
    // Check if this device already responded
    const deviceIndex = existing.findIndex(r => r.deviceId === deviceId);
    
    if (deviceIndex >= 0) {
      // Update existing response
      existing[deviceIndex] = preferenceData;
    } else {
      // Add new response
      existing.push(preferenceData);
    }
    
    await redis.set(key, existing);

    return NextResponse.json({ 
      success: true, 
      message: 'Preference recorded',
      data: preferenceData 
    });
  } catch (error: any) {
    console.error('Preference submission error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to record preference', error: error.message },
      { status: 500 }
    );
  }
}

// GET - Get preference responses (admin only)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const question = searchParams.get('question');

    if (!question) {
      return NextResponse.json(
        { success: false, message: 'Question parameter required' },
        { status: 400 }
      );
    }

    const questionId = question.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const key = `preference_responses:${questionId}`;
    
    const responses = await redis.get<PreferenceResponse[]>(key) || [];
    
    // Calculate stats
    const yesCount = responses.filter(r => r.response === 'yes').length;
    const noCount = responses.filter(r => r.response === 'no').length;
    const total = responses.length;

    return NextResponse.json({ 
      success: true,
      question,
      total,
      yesCount,
      noCount,
      yesPercentage: total > 0 ? Math.round((yesCount / total) * 100) : 0,
      noPercentage: total > 0 ? Math.round((noCount / total) * 100) : 0,
      responses 
    });
  } catch (error: any) {
    console.error('Get preferences error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to get preferences', error: error.message },
      { status: 500 }
    );
  }
}
