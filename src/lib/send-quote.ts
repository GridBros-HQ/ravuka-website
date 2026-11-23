import type { QuoteInput } from "@/lib/quote-validation";

export async function sendQuote(
  data: QuoteInput,
): Promise<"sent" | "not-configured"> {
  void data;
  // TODO: Prompt 12 will connect an email provider.
  return "not-configured";
}
