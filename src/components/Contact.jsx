import { useEffect, useId, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

// Replace this placeholder with your actual Web3Forms Access Key from https://web3forms.com/
const WEB3FORMS_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter a message.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export default function Contact() {
  const { contact, profile } = portfolioData;
  const formId = useId();
  const nameId = `${formId}-name`;
  const emailId = `${formId}-email`;
  const messageId = `${formId}-message`;

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const focusRing =
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2557] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-[#60A5FA] dark:focus-visible:ring-offset-[#09090B]';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    if (WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
      setStatus({
        type: 'error',
        message:
          'Contact form is not configured yet. Add your WEB3FORMS_ACCESS_KEY in src/components/Contact.jsx or email me directly.',
      });
      return;
    }

    setStatus({ type: 'submitting', message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio inquiry from ${formData.name.trim()}`,
          from_name: formData.name.trim(),
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setFormData(INITIAL_FORM);
        setErrors({});
        setStatus({
          type: 'success',
          message: 'Thank you for reaching out. Your message has been sent.',
        });
      } else {
        setStatus({
          type: 'error',
          message:
            result.message || 'Unable to send your message right now. Please try emailing directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while sending your message. Please try emailing directly.',
      });
    }
  };

  const isPlaceholderUrl = (url) => !url || url.startsWith('[REPLACE_WITH_');

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F8FAFC] py-20 dark:bg-[#09090B]"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0F2557] dark:text-[#60A5FA]">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-3xl"
          >
            {contact.heading}
          </h2>
          <p className="mt-3 text-base text-[#475569] dark:text-[#94A3B8]">
            {contact.description}
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-lg border border-[#E2E8F0] bg-white p-6 transition-colors duration-200 hover:border-[#0F2557]/40 dark:border-[#1E293B] dark:bg-[#111318] dark:hover:border-[#60A5FA]/40">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#475569] dark:text-[#94A3B8]">
                Direct Channels
              </h3>

              <ul className="mt-5 space-y-4">
                <li className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${contact.email}`}
                    className={`group flex min-w-0 items-center gap-3 rounded-sm text-sm text-[#0A0A0A] transition-colors hover:text-[#0F2557] dark:text-white dark:hover:text-[#60A5FA] ${focusRing}`}
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#475569] transition-colors group-hover:text-[#0F2557] dark:text-[#94A3B8] dark:group-hover:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <span className="block font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                        Email
                      </span>
                      <span className="block truncate font-medium">{contact.email}</span>
                    </div>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? 'Email address copied' : 'Copy email address'}
                    className={`inline-flex shrink-0 items-center gap-1 rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                      copied
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#0F2557]/60 hover:text-[#0F2557] dark:border-[#1E293B] dark:bg-[#09090B] dark:text-[#94A3B8] dark:hover:border-[#60A5FA]/60 dark:hover:text-[#60A5FA]'
                    } ${focusRing}`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </li>

                <li>
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center gap-3 rounded-sm text-sm text-[#0A0A0A] transition-colors hover:text-[#0F2557] dark:text-white dark:hover:text-[#60A5FA] ${focusRing}`}
                  >
                    <Github
                      className="h-4 w-4 shrink-0 text-[#475569] transition-colors group-hover:text-[#0F2557] dark:text-[#94A3B8] dark:group-hover:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                        GitHub
                      </span>
                      <span className="font-medium">github.com/Dattijo12</span>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href={isPlaceholderUrl(contact.linkedinUrl) ? '#contact' : contact.linkedinUrl}
                    target={isPlaceholderUrl(contact.linkedinUrl) ? undefined : '_blank'}
                    rel={isPlaceholderUrl(contact.linkedinUrl) ? undefined : 'noopener noreferrer'}
                    className={`group flex items-center gap-3 rounded-sm text-sm text-[#0A0A0A] transition-colors hover:text-[#0F2557] dark:text-white dark:hover:text-[#60A5FA] ${focusRing}`}
                  >
                    <Linkedin
                      className="h-4 w-4 shrink-0 text-[#475569] transition-colors group-hover:text-[#0F2557] dark:text-[#94A3B8] dark:group-hover:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                        LinkedIn
                      </span>
                      <span className="font-medium">
                        {isPlaceholderUrl(contact.linkedinUrl)
                          ? 'LinkedIn Profile'
                          : 'Connect on LinkedIn'}
                      </span>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href={isPlaceholderUrl(contact.whatsappUrl) ? '#contact' : contact.whatsappUrl}
                    target={isPlaceholderUrl(contact.whatsappUrl) ? undefined : '_blank'}
                    rel={isPlaceholderUrl(contact.whatsappUrl) ? undefined : 'noopener noreferrer'}
                    className={`group flex items-center gap-3 rounded-sm text-sm text-[#0A0A0A] transition-colors hover:text-[#0F2557] dark:text-white dark:hover:text-[#60A5FA] ${focusRing}`}
                  >
                    <MessageSquare
                      className="h-4 w-4 shrink-0 text-[#475569] transition-colors group-hover:text-[#0F2557] dark:text-[#94A3B8] dark:group-hover:text-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                        WhatsApp
                      </span>
                      <span className="font-medium">
                        {isPlaceholderUrl(contact.whatsappUrl)
                          ? 'WhatsApp Direct'
                          : 'Message on WhatsApp'}
                      </span>
                    </div>
                  </a>
                </li>
              </ul>

              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>

              <div className="mt-6 border-t border-[#E2E8F0] pt-5 dark:border-[#1E293B]">
                <a
                  href={profile.cvPath}
                  download={profile.cvFilename}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:border-[#0F2557]/60 hover:text-[#0F2557] dark:border-[#1E293B] dark:bg-[#09090B] dark:text-white dark:hover:border-[#60A5FA]/60 dark:hover:text-[#60A5FA] ${focusRing}`}
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Accessible Contact Form with Custom Inline Validation */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-lg border border-[#E2E8F0] bg-white p-6 transition-colors duration-200 hover:border-[#0F2557]/40 dark:border-[#1E293B] dark:bg-[#111318] dark:hover:border-[#60A5FA]/40 sm:p-8"
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor={nameId}
                    className="block text-sm font-medium text-[#0A0A0A] dark:text-white"
                  >
                    Name
                  </label>
                  <input
                    id={nameId}
                    name="name"
                    type="text"
                    autoComplete="name"
                    aria-required="true"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? `${nameId}-error` : undefined}
                    placeholder="Your full name"
                    className={`mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0A0A0A] transition-colors placeholder:text-[#94A3B8] hover:border-[#CBD5E1] dark:bg-[#09090B] dark:text-white dark:placeholder:text-[#64748B] dark:hover:border-[#334155] ${
                      errors.name
                        ? 'border-red-500/80 dark:border-red-400/80'
                        : 'border-[#E2E8F0] dark:border-[#1E293B]'
                    } ${focusRing}`}
                  />
                  {errors.name && (
                    <p
                      id={`${nameId}-error`}
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={emailId}
                    className="block text-sm font-medium text-[#0A0A0A] dark:text-white"
                  >
                    Email
                  </label>
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    autoComplete="email"
                    aria-required="true"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? `${emailId}-error` : undefined}
                    placeholder="you@example.com"
                    className={`mt-1.5 block w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0A0A0A] transition-colors placeholder:text-[#94A3B8] hover:border-[#CBD5E1] dark:bg-[#09090B] dark:text-white dark:placeholder:text-[#64748B] dark:hover:border-[#334155] ${
                      errors.email
                        ? 'border-red-500/80 dark:border-red-400/80'
                        : 'border-[#E2E8F0] dark:border-[#1E293B]'
                    } ${focusRing}`}
                  />
                  {errors.email && (
                    <p
                      id={`${emailId}-error`}
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={messageId}
                    className="block text-sm font-medium text-[#0A0A0A] dark:text-white"
                  >
                    Message
                  </label>
                  <textarea
                    id={messageId}
                    name="message"
                    rows={5}
                    aria-required="true"
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? `${messageId}-error` : undefined}
                    placeholder="Tell me about your project or inquiry..."
                    className={`mt-1.5 block w-full resize-y rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0A0A0A] transition-colors placeholder:text-[#94A3B8] hover:border-[#CBD5E1] dark:bg-[#09090B] dark:text-white dark:placeholder:text-[#64748B] dark:hover:border-[#334155] ${
                      errors.message
                        ? 'border-red-500/80 dark:border-red-400/80'
                        : 'border-[#E2E8F0] dark:border-[#1E293B]'
                    } ${focusRing}`}
                  />
                  {errors.message && (
                    <p
                      id={`${messageId}-error`}
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {status.message && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className={`flex items-start gap-2.5 rounded-md border px-3.5 py-3 text-sm ${
                      status.type === 'success'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200'
                        : 'border-red-200 bg-red-50 text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200'
                    }`}
                  >
                    {status.type === 'success' && (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{status.message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status.type === 'submitting'}
                  className={`inline-flex items-center justify-center gap-2 rounded-md bg-[#0F2557] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E3A8A] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 dark:bg-[#1E3A8A] dark:hover:bg-[#1D4ED8] ${focusRing}`}
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{status.type === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
