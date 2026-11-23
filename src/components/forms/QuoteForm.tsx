"use client";

import { useState, type FormEvent } from "react";

import Button from "@/components/ui/Button";
import { services } from "@/content/services";
import type { QuoteInput } from "@/lib/quote-validation";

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
  const [values, setValues] = useState<QuoteInput>(emptyValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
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
    setErrors({});
    setFormError(null);
    setIsSending(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      ...values,
      website: String(formData.get("website") ?? ""),
    };

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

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
    } catch {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setIsSending(false);
    }
  }

  if (isSent) {
    return (
      <div role="status" className="mt-6 space-y-4">
        <p>Thank you. We have received your request and will reply soon.</p>
        <Button
          variant="outline"
          onClick={() => {
            setValues({ ...emptyValues });
            setErrors({});
            setFormError(null);
            setIsSent(false);
          }}
        >
          Send another request
        </Button>
      </div>
    );
  }

  return (
    <form className="mt-6 space-y-5" noValidate onSubmit={handleSubmit}>
      <div>
        <label className="mb-2 block" htmlFor="quote-name">
          Name (required)
        </label>
        <input
          autoComplete="name"
          className="min-h-11 w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/70"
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
          <p className="mt-2 text-sm text-brand-orange" id="quote-name-error">
            Error: {errors.name}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block" htmlFor="quote-email">
          Email (required)
        </label>
        <input
          autoComplete="email"
          className="min-h-11 w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/70"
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
          <p className="mt-2 text-sm text-brand-orange" id="quote-email-error">
            Error: {errors.email}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block" htmlFor="quote-phone">
          Phone (optional)
        </label>
        <input
          autoComplete="tel"
          className="min-h-11 w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/70"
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
          <p className="mt-2 text-sm text-brand-orange" id="quote-phone-error">
            Error: {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block" htmlFor="quote-service">
          What do you need? (required)
        </label>
        <select
          className="min-h-11 w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white"
          id="quote-service"
          name="service"
          required
          value={values.service}
          onChange={(event) => updateField("service", event.target.value)}
          aria-describedby={errors.service ? "quote-service-error" : undefined}
          aria-invalid={Boolean(errors.service)}
        >
          <option className="bg-brand-navy" value="">
            Select a service
          </option>
          {services.map((service) => (
            <option
              className="bg-brand-navy"
              key={service.slug}
              value={service.title}
            >
              {service.title}
            </option>
          ))}
          <option className="bg-brand-navy" value="Something else">
            Something else
          </option>
        </select>
        {errors.service && (
          <p
            className="mt-2 text-sm text-brand-orange"
            id="quote-service-error"
          >
            Error: {errors.service}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block" htmlFor="quote-message">
          Project details (required)
        </label>
        <textarea
          className="min-h-11 w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-white/70"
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
        {errors.message && (
          <p
            className="mt-2 text-sm text-brand-orange"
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

      {formError && (
        <p className="text-brand-orange" role="alert">
          {formError}
        </p>
      )}

      <div>
        <Button className="min-h-11" disabled={isSending} type="submit">
          {isSending ? "Sending..." : "Send request"}
        </Button>
        <p className="mt-3 text-sm text-white/70">
          We will use these details only to respond to your request.
        </p>
      </div>
    </form>
  );
}
