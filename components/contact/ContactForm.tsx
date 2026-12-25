"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CircleAlert, CircleCheck, Loader2 } from "lucide-react";
import { SelectField, TextAreaField, TextField } from "@/components/contact/FormField";
import { Button } from "@/components/ui/Button";
import { contactSchema, type ContactApiResponse, type ContactFieldName } from "@/lib/contact-schema";
import { serviceOptions } from "@/lib/services";
import { site } from "@/lib/site";

type FormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  website: string;
};

type Errors = Partial<Record<ContactFieldName, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  budget: "",
  message: "",
  website: "",
};

const budgetOptions = [
  "Not sure yet",
  "Under ₹50,000",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000 – ₹5,00,000",
  "₹5,00,000+",
  "Ongoing retainer",
];

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<{ message: string; reference?: string }>({
    message: "",
  });

  const update = useCallback((field: keyof FormState) => {
    return (value: string) => {
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => {
        if (!current[field as ContactFieldName]) return current;
        const next = { ...current };
        delete next[field as ContactFieldName];
        return next;
      });
    };
  }, []);

  const validate = useCallback(() => {
    const result = contactSchema.safeParse(values);
    if (result.success) {
      setErrors({});
      return true;
    }

    const fieldErrors: Errors = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0] as ContactFieldName | undefined;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    setErrors(fieldErrors);

    const firstKey = Object.keys(fieldErrors)[0];
    if (firstKey) {
      document.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
    }
    return false;
  }, [values]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;
    if (!validate()) {
      setStatus("error");
      setFeedback({ message: "Please check the highlighted fields and try again." });
      return;
    }

    setStatus("submitting");
    setFeedback({ message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as ContactApiResponse;

      if (!response.ok || !data.ok) {
        if (!data.ok && data.errors) {
          const fieldErrors: Errors = {};
          for (const [key, messages] of Object.entries(data.errors)) {
            if (messages?.[0]) fieldErrors[key as ContactFieldName] = messages[0];
          }
          setErrors(fieldErrors);
        }
        setStatus("error");
        setFeedback({
          message: data.ok ? "Something went wrong. Please try again." : data.message,
        });
        return;
      }

      setStatus("success");
      setFeedback({ message: data.message, reference: data.reference });
      setValues(initialState);
    } catch {
      setStatus("error");
      setFeedback({
        message: `We could not send that just now. Please email ${site.email} directly.`,
      });
    }
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex min-h-[26rem] flex-col justify-between gap-8 border border-lime/30 bg-lime/[0.04] p-8 md:p-10"
            role="status"
            aria-live="polite"
          >
            <div>
              <span className="flex size-12 items-center justify-center rounded-full bg-lime text-ink">
                <CircleCheck className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-7 font-display text-3xl uppercase leading-none tracking-tight text-white md:text-4xl">
                Message received.
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-fog">
                {feedback.message ||
                  "Thanks for the detail — we will read it properly and reply within 1–2 business days."}
              </p>
              {feedback.reference ? (
                <p className="mt-5 inline-flex items-center gap-2 border border-white/12 px-3 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-white/60">
                  Reference
                  <span className="tabular-nums text-lime">{feedback.reference}</span>
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Button variant="secondary" onClick={() => setStatus("idle")}>
                Send another brief
              </Button>
              <a
                href={`mailto:${site.email}`}
                className="link-line inline-flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white/70 hover:text-lime"
              >
                {site.email}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        ) : (
          <form
            key="form"
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-8"
            aria-describedby={status === "error" ? "form-feedback" : undefined}
          >
            <div className="grid gap-8 sm:grid-cols-2">
              <TextField
                label="Your name"
                name="name"
                required
                value={values.name}
                onChange={update("name")}
                error={errors.name}
                autoComplete="name"
                placeholder="Aarav Sharma"
              />
              <TextField
                label="Email"
                name="email"
                type="email"
                inputMode="email"
                required
                value={values.email}
                onChange={update("email")}
                error={errors.email}
                autoComplete="email"
                placeholder="you@company.com"
              />
              <TextField
                label="Phone"
                name="phone"
                type="tel"
                inputMode="tel"
                value={values.phone}
                onChange={update("phone")}
                error={errors.phone}
                autoComplete="tel"
                placeholder="+91 98765 43210"
              />
              <TextField
                label="Company"
                name="company"
                value={values.company}
                onChange={update("company")}
                error={errors.company}
                autoComplete="organization"
                placeholder="Company or brand"
              />
              <SelectField
                label="Service interested in"
                name="service"
                required
                value={values.service}
                onChange={update("service")}
                error={errors.service}
                options={serviceOptions}
                placeholder="Choose a service"
              />
              <SelectField
                label="Budget range"
                name="budget"
                value={values.budget}
                onChange={update("budget")}
                error={errors.budget}
                options={budgetOptions}
                placeholder="Prefer not to say"
              />
            </div>

            <TextAreaField
              label="Project description"
              name="message"
              required
              value={values.message}
              onChange={update("message")}
              error={errors.message}
              maxLength={4000}
              placeholder="What are you building, who is it for, and what does success look like?"
            />

            {/* Honeypot — hidden from humans, irresistible to bots */}
            <div className="absolute -left-[9999px] top-0" aria-hidden="true">
              <label htmlFor="company-website">Website</label>
              <input
                id="company-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(event) => update("website")(event.target.value)}
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-1">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                icon={status === "submitting" ? "none" : "arrow-up-right"}
                disabled={status === "submitting"}
              >
                <span className="flex items-center gap-2">
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                      Sending
                    </>
                  ) : (
                    "Send the brief"
                  )}
                </span>
              </Button>

              <p className="text-[0.6rem] leading-relaxed text-ash">
                By sending this you agree to be contacted about your enquiry. No lists, no spam.
              </p>
            </div>

            <div aria-live="polite" className="min-h-0">
              {status === "error" && feedback.message ? (
                <p
                  id="form-feedback"
                  className="flex items-center gap-2 border border-red-400/30 bg-red-400/[0.06] px-3 py-2 text-[0.7rem] text-red-300"
                >
                  <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
                  {feedback.message}
                </p>
              ) : null}
            </div>
          </form>
        )}
      </AnimatePresence>
    </div>
  );
}
