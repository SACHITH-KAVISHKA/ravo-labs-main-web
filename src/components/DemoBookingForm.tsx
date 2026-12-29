import React, { useEffect, useId, useRef, useState } from 'react';
import {
  Check,
  ArrowLeft,
  ArrowRight,
  Fuel,
  Layers,
  Loader2,
  Mail,
  ShoppingBag,
  Users,
  AlertCircle
} from 'lucide-react';
import { ProductId } from '../types';
import {
  DemoFormData,
  DemoProduct,
  DemoTeamSize,
  validateContactStep
} from '../utils/validation';
import { SALES_EMAIL, submitDemoRequest } from '../utils/demoApi';

/**
 * Book a demo, one question at a time: product → team size → contact details.
 * Sends to the ravoHR platform, which emails Ravo Labs and the visitor.
 */

const PRODUCT_OPTIONS: {
  value: DemoProduct;
  label: string;
  hint: string;
  icon: React.ElementType;
  accent: string;
}[] = [
  { value: 'hr', label: 'ravoHR', hint: 'HR & payroll', icon: Users, accent: '#278642' },
  { value: 'fuel', label: 'Ravo Fuel', hint: 'Fuel station platform', icon: Fuel, accent: '#0284C7' },
  { value: 'pos', label: 'Ravo POS', hint: 'Bakery & food sales', icon: ShoppingBag, accent: '#7756D9' },
  { value: 'all', label: 'More than one', hint: 'A mix of products', icon: Layers, accent: '#10271D' }
];

const TEAM_OPTIONS: { value: DemoTeamSize; label: string }[] = [
  { value: '1-10', label: '1–10' },
  { value: '11-50', label: '11–50' },
  { value: '51-200', label: '51–200' },
  { value: '200+', label: '200+' }
];

const STEP_TITLES = [
  'Which product would you like to see?',
  'How many people work in your company?',
  "What's your name?",
  'Where should we send the demo details?',
  'Last one. Can we call you?'
];

/** Contact steps: which field each one asks for. */
const TEXT_STEP_FIELDS: Record<number, ('fullName' | 'workEmail' | 'phone' | 'agreeToPolicy')[]> = {
  2: ['fullName'],
  3: ['workEmail'],
  4: ['phone', 'agreeToPolicy']
};

const TOTAL_STEPS = STEP_TITLES.length;

interface DemoBookingFormProps {
  initialProduct?: ProductId;
  /** Shown on the thank-you screen when the form lives in a modal. */
  onDone?: () => void;
}

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const emptyContact = { fullName: '', workEmail: '', phone: '', agreeToPolicy: false };

