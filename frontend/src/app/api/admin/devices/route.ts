import { NextRequest, NextResponse } from 'next/server';
import { verify } from 'jsonwebtoken';
import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const ADMIN_DEVICES_KEY = 'ru_admin_devices';

interface AdminDevice {
  deviceId: string;
  deviceName: string;
  addedAt: string;
}

// Verify admin token (JWT or direct secret key)
function verifyAdminToken(token: string | null): boolean {
  if (!token) return false;
  
  const SECRET_KEY = process.env.ADMIN_SECRET_KEY || 'default-secret-key';
  
  // Check if it's the direct secret key
  if (token === SECRET_KEY) return true;
  
  // Check if it's a valid JWT
  try {
    verify(token, SECRET_KEY);
    return true;
  } catch {
    return false;
  }
}

// GET - List all admin devices
export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '') || null;
    
    if (!verifyAdminToken(token)) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const devices = await redis.get<AdminDevice[]>(ADMIN_DEVICES_KEY) || [];
    
    return NextResponse.json({ success: true, devices });
  } catch (error: any) {
    console.error('Get devices error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to get devices', error: error.message },
      { status: 500 }
    );
  }
}

// POST - Add new admin device
export async function POST(request: NextRequest) {
  try {
    const { token, deviceId, deviceName } = await request.json();
    
    if (!verifyAdminToken(token)) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const devices = await redis.get<AdminDevice[]>(ADMIN_DEVICES_KEY) || [];
    
    // Check if device already exists
    const existingDevice = devices.find(d => d.deviceId === deviceId);
    if (existingDevice) {
      return NextResponse.json({ success: true, message: 'Device already registered', device: existingDevice });
    }

    const newDevice: AdminDevice = {
      deviceId,
      deviceName,
      addedAt: new Date().toISOString(),
    };

    devices.push(newDevice);
    await redis.set(ADMIN_DEVICES_KEY, devices);

    return NextResponse.json({ success: true, device: newDevice });
  } catch (error: any) {
    console.error('Add device error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to add device', error: error.message },
      { status: 500 }
    );
  }
}

// DELETE - Revoke admin device
export async function DELETE(request: NextRequest) {
  try {
    const { token, deviceId } = await request.json();
    
    if (!verifyAdminToken(token)) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const devices = await redis.get<AdminDevice[]>(ADMIN_DEVICES_KEY) || [];
    const updatedDevices = devices.filter(d => d.deviceId !== deviceId);
    
    await redis.set(ADMIN_DEVICES_KEY, updatedDevices);

    return NextResponse.json({ success: true, message: 'Device revoked' });
  } catch (error: any) {
    console.error('Revoke device error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to revoke device', error: error.message },
      { status: 500 }
    );
  }
}
