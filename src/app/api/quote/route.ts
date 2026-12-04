import { NextResponse } from "next/server";

import { isRateLimited } from "@/lib/rate-limit";
import { sendQuote } from "@/lib/send-quote";
import { validateQuote } from "@/lib/quote-validation";
import { siteUrl } from "@/lib/site-url";

const maxBodySize = 10 * 1024;
const allowedFields = new Set([
  "name",
  "email",
  "phone",
  "service",
  "message",
  "website",
  "consent",
]);

function badRequest() {
  return NextResponse.json({ error: "bad-request" }, { status: 400 });
}

function isAllowedOrigin(origin: string) {
  try {
    const configuredUrl = new URL(siteUrl);
    const alternateHostname = configuredUrl.hostname.startsWith("www.")
      ? configuredUrl.hostname.slice(4)
      : `www.${configuredUrl.hostname}`;
    const allowedOrigins = new Set([
      configuredUrl.origin,
      new URL(`${configuredUrl.protocol}//${alternateHostname}`).origin,
    ]);
    return allowedOrigins.has(origin);
  } catch {
    return false;
  }
}

async function readRequestBody(request: Request): Promise<string | null> {
  const contentLength = request.headers.get("content-length");
  if (contentLength !== null) {
    const length = Number(contentLength);
    if (!Number.isSafeInteger(length) || length < 0) return null;
    if (length > maxBodySize) return "too-large";
  }

  if (!request.body) return null;

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalSize = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalSize += value.byteLength;
      if (totalSize > maxBodySize) {
        void reader.cancel().catch(() => undefined);
        return "too-large";
      }
      chunks.push(value);
    }

    const body = new Uint8Array(totalSize);
    let offset = 0;
    for (const chunk of chunks) {
      body.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return new TextDecoder("utf-8", { fatal: true }).decode(body);
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  ) {
    return badRequest();
  }

  const origin = request.headers.get("origin");
  if (origin && !isAllowedOrigin(origin)) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  const requestBody = await readRequestBody(request);
  if (requestBody === "too-large") {
    return NextResponse.json({ error: "bad-request" }, { status: 413 });
  }
  if (requestBody === null) return badRequest();

  let body: unknown;
  try {
    body = JSON.parse(requestBody);
  } catch {
    return badRequest();
  }

  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return badRequest();
  }

  if ("website" in body) {
    if (typeof body.website !== "string") return badRequest();
    if (body.website.trim() !== "") {
      return NextResponse.json({ ok: true }, { status: 200 });
    }
  }

  if (
    Object.keys(body).some((field) => !allowedFields.has(field)) ||
    !("consent" in body) ||
    body.consent !== true
  ) {
    return badRequest();
  }

  const clientKey =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(clientKey)) {
    return NextResponse.json({ error: "rate-limited" }, { status: 429 });
  }

  const result = validateQuote(body);
  if (!result.ok) {
    return badRequest();
  }

  let sendResult: Awaited<ReturnType<typeof sendQuote>>;
  try {
    sendResult = await sendQuote(result.data);
  } catch {
    return NextResponse.json({ error: "request-failed" }, { status: 502 });
  }
  if (sendResult === "not-configured") {
    return NextResponse.json({ error: "request-failed" }, { status: 503 });
  }
  if (sendResult === "failed") {
    return NextResponse.json({ error: "request-failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