export const DemoBookingForm: React.FC<DemoBookingFormProps> = ({ initialProduct, onDone }) => {
  const uid = useId();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<'forward' | 'back'>('forward');
  const [product, setProduct] = useState<DemoProduct | null>(initialProduct ?? null);
  const [teamSize, setTeamSize] = useState<DemoTeamSize | null>(null);
  const [contact, setContact] = useState(emptyContact);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [done, setDone] = useState<{ reference: string; firstName: string; email: string } | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const stepRef = useRef<HTMLDivElement>(null);
  const advanceTimer = useRef<number | undefined>(undefined);
  const firstRender = useRef(true);

  // Keep the chosen product in step with the "Book a demo" button that opened the form.
  useEffect(() => {
    if (initialProduct) setProduct(initialProduct);
  }, [initialProduct]);

  // Move focus to the new question so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const field = stepRef.current?.querySelector<HTMLInputElement>('input[type=text], input[type=email], input[type=tel]');
    (field ?? headingRef.current)?.focus({ preventScroll: true });
  }, [step, done]);

  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

  const goTo = (next: number) => {
    window.clearTimeout(advanceTimer.current);
    setDirection(next < step ? 'back' : 'forward');
    setStep(Math.max(0, Math.min(TOTAL_STEPS - 1, next)));
  };

  // A tap or click on an answer moves on by itself; arrow keys only change the answer.
  const choose = <T,>(setter: (v: T) => void, value: T, e: React.MouseEvent) => {
    setter(value);
    if (e.detail > 0) {
      window.clearTimeout(advanceTimer.current);
      setDirection('forward');
      advanceTimer.current = window.setTimeout(() => setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1)), 320);
    }
  };

  const updateContact = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setContact((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const check = validateContactStep(contact);
    const stepFields = TEXT_STEP_FIELDS[step] ?? [];
    const stepErrors = Object.fromEntries(
      Object.entries(check.errors).filter(([field]) => (stepFields as string[]).includes(field))
    );
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      document.getElementById(`${uid}-${Object.keys(stepErrors)[0]}`)?.focus();
      return;
    }

    if (step < TOTAL_STEPS - 1) {
      goTo(step + 1);
      return;
    }

    if (!check.isValid || !product || !teamSize) {
      setErrors(check.errors);
      if (check.errors.fullName) goTo(2);
      else if (check.errors.workEmail) goTo(3);
      return;
    }

    setIsSubmitting(true);
    const data: DemoFormData = { ...contact, product, companySize: teamSize };
    // Let the answers tick off one by one, even when the server is quick.
    const [result] = await Promise.all([
      submitDemoRequest(data, honeypot),
      new Promise((r) => window.setTimeout(r, reducedMotion() ? 0 : 1500))
    ]);
    setIsSubmitting(false);

    if (result.ok) {
      setDone({
        reference: result.reference,
        firstName: contact.fullName.trim().split(/\s+/)[0],
        email: contact.workEmail.trim()
      });
      return;
    }

    if (result.kind === 'validation') {
      setErrors(result.errors);
      if (result.errors.product) goTo(0);
      else if (result.errors.companySize) goTo(1);
      else if (result.errors.fullName) goTo(2);
      else if (result.errors.workEmail) goTo(3);
      return;
    }

    setSubmitError(
      result.kind === 'rate-limited'
        ? 'You have sent a few requests already. Please wait a minute and try again.'
        : `We couldn't send your request just now. Please try again, or email us at ${SALES_EMAIL}.`
    );
  };

  const reset = () => {
    setDone(null);
    setDirection('forward');
    setStep(0);
    setTeamSize(null);
    setContact(emptyContact);
    setErrors({});
  };

  if (done) {
    return (
      <div className="py-4 text-center" role="status">
        {/* Finished: the short bar fills, the tick lands, then the inbox copy slides up. */}
        <div className="mx-auto h-1.5 w-24 overflow-hidden rounded-full bg-[#E4E9E1] dark:bg-[#1E293B]" aria-hidden="true">
          <div className="demo-bar-fill h-full origin-left rounded-full bg-[#278642] dark:bg-[#65C94B]" />
        </div>
        <h3
          ref={headingRef}
          tabIndex={-1}
          className="demo-step-forward mt-5 text-2xl font-extrabold tracking-tight text-[#10271D] outline-none sm:text-[1.75rem] dark:text-[#F8FAFC]"
          style={{ textWrap: 'balance' }}
        >
          Done! Your demo is on its way.
        </h3>
        <div className="demo-check-circle mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#22A04B] text-white shadow-[0_18px_32px_-16px_rgba(34,160,75,0.9)]" aria-hidden="true">
          <Check className="demo-check-mark h-8 w-8" strokeWidth={3} />
        </div>

        {/* What landed in their inbox, like the message preview in the reel. */}
        <div className="demo-inbox-in mx-auto mt-6 max-w-sm rounded-2xl border border-[#E4E9E1] bg-[#F6F8F3] p-3 text-left dark:border-[#1E293B] dark:bg-[#0B0F17]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#278642] text-white" aria-hidden="true">
              <Mail className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#10271D] dark:text-[#F8FAFC]">Ravo Labs</span>
                <span className="text-[#566359] dark:text-[#94A3B8]">just now</span>
              </span>
              <span className="block truncate text-sm font-semibold text-[#10271D] dark:text-[#F8FAFC]">
                We received your demo request{done.reference ? ` (${done.reference})` : ''}
              </span>
            </span>
          </div>
          <p className="mt-2 rounded-xl bg-white px-3 py-2 text-xs leading-relaxed text-[#566359] dark:bg-[#111827] dark:text-[#94A3B8]">
            Hello {done.firstName}, thanks for booking a demo. Our team will email you to pick a time.
          </p>
          <p className="mt-2 truncate text-xs text-[#566359] dark:text-[#94A3B8]">
            Sent to <span className="font-semibold text-[#10271D] dark:text-[#F8FAFC]">{done.email}</span>
          </p>
        </div>

        <div className="demo-inbox-in mt-6 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: '900ms' }}>
          {onDone && (
            <button
              type="button"
              onClick={onDone}
              className="min-h-[44px] rounded-xl bg-[#278642] px-5 text-sm font-semibold text-white shadow-[0_12px_24px_-14px_rgba(39,134,66,0.7)] transition-[background-color,transform] duration-200 hover:bg-[#1F6E36] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#278642] focus-visible:ring-offset-2"
            >
              Done
            </button>
          )}
          <button
            type="button"
            onClick={reset}
            className="min-h-[44px] rounded-xl border border-[#E4E9E1] bg-white px-5 text-sm font-semibold text-[#10271D] transition-[background-color,border-color] duration-200 hover:border-[#C9D3C5] hover:bg-[#F6F8F3] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F8FAFC] dark:hover:bg-[#1E293B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#278642]"
          >
            Book another demo
          </button>
        </div>
      </div>
    );
  }

  if (isSubmitting) {
    const answers = [
      { q: 'Product', a: PRODUCT_OPTIONS.find((o) => o.value === product)?.label ?? '' },
      { q: 'Team size', a: `${TEAM_OPTIONS.find((o) => o.value === teamSize)?.label ?? ''} people` },
      { q: 'Name', a: contact.fullName.trim() },
      { q: 'Email', a: contact.workEmail.trim() },
      { q: 'Phone', a: contact.phone.trim() || 'Skipped' }
    ];
    return (
      <div role="status" aria-live="polite">
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold">
            <span className="text-[#1E6B34] dark:text-[#65C94B]">All {TOTAL_STEPS} answered</span>
            <span className="inline-flex items-center gap-1.5 text-[#566359] dark:text-[#94A3B8]">
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> Sending
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-[#E4E9E1] dark:bg-[#1E293B]" aria-hidden="true">
            <div className="h-full origin-left rounded-full bg-[#278642] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] dark:bg-[#65C94B]" style={{ transform: 'scaleX(1)' }} />
          </div>
        </div>
        <h3 className="demo-step-forward text-xl font-extrabold tracking-tight text-[#10271D] sm:text-2xl dark:text-[#F8FAFC]">
          Sending your answers…
        </h3>
        <ol className="mt-5 space-y-2.5">
          {answers.map((row, i) => (
            <li
              key={row.q}
              style={{ '--i': i } as React.CSSProperties}
              className={`demo-row-in flex items-center gap-3 rounded-xl border bg-white px-3 py-2.5 dark:bg-[#111827] ${
                i === answers.length - 1 ? 'border-[#278642] dark:border-[#65C94B]' : 'border-[#E4E9E1] dark:border-[#1E293B]'
              }`}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#10271D] text-xs font-bold tabular-nums text-white dark:bg-[#F8FAFC] dark:text-[#0B0F17]">
                {i + 1}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm">
                <span className="font-semibold text-[#10271D] dark:text-[#F8FAFC]">{row.q}</span>
                <span className="text-[#566359] dark:text-[#94A3B8]"> · {row.a}</span>
              </span>
              <span className="demo-tick flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#22A04B] text-white" aria-hidden="true">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  const canContinue = (step === 0 && !!product) || (step === 1 && !!teamSize) || step >= 2;
  const firstName = contact.fullName.trim().split(/\s+/)[0];
  const title =
    step === 3 && firstName ? `Nice to meet you, ${firstName}. Where should we send the demo details?` : STEP_TITLES[step];
  const progress = (step + 1) / TOTAL_STEPS;

  return (
    <form onSubmit={handleSubmit} noValidate className="relative" aria-labelledby={`${uid}-title`}>
      {/* Progress */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold">
          <span className="text-[#1E6B34] dark:text-[#65C94B]" aria-live="polite">
            Step {step + 1} of {TOTAL_STEPS}
          </span>
          {step === TOTAL_STEPS - 1 && (
            <span className="demo-badge-pop rounded-full bg-[#10271D] px-2.5 py-0.5 text-white dark:bg-[#65C94B] dark:text-[#0B0F17]">
              Almost done!
            </span>
          )}
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-[#E4E9E1] dark:bg-[#1E293B]" aria-hidden="true">
          <div
            className="h-full origin-left rounded-full bg-[#278642] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] dark:bg-[#65C94B]"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </div>

      <div key={step} ref={stepRef} className={direction === 'back' ? 'demo-step-back' : 'demo-step-forward'}>
        <h3
          id={`${uid}-title`}
          ref={headingRef}
          tabIndex={-1}
          className="text-xl font-extrabold tracking-tight text-[#10271D] outline-none sm:text-2xl dark:text-[#F8FAFC]"
          style={{ textWrap: 'balance' }}
        >
          {title}
        </h3>

        {step === 0 && (
          <fieldset className="mt-5">
            <legend className="sr-only">{STEP_TITLES[0]}</legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PRODUCT_OPTIONS.map((opt, i) => {
                const Icon = opt.icon;
                const selected = product === opt.value;
                return (
                  <label
                    key={opt.value}
                    onClick={(e) => choose(setProduct, opt.value, e)}
                    style={{ '--accent': opt.accent, '--i': i } as React.CSSProperties}
                    className={`demo-option-in group flex min-h-[64px] cursor-pointer items-center gap-3 rounded-xl border bg-white p-3.5 transition-[border-color,background-color,box-shadow,transform] duration-200 active:scale-[0.98] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#278642] has-[:focus-visible]:ring-offset-2 dark:bg-[#111827] ${
                      selected
                        ? 'demo-pop border-[var(--accent)] shadow-[0_12px_28px_-18px_var(--accent)] dark:border-[var(--accent)]'
                        : 'border-[#E4E9E1] hover:border-[#C9D3C5] dark:border-[#1E293B] dark:hover:border-slate-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="product"
                      value={opt.value}
                      checked={selected}
                      onChange={() => setProduct(opt.value)}
                      className="sr-only"
                    />
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white"
                      style={{ backgroundColor: opt.accent }}
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-[#10271D] dark:text-[#F8FAFC]">{opt.label}</span>
                      <span className="block text-xs text-[#566359] dark:text-[#94A3B8]">{opt.hint}</span>
                    </span>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-[border-color,background-color] duration-200 ${
                        selected ? 'border-[var(--accent)] bg-[var(--accent)]' : 'border-[#C9D3C5] dark:border-slate-600'
                      }`}
                      aria-hidden="true"
                    >
                      {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <fieldset className="mt-5">
            <legend className="sr-only">{STEP_TITLES[1]}</legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {TEAM_OPTIONS.map((opt, i) => {
                const selected = teamSize === opt.value;
                return (
                  <label
                    key={opt.value}
                    onClick={(e) => choose(setTeamSize, opt.value, e)}
                    style={{ '--i': i } as React.CSSProperties}
                    className={`demo-option-in flex min-h-[64px] cursor-pointer flex-col items-center justify-center rounded-xl border px-3 py-3 text-center transition-[border-color,background-color,box-shadow,transform] duration-200 active:scale-[0.98] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[#278642] has-[:focus-visible]:ring-offset-2 ${
                      selected
                        ? 'demo-pop border-[#278642] bg-[#278642] text-white shadow-[0_12px_28px_-16px_rgba(39,134,66,0.8)]'
                        : 'border-[#E4E9E1] bg-white text-[#10271D] hover:border-[#C9D3C5] dark:border-[#1E293B] dark:bg-[#111827] dark:text-[#F8FAFC] dark:hover:border-slate-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="teamSize"
                      value={opt.value}
                      checked={selected}
                      onChange={() => setTeamSize(opt.value)}
                      className="sr-only"
                    />
                    <span className="text-lg font-extrabold tabular-nums">{opt.label}</span>
                    <span className={`text-xs ${selected ? 'text-[#D7F0DC]' : 'text-[#566359] dark:text-[#94A3B8]'}`}>people</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <div className="mt-5">
            <Field
              id={`${uid}-fullName`}
              label="Full name"
              hideLabel
              name="fullName"
              autoComplete="name"
              placeholder="e.g. Nimali Perera"
              value={contact.fullName}
              onChange={updateContact}
              error={errors.fullName}
              required
            />
          </div>
        )}

        {step === 3 && (
          <div className="mt-5">
            <Field
              id={`${uid}-workEmail`}
              label="Business email"
              hideLabel
              name="workEmail"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={contact.workEmail}
              onChange={updateContact}
              error={errors.workEmail}
              required
            />
            <p className="mt-2 text-xs text-[#566359] dark:text-[#94A3B8]">We'll send your confirmation here.</p>
          </div>
        )}

        {step === 4 && (
          <div className="mt-5 space-y-4">
            <Field
              id={`${uid}-phone`}
              label="Phone"
              optional
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+94 77 123 4567"
              value={contact.phone}
              onChange={updateContact}
              error={errors.phone}
            />

            <div>
              <label className="flex min-h-[44px] cursor-pointer items-start gap-3 py-1">
                <input
                  id={`${uid}-agreeToPolicy`}
                  type="checkbox"
                  name="agreeToPolicy"
                  checked={contact.agreeToPolicy}
                  onChange={updateContact}
                  aria-invalid={!!errors.agreeToPolicy}
                  aria-describedby={errors.agreeToPolicy ? `${uid}-agreeToPolicy-error` : undefined}
                  className="mt-0.5 h-4 w-4 cursor-pointer rounded border-[#C9D3C5] text-[#1E6B34] focus:ring-[#278642] dark:border-slate-600"
                />
                <span className="text-sm leading-snug text-[#566359] dark:text-[#94A3B8]">
                  Ravo Labs may contact me about this demo.
                </span>
              </label>
              <p className="pl-7 text-sm text-[#566359] dark:text-[#94A3B8]">
                See how we use your details in our{' '}
                <a
                  href="/privacy"
                  target="_blank"
                  rel="noopener"
                  className="font-semibold text-[#1E6B34] underline underline-offset-2 dark:text-[#65C94B]"
                >
                  privacy policy<span className="sr-only"> (opens in a new tab)</span>
                </a>
                .
              </p>
              {errors.agreeToPolicy && (
                <p id={`${uid}-agreeToPolicy-error`} role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.agreeToPolicy}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Bots fill every field; people never see this one. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${uid}-website`}>Website</label>
          <input
            id={`${uid}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>
      </div>

      {submitError && (
        <div role="alert" className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {submitError}{' '}
            {submitError.includes(SALES_EMAIL) && (
              <a href={`mailto:${SALES_EMAIL}`} className="inline-flex items-center gap-1 font-semibold underline">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" /> Email us
              </a>
            )}
          </span>
        </div>
      )}

      {/* Actions */}
      <div className="mt-6 flex items-center justify-between gap-3">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-[#566359] transition-[background-color,color] duration-200 hover:bg-[#F6F8F3] hover:text-[#10271D] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#278642]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back
          </button>
        ) : (
          <span />
        )}

        <button
          type="submit"
          disabled={isSubmitting || (step < TOTAL_STEPS - 1 && !canContinue)}
          className="group inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#278642] px-6 text-sm font-semibold text-white shadow-[0_14px_28px_-16px_rgba(39,134,66,0.8)] transition-[background-color,transform,opacity] duration-200 hover:bg-[#1F6E36] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#278642] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111827]"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : step === TOTAL_STEPS - 1 ? (
            <>
              Book my demo <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </>
          ) : (
            <>
              Continue <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
};

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  hideLabel?: boolean;
}

const Field: React.FC<FieldProps> = ({ id, label, error, optional, hideLabel, required, ...input }) => (
  <div>
    <label htmlFor={id} className={hideLabel ? 'sr-only' : 'mb-1.5 block text-sm font-semibold text-[#10271D] dark:text-[#F8FAFC]'}>
      {label}
      {optional && <span className="ml-1 font-normal text-[#566359] dark:text-[#94A3B8]">(optional)</span>}
    </label>
    <input
      id={id}
      required={required}
      aria-required={required || undefined}
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      className={`min-h-[56px] w-full rounded-xl border bg-white px-4 text-base text-[#10271D] placeholder:text-[#9AA59D] transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-4 dark:bg-[#0B0F17] dark:text-[#F8FAFC] ${
        error
          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/15'
          : 'border-[#DCE3D9] hover:border-[#C9D3C5] focus:border-[#278642] focus:ring-[#278642]/15 dark:border-[#1E293B] dark:hover:border-slate-600'
      }`}
      {...input}
    />
    {error && (
      <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
        {error}
      </p>
    )}
  </div>
);
