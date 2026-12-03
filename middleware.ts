// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";

const BLOCKED_SCANNER_UA =
  /\b(sqlmap|nikto|nmap|masscan|zgrab|dirbuster|gobuster|wpscan|acunetix|nessus|nuclei|hydra|havij)\b/i;

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const ua = request.headers.get("user-agent") || "";

  // Always allow Vercel's scheduled keep-alive cron on /api/ping
  if (pathname === "/api/ping" && ua.toLowerCase().includes("vercel-cron")) {
    return NextResponse.next();
  }

  // Block known automated vulnerability scanners & exploit tools on API endpoints
  if (BLOCKED_SCANNER_UA.test(ua)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const ip = getClientIp(request);

  // Tighter rate limit on payment endpoints (15 requests / minute per IP)
  if (pathname.startsWith("/api/razorpay")) {
    const rl = checkRateLimit(`razorpay:${ip}`, 15, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many payment requests. Please wait a minute and try again." },
        {
          status: 429,
          headers: { "Retry-After": String(rl.retryAfterSeconds) },
        }
      );
    }
  } else if (pathname.startsWith("/api/")) {
    // General API rate limit (30 requests / minute per IP)
    const rl = checkRateLimit(`api:${ip}`, 30, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please try again shortly." },
        {
          status: 429,
          headers: { "Retry-After": String(rl.retryAfterSeconds) },
        }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*"],
};
