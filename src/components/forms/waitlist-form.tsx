"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  CircleCheck,
  Loader2,
  Lock,
  Mail,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  normalizeWaitlistInput,
  validateWaitlist,
  waitlistFieldIds,
  type WaitlistErrors,
  type WaitlistField,
  type WaitlistValues,
} from "@/lib/waitlist";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

type ApiResponse = {
  ok?: boolean;
  code?: string;
  message?: string;
  errors?: WaitlistErrors;
};

const initialValues: WaitlistValues = {
  name: "",
  email: "",
  brand: "",
  storeUrl: "",
  website: "",
};

const fields: Array<{
  name: WaitlistField;
  label: string;
  placeholder: string;
  type: string;
  autoComplete: string;
  inputMode?: "text" | "email" | "url";
  spellCheck?: boolean;
}> = [
  {
    name: "name",
    label: "Your name",
    placeholder: "Ananya",
    type: "text",
    autoComplete: "name",
  },
  {
    name: "email",
    label: "Work email",
    placeholder: "ananya@yourbrand.com",
    type: "email",
    autoComplete: "email",
    inputMode: "email",
  },
  {
    name: "brand",
    label: "Brand name",
    placeholder: "Your brand",
    type: "text",
    autoComplete: "organization",
  },
  {
    name: "storeUrl",
    label: "Shopify store URL",
    placeholder: "yourbrand.myshopify.com",
    type: "url",
    autoComplete: "url",
    inputMode: "url",
    spellCheck: false,
  },
];

