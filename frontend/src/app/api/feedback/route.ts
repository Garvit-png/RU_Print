import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// ─── Constants ────────────────────────────────────────────────────────────────
const ALLOWED_ORIGINS = [
  "https://ru-print.vercel.app",
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:3002",
];

const APPS_SCRIPT_URL   = process.env.APPS_SCRIPT_URL!;
const APPS_SCRIPT_SECRET = process.env.APPS_SCRIPT_SECRET!;

// ─── Zod schema ───────────────────────────────────────────────────────────────
const FeedbackSchema = z.object({
  meal:       z.enum(["breakfast", "lunch", "snacks", "dinner"]),
  rating:     z.enum(["Worst", "Good", "Excellent"]),
  comment:    z.string().max(200).optional().default(""),
  deviceId:   z.string().uuid().max(64),
  date:       z.string().optional(), // Frontend can send date for past days
  day:        z.string().optional(), // Frontend can send day name
}).strict(); // reject extra fields

// ─── Sanitize comment ─────────────────────────────────────────────────────────
function sanitize(str: string): string {
  return str
    .replace(/<[^>]*>/g, "")          // strip HTML tags
    .replace(/[\x00-\x1F\x7F]/g, "") // strip control characters
    .trim();
}

// ─── Rate limiter (lazy init — safe for serverless) ───────────────────────────
let ratelimitPerMin: Ratelimit | null = null;
let ratelimitPerDay: Ratelimit | null = null;

function getRatelimiters() {
  if (!ratelimitPerMin) {
    const redis = new Redis({
      url:   process.env.UPSTASH_REDIS_REST_URL!,
      token: process.env.UPSTASH_REDIS_REST_TOKEN!,
    });
    ratelimitPerMin = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(100, "1 m"), // 100 requests per minute (handles bursts)
      prefix: "ru_mess:min",
    });
    ratelimitPerDay = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(10, "1 d"), // 10 requests per day per IP (generous for feedback)
      prefix: "ru_mess:day",
    });
  }
  return { ratelimitPerMin: ratelimitPerMin!, ratelimitPerDay: ratelimitPerDay! };
}

// ─── Verify Cloudflare Turnstile token ───────────────────────────────────────
// REMOVED: User doesn't want human verification

// ─── IST date + day + time ────────────────────────────────────────────────────
function getISTDateInfo(): { date: string; day: string; hour: number; minute: number } {
  const now = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
  );
  const day = now.toLocaleString("en-US", { weekday: "long", timeZone: "Asia/Kolkata" });
  const date = `${now.getDate()}-${now.toLocaleString("en-US", { month: "short", timeZone: "Asia/Kolkata" })}-${now.getFullYear()}`;
  return { date, day, hour: now.getHours(), minute: now.getMinutes() };
}

// ─── Check if meal feedback is allowed based on current time ──────────────────
function isMealFeedbackAllowed(meal: string, hour: number, minute: number): boolean {
  const timeInMinutes = hour * 60 + minute;
  
  // Meal timings - feedback unlocks when meal starts (and stays unlocked)
  const mealTimings = {
    breakfast: { start: 7 * 60 + 30  },  // 07:30 AM onwards
    lunch:     { start: 12 * 60      },  // 12:00 PM onwards
    snacks:    { start: 16 * 60 + 30 },  // 04:30 PM onwards
    dinner:    { start: 19 * 60 + 30 },  // 07:30 PM onwards
  };
  
  const timing = mealTimings[meal as keyof typeof mealTimings];
  if (!timing) return false;
  
  // Once meal time starts, feedback is unlocked for that meal (forever)
  return timeInMinutes >= timing.start;
}

// ─── Only POST allowed ────────────────────────────────────────────────────────
export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}

export async function POST(req: NextRequest) {
  try {
    // ── 1. Origin check ──────────────────────────────────────────────────────
    const origin  = req.headers.get("origin")  ?? "";
    const referer = req.headers.get("referer") ?? "";
    const originOk  = ALLOWED_ORIGINS.some(o => origin.startsWith(o));
    const refererOk = ALLOWED_ORIGINS.some(o => referer.startsWith(o));
    if (!originOk && !refererOk) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // ── 2. Body size limit ~2KB ───────────────────────────────────────────────
    const contentLength = Number(req.headers.get("content-length") ?? 0);
    if (contentLength > 2048) {
      return NextResponse.json({ error: "Payload too large" }, { status: 413 });
    }

    // ── 3. Parse + validate body ──────────────────────────────────────────────
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const parsed = FeedbackSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const { meal, rating, comment, deviceId, date: submittedDate, day: submittedDay } = parsed.data;

    // ── 4. Get IP ─────────────────────────────────────────────────────────────
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      req.headers.get("x-real-ip") ??
      "unknown";

    // ── 5. Rate limit (IP) ────────────────────────────────────────────────────
    const { ratelimitPerMin, ratelimitPerDay } = getRatelimiters();
    const [minResult, dayResult] = await Promise.all([
      ratelimitPerMin.limit(ip),
      ratelimitPerDay.limit(ip),
    ]);
    if (!minResult.success || !dayResult.success) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    // ── 6. Sanitize comment ───────────────────────────────────────────────────
    const cleanComment = sanitize(comment);

    // ── 7. Build server-side date/day/time (IST) - use submitted or current ─────
    const { date: todayDate, day: todayDay, hour, minute } = getISTDateInfo();
    const date = submittedDate || todayDate;
    const day = submittedDay || todayDay;

    // ── 8. Validate meal timing (only TODAY's meals need timing check) ────────
    // For past dates, allow all meals. For today, check if meal time has started.
    const todayInfo = getISTDateInfo();
    const isToday = date === todayInfo.date;
    
    console.log('Meal timing check:', { 
      submitted: date, 
      today: todayInfo.date, 
      isToday, 
      meal, 
      currentHour: hour, 
      currentMinute: minute,
      allowed: isMealFeedbackAllowed(meal, hour, minute)
    });
    
    if (isToday && !isMealFeedbackAllowed(meal, hour, minute)) {
      return NextResponse.json({ 
        error: `Feedback for ${meal} will be available after its scheduled time` 
      }, { status: 403 });
    }

    // ── 9. Forward to Apps Script with secret token ───────────────────────────
    const scriptRes = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        token:     APPS_SCRIPT_SECRET,
        date,
        day,
        meal,
        rating,
        comment:  cleanComment,
        deviceId,
        timestamp: new Date().toISOString(),
      }),
    });

    const scriptData = await scriptRes.json();
    console.log('Apps Script response:', scriptData);

    if (!scriptData.success) {
      console.error('Apps Script failed:', scriptData);
      
      // Return user-friendly error messages
      let errorMsg = "Failed to save feedback";
      if (scriptData.error?.includes('Duplicate')) {
        errorMsg = "You have already submitted feedback for this meal today";
      } else if (scriptData.error?.includes('Rate limit')) {
        errorMsg = "Too many feedback submissions. Please try again later";
      } else if (scriptData.error) {
        errorMsg = scriptData.error;
      }
      
      return NextResponse.json({ error: errorMsg }, { status: 500 });
    }

    return NextResponse.json({ status: "ok" }, { status: 200 });

  } catch {
    // Never leak internal details
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
