"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

import Button from "@/components/ui/Button";
import { services } from "@/content/services";
import type { QuoteInput } from "@/lib/quote-validation";
import { useOnlineStatus } from "@/lib/use-online-status";

type QuoteField = keyof QuoteInput;
type FieldErrors = Partial<Record<QuoteField, string>>;

const emptyValues: QuoteInput = {
  name: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const fieldOrder: QuoteField[] = ["name", "email", "phone", "service", "message"];

export default function QuoteForm() {
  const isOnline = useOnlineStatus();
  const [values, setValues] = useState<QuoteInput>(emptyValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  function updateField(field: QuoteField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) return;
    if (!navigator.onLine) {
      setFormError(
        "You appear to be offline. Check your internet connection and try again.",
      );
      return;
    }
    if (!consent) {
      setConsentError(
        "Please confirm that you agree to the Terms of Use and Privacy Policy.",
      );
      document.getElementById("quote-consent")?.focus();
      return;
    }

    setErrors({});
    setFormError(null);
    setIsSending(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      ...values,
      website: String(formData.get("website") ?? ""),
      consent,
    };
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (response.status === 502) {
        setFormError(
          "We could not send your request just now. Please try again in a few minutes.",
        );
        return;
      }

      if (response.status === 503) {
        setFormError("Online requests are not open yet. Please try again soon.");
        return;
      }

      if (response.status === 429) {
        setFormError("Too many requests. Please wait a few minutes and try again.");
        return;
      }

      if (response.ok) {
        setIsSent(true);
        return;
      }

      if (response.status === 400) {
        const result: unknown = await response.json();
        if (
          result !== null &&
          typeof result === "object" &&
          "errors" in result &&
          result.errors !== null &&
          typeof result.errors === "object"
        ) {
          const responseErrors = result.errors as Record<string, unknown>;
          if (typeof responseErrors.consent === "string") {
            setConsentError(responseErrors.consent);
            document.getElementById("quote-consent")?.focus();
            return;
          }

          const fieldErrors: FieldErrors = {};
          for (const field of fieldOrder) {
            const message = responseErrors[field];
            if (typeof message === "string") fieldErrors[field] = message;
          }

          if (Object.keys(fieldErrors).length > 0) {
            setErrors(fieldErrors);
            setTimeout(() => {
              const firstInvalidField = fieldOrder.find(
                (field) => fieldErrors[field],
              );
              if (firstInvalidField) {
                document.getElementById(`quote-${firstInvalidField}`)?.focus();
              }
            }, 0);
            return;
          }
        }
      }

      setFormError("Something went wrong. Please try again.");
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        setFormError("This is taking longer than expected. Please try again.");
      } else if (error instanceof TypeError) {
        setFormError(
          "We could not reach the server. Check your internet connection and try again.",
        );
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    } finally {
      window.clearTimeout(timeoutId);
      setIsSending(false);
    }
  }

  if (isSent) {
    return (
      <div role="status" className="mt-6 space-y-4">
        <p>Thank you. We have received your request and will reply soon.</p>
        <Button
          variant="outlineGreen"
          onClick={() => {
            setValues({ ...emptyValues });
            setErrors({});
            setFormError(null);
            setConsent(false);
            setConsentError(null);
            setIsSent(false);
          }}
        >
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form className="mt-6" noValidate onSubmit={handleSubmit}>
      <fieldset
        className="m-0 min-w-0 space-y-5 border-0 p-0"
        disabled={isSending}
      >
        <div>
          <label className="mb-2 block text-brand-ink" htmlFor="quote-name">
            Name (required)
          </label>
          <input
            autoComplete="name"
            className="min-h-11 w-full rounded-lg border border-brand-green/25 bg-white px-4 py-3 text-brand-ink placeholder:text-brand-ink/60"
            id="quote-name"
            maxLength={100}
            name="name"
            required
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            aria-describedby={errors.name ? "quote-name-error" : undefined}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && (
            <p className="mt-2 text-sm font-semibold text-brand-cognac" id="quote-name-error">
              Error: {errors.name}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-brand-ink" htmlFor="quote-email">
            Email (required)
          </label>
          <input
            autoComplete="email"
            className="min-h-11 w-full rounded-lg border border-brand-green/25 bg-white px-4 py-3 text-brand-ink placeholder:text-brand-ink/60"
            id="quote-email"
            maxLength={200}
            name="email"
            required
            type="email"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-describedby={errors.email ? "quote-email-error" : undefined}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="mt-2 text-sm font-semibold text-brand-cognac" id="quote-email-error">
              Error: {errors.email}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-brand-ink" htmlFor="quote-phone">
            Phone (optional)
          </label>
          <input
            autoComplete="tel"
            className="min-h-11 w-full rounded-lg border border-brand-green/25 bg-white px-4 py-3 text-brand-ink placeholder:text-brand-ink/60"
            id="quote-phone"
            maxLength={30}
            name="phone"
            type="tel"
            value={values.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            aria-describedby={errors.phone ? "quote-phone-error" : undefined}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && (
            <p className="mt-2 text-sm font-semibold text-brand-cognac" id="quote-phone-error">
              Error: {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-brand-ink" htmlFor="quote-service">
            What do you need? (required)
          </label>
          <select
            className="min-h-11 w-full rounded-lg border border-brand-green/25 bg-white px-4 py-3 text-brand-ink"
            id="quote-service"
            name="service"
            required
            value={values.service}
            onChange={(event) => updateField("service", event.target.value)}
            aria-describedby={errors.service ? "quote-service-error" : undefined}
            aria-invalid={Boolean(errors.service)}
          >
            <option className="bg-white text-brand-ink" value="">
              Select a service
            </option>
            {services.map((service) => (
              <option
                className="bg-white text-brand-ink"
                key={service.slug}
                value={service.title}
              >
                {service.title}
              </option>
            ))}
            <option className="bg-white text-brand-ink" value="Something else">
              Something else
            </option>
          </select>
          {errors.service && (
            <p
              className="mt-2 text-sm font-semibold text-brand-cognac"
              id="quote-service-error"
            >
              Error: {errors.service}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-brand-ink" htmlFor="quote-message">
            Project details (required)
          </label>
          <textarea
            className="min-h-11 w-full rounded-lg border border-brand-green/25 bg-white px-4 py-3 text-brand-ink placeholder:text-brand-ink/60"
            id="quote-message"
            maxLength={2000}
            minLength={10}
            name="message"
            required
            rows={5}
            value={values.message}
            onChange={(event) => updateField("message", event.target.value)}
            aria-describedby={errors.message ? "quote-message-error" : undefined}
            aria-invalid={Boolean(errors.message)}
          />
          <p className="text-sm text-brand-ink/70">
            {values.message.length} / 2000
          </p>
          {errors.message && (
            <p
              className="mt-2 text-sm font-semibold text-brand-cognac"
              id="quote-message-error"
            >
              Error: {errors.message}
            </p>
          )}
        </div>

        <input
          aria-hidden="true"
          autoComplete="off"
          className="sr-only"
          name="website"
          tabIndex={-1}
          type="text"
        />
      </fieldset>

      <div className="mt-4">
        <label className="flex items-start gap-3 text-sm text-brand-ink/80">
          <input
            id="quote-consent"
            type="checkbox"
            checked={consent}
            onChange={(event) => {
              setConsent(event.target.checked);
              setConsentError(null);
            }}
            aria-invalid={consentError ? true : undefined}
            aria-describedby={consentError ? "quote-consent-error" : undefined}
            className="mt-1 size-5 shrink-0 accent-brand-cognac"
          />
          <span>
            I have read and agree to the{" "}
            <Link
              href="/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-cognac underline underline-offset-4 hover:text-brand-green"
            >
              Terms of Use
            </Link>{" "}
            and the{" "}
            <Link
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-cognac underline underline-offset-4 hover:text-brand-green"
            >
              Privacy Policy
            </Link>
            . We use your details only to reply to your request.
          </span>
        </label>
        {consentError && (
          <p
            id="quote-consent-error"
            className="mt-2 text-sm font-semibold text-brand-cognac"
            role="alert"
          >
            {consentError}
          </p>
        )}
      </div>
      <div className="mt-6">
        <Button
          className="w-full sm:w-auto"
          disabled={isSending}
          size="lg"
          type="submit"
        >
          {isSending ? (
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-4 rounded-full border-2 border-brand-cream border-t-transparent motion-safe:animate-spin"
              />
              Sending...
            </span>
          ) : (
            "Send request"
          )}
        </Button>
      </div>
      {(formError || !isOnline || isSending) && (
        <div className="mt-3 space-y-2">
          {formError && (
            <p className="font-semibold text-brand-cognac" role="alert">
              {formError}
            </p>
          )}
          {!isOnline && (
            <p className="font-semibold text-brand-cognac" role="status">
              Notice: You are offline. Reconnect to send your request.
            </p>
          )}
          {isSending && (
            <p className="text-sm text-brand-ink/70" role="status">
              Please wait, sending your request...
            </p>
          )}
        </div>
      )}
    </form>
  );
}
