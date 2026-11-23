export type QuoteInput = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

type QuoteField = keyof QuoteInput;

export function validateQuote(
  input: unknown,
):
  | { ok: true; data: QuoteInput }
  | { ok: false; errors: Partial<Record<QuoteField, string>> } {
  const source =
    input !== null && typeof input === "object"
      ? (input as Record<string, unknown>)
      : {};
  const data: QuoteInput = {
    name: typeof source.name === "string" ? source.name.trim() : "",
    email: typeof source.email === "string" ? source.email.trim() : "",
    phone: typeof source.phone === "string" ? source.phone.trim() : "",
    service: typeof source.service === "string" ? source.service.trim() : "",
    message: typeof source.message === "string" ? source.message.trim() : "",
  };
  const errors: Partial<Record<QuoteField, string>> = {};

  if (
    typeof source.name !== "string" ||
    data.name.length < 2 ||
    data.name.length > 100
  ) {
    errors.name = "Enter a name between 2 and 100 characters.";
  }

  if (
    typeof source.email !== "string" ||
    data.email.length > 200 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
  ) {
    errors.email = "Enter a valid email address (up to 200 characters).";
  }

  if (
    (source.phone !== undefined && typeof source.phone !== "string") ||
    data.phone.length > 30 ||
    !/^[0-9+\-() ]*$/.test(data.phone)
  ) {
    errors.phone = "Use up to 30 characters: digits, spaces, +, -, ( or ).";
  }

  if (
    typeof source.service !== "string" ||
    data.service.length === 0 ||
    data.service.length > 100
  ) {
    errors.service = "Choose a service (up to 100 characters).";
  }

  if (
    typeof source.message !== "string" ||
    data.message.length < 10 ||
    data.message.length > 2000
  ) {
    errors.message = "Enter project details between 10 and 2000 characters.";
  }

  return Object.keys(errors).length > 0
    ? { ok: false, errors }
    : { ok: true, data };
}
