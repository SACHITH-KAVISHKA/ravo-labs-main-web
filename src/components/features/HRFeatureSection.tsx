import React, { useState } from 'react';
import {
  Users,
  CalendarCheck,
  WalletCards,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  FileText,
  SlidersHorizontal,
  ChevronRight,
  UserCheck,
  Lock,
  Fingerprint,
  History,
  MonitorSmartphone,
  LucideIcon
} from 'lucide-react';
import { PRODUCT_DETAILS, HR_FEATURE_GROUPS } from '../../data/products';
import { HRBentoGrid, HRNumbers } from './HRBentoGrid';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const ICONS: Record<string, LucideIcon> = {
  Users,
  CalendarCheck,
  WalletCards,
  ShieldCheck,
  FileText,
  SlidersHorizontal,
  UserCheck,
  Lock,
  Fingerprint,
  History,
  MonitorSmartphone
};

interface HRFeatureSectionProps {
  onOpenDemo: () => void;
}

export const HRFeatureSection: React.FC<HRFeatureSectionProps> = ({ onOpenDemo }) => {
  const [activeWorkflowStep, setActiveWorkflowStep] = useState<number>(1);
  const { elementRef, isRevealed } = useScrollReveal();
  const hrDetails = PRODUCT_DETAILS.hr;

  const workflowSteps = [
    {
      step: 1,
      title: '01. Set Up People & Salary Rules',
      desc: 'Add employee profiles and files, then build salary components, templates and your own pay rules without any coding.',
      highlight: 'Custom Rule Builder',
      cards: [
        { title: 'Employee Profiles & Files', text: 'Departments, designations, custom fields, encrypted bank details and document checklists that show what is missing.' },
        { title: '12 Ways to Calculate Pay', text: 'Fixed, per day, quantity × rate, percentage, targets, tiers, full-attendance allowance, daily sales incentive and more.' },
        { title: 'Test Before Switching On', text: 'Commissions, dealer rates, incentives and allowances, with a template preview that shows each calculation step.' }
      ]
    },
    {
      step: 2,
      title: '02. Capture Attendance & Leave',
      desc: 'Hikvision fingerprint and face devices send punches straight in. Track leave, overtime and shifts, then close the month.',
      highlight: 'Hikvision Punch Sync',
      cards: [
        { title: 'Fingerprint & Face Devices', text: 'Hikvision devices send punches straight to ravoHR. You can also upload device export files.' },
        { title: 'Leave That Fits Your Rules', text: 'Annual and monthly leave, half days and short leave in hours. Monthly leave can cover absences automatically.' },
        { title: 'Overtime & Month Closing', text: 'Normal rate ×1.5 and holiday rate ×2.0 with an approval step, then attendance is closed before payroll.' }
      ]
    },
    {
      step: 3,
      title: '03. Calculate, Check, Approve',
      desc: 'Contributions and tax are worked out from your rules. A second person must approve before anything is paid.',
      highlight: 'Two-Person Check',
      cards: [
        { title: 'Contributions & Tax', text: 'Worked out automatically from the rules you set, such as EPF 8% / 12%, ETF 3% and APIT in Sri Lanka.' },
        { title: 'Two-Person Approval', text: 'The person who prepares a payroll can never approve it. Every approver must confirm; a rejection needs a reason.' },
        { title: 'Advances & Loans', text: 'Salary advances and staff loans are taken off salary automatically.' }
      ]
    },
    {
      step: 4,
      title: '04. Lock, Pay & Report',
      desc: 'Approved months are frozen for good. Print payslips, send the bank transfer sheet and file EPF and ETF reports.',
      highlight: 'Locked Payroll Month',
      cards: [
        { title: 'Locked Months', text: 'Payslips and figures can never be changed. Corrections go into the next month, so records match what was paid.' },
        { title: 'Payslips Your Way', text: 'Custom payslip layout, dot-matrix printing, and a prepared-by signature by hand or electronic.' },
        { title: 'Reports & Exports', text: 'Salary summary, bank transfer sheet and statutory reports, plus Excel, CSV and PDF exports.' }
      ]
    }
  ];

  return (
    <section
      id="product-hr"
      ref={elementRef}
      className={`py-20 md:py-28 bg-[#FFFFFF] dark:bg-[#07170E] text-[#17251D] dark:text-[#F8FAFC] border-b border-[#E4E9E1] dark:border-[#1A3D27] scroll-mt-12 transition-colors duration-200 reveal-init ${
        isRevealed ? 'reveal-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Top Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold text-[#278642] dark:text-[#65C94B] bg-[#E8F5EB] dark:bg-[#163823] border border-[#278642]/20 dark:border-[#278642]/40 mb-3">
            <Users className="w-3.5 h-3.5" />
            <span>ravoHR · Customizable HR & Payroll</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#10271D] dark:text-[#F8FAFC] tracking-tight leading-[1.15]" style={{ textWrap: 'balance' }}>
            HR and payroll, customized to how your company works.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#566359] dark:text-[#9FB1A5] leading-relaxed">
            {hrDetails.summary}
          </p>
        </div>

        {/* 3-Step Interactive Workflow Demonstration */}
        <div className="bg-[#F6F8F3] dark:bg-[#0D2115] border border-[#E4E9E1] dark:border-[#1A3D27] rounded-2xl p-6 lg:p-8 mb-16 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-[#E4E9E1] dark:border-[#1A3D27]">
            <div>
              <h3 className="text-xl font-bold text-[#10271D] dark:text-[#F8FAFC]">
                Calculate, check, approve, lock
              </h3>
            </div>
            <span className="text-xs text-[#68736B] dark:text-[#9FB1A5] font-mono">
              Step {activeWorkflowStep} of {workflowSteps.length} Selected
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {workflowSteps.map((ws, i) => {
              const isSelected = activeWorkflowStep === ws.step;
              return (
                <button
                  key={ws.step}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveWorkflowStep(ws.step)}
                  className={`p-4 rounded-xl text-left border transition-[transform,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer active:scale-[0.99] ${
                    isSelected
                      ? 'bg-white dark:bg-[#163823] border-[#278642] dark:border-[#65C94B] shadow-md ring-1 ring-[#278642] dark:ring-[#65C94B] -translate-y-0.5'
                      : 'bg-white/70 dark:bg-[#07170E]/80 border-[#E4E9E1] dark:border-[#1A3D27] hover:bg-white dark:hover:bg-[#112a1a] hover:border-[#278642]/40 text-[#566359] dark:text-[#9FB1A5]'
                  }`}
                >
                  <span
                    className={`text-xs font-bold block mb-1 transition-colors ${
                      isSelected ? 'text-[#278642] dark:text-[#65C94B]' : 'text-[#68736B] dark:text-[#9FB1A5]'
                    }`}
                  >
                    {ws.title}
                  </span>
                  <p className="text-xs text-[#17251D] dark:text-[#F8FAFC] leading-relaxed line-clamp-3">
                    {ws.desc}
                  </p>
                  <div className="mt-3 pt-2 border-t border-slate-100 dark:border-[#1A3D27] flex items-center justify-between text-[11px] font-semibold text-[#278642] dark:text-[#65C94B]">
                    <span>{ws.highlight}</span>
                    <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-200 ${isSelected ? 'translate-x-0.5' : ''}`} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Workflow Contextual Visual State with smooth fade */}
          <div className="bg-white dark:bg-[#07170E] rounded-xl border border-[#E4E9E1] dark:border-[#1A3D27] p-5 transition-all duration-300 min-h-[110px]">
            <div key={activeWorkflowStep} className="price-swap">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                {workflowSteps[activeWorkflowStep - 1].cards.map((card) => (
                  <div
                    key={card.title}
                    className="p-3 bg-[#F2F8F4] dark:bg-[#0D2115] rounded-lg border border-[#278642]/20 dark:border-[#1A3D27] hover:border-[#278642]/40 transition-colors"
                  >
                    <span className="font-bold text-[#183124] dark:text-[#65C94B] block mb-1">{card.title}</span>
                    <p className="text-[#566359] dark:text-[#9FB1A5]">{card.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* What makes ravoHR special: bento grid of live-feeling product snippets */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#10271D] dark:text-[#F8FAFC] tracking-tight" style={{ textWrap: 'balance' }}>
            What makes ravoHR special
          </h3>
          <button
            type="button"
            onClick={onOpenDemo}
            className="group self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-white bg-[#278642] hover:bg-[#206f36] transition-[background-color,transform] duration-200 shadow-[0_6px_16px_-6px_rgba(39,134,66,0.6)] active:scale-[0.98]"
          >
            <span>Discuss Your HR Requirements</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
        <HRBentoGrid />

        <div className="mt-6">
          <HRNumbers />
        </div>

        {/* Complete Feature List */}
        <div className="mt-20">
          <div className="max-w-3xl mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#10271D] dark:text-[#F8FAFC] tracking-tight">
              Everything your HR and payroll team needs
            </h3>
            <p className="mt-2 text-sm text-[#566359] dark:text-[#9FB1A5] leading-relaxed">
              Replace Excel salary sheets and paper employee files with one system your whole HR team can use.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HR_FEATURE_GROUPS.map((group) => {
              const Icon = ICONS[group.iconName] ?? CheckCircle2;
              return (
                <div
                  key={group.title}
                  className="p-5 rounded-2xl bg-[#F6F8F3] dark:bg-[#0D2115] border border-[#E4E9E1] dark:border-[#1A3D27] hover:border-[#278642]/40 dark:hover:border-[#2E8B45] transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-[#E8F5EB] dark:bg-[#163823] text-[#278642] dark:text-[#65C94B] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-bold text-[#10271D] dark:text-[#F8FAFC]">{group.title}</h4>
                  </div>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#566359] dark:text-[#9FB1A5] leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#278642] dark:text-[#65C94B] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
