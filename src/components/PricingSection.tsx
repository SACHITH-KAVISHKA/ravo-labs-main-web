import React, { useId, useMemo, useState } from 'react';
import { ArrowRight, CircleCheck, Minus, Plus, Users, Building2, Check } from 'lucide-react';
import { HR_FEATURE_GROUPS, HR_PRICING_MAX_LISTED, HR_PRICING_PLANS, PricingPlan } from '../data/products';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { trackPointer } from '../utils/pointer';

interface PricingSectionProps {
  onOpenDemo: () => void;
}

const MIN_EMPLOYEES = 1;
const MAX_EMPLOYEES = 9999;
const SLIDER_MAX = 200;

const formatRupees = (value: number) => new Intl.NumberFormat('en-US').format(value);

const findPlan = (count: number): PricingPlan | null =>
  HR_PRICING_PLANS.find((plan) => count >= plan.minEmployees && count <= plan.maxEmployees) ?? null;

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenDemo }) => {
  const [rawCount, setRawCount] = useState<string>('30');
  const { elementRef, isRevealed } = useScrollReveal<HTMLElement>();
  const inputId = useId();
  const hintId = useId();

  const parsed = parseInt(rawCount, 10);
  const hasCount = Number.isFinite(parsed) && parsed >= MIN_EMPLOYEES;
  const count = hasCount ? Math.min(parsed, MAX_EMPLOYEES) : 0;
  const matchedPlan = useMemo(() => (hasCount ? findPlan(count) : null), [hasCount, count]);
  const needsQuote = hasCount && count > HR_PRICING_MAX_LISTED;

  const setCount = (next: number) => {
    const clamped = Math.max(MIN_EMPLOYEES, Math.min(MAX_EMPLOYEES, next));
    setRawCount(String(clamped));
  };

  const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 4);
    setRawCount(digits);
  };

  const handleBlur = () => {
    if (!hasCount) setRawCount(String(MIN_EMPLOYEES));
  };

  const sliderValue = hasCount ? Math.min(count, SLIDER_MAX) : MIN_EMPLOYEES;
  const sliderFill = ((sliderValue - MIN_EMPLOYEES) / (SLIDER_MAX - MIN_EMPLOYEES)) * 100;

  return (
    <section
      id="pricing"
      ref={elementRef}
      aria-labelledby="pricing-heading"
      className={`relative py-20 md:py-28 bg-[#F6F8F3] dark:bg-[#07170E] text-[#17251D] dark:text-[#F8FAFC] border-b border-[#E4E9E1] dark:border-[#1A3D27] scroll-mt-12 overflow-hidden transition-colors duration-200 reveal-init ${
        isRevealed ? 'reveal-visible' : ''
      }`}
    >
      {/* Ambient field: a faint dot grid under a slow, soft spotlight */}
      <div aria-hidden="true" className="pricing-ambient pointer-events-none absolute inset-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + team size picker */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7">
            <h2
              id="pricing-heading"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#10271D] dark:text-[#F8FAFC] tracking-tight leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              ravoHR pricing that grows with your team.
            </h2>
            <p className="mt-4 max-w-[60ch] text-base sm:text-lg text-[#566359] dark:text-[#9FB1A5] leading-relaxed">
              Every plan includes every feature. You only choose how many employees you manage. Prices are in Sri Lankan rupees (LKR), per month.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white/90 dark:bg-[#0D2115]/90 border border-[#E4E9E1] dark:border-[#1A3D27] p-5 shadow-[0_12px_32px_-16px_rgba(16,39,29,0.18)]">
              <label htmlFor={inputId} className="text-sm font-bold text-[#10271D] dark:text-[#F8FAFC] block">
                How many employees do you have?
              </label>

              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCount((hasCount ? count : MIN_EMPLOYEES) - 1)}
                  disabled={hasCount && count <= MIN_EMPLOYEES}
                  aria-label="One fewer employee"
                  className="w-11 h-11 shrink-0 rounded-xl border border-[#E4E9E1] dark:border-[#1A3D27] bg-[#F6F8F3] dark:bg-[#07170E] text-[#10271D] dark:text-[#F8FAFC] flex items-center justify-center hover:border-[#278642]/50 active:scale-[0.96] transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  id={inputId}
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={rawCount}
                  onChange={handleInput}
                  onBlur={handleBlur}
                  aria-describedby={hintId}
                  className="w-full min-w-0 h-11 rounded-xl border border-[#E4E9E1] dark:border-[#1A3D27] bg-white dark:bg-[#07170E] px-3 text-center text-lg font-bold tabular-nums text-[#10271D] dark:text-[#F8FAFC] caret-[#278642] focus:outline-none focus:border-[#278642] focus:ring-2 focus:ring-[#278642]/25"
                />
                <button
                  type="button"
                  onClick={() => setCount((hasCount ? count : 0) + 1)}
                  disabled={hasCount && count >= MAX_EMPLOYEES}
                  aria-label="One more employee"
                  className="w-11 h-11 shrink-0 rounded-xl border border-[#E4E9E1] dark:border-[#1A3D27] bg-[#F6F8F3] dark:bg-[#07170E] text-[#10271D] dark:text-[#F8FAFC] flex items-center justify-center hover:border-[#278642]/50 active:scale-[0.96] transition disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <input
                type="range"
                min={MIN_EMPLOYEES}
                max={SLIDER_MAX}
                value={sliderValue}
                onChange={(event) => setCount(Number(event.target.value))}
                aria-label="Number of employees"
                aria-valuetext={`${sliderValue}${count > SLIDER_MAX ? '+' : ''} employees`}
                className="pricing-range mt-4 w-full"
                style={{ '--fill': `${sliderFill}%` } as React.CSSProperties}
              />
              <div className="mt-1 flex justify-between text-[11px] font-medium text-[#68736B] dark:text-[#9FB1A5] tabular-nums">
                <span>1</span>
                <span>50</span>
                <span>100</span>
                <span>150</span>
                <span>200+</span>
              </div>

              <p
                id={hintId}
                aria-live="polite"
                className="mt-4 pt-4 border-t border-[#E4E9E1] dark:border-[#1A3D27] text-sm text-[#566359] dark:text-[#9FB1A5] min-h-[2.75rem]"
              >
                <span key={matchedPlan?.id ?? (needsQuote ? 'quote' : 'none')} className="price-swap block">
                  {matchedPlan ? (
                    <>
                      Your plan is <strong className="text-[#10271D] dark:text-[#F8FAFC]">{matchedPlan.name}</strong> at{' '}
                      <strong className="text-[#10271D] dark:text-[#F8FAFC] tabular-nums">Rs. {formatRupees(matchedPlan.monthlyPrice)}</strong> per month.
                    </>
                  ) : needsQuote ? (
                    <>
                      Over {HR_PRICING_MAX_LISTED} employees: <strong className="text-[#10271D] dark:text-[#F8FAFC]">we will prepare a quote</strong> for your company.
                    </>
                  ) : (
                    'Enter your number of employees to see your plan.'
                  )}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Plan cards */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5" aria-label="ravoHR plans">
          {HR_PRICING_PLANS.map((plan) => {
            const isActive = matchedPlan?.id === plan.id;
            const perEmployee = isActive ? Math.round(plan.monthlyPrice / count) : null;
            return (
              <li
                key={plan.id}
                onPointerMove={trackPointer}
                aria-current={isActive ? 'true' : undefined}
                className={`pricing-card group relative flex flex-col rounded-2xl border p-6 transition-[transform,box-shadow,border-color,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 ${
                  isActive
                    ? 'bg-white dark:bg-[#0D2115] border-[#278642] dark:border-[#65C94B] shadow-[0_20px_40px_-20px_rgba(39,134,66,0.45)] -translate-y-1'
                    : 'bg-white/80 dark:bg-[#0B1C12] border-[#E4E9E1] dark:border-[#1A3D27] shadow-[0_8px_24px_-18px_rgba(16,39,29,0.25)] hover:border-[#278642]/40'
                }`}
              >
                <div aria-hidden="true" className="spotlight-layer pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative flex items-start justify-between gap-2">
                  <h3 className="text-xl font-bold text-[#278642] dark:text-[#65C94B] tracking-tight">{plan.name}</h3>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold transition-all duration-300 ${
                      isActive
                        ? 'opacity-100 translate-y-0 bg-[#278642] text-white'
                        : 'opacity-0 -translate-y-1 bg-transparent text-transparent'
                    }`}
                    aria-hidden={!isActive}
                  >
                    <Check className="w-3 h-3" />
                    Fits your team
                  </span>
                </div>
                <p className="relative mt-1 text-sm text-[#68736B] dark:text-[#9FB1A5] tabular-nums">
                  {plan.minEmployees}–{plan.maxEmployees} employees
                </p>

                <p className="relative mt-5 flex items-baseline gap-1.5 text-[#10271D] dark:text-[#F8FAFC]">
                  <span className="text-lg font-bold">Rs.</span>
                  <span className="text-4xl font-extrabold tracking-tight tabular-nums">{formatRupees(plan.monthlyPrice)}</span>
                </p>
                <p className="relative text-sm text-[#68736B] dark:text-[#9FB1A5]">per month</p>

                <p className="relative mt-2 min-h-[1.25rem] text-xs font-medium text-[#278642] dark:text-[#65C94B] tabular-nums">
                  {perEmployee !== null && (
                    <span key={count} className="price-swap block">
                      About Rs. {formatRupees(perEmployee)} per employee for {count}
                    </span>
                  )}
                </p>

                <ul className="relative mt-4 pt-5 border-t border-[#E4E9E1] dark:border-[#1A3D27] space-y-2.5 text-sm text-[#17251D] dark:text-[#E8F5EB]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <CircleCheck className="w-4 h-4 text-[#278642] dark:text-[#65C94B] shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={onOpenDemo}
                  className={`relative mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 min-h-[44px] text-sm font-semibold transition-all duration-200 active:scale-[0.98] group/cta ${
                    isActive
                      ? 'bg-[#278642] hover:bg-[#206f36] text-white shadow-[0_6px_16px_-6px_rgba(39,134,66,0.6)]'
                      : 'bg-[#E8F5EB] dark:bg-[#163823] hover:bg-[#d5ebd9] dark:hover:bg-[#1e4d30] text-[#183124] dark:text-[#E8F5EB]'
                  }`}
                >
                  <span>Book a demo</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
                  <span className="sr-only"> for the {plan.name} plan</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Over 150 employees */}
        <div
          className={`mt-5 rounded-2xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 bg-[#10271D] dark:bg-[#0D2115] text-white border transition-[border-color,box-shadow] duration-300 ${
            needsQuote
              ? 'border-[#65C94B] shadow-[0_20px_40px_-20px_rgba(101,201,75,0.45)]'
              : 'border-transparent dark:border-[#1A3D27]'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-white/10 text-[#65C94B] flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold tracking-tight flex flex-wrap items-center gap-2">
                More than {HR_PRICING_MAX_LISTED} employees?
                {needsQuote && (
                  <span className="price-swap inline-flex items-center gap-1 rounded-full bg-[#65C94B] text-[#10271D] px-2 py-0.5 text-[11px] font-semibold">
                    <Check className="w-3 h-3" />
                    Fits your team
                  </span>
                )}
              </h3>
              <p className="mt-1 text-sm text-[#B9CCBF] max-w-[60ch]">
                We will prepare a quote for your company size, with the same full feature access, all HR modules and customer support.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenDemo}
            className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 min-h-[44px] text-sm font-semibold bg-[#65C94B] hover:bg-[#78d65f] text-[#10271D] transition-all duration-200 active:scale-[0.98] group/cta"
          >
            <span>Get a quote</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
          </button>
        </div>

        {/* What every plan includes */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
          <div className="lg:col-span-4">
            <h3 className="text-xl font-bold text-[#10271D] dark:text-[#F8FAFC] tracking-tight">Included in every plan</h3>
            <p className="mt-2 text-sm text-[#566359] dark:text-[#9FB1A5] leading-relaxed">
              Launch or Expand, you get the same ravoHR. Nothing is held back for bigger plans.
            </p>
            <a
              href="#product-hr"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#278642] dark:text-[#65C94B] hover:underline underline-offset-4 group/link"
            >
              See every feature
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5" />
            </a>
          </div>
          <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
            {HR_FEATURE_GROUPS.map((group) => (
              <li key={group.title} className="flex items-start gap-2.5 text-sm">
                <CircleCheck className="w-4 h-4 mt-0.5 text-[#278642] dark:text-[#65C94B] shrink-0" />
                <span>
                  <span className="font-semibold text-[#10271D] dark:text-[#F8FAFC]">{group.title}</span>
                  <span className="block text-xs text-[#68736B] dark:text-[#9FB1A5] mt-0.5">{group.items[0]}</span>
                </span>
              </li>
            ))}
            <li className="flex items-start gap-2.5 text-sm">
              <Users className="w-4 h-4 mt-0.5 text-[#278642] dark:text-[#65C94B] shrink-0" />
              <span>
                <span className="font-semibold text-[#10271D] dark:text-[#F8FAFC]">Customer support</span>
                <span className="block text-xs text-[#68736B] dark:text-[#9FB1A5] mt-0.5">Help button with support tickets and live chat</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
