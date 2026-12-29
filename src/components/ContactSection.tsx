import React from 'react';
import { Mail, Clock, MailCheck, ArrowRight } from 'lucide-react';
import { ProductId } from '../types';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { DemoBookingForm } from './DemoBookingForm';
import { SALES_EMAIL } from '../utils/demoApi';

export interface ContactSectionProps {
  initialProduct?: ProductId;
  isModal?: boolean;
  onCloseModal?: () => void;
  /** Opens the Book a demo pop-up (the page itself has no form). */
  onOpenDemo?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialProduct = 'hr',
  isModal = false,
  onCloseModal,
  onOpenDemo
}) => {
  const { elementRef, isRevealed } = useScrollReveal();

  if (isModal) {
    return <DemoBookingForm initialProduct={initialProduct} onDone={onCloseModal} />;
  }

  return (
    <section
      id="contact"
      ref={elementRef}
      className={`py-20 md:py-28 bg-[#F6F8F3] dark:bg-[#0B0F17] scroll-mt-12 reveal-init transition-colors duration-300 ${
        isRevealed ? 'reveal-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <h2
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#10271D] dark:text-[#F8FAFC] tracking-tight leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Book a demo in under a minute.
            </h2>
            <p className="text-base sm:text-lg text-[#566359] dark:text-[#94A3B8] leading-relaxed max-w-[52ch]">
              A few quick questions. We'll email you a confirmation straight away, then our team will reach out to find a time that suits you.
            </p>

            <ul className="pt-2 space-y-3">
              {[
                { icon: Clock, title: 'One question at a time', text: 'Five quick taps and you are done.' },
                { icon: MailCheck, title: 'Confirmation by email', text: 'A copy of your request lands in your inbox.' }
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-xl bg-white dark:bg-[#111827] border border-[#E4E9E1] dark:border-[#1E293B] text-[#1E6B34] dark:text-[#65C94B] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-[#10271D] dark:text-[#F8FAFC]">{title}</span>
                    <span className="block text-sm text-[#566359] dark:text-[#94A3B8]">{text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="bg-white dark:bg-[#111827] rounded-2xl border border-[#E4E9E1] dark:border-[#1E293B] p-4 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#EAF6EC] dark:bg-[#65C94B]/10 text-[#1E6B34] dark:text-[#65C94B] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <span className="block text-xs font-semibold text-[#566359] dark:text-[#94A3B8]">Prefer email?</span>
                <a
                  href={`mailto:${SALES_EMAIL}`}
                  className="text-sm font-semibold text-[#10271D] dark:text-[#F8FAFC] hover:text-[#278642] dark:hover:text-[#65C94B] transition-colors"
                >
                  {SALES_EMAIL}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lg:self-center">
            <div className="rounded-2xl border border-[#E4E9E1] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-6 sm:p-8 text-center shadow-[0_24px_48px_-28px_rgba(16,39,29,0.35)]">
              <p className="text-lg font-bold text-[#10271D] dark:text-[#F8FAFC]">Ready when you are.</p>
              <p className="mt-1 text-sm text-[#566359] dark:text-[#94A3B8]">It takes about a minute.</p>
              <button
                type="button"
                onClick={onOpenDemo}
                className="group mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#278642] px-6 text-sm font-semibold text-white shadow-[0_14px_28px_-16px_rgba(39,134,66,0.8)] transition-[background-color,transform] duration-200 hover:bg-[#1F6E36] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#278642] focus-visible:ring-offset-2"
              >
                Book a demo <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
