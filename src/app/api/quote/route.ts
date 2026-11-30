import { NextResponse } from "next/server";

import { isRateLimited } from "@/lib/rate-limit";
import { sendQuote } from "@/lib/send-quote";
import { validateQuote } from "@/lib/quote-validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad-request" }, { status: 400 });
  }

  if (
    body !== null &&
    typeof body === "object" &&
    "website" in body &&
    typeof body.website === "string" &&
    body.website.trim() !== ""
  ) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const clientKey =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(clientKey)) {
    return NextResponse.json({ error: "rate-limited" }, { status: 429 });
  }

  if (
    body === null ||
    typeof body !== "object" ||
    !("consent" in body) ||
    body.consent !== true
  ) {
    return NextResponse.json(
      {
        errors: {
          consent:
            "Please confirm that you agree to the Terms of Use and Privacy Policy.",
        },
      },
      { status: 400 },
    );
  }

  const result = validateQuote(body);
  if (!result.ok) {
    return NextResponse.json({ errors: result.errors }, { status: 400 });
  }

  const sendResult = await sendQuote(result.data);
  if (sendResult === "not-configured") {
    return NextResponse.json({ error: "not-configured" }, { status: 503 });
  }
  if (sendResult === "failed") {
    return NextResponse.json({ error: "send-failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
