import React from 'react';
import {
  WalletCards,
  UserCheck,
  Lock,
  SlidersHorizontal,
  Fingerprint,
  ShieldCheck,
  History,
  Check,
  Clock3,
  Database,
  LucideIcon
} from 'lucide-react';
import { trackPointer } from '../../utils/pointer';
import { useCountUp } from '../../hooks/useCountUp';

const formatRupees = (value: number) => new Intl.NumberFormat('en-US').format(value);

interface BentoCellProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
  children: React.ReactNode;
}

/** One bento tile: copy on top, a small live-feeling product snippet below. */
const BentoCell: React.FC<BentoCellProps> = ({ icon: Icon, title, description, className = '', children }) => (
  <li
    onPointerMove={trackPointer}
    className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[#E4E9E1] dark:border-[#1A3D27] bg-white dark:bg-[#0B1C12] p-5 sm:p-6 shadow-[0_8px_24px_-18px_rgba(16,39,29,0.3)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#278642]/40 dark:hover:border-[#2E8B45]/60 hover:shadow-[0_20px_40px_-22px_rgba(39,134,66,0.45)] ${className}`}
  >
    <div aria-hidden="true" className="spotlight-layer pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <div className="relative flex items-start gap-3">
      <div className="w-9 h-9 rounded-xl bg-[#E8F5EB] dark:bg-[#163823] text-[#278642] dark:text-[#65C94B] flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <h4 className="text-base font-bold text-[#10271D] dark:text-[#F8FAFC] tracking-tight">{title}</h4>
        <p className="mt-1 text-sm text-[#566359] dark:text-[#9FB1A5] leading-relaxed">{description}</p>
      </div>
    </div>
    <div className="relative mt-5 flex-1 flex flex-col justify-end" aria-hidden="true">
      {children}
    </div>
  </li>
);

const snippetBox =
  'rounded-xl border border-[#E4E9E1] dark:border-[#1A3D27] bg-[#F6F8F3] dark:bg-[#07170E] p-3.5 text-xs';

/* --- Micro-UI snippets (decorative, sample data) --- */

const PayrollSnippet: React.FC = () => {
  const basic = 85000;
  const rows = [
    { label: 'Basic salary', value: basic, tone: 'base' },
    { label: 'EPF employee 8%', value: -(basic * 0.08), tone: 'minus' },
    { label: 'EPF employer 12%', value: basic * 0.12, tone: 'employer' },
    { label: 'ETF employer 3%', value: basic * 0.03, tone: 'employer' }
  ];
  const steps = ['Calculate', 'Check', 'Approve', 'Lock'];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
      <div className={`${snippetBox} sm:col-span-3`}>
        <div className="flex items-center justify-between text-[11px] font-semibold text-[#68736B] dark:text-[#9FB1A5] mb-2">
          <span>Sample payslip · Sri Lanka rules</span>
          <span>LKR</span>
        </div>
        <ul className="space-y-1.5">
          {rows.map((row) => (
            <li key={row.label} className="flex items-center justify-between gap-3">
              <span className="text-[#566359] dark:text-[#9FB1A5]">{row.label}</span>
              <span
                className={`font-semibold tabular-nums ${
                  row.tone === 'minus'
                    ? 'text-[#B4432D] dark:text-[#F28B74]'
                    : row.tone === 'employer'
                    ? 'text-[#278642] dark:text-[#65C94B]'
                    : 'text-[#10271D] dark:text-[#F8FAFC]'
                }`}
              >
                {row.value < 0 ? '−' : ''}
                {formatRupees(Math.abs(row.value))}
              </span>
            </li>
          ))}
          <li className="flex items-center justify-between gap-3 pt-1.5 border-t border-dashed border-[#DCE3D9] dark:border-[#1A3D27]">
            <span className="text-[#566359] dark:text-[#9FB1A5]">APIT</span>
            <span className="font-medium text-[#68736B] dark:text-[#9FB1A5]">From official tax table</span>
          </li>
        </ul>
      </div>
      <div className={`${snippetBox} sm:col-span-2 flex flex-col justify-between gap-3`}>
        <span className="text-[11px] font-semibold text-[#68736B] dark:text-[#9FB1A5]">Monthly run</span>
        <ol className="space-y-2">
          {steps.map((step, index) => (
            <li key={step} className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-[#278642] text-white flex items-center justify-center shrink-0">
                {index === 3 ? <Lock className="w-2.5 h-2.5" /> : <Check className="w-3 h-3" />}
              </span>
              <span className="font-semibold text-[#10271D] dark:text-[#F8FAFC]">{step}</span>
            </li>
          ))}
        </ol>
        <div className="h-1.5 rounded-full bg-[#E4E9E1] dark:bg-[#1A3D27] overflow-hidden">
          <div className="step-fill h-full w-full rounded-full bg-[#278642] dark:bg-[#65C94B]" />
        </div>
      </div>
    </div>
  );
};

const ApprovalSnippet: React.FC = () => (
  <ul className={`${snippetBox} space-y-2.5`}>
    {[
      { role: 'Prepared by', name: 'Nimali P.', done: true },
      { role: 'Approver 1', name: 'Kasun R.', done: true },
      { role: 'Approver 2', name: 'Dilini S.', done: false }
    ].map((person) => (
      <li key={person.role} className="flex items-center justify-between gap-2">
        <span>
          <span className="block text-[11px] text-[#68736B] dark:text-[#9FB1A5]">{person.role}</span>
          <span className="font-semibold text-[#10271D] dark:text-[#F8FAFC]">{person.name}</span>
        </span>
        {person.done ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F5EB] dark:bg-[#163823] px-2 py-0.5 text-[11px] font-semibold text-[#278642] dark:text-[#65C94B]">
            <Check className="w-3 h-3" /> Confirmed
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF6E5] dark:bg-[#3A2A0C] px-2 py-0.5 text-[11px] font-semibold text-[#9A6200] dark:text-[#F5C46B]">
            <span className="soft-pulse w-1.5 h-1.5 rounded-full bg-current" /> Waiting
          </span>
        )}
      </li>
    ))}
  </ul>
);

const LockedMonthsSnippet: React.FC = () => (
  <div className={snippetBox}>
    <div className="grid grid-cols-3 gap-2">
      {[
        { month: 'Aug', locked: true },
        { month: 'Sep', locked: true },
        { month: 'Oct', locked: false }
      ].map((m) => (
        <div
          key={m.month}
          className={`rounded-lg border px-2 py-2 text-center ${
            m.locked
              ? 'border-[#278642]/30 bg-white dark:bg-[#0D2115] text-[#10271D] dark:text-[#F8FAFC]'
              : 'border-dashed border-[#DCE3D9] dark:border-[#1A3D27] text-[#68736B] dark:text-[#9FB1A5]'
          }`}
        >
          <span className="block font-semibold">{m.month}</span>
          <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold">
            {m.locked ? <Lock className="w-2.5 h-2.5 text-[#278642] dark:text-[#65C94B]" /> : <Clock3 className="w-2.5 h-2.5" />}
            {m.locked ? 'Locked' : 'Open'}
          </span>
        </div>
      ))}
    </div>
    <p className="mt-2.5 text-[11px] text-[#68736B] dark:text-[#9FB1A5]">Sep correction → added to Oct payroll</p>
  </div>
);

const RuleSnippet: React.FC = () => (
  <div className={`${snippetBox} space-y-2`}>
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="rounded-md bg-white dark:bg-[#0D2115] border border-[#E4E9E1] dark:border-[#1A3D27] px-1.5 py-0.5 font-semibold text-[#10271D] dark:text-[#F8FAFC]">When</span>
      <span className="text-[#566359] dark:text-[#9FB1A5]">monthly sales</span>
      <span className="font-semibold text-[#10271D] dark:text-[#F8FAFC]">≥ target</span>
    </div>
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="rounded-md bg-white dark:bg-[#0D2115] border border-[#E4E9E1] dark:border-[#1A3D27] px-1.5 py-0.5 font-semibold text-[#10271D] dark:text-[#F8FAFC]">Pay</span>
      <span className="text-[#566359] dark:text-[#9FB1A5]">commission</span>
      <span className="font-semibold text-[#278642] dark:text-[#65C94B]">+ 2%</span>
    </div>
    <div className="flex items-center justify-between pt-2 border-t border-[#E4E9E1] dark:border-[#1A3D27]">
      <span className="font-semibold text-[#278642] dark:text-[#65C94B]">Test rule</span>
      <span className="inline-flex h-4 w-7 items-center rounded-full bg-[#DCE3D9] dark:bg-[#1A3D27] p-0.5">
        <span className="h-3 w-3 rounded-full bg-white shadow-sm" />
      </span>
    </div>
  </div>
);

const PunchFeedSnippet: React.FC = () => (
  <ul className={`${snippetBox} space-y-1.5 min-h-[7.5rem]`}>
    {[
      { name: 'S. Rajendran', device: 'Warehouse', method: 'Fingerprint', time: '09:11' },
      { name: 'M. Perera', device: 'Finance wing', method: 'Fingerprint', time: '08:52' },
      { name: 'L. Thorne', device: 'Main gate', method: 'Face', time: '08:45' }
    ].map((punch, index) => (
      <li
        key={punch.name}
        className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 ${
          index === 0 ? 'bg-white dark:bg-[#0D2115] ring-1 ring-[#278642]/25' : 'bg-white/60 dark:bg-[#0D2115]/60'
        }`}
      >
        <span className="min-w-0 truncate flex items-center gap-1.5">
          {index === 0 && <span className="soft-pulse w-1.5 h-1.5 rounded-full bg-[#278642] dark:bg-[#65C94B] shrink-0" />}
          <span className="font-semibold text-[#10271D] dark:text-[#F8FAFC]">{punch.name}</span>
          <span className="text-[#68736B] dark:text-[#9FB1A5]"> · {punch.method}</span>
        </span>
        <span className="font-mono tabular-nums text-[#278642] dark:text-[#65C94B] shrink-0">{punch.time}</span>
      </li>
    ))}
  </ul>
);

const SeparationSnippet: React.FC = () => (
  <div className={`${snippetBox} grid grid-cols-3 gap-2`}>
    {['Company A', 'Company B', 'Company C'].map((company) => (
      <div key={company} className="rounded-lg bg-white dark:bg-[#0D2115] border border-[#E4E9E1] dark:border-[#1A3D27] p-2.5 text-center">
        <Database className="w-4 h-4 mx-auto text-[#278642] dark:text-[#65C94B]" />
        <span className="mt-1.5 block font-semibold text-[#10271D] dark:text-[#F8FAFC] truncate">{company}</span>
        <span className="mt-0.5 inline-flex items-center gap-1 text-[10px] text-[#68736B] dark:text-[#9FB1A5]">
          <Lock className="w-2.5 h-2.5" /> Encrypted
        </span>
      </div>
    ))}
  </div>
);

const AuditSnippet: React.FC = () => (
  <ul className={`${snippetBox} divide-y divide-[#E4E9E1] dark:divide-[#1A3D27]`}>
    {[
      { who: 'Kasun R.', what: 'approved October payroll', when: '10:42' },
      { who: 'Nimali P.', what: 'changed basic salary for EMP-0142', when: '09:15' },
      { who: 'Dilini S.', what: 'added a public holiday', when: 'Yesterday' }
    ].map((entry) => (
      <li key={entry.what} className="flex items-center justify-between gap-3 py-1.5 first:pt-0 last:pb-0">
        <span className="min-w-0 truncate text-[#566359] dark:text-[#9FB1A5]">
          <span className="font-semibold text-[#10271D] dark:text-[#F8FAFC]">{entry.who}</span> {entry.what}
        </span>
        <span className="shrink-0 tabular-nums text-[#68736B] dark:text-[#9FB1A5]">{entry.when}</span>
      </li>
    ))}
  </ul>
);

export const HRBentoGrid: React.FC = () => (
  <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4" aria-label="What makes ravoHR special">
    <BentoCell
      icon={WalletCards}
      title="Payroll done right, in any country"
      description="Set up the contributions and tax rules your country uses and they are worked out automatically. Each month runs in order: calculate, check, approve, lock."
      className="md:col-span-2 lg:col-span-4"
    >
      <PayrollSnippet />
    </BentoCell>
    <BentoCell
      icon={UserCheck}
      title="Two-person check on every payroll"
      description="The person who prepares a payroll can never approve it. Every selected approver must confirm."
      className="lg:col-span-2"
    >
      <ApprovalSnippet />
    </BentoCell>
    <BentoCell
      icon={Lock}
      title="Locked months never change"
      description="Approved payslips and figures are frozen for good. Corrections go into the next month."
      className="lg:col-span-2"
    >
      <LockedMonthsSnippet />
    </BentoCell>
    <BentoCell
      icon={SlidersHorizontal}
      title="Your own salary rules, no coding"
      description="Commissions, targets, dealer rates, incentives and allowances. Test a rule before switching it on."
      className="lg:col-span-2"
    >
      <RuleSnippet />
    </BentoCell>
    <BentoCell
      icon={Fingerprint}
      title="Fingerprint and face devices"
      description="Hikvision devices send punches straight to ravoHR. Device export files can be uploaded too."
      className="lg:col-span-2"
    >
      <PunchFeedSnippet />
    </BentoCell>
    <BentoCell
      icon={ShieldCheck}
      title="Every company's data kept separate"
      description="Each company has its own database, and all files are stored encrypted."
      className="lg:col-span-3"
    >
      <SeparationSnippet />
    </BentoCell>
    <BentoCell
      icon={History}
      title="Every change is recorded"
      description="The audit log shows who changed what, and when."
      className="md:col-span-2 lg:col-span-3"
    >
      <AuditSnippet />
    </BentoCell>
  </ul>
);

/* --- ravoHR in numbers (real product facts only) --- */

const NumberStat: React.FC<{ value: number; suffix?: string; label: string }> = ({ value, suffix = '', label }) => {
  const { ref, value: shown } = useCountUp<HTMLSpanElement>(value);
  return (
    <div className="bg-[#F6F8F3] dark:bg-[#0D2115] px-5 py-5 sm:py-6">
      <dt className="sr-only">{label}</dt>
      <dd>
        <span ref={ref} aria-hidden="true" className="block text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] tabular-nums text-[#10271D] dark:text-[#F8FAFC]">
          {shown}
          {suffix}
        </span>
        <span className="sr-only">
          {value}
          {suffix}
        </span>
        <span aria-hidden="true" className="mt-1.5 block text-sm text-[#566359] dark:text-[#9FB1A5]">{label}</span>
      </dd>
    </div>
  );
};

export const HRNumbers: React.FC = () => (
  <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl border border-[#E4E9E1] dark:border-[#1A3D27] bg-[#E4E9E1] dark:bg-[#1A3D27] overflow-hidden">
    <NumberStat value={12} label="ways to calculate pay" />
    <NumberStat value={17} label="permission settings for your HR team" />
    <NumberStat value={2} suffix="+" label="people check every payroll" />
    <NumberStat value={0} label="edits once a month is locked" />
  </dl>
);
