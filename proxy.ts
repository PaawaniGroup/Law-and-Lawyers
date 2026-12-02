import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";

const sha = (s: string) => createHash("sha256").update(s).digest();
const same = (a: string, b: string) => timingSafeEqual(sha(a), sha(b));

/**
 * Guards /admin with HTTP Basic authentication (ADMIN_USER, ADMIN_PASSWORD).
 * If ADMIN_PASSWORD is not set the admin area does not exist (404), so it can never be left open by mistake.
 */
export function proxy(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 12) return new NextResponse("Not found", { status: 404 });

  const user = process.env.ADMIN_USER || "admin";
  const header = request.headers.get("authorization") ?? "";
  if (header.startsWith("Basic ")) {
    const decoded = Buffer.from(header.slice(6), "base64").toString("utf8");
    const i = decoded.indexOf(":");
    if (i > -1 && same(decoded.slice(0, i), user) && same(decoded.slice(i + 1), password)) {
      const res = NextResponse.next();
      res.headers.set("X-Robots-Tag", "noindex, nofollow");
      res.headers.set("Cache-Control", "no-store");
      return res;
    }
  }
  return new NextResponse("Authentication required", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Enquiries", charset="UTF-8"', "Cache-Control": "no-store" },
  });
}

export const config = { matcher: "/admin/:path*" };
