import type { QuoteInput } from "@/lib/quote-validation";

export async function sendQuote(
  data: QuoteInput,
): Promise<"sent" | "not-configured" | "failed"> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  const from = process.env.QUOTE_FROM_EMAIL;

  if (!apiKey || !to || !from) return "not-configured";

  const removeLineBreaks = (value: string) => value.replace(/[\r\n]/g, "");
  const service = data.service.replace(/[\u0000-\u001F\u007F-\u009F]/g, "");
  const subject = `New quote request: ${service}`.slice(0, 150);
  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "not given"}`,
    `Service: ${data.service}`,
    `Project details: ${data.message}`,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${removeLineBreaks(apiKey)}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from: removeLineBreaks(from),
        to: [removeLineBreaks(to)],
        reply_to: removeLineBreaks(data.email),
        subject,
        text,
      }),
    });

    return response.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
