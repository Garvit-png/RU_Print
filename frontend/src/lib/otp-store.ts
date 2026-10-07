// Shared OTP store using Upstash Redis
// This ensures OTP persists across Hot Module Reloads in dev mode

import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

export async function storeOTP(email: string, otp: string): Promise<void> {
  // Store OTP with 5 minute expiry
  await redis.set(`otp:${email}`, otp, { ex: 300 }); // 300 seconds = 5 minutes
  console.log(`OTP stored in Redis for ${email}`);
}

export async function getOTP(email: string): Promise<string | null> {
  const otp = await redis.get<string>(`otp:${email}`);
  console.log(`OTP retrieved from Redis for ${email}:`, otp);
  return otp;
}

export async function deleteOTP(email: string): Promise<void> {
  await redis.del(`otp:${email}`);
  console.log(`OTP deleted from Redis for ${email}`);
}

