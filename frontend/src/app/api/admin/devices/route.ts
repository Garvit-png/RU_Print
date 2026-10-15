import { NextRequest, NextResponse } from 'next/server';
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

// GET - List all admin devices
export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.replace('Bearer ', '');
    
    if (token !== process.env.ADMIN_SECRET_KEY) {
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
    
    if (token !== process.env.ADMIN_SECRET_KEY) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const devices = await redis.get<AdminDevice[]>(ADMIN_DEVICES_KEY) || [];
    
    // Check if device already exists
    if (devices.some(d => d.deviceId === deviceId)) {
      return NextResponse.json({ success: false, message: 'Device already registered' }, { status: 400 });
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
    
    if (token !== process.env.ADMIN_SECRET_KEY) {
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
