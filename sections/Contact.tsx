"use client";

import { useState } from "react";
import { AlertCircle, Check, CheckCircle2, Download, Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { contactTopics, site } from "@/data/portfolio";
import { validateContact, type ContactErrors, type ContactPayload } from "@/lib/validation";

type Status = "idle" | "sending" | "success" | "error";

const empty: ContactPayload = { name: "", email: "", subject: "", message: "" };

function mailtoHref(v: ContactPayload) {
  const body = `${v.message}\n\n— ${v.name} (${v.email})`;
  return `mailto:${site.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  const [values, setValues] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [fallback, setFallback] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const onChange =
    (key: keyof ContactPayload) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    setFeedback("");
    setFallback(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: honeypot }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fallback?: boolean;
        fields?: ContactErrors;
      };
      if (res.ok && data.ok) {
        setStatus("success");
        setFeedback("Thanks! Your message was sent. I'll get back to you soon.");
        setValues(empty);
        return;
      }
      if (data.fields) setErrors(data.fields);
      setFallback(Boolean(data.fallback));
      setStatus("error");
      setFeedback(
        data.fallback
          ? "The contact service isn't available right now. You can send this message from your email app instead."
          : (data.error ?? "Something went wrong. Please try again."),
      );
    } catch {
      setStatus("error");
      setFallback(true);
      setFeedback("Couldn't reach the server. You can send this message from your email app instead.");
    }
  }

  const fieldError = (k: keyof ContactPayload) =>
    errors[k] ? (
      <p id={`${k}-error`} role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
        {errors[k]}
      </p>
    ) : null;

  const aria = (k: keyof ContactPayload) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  const details = [
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
    ...(site.linkedin ? [{ icon: Linkedin, label: "LinkedIn", value: "LinkedIn profile", href: site.linkedin }] : []),
    ...(site.github ? [{ icon: Github, label: "GitHub", value: "GitHub profile", href: site.github }] : []),
    ...(site.location ? [{ icon: MapPin, label: "Location", value: site.location, href: "" }] : []),
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="contact-title"
          title="Let's work together"
          description="Have a project, a role or a question? Send a message and I'll respond as soon as I can."
        />

        <Reveal>
          <div className="card split lg:grid-cols-[1fr_1.5fr]">
            <div className="flex flex-col gap-8">
              <ul className="space-y-1">
                {details.map(({ icon: Icon, label, value, href }) => {
                  const content = (
                    <>
                      <span className="icon-tile">
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm text-muted">{label}</span>
                        <span className="block break-words font-medium">{value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="-mx-3 flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-raised"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4 py-3">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="border-t border-line pt-7">
                <h3 className="font-semibold">What I can help with</h3>
                <ul className="mt-4 space-y-3 text-[0.9375rem] text-muted">
                  {contactTopics.map((t) => (
                    <li key={t} className="flex gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={site.resumePath}
                download={site.resumeFileName}
                className="btn-ghost w-full sm:w-auto sm:self-start lg:mt-auto"
              >
                <Download className="h-4 w-4" aria-hidden /> Download Resume
              </a>
            </div>

            <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Contact form">
              {/* Honeypot field — hidden from people and assistive tech */}
              <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
                <label>
                  Website
                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                    Name
                  </label>
                  <input id="name" name="name" autoComplete="name" className="input" placeholder="Your name"
                    value={values.name} onChange={onChange("name")} {...aria("name")} />
                  {fieldError("name")}
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                    Email
                  </label>
                  <input id="email" name="email" type="email" autoComplete="email" className="input" placeholder="you@example.com"
                    value={values.email} onChange={onChange("email")} {...aria("email")} />
                  {fieldError("email")}
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="mb-1.5 block text-sm font-medium">
                  Subject
                </label>
                <input id="subject" name="subject" className="input" placeholder="What's this about?"
                  value={values.subject} onChange={onChange("subject")} {...aria("subject")} />
                {fieldError("subject")}
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                  Message
                </label>
                <textarea id="message" name="message" rows={6} className="input resize-y" placeholder="Tell me a bit about your project or opportunity..."
                  value={values.message} onChange={onChange("message")} {...aria("message")} />
                {fieldError("message")}
              </div>

              <div aria-live="polite">
                {status === "success" && (
                  <p className="flex items-start gap-2 rounded-lg bg-emerald-500/10 p-3 text-sm text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {feedback}
                  </p>
                )}
                {status === "error" && (
                  <div className="rounded-lg bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400">
                    <p className="flex items-start gap-2">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {feedback}
                    </p>
                    {fallback && Object.keys(validateContact(values)).length === 0 ? (
                      <a href={mailtoHref(values)} className="mt-2 inline-block font-semibold underline underline-offset-2">
                        Open in my email app
                      </a>
                    ) : null}
                  </div>
                )}
              </div>

              <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto">
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending...
                  </>
                ) : (
                  <>
                    Send message <Send className="h-4 w-4" aria-hidden />
                  </>
                )}
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
