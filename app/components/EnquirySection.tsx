"use client";

import { FormEvent, useCallback, useState } from "react";
import { FiSend } from "react-icons/fi";
import { SITE_CONFIG } from "@/config/site.config";
import "./EnquirySection.css";

type FormState = {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  website: string;
};

type FormErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

const emptyForm: FormState = {
  name: "",
  email: "",
  company: "",
  subject: "",
  message: "",
  website: "",
};

function validateForm(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (form.name.trim().length < 2) {
    errors.name = "Please enter at least 2 characters for your name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (form.subject.trim().length < 2) {
    errors.subject = "Please enter a brief subject.";
  }
  if (form.message.trim().length < 10) {
    errors.message = "Please write at least 10 characters in your message.";
  }
  return errors;
}

export default function EnquirySection() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitLoading, setSubmitLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(
    null,
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({ type: "err", text: "Please fix the highlighted fields above." });
      return;
    }

    setErrors({});
    setSubmitLoading(true);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Submission failed.");
      }

      setStatus({ type: "ok", text: data.message ?? "Message sent." });
      setForm(emptyForm);
    } catch (err: unknown) {
      setStatus({
        type: "err",
        text: err instanceof Error ? err.message : "Could not send your message.",
      });
    } finally {
      setSubmitLoading(false);
    }
  };

  const updateField = useCallback(
    (key: keyof FormState) =>
      (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const val = e.target.value;
        setForm((f) => ({ ...f, [key]: val }));
        if (key === "name" || key === "email" || key === "subject" || key === "message") {
          setErrors((prev) => {
            if (!prev[key]) return prev;
            const next = { ...prev };
            delete next[key];
            return next;
          });
        }
      },
    [],
  );

  return (
    <div className="enquiry-wrap">
      <div className="enquiry-header">
        <p className="text-xs sm:text-sm font-mono tracking-[0.2em] text-white/60 uppercase mb-2">
          {SITE_CONFIG.contact.enquiryEyebrow}
        </p>
        <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {SITE_CONFIG.contact.enquiryHeading}
        </h3>
        <p className="text-white/65 text-sm sm:text-base mt-2 max-w-lg mx-auto">
          {SITE_CONFIG.contact.enquirySubtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="enquiry-panel enquiry-form">
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
        >
          <label htmlFor="enquiry-website">
            Website
            <input
              id="enquiry-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={updateField("website")}
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="enquiry-name" className="enquiry-label">
              Name <span className="text-white/60" aria-hidden="true">*</span>
            </label>
            <input
              id="enquiry-name"
              type="text"
              name="name"
              required
              minLength={2}
              maxLength={120}
              value={form.name}
              onChange={updateField("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "enquiry-name-err" : undefined}
              className="enquiry-input"
              placeholder="Your name"
            />
            {errors.name ? (
              <p id="enquiry-name-err" className="text-xs font-mono text-rose-300">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="enquiry-email" className="enquiry-label">
              Email <span className="text-white/60" aria-hidden="true">*</span>
            </label>
            <input
              id="enquiry-email"
              type="email"
              name="email"
              required
              maxLength={254}
              value={form.email}
              onChange={updateField("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "enquiry-email-err" : undefined}
              className="enquiry-input"
              placeholder="you@email.com"
            />
            {errors.email ? (
              <p id="enquiry-email-err" className="text-xs font-mono text-rose-300">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="enquiry-company" className="enquiry-label">
            Company / Organization
          </label>
          <input
            id="enquiry-company"
            type="text"
            name="company"
            maxLength={120}
            value={form.company}
            onChange={updateField("company")}
            className="enquiry-input"
            placeholder="Optional"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="enquiry-subject" className="enquiry-label">
            Subject <span className="text-white/60" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-subject"
            type="text"
            name="subject"
            required
            minLength={2}
            maxLength={200}
            value={form.subject}
            onChange={updateField("subject")}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "enquiry-subject-err" : undefined}
            className="enquiry-input"
            placeholder="Project, role, or collaboration"
          />
          {errors.subject ? (
            <p id="enquiry-subject-err" className="text-xs font-mono text-rose-300">
              {errors.subject}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="enquiry-message" className="enquiry-label">
            Message <span className="text-white/60" aria-hidden="true">*</span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            required
            minLength={10}
            maxLength={4000}
            rows={5}
            value={form.message}
            onChange={updateField("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "enquiry-message-err" : undefined}
            className="enquiry-input enquiry-textarea"
            placeholder="Tell me about your idea, timeline, and goals…"
          />
          {errors.message ? (
            <p id="enquiry-message-err" className="text-xs font-mono text-rose-300">
              {errors.message}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={submitLoading}
          className="enquiry-btn enquiry-btn--primary w-full sm:w-auto"
        >
          <FiSend aria-hidden="true" />
          {submitLoading ? "Sending…" : "Send message"}
        </button>
      </form>

      {status ? (
        <p
          role={status.type === "err" ? "alert" : "status"}
          aria-live="polite"
          className={`enquiry-status ${status.type === "ok" ? "enquiry-status--ok" : "enquiry-status--err"}`}
        >
          {status.text}
        </p>
      ) : null}
    </div>
  );
}
