import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { NextResponse } from "next/server";

const redis = Redis.fromEnv();

// Limit 5 request in 1 minute
export const aiRatelimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "1 m"),
  analytics: true,
  prefix: "changelog-hub:ai",
});

/**
 * Shared rate limit guard for every AI powered endpoint.
 * Identifies the caller by authenticated user id, falling back to client IP.
 * Returns a ready-to-send 429 response when the limit is exceeded, or `null`
 * when the request is allowed to continue.
 */
export async function checkAiRateLimit(
  req: Request,
  userId?: string | null,
): Promise<NextResponse | null> {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "anonymous";
  const identifier = userId ?? ip;

  const { success, limit, remaining, reset } = await aiRatelimit.limit(
    identifier,
  );

  if (!success) {
    return NextResponse.json(
      { error: "Too much request. Try again in 1 minute" },
      {
        status: 429,
        headers: {
          "X-RateLimit-Limit": String(limit),
          "X-RateLimit-Remaining": String(remaining),
          "X-RateLimit-Reset": String(reset),
        },
      },
    );
  }

  return null;
}