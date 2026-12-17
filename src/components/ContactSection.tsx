import { AlertCircle, ArrowRight, Check, CheckCircle2, Copy, Mail } from 'lucide-react';
import { FormEvent, RefObject, useEffect, useState } from 'react';
import { PROJECT_SCOPE_OPTIONS, ProjectScopeOption } from '../data/consultancyData';

interface ContactSectionProps {
  selectedScope: ProjectScopeOption;
  onScopeChange: (scope: ProjectScopeOption) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

interface FormValues {
  name: string;
  email: string;
  scope: ProjectScopeOption;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  scope?: string;
  message?: string;
}

interface SubmittedRecord extends FormValues {
  referenceId: string;
  submittedAt: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({
  selectedScope,
  onScopeChange,
  nameInputRef,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [touched, setTouched] = useState<Record<keyof FormValues, boolean>>({
    name: false,
    email: false,
    scope: false,
    message: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedRecord | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validateField = (field: keyof FormValues, value: string): string | undefined => {
    const trimmed = value.trim();
    switch (field) {
      case 'name':
        if (!trimmed) return 'Please enter your full name.';
        if (trimmed.length < 2) return 'Name must be at least 2 characters.';
        return undefined;
      case 'email':
        if (!trimmed) return 'Please enter your work email address.';
        if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address (e.g. alex@company.co.uk).';
        return undefined;
      case 'scope':
        if (!PROJECT_SCOPE_OPTIONS.includes(value as ProjectScopeOption)) {
          return 'Please select a project scope.';
        }
        return undefined;
      case 'message':
        if (!trimmed) return 'Please share a brief overview of your objectives or timeline.';
        if (trimmed.length < 15) return 'Please include at least 15 characters so a principal engineer can prepare.';
        return undefined;
    }
  };

  const validateAll = (values: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const nameErr = validateField('name', values.name);
    const emailErr = validateField('email', values.email);
    const scopeErr = validateField('scope', values.scope);
    const messageErr = validateField('message', values.message);

    if (nameErr) nextErrors.name = nameErr;
    if (emailErr) nextErrors.email = emailErr;
    if (scopeErr) nextErrors.scope = scopeErr;
    if (messageErr) nextErrors.message = messageErr;
    return nextErrors;
  };

  useEffect(() => {
    if (submittedRecord) {
      // Allow immediate reset when user clicks a new service CTA from above
      setSubmittedRecord(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedScope]);

  const handleBlur = (field: keyof FormValues, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const values: FormValues = {
      name,
      email,
      scope: selectedScope,
      message,
    };

    setTouched({ name: true, email: true, scope: true, message: true });
    const validationErrors = validateAll(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const referenceCode = `DAT-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRecord({
      name: values.name.trim(),
      email: values.email.trim(),
      scope: values.scope,
      message: values.message.trim(),
      referenceId: referenceCode,
      submittedAt: new Date().toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
    setTouched({ name: false, email: false, scope: false, message: false });
    setSubmittedRecord(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@datics.co.uk');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="bg-navy-900/45 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Consultation Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-wide text-cyan-400">
                Book a Consultation
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
                Speak directly with a UK principal engineer.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Share your data, automation, or software objectives. We respond within one UK business day to arrange an initial 30-minute technical scoping call—no sales gatekeepers.
              </p>

              <div className="mt-8 space-y-5 border-t border-slate-800/90 pt-8 text-sm">
                <div>
                  <span className="block text-xs font-medium text-slate-400">Direct enquiries</span>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <a
                      href="mailto:hello@datics.co.uk"
                      className="inline-flex items-center gap-2 font-medium text-white transition-colors duration-150 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                    >
                      <Mail className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                      hello@datics.co.uk
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-8 items-center gap-1.5 rounded-md border border-slate-700 bg-navy-900 px-2.5 py-1 text-xs font-medium text-slate-300 transition-colors duration-150 hover:border-cyan-400/50 hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-slate-400">UK delivery hubs</span>
                  <p className="mt-1 text-slate-200">
                    London (Covent Garden) <span className="mx-1.5 text-slate-600" aria-hidden="true">·</span> Manchester (Spinningfields)
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-slate-800/90 pt-6 text-xs leading-relaxed text-slate-400">
              Mutual NDA available prior to technical discovery. All client engagements are governed under English law.
            </div>
          </div>

          {/* Right Column: Validated Consultation Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-800 bg-navy-900 p-6 sm:p-8">
              {submittedRecord ? (
                <div role="status" aria-live="polite" className="py-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-cyan-400" aria-hidden="true" />
                    <div>
                      <h3 className="text-xl font-semibold text-white">
                        Consultation request received
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        Thank you, {submittedRecord.name}. Your brief has been logged for review by our UK engineering team, who will reply to{' '}
                        <span className="font-medium text-white">{submittedRecord.email}</span> within one business day.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-6 divide-y divide-slate-800/90 border-y border-slate-800/90 text-sm">
                    <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                      <dt className="text-slate-400">Reference</dt>
                      <dd className="font-mono text-cyan-300 tabular-nums">{submittedRecord.referenceId}</dd>
                    </div>
                    <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                      <dt className="text-slate-400">Project Scope</dt>
                      <dd className="font-medium text-white">{submittedRecord.scope}</dd>
                    </div>
                    <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center">
                      <dt className="text-slate-400">Submitted</dt>
                      <dd className="font-mono text-slate-200 tabular-nums">{submittedRecord.submittedAt} GMT</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-700 bg-navy-950 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:border-cyan-400/60 hover:bg-slate-blue-800/60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                    >
                      Send another enquiry
                    </button>
                    <a
                      href={`mailto:hello@datics.co.uk?subject=${encodeURIComponent(
                        `Consultation Enquiry (${submittedRecord.referenceId}): ${submittedRecord.scope}`
                      )}`}
                      className="text-xs font-medium text-cyan-400 transition-colors hover:text-cyan-300"
                    >
                      Open copy in email client
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {/* Name Field */}
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-slate-200">
                        Name <span className="text-cyan-400" aria-hidden="true">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (touched.name) {
                            setErrors((prev) => ({
                              ...prev,
                              name: validateField('name', e.target.value),
                            }));
                          }
                        }}
                        onBlur={(e) => handleBlur('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Hannah Patel"
                        className={`mt-2 block w-full rounded-lg border bg-navy-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors duration-150 focus:outline-none ${
                          errors.name
                            ? 'border-rose-400/80 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25'
                            : 'border-slate-700/90 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-2 flex items-center gap-1.5 text-xs text-rose-300">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Work Email Field */}
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-slate-200">
                        Work Email <span className="text-cyan-400" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (touched.email) {
                            setErrors((prev) => ({
                              ...prev,
                              email: validateField('email', e.target.value),
                            }));
                          }
                        }}
                        onBlur={(e) => handleBlur('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="hannah@enterprise.co.uk"
                        className={`mt-2 block w-full rounded-lg border bg-navy-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors duration-150 focus:outline-none ${
                          errors.email
                            ? 'border-rose-400/80 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25'
                            : 'border-slate-700/90 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-2 flex items-center gap-1.5 text-xs text-rose-300">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Project Scope Dropdown */}
                  <div>
                    <label htmlFor="contact-scope" className="block text-xs font-medium text-slate-200">
                      Project Scope <span className="text-cyan-400" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="contact-scope"
                      name="scope"
                      required
                      value={selectedScope}
                      onChange={(e) => {
                        const value = e.target.value as ProjectScopeOption;
                        onScopeChange(value);
                        if (touched.scope) {
                          setErrors((prev) => ({
                            ...prev,
                            scope: validateField('scope', value),
                          }));
                        }
                      }}
                      onBlur={(e) => handleBlur('scope', e.target.value)}
                      aria-invalid={Boolean(errors.scope)}
                      aria-describedby={errors.scope ? 'contact-scope-error' : undefined}
                      className="mt-2 block w-full rounded-lg border border-slate-700/90 bg-navy-950 px-4 py-3 text-sm text-white transition-colors duration-150 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 focus:outline-none"
                    >
                      {PROJECT_SCOPE_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-navy-950 text-white">
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.scope && (
                      <p id="contact-scope-error" className="mt-2 flex items-center gap-1.5 text-xs text-rose-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.scope}</span>
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label htmlFor="contact-message" className="block text-xs font-medium text-slate-200">
                        Message <span className="text-cyan-400" aria-hidden="true">*</span>
                      </label>
                      <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                        {message.trim().length} chars
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (touched.message) {
                          setErrors((prev) => ({
                            ...prev,
                            message: validateField('message', e.target.value),
                          }));
                        }
                      }}
                      onBlur={(e) => handleBlur('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="Outline your current systems, target timeline, and the operational bottleneck you are looking to solve."
                      className={`mt-2 block w-full resize-y rounded-lg border bg-navy-950 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors duration-150 focus:outline-none ${
                        errors.message
                          ? 'border-rose-400/80 focus:border-rose-400 focus:ring-2 focus:ring-rose-400/25'
                          : 'border-slate-700/90 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20'
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-2 flex items-center gap-1.5 text-xs text-rose-300">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-400">
                      Protected under UK GDPR. Never shared with third parties.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 text-sm font-semibold text-[#060D1A] transition-[background-color,transform] duration-150 hover:-translate-y-0.5 hover:bg-cyan-300 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
                    >
                      Request Consultation
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
