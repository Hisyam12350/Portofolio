"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Copy, Download, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { portfolioData } from "@/data/portfolio";

export function ContactSection() {
  const { lang, t } = useLanguage();
  const { profile, ui } = portfolioData;

  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const statusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (statusTimerRef.current) clearTimeout(statusTimerRef.current);
    };
  }, []);

  const [copyState, setCopyState] = useState<"idle" | "copied" | "fallback">(
    "idle"
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot field
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorDetail, setErrorDetail] = useState("");

  const scheduleCopyReset = (delayMs: number) => {
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => {
      setCopyState("idle");
      copyTimerRef.current = null;
    }, delayMs);
  };

  const handleCopyEmail = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(profile.email)
        .then(() => {
          setCopyState("copied");
          scheduleCopyReset(2000);
        })
        .catch(() => {
          setCopyState("fallback");
          scheduleCopyReset(2500);
        });
    } else {
      setCopyState("fallback");
      scheduleCopyReset(2500);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (statusTimerRef.current) {
      clearTimeout(statusTimerRef.current);
      statusTimerRef.current = null;
    }
    setStatus("submitting");
    setErrorDetail("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, company, lang }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorDetail(data.error || t(ui.sections.formError));
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setCompany("");
      statusTimerRef.current = setTimeout(() => {
        setStatus("idle");
        statusTimerRef.current = null;
      }, 5000);
    } catch {
      setStatus("error");
      setErrorDetail(t(ui.sections.formError));
    }
  };

  return (
    <section
      id="kontak"
      className="py-16 border-t border-outline-variant scroll-mt-24"
    >
      <div className="max-w-3xl mx-auto text-center">
        <p className="font-mono-tech text-xs text-tertiary mb-3">
          {t(ui.sections.contactEyebrow)}
        </p>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-on-surface mb-6">
          {t(ui.sections.contactTitle)}
        </h2>

        {/* Copyable Email Pill */}
        <div className="inline-flex flex-wrap items-center justify-center gap-3 p-2 pl-5 rounded-full bg-surface-container-low border border-outline-variant mb-6">
          <span className="font-mono-tech text-sm sm:text-base text-on-surface">
            {profile.email}
          </span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-on-primary text-xs font-medium hover:bg-on-primary-fixed-variant transition-colors cursor-pointer"
          >
            {copyState === "copied" ? (
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>
              {copyState === "copied"
                ? t(ui.sections.copied)
                : copyState === "fallback"
                  ? t(ui.sections.copyFailed)
                  : t(ui.sections.copyEmail)}
            </span>
          </button>
        </div>

        {/* Social & CV Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10 text-sm">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="font-mono-tech text-xs text-on-surface-variant hover:text-primary underline underline-offset-4 transition-colors"
          >
            GitHub
          </a>
          <span className="text-outline-variant" aria-hidden="true">
            ·
          </span>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="font-mono-tech text-xs text-on-surface-variant hover:text-primary underline underline-offset-4 transition-colors"
          >
            LinkedIn
          </a>
          <span className="text-outline-variant" aria-hidden="true">
            ·
          </span>
          <a
            href={profile.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="font-mono-tech text-xs text-on-surface-variant hover:text-primary underline underline-offset-4 transition-colors"
          >
            WhatsApp
          </a>
          <span className="text-outline-variant" aria-hidden="true">
            ·
          </span>
          <a
            href={profile.cvUrl}
            download={profile.cvFilename}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-low border border-outline-variant text-primary text-xs font-medium hover:bg-surface-container transition-colors"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t(ui.downloadCvPdf)}</span>
          </a>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="text-left p-6 sm:p-8 rounded-xl bg-surface-container-low border border-outline-variant/60 space-y-4"
        >
          {/* Honeypot field hidden from human users */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="company">Company</label>
            <input
              id="company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="nama"
                className="block text-xs font-mono-tech text-on-surface-variant mb-1.5"
              >
                {t(ui.sections.formName)}
              </label>
              <input
                id="nama"
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={120}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t(ui.sections.formNamePlaceholder)}
                className="w-full rounded-xl bg-surface border border-outline-variant px-3.5 py-2.5 text-on-surface text-sm placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-colors"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-mono-tech text-on-surface-variant mb-1.5"
              >
                {t(ui.sections.formEmail)}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={200}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t(ui.sections.formEmailPlaceholder)}
                className="w-full rounded-xl bg-surface border border-outline-variant px-3.5 py-2.5 text-on-surface text-sm placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="pesan"
              className="block text-xs font-mono-tech text-on-surface-variant mb-1.5"
            >
              {t(ui.sections.formMessage)}
            </label>
            <textarea
              id="pesan"
              name="message"
              rows={4}
              required
              minLength={10}
              maxLength={3000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t(ui.sections.formMessagePlaceholder)}
              className="w-full rounded-xl bg-surface border border-outline-variant px-3.5 py-2.5 text-on-surface text-sm placeholder:text-outline focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-colors"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-on-primary text-sm font-medium hover:bg-on-primary-fixed-variant disabled:opacity-60 transition-colors cursor-pointer"
            >
              <span>
                {status === "submitting"
                  ? t(ui.sections.formSending)
                  : t(ui.sections.formSubmit)}
              </span>
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>

            {status === "success" && (
              <p
                role="status"
                className="text-xs font-mono-tech text-primary font-medium"
              >
                {t(ui.sections.formSuccess)}
              </p>
            )}
            {status === "error" && (
              <p
                role="alert"
                className="text-xs font-mono-tech text-error font-medium"
              >
                {errorDetail || t(ui.sections.formError)}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
