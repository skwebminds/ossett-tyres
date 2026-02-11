import { NextResponse } from "next/server";

export const allowedOrigins = [
  "https://ossettyres.co.uk",
  "https://www.ossettyres.co.uk",
];

/** Returns true if the origin is allowed (or missing, e.g. server-to-server). */
export function isOriginAllowed(origin: string | null): boolean {
  // Browser requests always send an Origin header.
  // If present it MUST be in the allowlist; if absent the request did not
  // come from a browser (curl / Postman / bot) so we block it too.
  if (!origin) return false;
  return allowedOrigins.includes(origin);
}

export function withCors(body: any, status = 200, origin?: string | null) {
  const useOrigin = allowedOrigins.includes(origin || "")
    ? origin
    : allowedOrigins[0];

  return NextResponse.json(body, {
    status,
    headers: {
      "Access-Control-Allow-Origin": useOrigin!,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
}
