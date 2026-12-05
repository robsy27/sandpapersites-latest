"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Button, ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { note, play } from "@/lib/sound";

/**
 * Frontend-only contact form. No backend is wired up yet — on submit it
 * validates, simulates a request and shows a success state. To go live,
 * replace `submitEnquiry` with a real POST (Formspree, a route handler,
 * Resend, etc.); nothing else needs to change.
 */

const businessTypes = [
  "Trade (plumber, electrician, builder…)",
  "Food & drink (café, takeaway, restaurant)",
  "Health & beauty (salon, barber, clinic)",
  "Instructor or coach",
  "Shop or studio",
  "Something else",
];

type Field = "name" | "email" | "businessType" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const emptyValues: Values = {
  name: "",
  email: "",
  businessType: "",
  message: "",
};

const labels: Record<Field, string> = {
  name: "Your name",
  email: "Email address",
  businessType: "Type of business",
  message: "What do you need?",
};

function validate(values: Values): Errors {
  const errors: Errors = {};

  if (!values.name.trim()) {
    errors.name = "Enter your name so I know who I’m replying to.";
  }

  if (!values.email.trim()) {
    errors.email = "Enter your email address so I can send you a quote.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "That doesn’t look like a valid email — check for typos.";
  }

  if (!values.businessType) {
    errors.businessType = "Pick the closest match so I can tailor the quote.";
  }

  if (!values.message.trim()) {
    errors.message = "Tell me a little about what you need.";
  } else if (values.message.trim().length < 15) {
    errors.message = "A sentence or two helps — what does your business do?";
  }

  return errors;
}

/** Thrown when the server has no mail provider configured yet. */
class NotConfiguredError extends Error {}

async function submitEnquiry(
  values: Values,
  honeypot: string,
): Promise<void> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...values, company: honeypot }),
  });

  if (response.ok) return;

  const data = await response.json().catch(() => ({}));

  if (response.status === 503 && data.error === "not_configured") {
    throw new NotConfiguredError();
  }
  if (response.status === 429) {
    throw new Error(
      "That's a few messages in a short time — give it a few minutes, or ring me instead.",
    );
  }
  throw new Error(
    "Something went wrong sending that. Try again, or email me directly.",
  );
}

