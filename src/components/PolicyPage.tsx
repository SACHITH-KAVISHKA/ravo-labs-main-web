import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { POLICIES, Policy } from '../data/policies';
import { COMPANY, POLICY_EFFECTIVE_DATE } from '../data/company';
import { ThemeToggle } from './ThemeToggle';

/** Text with email addresses turned into links. */
const RichText: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/([\w.+-]+@[\w-]+\.[a-z]+)/).map((part, i) =>
      part.includes('@') ? (
        <a key={i} href={`mailto:${part}`} className="font-semibold text-[#1E6B34] underline underline-offset-2 dark:text-[#65C94B]">
          {part}
        </a>
      ) : (
        part
      )
    )}
  </>
);

export const PolicyPage: React.FC<{ policy: Policy }> = ({ policy }) => {
  useEffect(() => {
    document.title = `${policy.title} — Ravo Labs`;
  }, [policy.title]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F8F3] text-[#17251D] dark:bg-[#0B0F17] dark:text-[#F8FAFC]">
      <a href="#policy" className="skip-link">Skip to content</a>

      <header className="border-b border-[#E4E9E1] bg-white dark:border-[#1E293B] dark:bg-[#111827]">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="/" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#1E6B34] hover:underline dark:text-[#65C94B]">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Ravo Labs home
          </a>
          <ThemeToggle />
        </div>
      </header>

      <main id="policy" tabIndex={-1} className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 outline-none sm:px-6 sm:py-14">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#10271D] sm:text-4xl dark:text-[#F8FAFC]">{policy.title}</h1>
        <p className="mt-2 text-sm text-[#566359] dark:text-[#94A3B8]">
          Applies from: {POLICY_EFFECTIVE_DATE}
        </p>
        <p className="mt-5 text-base leading-relaxed text-[#3F4B43] dark:text-[#CBD5E1]">{policy.intro}</p>

        {policy.sections.map((section) => (
          <section key={section.heading} className="mt-9">
            <h2 className="text-xl font-bold text-[#10271D] dark:text-[#F8FAFC]">{section.heading}</h2>
            <div className="mt-3 space-y-3 text-base leading-relaxed text-[#3F4B43] dark:text-[#CBD5E1]">
              {section.lead && <p>{section.lead}</p>}
              {section.items && (
                <ul className="list-disc space-y-1.5 pl-5">
                  {section.items.map((item) => (
                    <li key={item}><RichText text={item} /></li>
                  ))}
                </ul>
              )}
              {section.paragraphs?.map((p) => (
                <p key={p}><RichText text={p} /></p>
              ))}
            </div>
          </section>
        ))}
      </main>

      <footer className="border-t border-[#E4E9E1] bg-white dark:border-[#1E293B] dark:bg-[#111827]">
        <div className="mx-auto max-w-3xl px-4 py-6 text-sm text-[#566359] sm:px-6 dark:text-[#94A3B8]">
          <nav aria-label="Policies" className="flex flex-wrap gap-x-6 gap-y-1">
            {POLICIES.map((p) => (
              <a
                key={p.id}
                href={p.path}
                aria-current={p.id === policy.id ? 'page' : undefined}
                className="inline-flex min-h-[44px] items-center font-semibold hover:underline aria-[current=page]:text-[#1E6B34] dark:aria-[current=page]:text-[#65C94B]"
              >
                {p.title}
              </a>
            ))}
          </nav>
          <p className="mt-2">© {new Date().getFullYear()} {COMPANY.legalName}</p>
        </div>
      </footer>
    </div>
  );
};
