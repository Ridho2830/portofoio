'use client';

import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckDotIcon,
  CopyIcon
} from '@/components/Icons';
import { HeadingReveal, RenderSegments } from '@/components/Motion';
import { SectionLabel } from '@/components/SectionLabel';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { useState, type FormEvent } from 'react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FinalCta() {
  const { contact, site, footer } = PORTFOLIO_CONTENT;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [draftOpened, setDraftOpened] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Enter your name.';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (message.trim().length < 12) {
      nextErrors.message = 'Add a short note (at least 12 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setDraftOpened(false);
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Hi Rafly,\n\n${message.trim()}\n\n—\n${name.trim()}\n${email.trim()}`
    );

    setDraftOpened(true);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyFormatted = async () => {
    const formatted = `To: ${site.email}\nFrom: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line py-20 md:py-32"
    >
      <div className="studio-container">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contact & Channels (5 cols) */}
          <div className="lg:col-span-5">
            <SectionLabel text={contact.label} />

            <HeadingReveal className="mt-4">
              <h2
                id="contact-heading"
                className="font-display text-[clamp(2rem,4.2vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.025em] text-primary"
              >
                <RenderSegments segments={contact.heading} />
              </h2>
            </HeadingReveal>

            <p className="mt-5 text-base leading-[1.65] text-muted">
              {contact.subheading}
            </p>

            <div className="mt-8 space-y-6">
              <div className="rounded-[10px] border border-line border-t-2 border-t-accent-2 bg-surface p-5 surface-card-shadow">
                <p className="font-mono text-[11px] text-muted">DIRECT_EMAIL</p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-1.5 block font-mono text-xl font-medium text-primary transition-colors hover:text-accent sm:text-2xl"
                >
                  {site.email}
                </a>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 text-xs font-medium text-primary transition-colors hover:border-line-strong"
                  >
                    {copiedEmail ? (
                      <>
                        <CheckDotIcon className="h-3.5 w-3.5 text-accent" />
                        <span>Copied to clipboard</span>
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5 text-accent" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>

                  <span className="text-xs text-muted">{site.location}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-1">
                {footer.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-primary"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRightIcon className="h-3.5 w-3.5 text-accent" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Clean Validated Message Composer (7 cols) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[12px] border border-line bg-surface p-6 surface-card-shadow sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-xs font-medium text-muted"
                  >
                    Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name)
                        setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Alex Morgan"
                    className="mt-2 w-full rounded-[8px] border border-line bg-bg px-4 py-3 text-sm text-primary transition-colors placeholder:text-muted/45 focus:border-accent focus:outline-hidden"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-accent">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="block text-xs font-medium text-muted"
                  >
                    Email
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email)
                        setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="alex@company.com"
                    className="mt-2 w-full rounded-[8px] border border-line bg-bg px-4 py-3 text-sm text-primary transition-colors placeholder:text-muted/45 focus:border-accent focus:outline-hidden"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-accent">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="inquiry-message"
                  className="block text-xs font-medium text-muted"
                >
                  Project or role details
                </label>
                <textarea
                  id="inquiry-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message)
                      setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Share context about your team, timeline, or technical challenge..."
                  className="mt-2 w-full resize-y rounded-[8px] border border-line bg-bg px-4 py-3 text-sm leading-relaxed text-primary transition-colors placeholder:text-muted/45 focus:border-accent focus:outline-hidden"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-accent">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full border border-accent bg-accent px-7 py-3.5 text-sm font-medium text-accent-fg transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-primary-fg"
                >
                  <span>Prepare email draft</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>

                <span className="text-xs text-muted">
                  Opens your default email client
                </span>
              </div>

              {draftOpened && (
                <div
                  role="status"
                  className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[8px] border border-line bg-bg px-4 py-3 text-xs text-muted"
                >
                  <span>
                    Draft addressed to{' '}
                    <strong className="text-primary">{site.email}</strong>.
                    Using browser webmail?
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyFormatted}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-accent hover:underline"
                  >
                    <CopyIcon className="h-3.5 w-3.5" />
                    <span>
                      {copiedDraft ? 'Message copied' : 'Copy formatted message'}
                    </span>
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
