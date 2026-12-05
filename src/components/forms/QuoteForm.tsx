"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";

import Button from "@/components/ui/Button";
import { services } from "@/content/services";
import { siteConfig } from "@/content/site";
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

const serviceChoices = [
  ...services.map((service) => ({
    label: service.title,
    value: service.title,
  })),
  { label: "Other", value: "Other" },
];

const fieldOrder: QuoteField[] = ["service", "message", "name", "email", "phone"];
const stageByField: Record<QuoteField, number> = {
  service: 0,
  message: 1,
  name: 2,
  email: 3,
  phone: 4,
};

export default function QuoteForm() {
  const isOnline = useOnlineStatus();
  const [values, setValues] = useState<QuoteInput>(emptyValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [stage, setStage] = useState(0);
  const focusTargetRef = useRef<HTMLElement | null>(null);
  const radioRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const consentRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    focusTargetRef.current?.focus();
  }, [stage]);

  function updateField(field: QuoteField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function validateField(field: QuoteField) {
    const value = values[field].trim();
    let message: string | null = null;

    if (field === "service" && (value.length === 0 || value.length > 200)) {
      message = "Choose a service (up to 200 characters).";
    } else if (
      field === "message" &&
      (value.length < 10 || value.length > 3000)
    ) {
      message = "Enter project details between 10 and 3000 characters.";
    } else if (
      field === "name" &&
      (value.length < 2 || value.length > 100)
    ) {
      message = "Enter a name between 2 and 100 characters.";
    } else if (
      field === "email" &&
      (value.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
    ) {
      message = "Enter a valid email address (up to 254 characters).";
    } else if (
      field === "phone" &&
      (value.length > 30 || !/^[0-9+\-() ]*$/.test(value))
    ) {
      message = "Use up to 30 characters: digits, spaces, +, -, ( or ).";
    }

    setErrors((current) => {
      const next = { ...current };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
    return message === null;
  }

  function advance() {
    const field = fieldOrder[stage];
    if (field && !validateField(field)) return;
    setStage((current) => Math.min(current + 1, 5));
  }

  function handleEnterAdvance(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      advance();
    }
  }

  function handleServiceKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % serviceChoices.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + serviceChoices.length) % serviceChoices.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = serviceChoices.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    updateField("service", serviceChoices[nextIndex].value);
    radioRefs.current[nextIndex]?.focus();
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
      consentRef.current?.focus();
      return;
    }

    setErrors({});
    setFormError(null);
    setConsentError(null);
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
            consentRef.current?.focus();
            return;
          }

          const fieldErrors: FieldErrors = {};
          for (const field of fieldOrder) {
            const message = responseErrors[field];
            if (typeof message === "string") fieldErrors[field] = message;
          }

          if (Object.keys(fieldErrors).length > 0) {
            setErrors(fieldErrors);
            const firstInvalidField = fieldOrder.find(
              (field) => fieldErrors[field],
            );
            if (firstInvalidField) {
              setStage(stageByField[firstInvalidField]);
            }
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

  function resetForm() {
    setValues({ ...emptyValues });
    setErrors({});
    setFormError(null);
    setConsent(false);
    setConsentError(null);
    setStage(0);
    setIsSent(false);
  }

  if (isSent) {
    return (
      <div className="mt-6 space-y-4" role="status">
        <p>
          Thank you, {values.name.trim()}. We have received your request and
          will reply to {values.email.trim()}.
        </p>
        <Button variant="outlineGreen" onClick={resetForm}>
          Send another request
        </Button>
      </div>
    );
  }

  const stepTitles = [
    "What do you need?",
    "What do you want to achieve?",
    "What's your name?",
    "Where should we reply?",
    "Phone or WhatsApp (optional)",
    "Ready to send?",
  ];

  return (
    <form className="mt-6" noValidate onSubmit={handleSubmit}>
      <input
        aria-hidden="true"
        autoComplete="off"
        className="sr-only"
        name="website"
        tabIndex={-1}
        type="text"
      />

      <div className="mb-6 space-y-3">
        <p className="text-sm font-semibold text-brand-ink" aria-live="polite">
          Step {Math.min(stage + 1, 5)} of 5
        </p>
        <ol
          aria-label="Quote form progress"
          className="flex items-center gap-2"
        >
          {stepTitles.slice(0, 5).map((title, index) => (
            <li
              aria-current={Math.min(stage, 4) === index ? "step" : undefined}
              aria-label={title}
              className={`h-2 flex-1 rounded-full ${
                index <= Math.min(stage, 4)
                  ? "bg-brand-green"
                  : "bg-brand-green/20"
              }`}
              key={title}
            />
          ))}
        </ol>
        <h3
          aria-live="polite"
          className="font-display text-lg font-bold text-brand-ink"
        >
          {stepTitles[stage]}
        </h3>
      </div>

      <fieldset
        className="m-0 min-w-0 space-y-5 border-0 p-0"
        disabled={isSending}
      >
        {stage === 0 && (
          <div
            aria-describedby={errors.service ? "quote-service-error" : undefined}
            aria-label="Choose a service"
            aria-required="true"
            className="flex flex-wrap gap-3"
            role="radiogroup"
          >
            {serviceChoices.map((choice, index) => (
              <button
                aria-checked={values.service === choice.value}
                className={`min-h-12 rounded-full border px-4 py-3 text-left font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan ${
                  values.service === choice.value
                    ? "border-brand-green bg-brand-green text-brand-cream"
                    : "border-brand-green/40 bg-white text-brand-ink hover:border-brand-green"
                }`}
                key={choice.value}
                onClick={() => updateField("service", choice.value)}
                onKeyDown={(event) => handleServiceKeyDown(event, index)}
                ref={(element) => {
                  radioRefs.current[index] = element;
                  if (index === 0) focusTargetRef.current = element;
                }}
                role="radio"
                tabIndex={
                  values.service === choice.value ||
                  (!values.service && index === 0)
                    ? 0
                    : -1
                }
                type="button"
              >
                {choice.label}
              </button>
            ))}
            {errors.service && (
              <p
                className="w-full text-sm font-semibold text-brand-cognac"
                id="quote-service-error"
                role="alert"
              >
                Error: {errors.service}
              </p>
            )}
          </div>
        )}

        {stage === 1 && (
          <div>
            <label
              className="mb-2 block text-brand-ink"
              htmlFor="quote-message"
            >
              Tell us what you would like to build, improve, or solve.
            </label>
            <textarea
              autoFocus
              className="min-h-36 w-full rounded-lg border border-brand-green/25 bg-white px-4 py-3 text-brand-ink placeholder:text-brand-ink/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
              id="quote-message"
              maxLength={3000}
              minLength={10}
              placeholder="A few details about your goals will help us understand what you need."
              ref={(element) => {
                if (stage === 1) focusTargetRef.current = element;
              }}
              value={values.message}
              onChange={(event) => updateField("message", event.target.value)}
              aria-describedby={errors.message ? "quote-message-error" : undefined}
              aria-invalid={Boolean(errors.message)}
              required
              rows={5}
            />
            <p className="mt-1 text-sm text-brand-ink/70">
              {values.message.length} / 3000
            </p>
            {errors.message && (
              <p
                className="mt-2 text-sm font-semibold text-brand-cognac"
                id="quote-message-error"
                role="alert"
              >
                Error: {errors.message}
              </p>
            )}
          </div>
        )}

        {stage === 2 && (
          <div>
            <label className="mb-2 block text-brand-ink" htmlFor="quote-name">
              Name (required)
            </label>
            <input
              autoComplete="name"
              autoFocus
              className="min-h-12 w-full rounded-lg border border-brand-green/25 bg-white px-4 py-3 text-brand-ink placeholder:text-brand-ink/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
              id="quote-name"
              maxLength={100}
              minLength={2}
              ref={(element) => {
                if (stage === 2) focusTargetRef.current = element;
              }}
              required
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              onKeyDown={handleEnterAdvance}
              aria-describedby={errors.name ? "quote-name-error" : undefined}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && (
              <p
                className="mt-2 text-sm font-semibold text-brand-cognac"
                id="quote-name-error"
                role="alert"
              >
                Error: {errors.name}
              </p>
            )}
          </div>
        )}

        {stage === 3 && (
          <div>
            <label className="mb-2 block text-brand-ink" htmlFor="quote-email">
              Email (required)
            </label>
            <input
              autoComplete="email"
              autoFocus
              className="min-h-12 w-full rounded-lg border border-brand-green/25 bg-white px-4 py-3 text-brand-ink placeholder:text-brand-ink/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
              id="quote-email"
              maxLength={254}
              ref={(element) => {
                if (stage === 3) focusTargetRef.current = element;
              }}
              required
              type="email"
              value={values.email}
              onChange={(event) => updateField("email", event.target.value)}
              onKeyDown={handleEnterAdvance}
              aria-describedby={errors.email ? "quote-email-error" : undefined}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && (
              <p
                className="mt-2 text-sm font-semibold text-brand-cognac"
                id="quote-email-error"
                role="alert"
              >
                Error: {errors.email}
              </p>
            )}
          </div>
        )}

        {stage === 4 && (
          <div>
            <label className="mb-2 block text-brand-ink" htmlFor="quote-phone">
              Phone or WhatsApp (optional)
            </label>
            <input
              autoComplete="tel"
              autoFocus
              className="min-h-12 w-full rounded-lg border border-brand-green/25 bg-white px-4 py-3 text-brand-ink placeholder:text-brand-ink/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
              id="quote-phone"
              maxLength={30}
              ref={(element) => {
                if (stage === 4) focusTargetRef.current = element;
              }}
              type="tel"
              value={values.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              onKeyDown={handleEnterAdvance}
              aria-describedby={errors.phone ? "quote-phone-error" : undefined}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && (
              <p
                className="mt-2 text-sm font-semibold text-brand-cognac"
                id="quote-phone-error"
                role="alert"
              >
                Error: {errors.phone}
              </p>
            )}
          </div>
        )}

        {stage === 5 && (
          <div className="space-y-4">
            <label className="flex items-start gap-3 text-sm text-brand-ink/80">
              <input
                ref={consentRef}
                className="mt-1 size-5 shrink-0 accent-brand-cognac"
                id="quote-consent"
                type="checkbox"
                checked={consent}
                onChange={(event) => {
                  setConsent(event.target.checked);
                  setConsentError(null);
                }}
                aria-invalid={consentError ? true : undefined}
                aria-describedby={
                  consentError ? "quote-consent-error" : undefined
                }
              />
              <span>
                I have read and agree to the{" "}
                <Link
                  className="text-brand-cognac underline underline-offset-4 hover:text-brand-green"
                  href="/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Terms of Use
                </Link>{" "}
                and the{" "}
                <Link
                  className="text-brand-cognac underline underline-offset-4 hover:text-brand-green"
                  href="/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Privacy Policy
                </Link>
                . We use your details only to reply to your request.
              </span>
            </label>
            {consentError && (
              <p
                className="text-sm font-semibold text-brand-cognac"
                id="quote-consent-error"
                role="alert"
              >
                {consentError}
              </p>
            )}
          </div>
        )}
      </fieldset>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {stage > 0 && (
          <Button
            disabled={isSending}
            onClick={() => setStage((current) => current - 1)}
            type="button"
            variant="outlineGreen"
          >
            Back
          </Button>
        )}
        {stage === 4 && (
          <Button
            disabled={isSending}
            onClick={() => {
              updateField("phone", "");
              setStage(5);
            }}
            type="button"
            variant="outlineGreen"
          >
            Skip
          </Button>
        )}
        {stage < 4 && (
          <Button
            disabled={isSending || (stage === 0 && !values.service)}
            onClick={advance}
            type="button"
          >
            Continue
          </Button>
        )}
        {stage === 4 && (
          <Button disabled={isSending} onClick={advance} type="button">
            Continue
          </Button>
        )}
        {stage === 5 && (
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
        )}
      </div>

      {(formError || !isOnline || isSending) && (
        <div className="mt-4 space-y-2" aria-live="polite">
          {formError && (
            <div className="space-y-2">
              <p className="font-semibold text-brand-cognac" role="alert">
                {formError}
              </p>
              <p className="text-sm text-brand-ink">
                You can also email us at{" "}
                <a
                  className="font-semibold text-brand-cognac underline underline-offset-4 hover:text-brand-green"
                  href={`mailto:${siteConfig.contact.email}`}
                >
                  {siteConfig.contact.email}
                </a>
                .
              </p>
            </div>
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