export function ContactForm() {
  /* Arriving from the website check (/contact?site=…), the address is
     already in the message. The message is the last question, so it is not
     in the first render and this cannot cause a hydration mismatch. */
  const [values, setValues] = useState<Values>(() => {
    if (typeof window === "undefined") return emptyValues;
    const site = new URLSearchParams(window.location.search).get("site");
    return site
      ? { ...emptyValues, message: `I ran the free website check on ${site.slice(0, 200)} and would like to know what it would take to fix it.` }
      : emptyValues;
  });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error" | "unavailable"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  /* Honeypot value. Hidden from people, irresistible to bots. */
  const [company, setCompany] = useState("");

  /* One question at a time. The order is the order of `steps`; the values,
     validation and what gets sent are exactly as they were when this was a
     single form. */
  const steps: Field[] = ["name", "email", "businessType", "message"];
  const [step, setStep] = useState(0);
  const current = steps[step];
  const [stepChange, setStepChange] = useState(0);

  useEffect(() => {
    if (stepChange === 0) return;
    const field = steps[step];
    const target =
      field === "businessType"
        ? document.querySelector<HTMLInputElement>('input[name="businessType"]:checked, input[name="businessType"]')
        : document.getElementById(field);
    target?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepChange]);

  const goTo = (next: number) => {
    /* A note per question, rising as the form nears the end. */
    if (next > step) note(next * 2);
    setStep(next);
    setStepChange((n) => n + 1);
  };

  /* Moves on only if the current answer is valid; otherwise shows why. */
  const advance = () => {
    const nextErrors = validate(values);
    setTouched((previous) => ({ ...previous, [current]: true }));
    setErrors((previous) => ({ ...previous, [current]: nextErrors[current] }));
    if (nextErrors[current]) {
      play("error");
      document.getElementById(current === "businessType" ? "businessType-group" : current)?.focus();
      return;
    }
    goTo(Math.min(step + 1, steps.length - 1));
  };

  const summaryRef = useRef<HTMLDivElement>(null);

  /* Focus after the failed-submit render commits — the summary doesn't
     exist in the DOM yet at the moment handleSubmit runs. */
  const [submitAttempt, setSubmitAttempt] = useState(0);
  const pendingFocus = useRef<"summary" | Field | null>(null);

  useEffect(() => {
    if (submitAttempt === 0) return;
    const target = pendingFocus.current;
    if (!target) return;
    pendingFocus.current = null;

    if (target === "summary") {
      summaryRef.current?.focus();
    } else {
      document.getElementById(target)?.focus();
    }
  }, [submitAttempt]);

  const setValue = (field: Field, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    /* Clear an existing error as soon as the user fixes it. */
    if (errors[field]) {
      const next = validate({ ...values, [field]: value });
      setErrors((previous) => ({ ...previous, [field]: next[field] }));
    }
  };

  /* Validate on blur, not on every keystroke. */
  const handleBlur = (field: Field) => {
    setTouched((previous) => ({ ...previous, [field]: true }));
    const next = validate(values);
    setErrors((previous) => ({ ...previous, [field]: next[field] }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < steps.length - 1) {
      advance();
      return;
    }
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, businessType: true, message: true });

    const errorFields = (Object.keys(nextErrors) as Field[]).filter((f) => nextErrors[f]);
    if (errorFields.length > 0) {
      play("error");
      /* Take them back to the first question that needs fixing. */
      const first = steps.findIndex((f) => nextErrors[f]);
      if (first !== step) {
        goTo(first);
        return;
      }
      pendingFocus.current = errorFields[0];
      setSubmitAttempt((count) => count + 1);
      return;
    }

    setStatus("sending");
    try {
      await submitEnquiry(values, company);
      play("chime");
      setStatus("sent");
    } catch (cause) {
      if (cause instanceof NotConfiguredError) {
        setStatus("unavailable");
        return;
      }
      setErrorMessage(
        cause instanceof Error && cause.message
          ? cause.message
          : "Something went wrong sending that.",
      );
      setStatus("error");
    }
  };

  /* Delivery isn't set up yet. Rather than pretend the message was sent,
     hand the visitor the details and pre-fill an email for them. */
  if (status === "unavailable") {
    const subject = encodeURIComponent(
      `Website enquiry — ${values.name || "new enquiry"}`,
    );
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\nBusiness type: ${values.businessType}\n\n${values.message}`,
    );

    return (
      <div
        role="alert"
        className="border border-amber-400/35 bg-amber-500/10 p-8 sm:p-9"
      >
        <h3 className="font-display text-xl font-bold text-bone">
          Let&rsquo;s get this to me another way
        </h3>
        <p className="mt-4 text-body leading-relaxed text-mist-300">
          The form isn&rsquo;t connected to my inbox just yet, and I&rsquo;d
          rather tell you that than lose your message. Your answers are still
          filled in below — send them straight over instead:
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <ButtonLink
            href={`mailto:${site.email}?subject=${subject}&body=${body}`}
            size="lg"
            icon="mail"
          >
            Email it to me
          </ButtonLink>
          <ButtonLink
            href={`tel:${site.phone}`}
            variant="secondary"
            size="lg"
            icon="phone"
          >
            {site.phoneDisplay}
          </ButtonLink>
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 cursor-pointer text-sm text-mist-300 underline underline-offset-4 transition-colors hover:text-accent"
        >
          Back to the form
        </button>
      </div>
    );
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="border border-accent/30 bg-accent/8 p-8 text-center sm:p-10"
      >
        <span className="inline-flex size-14 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Icon name="check" className="size-7" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-bold text-bone">
          Thanks — that’s with me.
        </h3>
        <p className="mx-auto mt-4 max-w-md text-body leading-relaxed text-mist-300">
          I read every enquiry myself and usually reply within one working day.
          If it’s urgent, give me a ring instead — the number’s just below.
        </p>
        <div className="mt-8">
          <Button
            variant="secondary"
            onClick={() => {
              setValues(emptyValues);
              setErrors({});
              setTouched({});
              setStep(0);
              setStatus("idle");
            }}
          >
            Send another enquiry
          </Button>
        </div>
      </div>
    );
  }

  const prompts: Record<Field, { title: string; hint: string }> = {
    name: { title: "First, what should I call you?", hint: "Just your first name is fine." },
    email: { title: "Where should I send the answer?", hint: "I reply to every enquiry myself, usually within a working day." },
    businessType: { title: "What kind of business is it?", hint: "Pick the closest match." },
    message: {
      title: "And what do you need?",
      hint: "What your business does, whether you have a site already, and roughly what you’re after.",
    },
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="relative">
      {/* Progress: which question this is, and a bar of four segments. */}
      <div className="flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.22em] text-bone-dim uppercase">
        <span>
          Question {step + 1} of {steps.length}
        </span>
        {step > 0 && (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 transition-colors hover:text-accent"
          >
            <Icon name="arrowRight" className="size-3.5 rotate-180" /> Back
          </button>
        )}
      </div>
      <div className="mt-3 grid grid-cols-4 gap-1.5" aria-hidden="true">
        {steps.map((field, index) => (
          <span key={field} className="h-px overflow-hidden bg-line">
            <span
              className={cn(
                "block h-full origin-left bg-accent transition-transform duration-700 ease-[var(--ease-out-expo)]",
                index <= step ? "scale-x-100" : "scale-x-0",
              )}
            />
          </span>
        ))}
      </div>

      <div key={current} className="rise mt-10">
        <h3 className="font-display text-3xl leading-[1.1] font-light tracking-[-0.025em] text-bone sm:text-4xl">
          {prompts[current].title}
        </h3>
        <p id={`${current}-hint`} className="mt-3 text-sm text-mist-400">
          {prompts[current].hint}
        </p>

        <div className="mt-8">
          {current === "name" && (
            <TextField
              field="name"
              value={values.name}
              error={touched.name ? errors.name : undefined}
              onChange={setValue}
              onBlur={handleBlur}
              autoComplete="name"
              placeholder="Jane"
            />
          )}
          {current === "email" && (
            <TextField
              field="email"
              type="email"
              inputMode="email"
              value={values.email}
              error={touched.email ? errors.email : undefined}
              onChange={setValue}
              onBlur={handleBlur}
              autoComplete="email"
              placeholder="jane@yourbusiness.co.uk"
            />
          )}
          {current === "businessType" && (
            <div>
              <div
                id="businessType-group"
                role="radiogroup"
                aria-label={labels.businessType}
                aria-describedby={touched.businessType && errors.businessType ? "businessType-error" : "businessType-hint"}
                tabIndex={-1}
                className="grid gap-2 sm:grid-cols-2"
              >
                {businessTypes.map((type) => {
                  const selected = values.businessType === type;
                  return (
                    <label
                      key={type}
                      className={cn(
                        "group flex min-h-14 cursor-pointer items-center justify-between gap-3 border px-4 py-3 text-[0.9375rem] transition-colors duration-300",
                        selected ? "border-accent bg-accent/10 text-bone" : "border-line text-mist-300 hover:border-line-strong hover:text-bone",
                      )}
                    >
                      <input
                        type="radio"
                        name="businessType"
                        value={type}
                        checked={selected}
                        onChange={() => {
                          setValue("businessType", type);
                          setErrors((previous) => ({ ...previous, businessType: undefined }));
                          window.setTimeout(() => goTo(3), 280);
                        }}
                        className="sr-only"
                      />
                      {type}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-3 shrink-0 border transition-colors",
                          selected ? "border-accent bg-accent" : "border-line-strong",
                        )}
                      />
                    </label>
                  );
                })}
              </div>
              <FieldError id="businessType-error" message={touched.businessType ? errors.businessType : undefined} />
            </div>
          )}
          {current === "message" && (
            <div>
              <label htmlFor="message" className="sr-only">
                {labels.message}
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={values.message}
                onChange={(event) => setValue("message", event.target.value)}
                aria-invalid={touched.message && !!errors.message}
                aria-describedby={cn("message-hint", touched.message && errors.message ? "message-error" : "").trim()}
                placeholder="We’re a family-run café in Whitby. No website at the moment, just a Facebook page — we need somewhere to put the menu and take bookings."
                className={cn(fieldClasses, "resize-y", touched.message && errors.message ? errorFieldClasses : "border-line")}
              />
              <FieldError id="message-error" message={touched.message ? errors.message : undefined} />
            </div>
          )}
        </div>
      </div>

      {/* Honeypot. Off-screen rather than display:none, which some bots skip.
          Never announced, never tabbable, never autofilled. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company (leave blank)</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="mt-6 text-sm text-red-300">
          {errorMessage} You can also ring me on {site.phoneDisplay}.
        </p>
      )}

      <div className="mt-10 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-5">
        {step < steps.length - 1 ? (
          <Button type="submit" size="lg" icon="arrowRight" className="w-full shrink-0 sm:w-auto">
            Next
          </Button>
        ) : (
          <Button
            type="submit"
            size="lg"
            disabled={status === "sending"}
            icon={status === "sending" ? undefined : "arrowRight"}
            className="w-full shrink-0 whitespace-nowrap sm:w-auto"
          >
            {status === "sending" ? "Sending…" : "Send enquiry"}
          </Button>
        )}
        <p className="min-w-0 text-xs leading-relaxed text-mist-400 sm:flex-1">
          {step < steps.length - 1
            ? "Press Enter to carry on."
            : "I’ll only use these details to reply to you. No lists, no sharing."}
        </p>
      </div>
    </form>
  );
}

/* ---------------------------------------------------------------- pieces -- */

const fieldClasses =
  "w-full min-h-12 border bg-ink-2/60 px-4 py-3 text-base text-bone " +
  "placeholder:text-mist-300/60 transition-colors duration-200 " +
  "focus:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const errorFieldClasses = "border-red-400/70";


function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex gap-2 text-sm text-red-300">
      <Icon name="close" className="mt-0.5 size-3.5 shrink-0" />
      {message}
    </p>
  );
}

function TextField({
  field,
  value,
  error,
  onChange,
  onBlur,
  type = "text",
  ...props
}: {
  field: Field;
  value: string;
  error?: string;
  onChange: (field: Field, value: string) => void;
  onBlur: (field: Field) => void;
  type?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "onBlur" | "value" | "type">) {
  return (
    <div>
      {/* The question above says what to type, so the label is for screen
          readers only rather than repeating it on screen. */}
      <label htmlFor={field} className="sr-only">
        {labels[field]} (required)
      </label>
      <input
        id={field}
        name={field}
        type={type}
        required
        value={value}
        onChange={(event) => onChange(field, event.target.value)}
        onBlur={() => onBlur(field)}
        aria-invalid={!!error}
        aria-describedby={error ? `${field}-error ${field}-hint` : `${field}-hint`}
        className={cn(
          fieldClasses,
          "min-h-14 text-lg",
          error ? errorFieldClasses : "border-line",
        )}
        {...props}
      />
      <FieldError id={`${field}-error`} message={error} />
    </div>
  );
}
