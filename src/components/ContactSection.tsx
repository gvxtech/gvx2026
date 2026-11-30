import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Globe,
  Mail,
  Phone,
  Send,
} from 'lucide-react';

import {
  BRAND_IDENTITY,
  DIGITAL_FUTURE_CONTENT,
  PARTNERSHIP_ADVANTAGES,
  SERVICES,
} from '../data/agencyData';

import type { PageId } from '../types/navigation';
import { Breadcrumbs } from './Breadcrumbs';
import { WhatsAppIcon } from './FloatingContactActions';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  prefillSubject?: string | null;
  onClearPrefill?: () => void;
  onNavigate?: (page: PageId) => void;
}

interface FormValues {
  name: string;
  email: string;
  service: string;
  description: string;
  companyWebsite: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  description?: string;
}

// ==========================================
// CONFIGURATION
// ==========================================

// Replace with your actual WhatsApp number.
// Format: Country code + mobile number.
// India example: 91XXXXXXXXXX

const GVX_WHATSAPP_NUMBER = '918138837419';

const MAX_NAME_LEN = 100;
const MAX_EMAIL_LEN = 254;
const MAX_DESC_LEN = 2000;
const MAX_SUBJECT_LEN = 140;

const ALLOWED_SERVICES = new Set<string>([
  ...SERVICES.map((s) => s.title),
  'Full Digital Transformation',
]);

// ==========================================
// INPUT SANITIZATION
// ==========================================

function stripControlChars(
  input: string,
  allowNewlines = false
): string {
  return allowNewlines
    ? input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : input.replace(/[\u0000-\u001F\u007F]/g, '');
}

// ==========================================
// EMAIL VALIDATION
// ==========================================

function isValidEmailAddress(raw: string): boolean {
  if (!raw || raw.length > MAX_EMAIL_LEN) return false;

  const atIdx = raw.indexOf('@');

  if (atIdx <= 0 || atIdx !== raw.lastIndexOf('@')) {
    return false;
  }

  const local = raw.slice(0, atIdx);
  const domain = raw.slice(atIdx + 1);

  if (
    local.length > 64 ||
    domain.length < 3 ||
    domain.length > 253
  ) {
    return false;
  }

  if (!/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)) {
    return false;
  }

  if (
    domain.startsWith('.') ||
    domain.endsWith('.') ||
    !domain.includes('.')
  ) {
    return false;
  }

  return (
    /^[A-Za-z0-9.-]+$/.test(domain) &&
    !domain.includes('..')
  );
}

// ==========================================
// MAIN CONTACT COMPONENT
// ==========================================