export function WaitlistForm() {
  const [values, setValues] = useState<WaitlistValues>(initialValues);
  const [errors, setErrors] = useState<WaitlistErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const isSubmitting = status === "submitting";

  useEffect(() => {
    if (status === "success") {
      successHeadingRef.current?.focus();
    }
  }, [status]);

  function updateField(name: WaitlistField, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    if (status === "error") {
      setStatus("idle");
      setMessage("");
      setErrorCode(null);
    }
  }

  function focusFirstError(nextErrors: WaitlistErrors) {
    const first = fields.find((field) => nextErrors[field.name]);
    if (!first) return;
    document.getElementById(waitlistFieldIds[first.name])?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalized = normalizeWaitlistInput(values);
    const nextErrors = validateWaitlist(normalized);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setErrorCode("VALIDATION_ERROR");
      setMessage("Please check the highlighted fields and try again.");
      focusFirstError(nextErrors);
      return;
    }

    setStatus("submitting");
    setMessage("");
    setErrorCode(null);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(normalized),
      });

      let data: ApiResponse = {};
      try {
        data = (await response.json()) as ApiResponse;
      } catch {
        // Fall through to the generic message below.
      }

      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setStatus("error");
        setErrorCode(data.code ?? "REQUEST_FAILED");
        setMessage(
          data.message ??
            "We couldn't add you just now. Please try again, or email hello@ugcflow.in.",
        );
        return;
      }

      setStatus("success");
      setMessage(
        data.message ??
          "You're on the list. We'll be in touch when early access opens.",
      );
    } catch {
      setStatus("error");
      setErrorCode("NETWORK_ERROR");
      setMessage(
        "We couldn't reach the server. Please try again, or email hello@ugcflow.in.",
      );
    }
  }

  function resetForm() {
    setValues(initialValues);
    setErrors({});
    setStatus("idle");
    setMessage("");
    setErrorCode(null);
  }

  if (status === "success") {
    return (
      <div
        className="flex min-h-[520px] flex-col justify-center bg-paper p-7 sm:p-9 lg:p-10"
        role="status"
        aria-live="polite"
      >
        <span className="flex size-11 items-center justify-center rounded-full border border-[#d7dfcf] bg-[#eaf0e3] text-accent-ink">
          <CircleCheck className="size-5" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <p className="mt-6 font-mono text-[8.5px] uppercase tracking-[0.13em] text-accent-ink">
          Request received
        </p>
        <h3
          ref={successHeadingRef}
          tabIndex={-1}
          className="mt-3 text-[clamp(1.6rem,2.4vw,2rem)] font-[520] leading-[1.15] tracking-[-0.035em] text-ink outline-none"
        >
          You&apos;re on the list.
        </h3>
        <p className="mt-3 max-w-[380px] text-[13.5px] leading-[1.65] text-muted">
          {message}
        </p>
        <div className="mt-6 border-t border-line pt-4">
          <p className="text-[12px] text-ink-soft">
            We&apos;ll use <span className="font-medium">{values.email}</span> for
            early-access updates only.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={resetForm}
              className="focus-ring rounded text-[12px] font-medium text-accent-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
            >
              Add another brand
            </button>
            <a
              href="mailto:hello@ugcflow.in"
              className="focus-ring inline-flex items-center gap-1.5 rounded text-[12px] text-muted transition-colors hover:text-ink"
            >
              <Mail className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
              hello@ugcflow.in
            </a>
          </div>
        </div>
      </div>
    );
  }

  const showEmailFallback =
    errorCode === "NOT_CONFIGURED" ||
    errorCode === "UPSTREAM_ERROR" ||
    errorCode === "NETWORK_ERROR" ||
    errorCode === "MISCONFIGURED";

  return (
    <div className="bg-paper p-6 sm:p-8 lg:p-9">
      <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="font-mono text-[8.5px] uppercase tracking-[0.13em] text-accent-ink">
            Request early access
          </p>
          <h3 className="mt-2 text-[clamp(1.3rem,2vw,1.55rem)] font-[530] tracking-[-0.035em] text-ink">
            Tell us about your brand.
          </h3>
        </div>
        <span className="mt-0.5 flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-[#faf8f3] px-2.5 py-1 text-[8.5px] font-medium text-muted">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full rounded-full bg-accent opacity-50 soft-pulse" />
            <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
          </span>
          Open
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6" aria-busy={isSubmitting}>
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map((field) => {
            const error = errors[field.name];
            const inputId = waitlistFieldIds[field.name];
            const errorId = `${inputId}-error`;

            return (
              <div key={field.name}>
                <label
                  htmlFor={inputId}
                  className="mb-1.5 flex items-center justify-between gap-2 text-[11px] font-[540] text-ink-soft"
                >
                  {field.label}
                  <span className="font-mono text-[7.5px] uppercase tracking-[0.08em] text-muted">
                    Required
                  </span>
                </label>
                <input
                  id={inputId}
                  name={field.name}
                  type={field.type}
                  inputMode={field.inputMode}
                  autoComplete={field.autoComplete}
                  spellCheck={field.spellCheck}
                  placeholder={field.placeholder}
                  value={values[field.name]}
                  onChange={(event) => updateField(field.name, event.target.value)}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? errorId : undefined}
                  required
                  className={cn(
                    "h-[46px] w-full rounded-[8px] border bg-[#fcfbf7] px-3.5 text-[13px] text-ink shadow-[inset_0_1px_0_rgba(23,23,23,0.02)] transition-[border-color,background-color,box-shadow] duration-150 placeholder:text-muted focus:border-accent focus:bg-paper focus:outline-none focus:ring-2 focus:ring-accent/15 aria-[invalid=true]:border-[#b97459] aria-[invalid=true]:focus:border-[#a7583c] aria-[invalid=true]:focus:ring-[#b97459]/15",
                    error ? "" : "border-line hover:border-line-strong",
                  )}
                />
                {error ? (
                  <p
                    id={errorId}
                    className="mt-1.5 flex items-start gap-1.5 text-[10.5px] leading-[1.5] text-[#965036]"
                  >
                    <AlertCircle
                      className="mt-px size-3 shrink-0"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                    {error}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Honeypot */}
        <div
          className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
          aria-hidden="true"
        >
          <label htmlFor="waitlist-website">Website</label>
          <input
            id="waitlist-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                website: event.target.value,
              }))
            }
          />
        </div>

        {status === "error" && message ? (
          <div
            role="alert"
            className="mt-4 rounded-[8px] border border-[#e0cbbd] bg-[#f8f0e9] px-3.5 py-3 text-[11.5px] leading-[1.6] text-[#754b37]"
          >
            <div className="flex items-start gap-2">
              <AlertCircle
                className="mt-0.5 size-3.5 shrink-0"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <div>
                <p>{message}</p>
                {showEmailFallback ? (
                  <a
                    href="mailto:hello@ugcflow.in?subject=UGCFlow%20waitlist"
                    className="focus-ring mt-1.5 inline-flex items-center gap-1 rounded font-medium underline decoration-[#b97459]/50 underline-offset-2 hover:text-[#5d3b2a]"
                  >
                    Write to us
                    <ArrowRight className="size-3" strokeWidth={1.8} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}

        <Button
          type="submit"
          size="lg"
          className="mt-5 h-[46px] w-full"
          disabled={isSubmitting}
          withArrow={!isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" strokeWidth={1.8} aria-hidden="true" />
              Joining…
            </>
          ) : (
            "Join the early access list"
          )}
        </Button>

        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <p className="flex items-start gap-1.5 text-[10px] leading-[1.5] text-muted">
            <Lock
              className="mt-px size-3 shrink-0"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            No spam. We&apos;ll only email you about early access.
          </p>
          <p className="text-left text-[10px] leading-[1.5] text-muted sm:shrink-0 sm:text-right">
            By joining, you agree to our{" "}
            <Link
              href="/privacy"
              className="focus-ring rounded underline decoration-line-strong underline-offset-2 transition-colors hover:text-ink"
            >
              privacy policy
            </Link>
            .
          </p>
        </div>
      </form>
    </div>
  );
}
