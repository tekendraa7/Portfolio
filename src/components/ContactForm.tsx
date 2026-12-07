"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates the message, then opens the visitor's email app with it filled in.
 * No server or third-party form service needed, so nothing to configure on Vercel.
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Enter your name.";
    if (!emailPattern.test(email)) next.email = "Enter an email address like name@example.com.";
    if (message.length < 10) next.message = "Write at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const body = `${message}\n\n— ${name} (${email})`;
    const href = `mailto:${site.email}?subject=${encodeURIComponent(subject || `Hello from ${name}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setOpened(true);
  }

  const describedBy = (field: keyof Errors) => (errors[field] ? `${field}-error` : undefined);

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form__row">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={describedBy("name")} />
          {errors.name && <p id="name-error" className="field__error">{errors.name}</p>}
        </div>
        <div className="field">
          <label htmlFor="email">Your email</label>
          <input id="email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={describedBy("email")} />
          {errors.email && <p id="email-error" className="field__error">{errors.email}</p>}
        </div>
      </div>
      <div className="field">
        <label htmlFor="subject">Subject (optional)</label>
        <input id="subject" name="subject" />
      </div>
      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" aria-invalid={!!errors.message} aria-describedby={describedBy("message")} />
        {errors.message && <p id="message-error" className="field__error">{errors.message}</p>}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16 }}>
        <button type="submit" className="btn btn--primary">
          Write email
        </button>
        <p className="form__note" role="status">
          {opened
            ? `Your email app should now be open. If it isn't, write to ${site.email}.`
            : "Opens your email app with the message filled in."}
        </p>
      </div>
    </form>
  );
}