export function ContactSection({
  prefillSubject,
  onClearPrefill,
  onNavigate,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    service: 'Website Development',
    description: '',
    companyWebsite: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const safePrefillSubject = prefillSubject
    ? stripControlChars(prefillSubject)
        .trim()
        .slice(0, MAX_SUBJECT_LEN)
    : null;

  // ==========================================
  // PREFILLED SUBJECT
  // ==========================================

  useEffect(() => {
    if (safePrefillSubject) {
      setSubmitted(false);

      setValues((prev) => ({
        ...prev,

        service:
          SERVICES.find((s) =>
            safePrefillSubject
              .toLowerCase()
              .includes(s.title.toLowerCase())
          )?.title ?? prev.service,

        description: prev.description.includes(safePrefillSubject)
          ? prev.description
          : `Interested in discussing: ${safePrefillSubject}.\n\n`.slice(
              0,
              MAX_DESC_LEN
            ),
      }));
    }
  }, [safePrefillSubject]);

  // ==========================================
  // FORM VALIDATION
  // ==========================================

  const validate = (cleanValues: FormValues): FormErrors => {
    const next: FormErrors = {};

    if (
      !cleanValues.name ||
      cleanValues.name.length < 2
    ) {
      next.name =
        'Please enter your full name (2–100 characters).';
    }

    if (!isValidEmailAddress(cleanValues.email)) {
      next.email = 'Please enter a valid email address.';
    }

    if (!ALLOWED_SERVICES.has(cleanValues.service)) {
      next.service = 'Please select a valid service focus.';
    }

    if (
      !cleanValues.description ||
      cleanValues.description.length < 10
    ) {
      next.description =
        'Please share a brief description of your project (at least 10 characters).';
    }

    return next;
  };

  // ==========================================
  // WHATSAPP FORM SUBMISSION
  // ==========================================

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Prevent accidental repeat submissions after opening WhatsApp.
    if (submitted) return;

    // Honeypot protection.
    if (values.companyWebsite.trim().length > 0) {
      return;
    }

    // Sanitize all submitted information.
    const sanitizedValues: FormValues = {
      name: stripControlChars(values.name)
        .trim()
        .slice(0, MAX_NAME_LEN),

      email: stripControlChars(values.email)
        .trim()
        .slice(0, MAX_EMAIL_LEN),

      service: ALLOWED_SERVICES.has(values.service)
        ? values.service
        : 'Website Development',

      description: stripControlChars(
        values.description,
        true
      )
        .trim()
        .slice(0, MAX_DESC_LEN),

      companyWebsite: '',
    };

    // Validate.
    const validationErrors = validate(sanitizedValues);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Validate WhatsApp configuration.
    if (!/^\d{10,15}$/.test(GVX_WHATSAPP_NUMBER)) {
      console.error(
        'GVX TECH WhatsApp number is not configured correctly.'
      );

      setErrors({
        description:
          'WhatsApp contact is temporarily unavailable. Please use our contact details instead.',
      });

      return;
    }

    // Build professional WhatsApp message.
    const whatsappMessage = `
*NEW PROJECT ENQUIRY*
*GVX TECH*
_Beyond Digital. Into the Future._

━━━━━━━━━━━━━━━━━━━━

*CUSTOMER DETAILS*

Name: ${sanitizedValues.name}

Email: ${sanitizedValues.email}

━━━━━━━━━━━━━━━━━━━━

*PROJECT INFORMATION*

Service: ${sanitizedValues.service}

Project Description:

${sanitizedValues.description}

━━━━━━━━━━━━━━━━━━━━

Received through GVX TECH Website.
`;

    const whatsappURL =
      `https://wa.me/${GVX_WHATSAPP_NUMBER}?text=` +
      encodeURIComponent(whatsappMessage);

    // Open WhatsApp.
    const whatsappWindow = window.open(
      whatsappURL,
      '_blank',
      'noopener,noreferrer'
    );

    if (!whatsappWindow) {
      setErrors({
        description:
          'WhatsApp could not be opened. Please allow pop-ups and try again.',
      });

      return;
    }

    // Save form values for confirmation.
    setValues(sanitizedValues);
    setErrors({});
    setSubmitted(true);

    onClearPrefill?.();
  };

  // ==========================================
  // COMPONENT UI
  // ==========================================

  return (
    <section className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-transparent">

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">

        {onNavigate && (
          <Breadcrumbs
            currentPage="contact"
            onNavigate={onNavigate}
          />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* LEFT COLUMN */}

          <div className="lg:col-span-5 stagger-item">

            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#3F4856] dark:text-[#CBD5E1] mb-4">
              Start Your Digital Project
            </p>

            <h1
              className="font-display font-bold tracking-[-0.04em] text-[#090B10] dark:text-white leading-[1.04]"
              style={{
                fontSize: 'clamp(2.4rem, 4.8vw, 4rem)',
                textWrap: 'balance',
              }}
            >
              Ready to Build Something{' '}
              <span className="gvx-gradient-text">
                Better?
              </span>
            </h1>

            <p className="mt-6 text-base text-[#2D3542] dark:text-[#E2E8F0] leading-relaxed max-w-[42ch]">
              {BRAND_IDENTITY.closingCta.description}{' '}
              Share your goals, workflow challenges, or
              timeline and we will prepare a clear next step.
            </p>

            {/* CONTACT INFORMATION */}

            <div className="mt-10 pt-8 border-t border-[#DCE2EC] dark:border-[#242D3F] space-y-4">

              {/* EMAIL */}

              <div className="flex items-center gap-3 text-sm font-medium text-[#090B10] dark:text-white">

                <Mail className="w-4 h-4 text-[#0958D9] dark:text-[#60A5FA] shrink-0" strokeWidth={1.6} />

                <a
                  href={`mailto:${BRAND_IDENTITY.email}`}
                  className="hover:underline break-all"
                >
                  {BRAND_IDENTITY.email}
                </a>

              </div>

              {/* PHONE */}

              <div className="flex items-start gap-3 text-sm font-medium text-[#090B10] dark:text-white">

                <Phone className="w-4 h-4 text-[#0958D9] dark:text-[#60A5FA] shrink-0 mt-0.5" strokeWidth={1.6} />

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">

                  {BRAND_IDENTITY.phones.map((phone, idx) => (
                    <span
                      key={phone.href}
                      className="inline-flex items-center gap-x-3"
                    >

                      <a
                        href={phone.href}
                        className="hover:underline tabular-nums"
                      >
                        {phone.display}
                      </a>

                      {idx < BRAND_IDENTITY.phones.length - 1 && (
                        <span
                          className="text-[#94A3B8] dark:text-[#475569]"
                          aria-hidden="true"
                        >
                          /
                        </span>
                      )}

                    </span>
                  ))}

                </div>

              </div>

              {/* POSITIONING */}

              <div className="flex items-center gap-3 text-sm text-[#3F4856] dark:text-[#CBD5E1]">

                <Globe className="w-4 h-4 text-[#0958D9] dark:text-[#60A5FA] shrink-0" strokeWidth={1.6} />

                <span>{BRAND_IDENTITY.positioning}</span>

              </div>

              {/* CONTACT BUTTONS */}

              <div className="pt-3 flex flex-wrap items-center gap-3">

                <a
                  href={`https://wa.me/${GVX_WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#128C7E] hover:bg-[#075E54] text-white text-xs font-semibold shadow-[0_6px_18px_rgba(18,140,126,0.24)] transition-all duration-150 active:scale-[0.98]"
                >

                  <WhatsAppIcon className="w-4 h-4" />

                  WhatsApp

                </a>

                <a
                  href={BRAND_IDENTITY.phones[1].href}
                  aria-label={`Call GVX TECH at ${BRAND_IDENTITY.phones[1].display}`}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#DCE2EC] dark:border-[#242D3F] bg-white/95 dark:bg-[#0B0E16]/95 text-[#090B10] dark:text-white hover:border-[#1677FF] dark:hover:border-[#60A5FA] hover:text-[#0958D9] dark:hover:text-[#60A5FA] text-xs font-semibold transition-colors active:scale-[0.98]"
                >

                  <Phone
                    className="w-4 h-4 text-[#0958D9] dark:text-[#60A5FA]"
                    strokeWidth={1.8}
                  />

                  Call Now

                </a>

              </div>

            </div>

          </div>

          {/* RIGHT FORM COLUMN */}

          <div className="lg:col-span-7" data-reveal="">

            <div className="rounded-2xl border border-[#DCE2EC] dark:border-[#242D3F] bg-white/92 dark:bg-[#0B0E16]/90 p-7 sm:p-10">

              {submitted ? (

                /* WHATSAPP CONFIRMATION */

                <div className="py-10 text-center flex flex-col items-center">

                  <div className="w-12 h-12 rounded-full bg-[#128C7E]/10 text-[#128C7E] flex items-center justify-center mb-5">

                    <CheckCircle2 className="w-6 h-6" strokeWidth={1.6} />

                  </div>

                  <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#090B10] dark:text-white">

                    Continue in WhatsApp

                  </h2>

                  <p className="mt-2.5 text-sm text-[#3F4856] dark:text-[#CBD5E1] max-w-md leading-relaxed">

                    Your enquiry message has been prepared. Please press{' '}

                    <strong className="text-[#128C7E]">
                      Send
                    </strong>{' '}

                    in WhatsApp to deliver your project enquiry to GVX TECH.

                  </p>

                  <div className="mt-6 flex flex-col sm:flex-row gap-3">

                    <a
                      href={
                        `https://wa.me/${GVX_WHATSAPP_NUMBER}?text=` +
                        encodeURIComponent(
                          `Hello GVX TECH,\n\nI am ${values.name}.\nEmail: ${values.email}\nService: ${values.service}\n\n${values.description}`
                        )
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-3 rounded-lg bg-[#128C7E] hover:bg-[#075E54] text-white text-sm font-semibold transition-colors"
                    >

                      <WhatsAppIcon className="w-4 h-4" />

                      Open WhatsApp Again

                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);

                        setValues({
                          name: '',
                          email: '',
                          service: 'Website Development',
                          description: '',
                          companyWebsite: '',
                        });
                      }}
                      className="min-h-[44px] px-5 py-3 rounded-lg border border-[#DCE2EC] dark:border-[#242D3F] text-[#090B10] dark:text-white text-sm font-semibold hover:border-[#1677FF] transition-colors cursor-pointer"
                    >

                      Send Another Enquiry

                    </button>

                  </div>

                </div>

              ) : (

                /* CONTACT FORM */

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                >

                  {/* PREFILLED SUBJECT */}

                  {safePrefillSubject && (

                    <div className="flex items-center justify-between gap-3 rounded-lg bg-[#F5F7FA] dark:bg-[#141A29] border border-[#DCE2EC] dark:border-[#242D3F] px-4 py-2.5 text-xs text-[#090B10] dark:text-[#F4F6FA]">

                      <span>
                        Topic selected:{' '}
                        <strong>{safePrefillSubject}</strong>
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          onClearPrefill?.();

                          setValues((prev) => ({
                            ...prev,
                            description: '',
                          }));
                        }}
                        className="text-[#3F4856] dark:text-[#CBD5E1] hover:text-[#090B10] dark:hover:text-white cursor-pointer"
                      >
                        Clear
                      </button>

                    </div>

                  )}

                  {/* HONEYPOT */}

                  <div className="sr-only" aria-hidden="true">

                    <label htmlFor="contact-company-website">
                      Company website
                    </label>

                    <input
                      id="contact-company-website"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={values.companyWebsite}
                      onChange={(e) =>
                        setValues((prev) => ({
                          ...prev,
                          companyWebsite: e.target.value,
                        }))
                      }
                    />

                  </div>

                  {/* NAME AND EMAIL */}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                    {/* NAME */}

                    <div>

                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#090B10] dark:text-[#E2E8F0] mb-2"
                      >
                        Name
                      </label>

                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        maxLength={MAX_NAME_LEN}
                        placeholder="Your full name"
                        value={values.name}
                        onChange={(e) => {
                          const nextName = stripControlChars(
                            e.target.value
                          ).slice(0, MAX_NAME_LEN);

                          setValues((prev) => ({
                            ...prev,
                            name: nextName,
                          }));

                          if (errors.name) {
                            setErrors((prev) => ({
                              ...prev,
                              name: undefined,
                            }));
                          }
                        }}
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full min-h-[46px] rounded-lg border px-4 py-3 text-base sm:text-sm text-[#090B10] dark:text-white placeholder:text-[#4B5563]/75 dark:placeholder:text-[#94A3B8]/80 bg-white dark:bg-[#06080D] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/25 transition-colors ${
                          errors.name
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-[#DCE2EC] dark:border-[#242D3F] focus:border-[#1677FF]'
                        }`}
                      />

                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">

                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />

                          <span>{errors.name}</span>

                        </p>
                      )}

                    </div>

                    {/* EMAIL */}

                    <div>

                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#090B10] dark:text-[#E2E8F0] mb-2"
                      >
                        Email
                      </label>

                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoCapitalize="none"
                        autoCorrect="off"
                        autoComplete="email"
                        maxLength={MAX_EMAIL_LEN}
                        placeholder="you@company.com"
                        value={values.email}
                        onChange={(e) => {
                          const nextEmail = stripControlChars(
                            e.target.value
                          ).slice(0, MAX_EMAIL_LEN);

                          setValues((prev) => ({
                            ...prev,
                            email: nextEmail,
                          }));

                          if (errors.email) {
                            setErrors((prev) => ({
                              ...prev,
                              email: undefined,
                            }));
                          }
                        }}
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full min-h-[46px] rounded-lg border px-4 py-3 text-base sm:text-sm text-[#090B10] dark:text-white placeholder:text-[#4B5563]/75 dark:placeholder:text-[#94A3B8]/80 bg-white dark:bg-[#06080D] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/25 transition-colors ${
                          errors.email
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-[#DCE2EC] dark:border-[#242D3F] focus:border-[#1677FF]'
                        }`}
                      />

                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">

                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />

                          <span>{errors.email}</span>

                        </p>
                      )}

                    </div>

                  </div>

                  {/* SERVICE */}

                  <div>

                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold text-[#090B10] dark:text-[#E2E8F0] mb-2"
                    >
                      Project Focus
                    </label>

                    <select
                      id="contact-service"
                      name="service"
                      value={values.service}
                      onChange={(e) => {
                        const nextService = ALLOWED_SERVICES.has(
                          e.target.value
                        )
                          ? e.target.value
                          : 'Website Development';

                        setValues((prev) => ({
                          ...prev,
                          service: nextService,
                        }));

                        if (errors.service) {
                          setErrors((prev) => ({
                            ...prev,
                            service: undefined,
                          }));
                        }
                      }}
                      className="w-full min-h-[46px] rounded-lg border border-[#DCE2EC] dark:border-[#242D3F] px-4 py-3 text-base sm:text-sm text-[#090B10] dark:text-white bg-white dark:bg-[#06080D] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/25 focus:border-[#1677FF] transition-colors"
                    >

                      {SERVICES.map((srv) => (
                        <option
                          key={srv.id}
                          value={srv.title}
                        >
                          {srv.title}
                        </option>
                      ))}

                      <option value="Full Digital Transformation">
                        Full Digital Transformation
                      </option>

                    </select>

                    {errors.service && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">

                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />

                        <span>{errors.service}</span>

                      </p>
                    )}

                  </div>

                  {/* PROJECT DESCRIPTION */}

                  <div>

                    <label
                      htmlFor="contact-description"
                      className="block text-xs font-semibold text-[#090B10] dark:text-[#E2E8F0] mb-2"
                    >
                      Project description
                    </label>

                    <textarea
                      id="contact-description"
                      name="description"
                      rows={4}
                      maxLength={MAX_DESC_LEN}
                      placeholder="Share your goals, key features, or workflow challenges..."
                      value={values.description}
                      onChange={(e) => {
                        const nextDesc = stripControlChars(
                          e.target.value,
                          true
                        ).slice(0, MAX_DESC_LEN);

                        setValues((prev) => ({
                          ...prev,
                          description: nextDesc,
                        }));

                        if (errors.description) {
                          setErrors((prev) => ({
                            ...prev,
                            description: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(errors.description)}
                      className={`w-full rounded-lg border px-4 py-3 text-base sm:text-sm text-[#090B10] dark:text-white placeholder:text-[#4B5563]/75 dark:placeholder:text-[#94A3B8]/80 bg-white dark:bg-[#06080D] focus:outline-none focus:ring-2 focus:ring-[#1677FF]/25 transition-colors resize-y ${
                        errors.description
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-[#DCE2EC] dark:border-[#242D3F] focus:border-[#1677FF]'
                      }`}
                    />

                    {errors.description && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">

                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />

                        <span>{errors.description}</span>

                      </p>
                    )}

                  </div>

                  {/* SUBMIT BUTTON */}

                  <div className="pt-2">

                    <MagneticButton
                      type="submit"
                      variant="primary"
                      size="md"
                      className="w-full sm:w-auto"
                    >

                      Send Enquiry via WhatsApp

                      <WhatsAppIcon className="w-4 h-4" />

                    </MagneticButton>

                    <p className="mt-3 text-xs text-[#64748B] dark:text-[#94A3B8]">
                      Your enquiry will open in WhatsApp. Please press Send to submit it.
                    </p>

                  </div>

                </form>

              )}

            </div>

          </div>

        </div>

        {/* ======================================
            PARTNERSHIP HIGHLIGHTS & DIGITAL FUTURE
        ====================================== */}

        <div
          data-reveal=""
          className="mt-20 pt-14 border-t border-[#DCE2EC]/80 dark:border-[#1E2638]/85 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >

          {/* LEFT CONTENT */}

          <div className="lg:col-span-5 space-y-4">

            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#0958D9] dark:text-[#38BDF8]">
              Digital Partnership
            </p>

            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#090B10] dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              {DIGITAL_FUTURE_CONTENT.heading}
            </h2>

            {DIGITAL_FUTURE_CONTENT.paragraphs.map(
              (paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-[#3F4856] dark:text-[#CBD5E1] leading-[1.7]"
                >
                  {paragraph}
                </p>
              )
            )}

            <p className="pt-1 font-display text-base font-semibold tracking-[-0.015em] text-[#090B10] dark:text-white">
              {DIGITAL_FUTURE_CONTENT.signature}
            </p>

          </div>

          {/* RIGHT CARDS */}

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">

            {PARTNERSHIP_ADVANTAGES.map((item) => (

              <article
                key={item.index}
                className="rounded-2xl border border-[#DCE2EC] dark:border-[#242D3F] bg-white/88 dark:bg-[#0B0E16]/86 p-6 sm:p-7 flex flex-col justify-between"
              >

                <div className="flex items-center justify-between gap-2 mb-5">

                  <span className="font-mono text-xs font-medium text-[#0958D9] dark:text-[#60A5FA] tabular-nums">
                    {item.index}
                  </span>

                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#3F4856] dark:text-[#94A3B8]">
                    {item.kicker}
                  </span>

                </div>

                <div>

                  <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#090B10] dark:text-white leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#3F4856] dark:text-[#CBD5E1] leading-relaxed">
                    {item.detail}
                  </p>

                </div>

              </article>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}