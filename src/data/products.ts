import { ProductTheme, ProductDetails, FAQItem } from '../types';

export const PRODUCTS_CONFIG: Record<'hr' | 'fuel' | 'pos', ProductTheme> = {
  hr: {
    id: 'hr',
    name: 'ravoHR',
    tagline: 'HR and payroll in one place',
    eyebrow: 'ravoHR · Customizable HR & Payroll',
    headline: 'Payroll, people and files. All in one place.',
    description:
      'Customizable HR and payroll for companies in any country. Your own salary, contribution and tax rules, a two-person approval check, and approved payslips that are kept as a fixed record.',
    primaryCta: 'Explore ravoHR',
    secondaryCta: 'Book a Demo',
    benefits: [
      { title: 'Your rules, any country', description: 'Set up the contributions and tax rules you need. Sri Lankan EPF, ETF and APIT come ready to use.' },
      { title: 'Two-person check', description: 'The person who prepares a payroll can never approve it. Every approver must confirm.' },
      { title: 'Locked months', description: 'Once locked, a month cannot be reopened. Corrections go into the next month.' }
    ],
    primaryColor: '#278642',
    accentColor: '#2E8B45',
    highlightColor: '#78C85A',
    badgeBg: '#E8F5EB',
    badgeText: '#183124',
    cardBg: '#FFFFFF',
    isDark: false,
    status: 'Available for Guided Demo',
    availabilityNote: 'Customizable for any country. Replaces Excel salary sheets and paper files.'
  },
  fuel: {
    id: 'fuel',
    name: 'Ravo Fuel',
    tagline: 'Operational Fuel Station Platform',
    eyebrow: 'RAVO FUEL · FUEL STATION MANAGEMENT',
    headline: 'Take control of every litre and every transaction.',
    description:
      'Bring fuel stock, tank measurements, pump readings, shift operations, sales reconciliation, and station reporting into a unified fuel management experience.',
    primaryCta: 'Explore Ravo Fuel',
    secondaryCta: 'Discuss Requirements',
    benefits: [
      { title: 'Fuel inventory visibility', description: 'Live tank level monitoring, delivery logging, and automatic ullage calculations.' },
      { title: 'Pump & shift balance', description: 'Instant opening/closing meter reading checks against attendant cash and card collections.' },
      { title: 'Station performance', description: 'Automated daily sales reports, variance alerts, and multi-dispenser tracking.' }
    ],
    primaryColor: '#0284C7',
    accentColor: '#0284C7',
    highlightColor: '#38BDF8',
    badgeBg: '#EFF6FF',
    badgeText: '#0369A1',
    cardBg: '#FFFFFF',
    isDark: false,
    status: 'Available for Guided Demo',
    availabilityNote: 'Operational console available for station owner evaluations.'
  },
  pos: {
    id: 'pos',
    name: 'Ravo POS',
    tagline: 'Point-of-Sale for Food & Beverage',
    eyebrow: 'RAVO POS · SMARTER POINT OF SALE',
    headline: 'Serve faster. Sell smarter. Keep your business moving.',
    description:
      'Give bakeries, restaurants, cafés, and retail food businesses a clearer way to manage orders, billing, menus, stock, and daily sales.',
    primaryCta: 'Explore Ravo POS',
    secondaryCta: 'Request a Demo',
    benefits: [
      { title: 'Faster order handling', description: 'Speedy touch-friendly order entry, split billings, and customizable menu modifier keys.' },
      { title: 'Clear sales visibility', description: 'Real-time category breakdown, payment settlement summaries, and shift closing reports.' },
      { title: 'Connected stock management', description: 'Real-time recipe ingredient deduction and low-stock replenishment notices.' }
    ],
    primaryColor: '#7756D9',
    accentColor: '#7756D9',
    highlightColor: '#A78BFA',
    badgeBg: '#F3EEFF',
    badgeText: '#37276B',
    cardBg: '#FFFFFF',
    isDark: false,
    status: 'Available for Guided Demo',
    availabilityNote: 'Made for bakeries, cafes, and quick-service dining.'
  }
};

export const PRODUCT_DETAILS: Record<'hr' | 'fuel' | 'pos', ProductDetails> = {
  hr: {
    id: 'hr',
    title: 'ravoHR — HR and payroll in one place',
    subtitle: 'Customizable HR & Payroll for Any Country',
    summary:
      'Built to fit your company, wherever you operate. ravoHR replaces Excel salary sheets and paper employee files with one customizable system for people, attendance, leave, payroll, payslips and reports.',
    industryTarget: 'Companies in any country moving off Excel salary sheets and paper employee files.',
    keyFeatures: [
      {
        title: 'Payroll done right, in any country',
        description: 'Set up the contributions and tax rules your country uses, and they are worked out automatically. Sri Lankan EPF 8% / 12%, ETF 3% and APIT come ready to use. Each month runs in order: calculate, check, approve, lock.',
        iconName: 'WalletCards'
      },
      {
        title: 'Two-person check on every payroll',
        description: 'The person who prepares a payroll can never approve it. Every selected approver must confirm, and anyone who rejects must give a reason.',
        iconName: 'UserCheck'
      },
      {
        title: 'Locked months stay locked',
        description: 'Approved payslips and figures are kept as a fixed record. Only a Director can reverse an approval, and only before the month is locked. After that, corrections go into the next month.',
        iconName: 'Lock'
      },
      {
        title: 'Your own salary rules, no coding',
        description: 'The Custom Rule Builder handles commissions, targets, dealer rates, incentives and allowances. You can test a rule before switching it on.',
        iconName: 'SlidersHorizontal'
      },
      {
        title: 'Works with fingerprint and face devices',
        description: 'Hikvision attendance devices send punches straight to ravoHR. You can also upload device export files.',
        iconName: 'Fingerprint'
      },
      {
        title: "Every company's data is kept fully separate",
        description: 'Each company has its own database, and all files are stored encrypted.',
        iconName: 'ShieldCheck'
      },
      {
        title: 'Every change is recorded',
        description: 'The audit log shows who changed what, and when.',
        iconName: 'History'
      }
    ],
    deliverables: [
      'Guided "Getting Started" company setup',
      'Salary components, templates and custom rules',
      'Hikvision attendance device connection',
      'HR team roles and permission setup'
    ]
  },
  fuel: {
    id: 'fuel',
    title: 'Ravo Fuel — Precision Station Management',
    subtitle: 'Fuel Stock, Dispenser, and Shift Reconciliation',
    summary:
      'Built specifically for single and multi-pump fuel station operators. Helps you reconcile each day, spot fuel stock losses, and balance attendant cash settlements.',
    industryTarget: 'Independent fuel stations, highway service stations, and regional fuel distribution networks.',
    keyFeatures: [
      {
        title: 'Live Underground Tank Monitoring',
        description: 'Track tank stock levels, dips, deliveries, and water bottom levels with intuitive graphical representations.',
        iconName: 'Fuel'
      },
      {
        title: 'Pump Meter Shift Logs',
        description: 'Record electronic and mechanical pump totalizer readings at every shift changeover to verify litres dispensed.',
        iconName: 'Gauge'
      },
      {
        title: 'Shift Cash & Card Reconciliation',
        description: 'Compare physical cash collected and POS card receipts against expected sales from pump meters automatically.',
        iconName: 'ClipboardCheck'
      },
      {
        title: 'Discrepancy & Shrinkage Detection',
        description: 'Flag volume variances beyond calibrated dispenser tolerances to rapidly investigate leaks or calibration drift.',
        iconName: 'AlertTriangle'
      },
      {
        title: 'Supplier Delivery Auditing',
        description: 'Log bowser tanker arrivals, invoiced volumes, invoice numbers, and before/after dip readings for invoice verification.',
        iconName: 'Truck'
      },
      {
        title: 'Consolidated Station Reports',
        description: 'Generate daily station summaries, fuel margin breakdowns, lubricant sales, and shift performance audits.',
        iconName: 'BarChart3'
      }
    ],
    deliverables: [
      'Station tank layout calibration setup',
      'Attendant shift protocol configuration',
      'Multi-nozzle meter assignment',
      'Daily reconciliation report templates'
    ]
  },
  pos: {
    id: 'pos',
    title: 'Ravo POS — Modern Hospitality & Bakery Billing',
    subtitle: 'Point-of-Sale System for Food Businesses',
    summary:
      'Made for busy counters. Ideal for bakeries, cafes, quick-service eateries, and bistros requiring intuitive touch billing and accurate order flow.',
    industryTarget: 'Bakeries, pastry shops, specialty coffee bars, fast-casual restaurants, and food counters.',
    keyFeatures: [
      {
        title: 'Rapid Touch Order Entry',
        description: 'Categorized visual menu grid with quick modifier options (milk choices, cake sizes, packaging options).',
        iconName: 'ShoppingBag'
      },
      {
        title: 'Flexible Payment Methods',
        description: 'Seamlessly split checks, handle multiple payments (cash, card, QR wallets), and apply configurable promotional discounts.',
        iconName: 'CreditCard'
      },
      {
        title: 'Recipe & Ingredient Tracking',
        description: 'Deduct bulk flour, butter, espresso beans, or dairy inventory automatically as finished items are rung up.',
        iconName: 'Boxes'
      },
      {
        title: 'Day-End X & Z Financial Reports',
        description: 'Instant end-of-day register closure reports with tax breakdowns, tender totals, and cash drawer audit.',
        iconName: 'Receipt'
      },
      {
        title: 'Kitchen & Counter Ticket Routing',
        description: 'Direct order dispatch to kitchen display systems or receipt printers by production station.',
        iconName: 'UtensilsCrossed'
      },
      {
        title: 'Multi-Terminal Syncing',
        description: 'Synchronize orders between takeout registers, barista counters, and table staff.',
        iconName: 'Layers'
      }
    ],
    deliverables: [
      'Menu taxonomy and modifier setup',
      'Receipt printing and tax customization',
      'Cash drawer and scanner pairing',
      'Staff cashier onboarding and permissions'
    ]
  }
};

export interface FeatureGroup {
  title: string;
  iconName: string;
  items: string[];
}

export const HR_FEATURE_GROUPS: FeatureGroup[] = [
  {
    title: 'People and files',
    iconName: 'Users',
    items: [
      'Employee profiles, departments and designations, custom fields',
      'Bank details (encrypted), emergency contacts',
      'Document checklists per department, upload and track missing documents'
    ]
  },
  {
    title: 'Attendance and leave',
    iconName: 'CalendarCheck',
    items: [
      'Spreadsheet-style monthly attendance grid',
      'Work-week templates, public holidays, half days, shifts',
      'Annual and monthly leave, half-day and short leave (hours)',
      'Monthly leave can cover absences automatically',
      'Overtime: normal rate ×1.5, holiday rate ×2.0, with an approval step',
      'Monthly attendance closing before payroll'
    ]
  },
  {
    title: 'Salary and payroll',
    iconName: 'WalletCards',
    items: [
      'Salary components and templates, plus changes for a single employee',
      '12 ways to calculate pay: fixed, per day, quantity × rate, percentage, targets, tiers, full-attendance allowance, daily sales incentive, custom rules and more',
      'Outlet daily sales and incentive entry, with an approval step',
      'Salary advances and staff loans, taken off salary automatically',
      'Salary template preview that shows each calculation step'
    ]
  },
  {
    title: 'Payslips and reports',
    iconName: 'FileText',
    items: [
      'Payslip layout you can customise; dot-matrix printing supported',
      'Prepared-by signature, signed by hand or as an electronic signature',
      'Salary summary with saved views, bank transfer sheet, and statutory reports such as the Sri Lankan EPF C-Form and ETF report',
      'Payroll, attendance and team analysis: charts and Excel, CSV and PDF exports'
    ]
  },
  {
    title: 'Employee self-service portal',
    iconName: 'UserCheck',
    items: [
      'Employees see their payslips and pay history',
      'They can request leave and salary advances online'
    ]
  },
  {
    title: 'Team and security',
    iconName: 'ShieldCheck',
    items: [
      'Invite your HR team and choose their roles (17 permission settings)',
      'Email sign-in code for payroll users, automatic logout when idle',
      "Platform support can open your company only with your Director's approval, for a time limit you choose"
    ]
  },
  {
    title: 'Easy to use',
    iconName: 'MonitorSmartphone',
    items: [
      'Works on phone, tablet and computer',
      'Light, dark and glass themes',
      'Guided "Getting Started" checklist for new companies',
      'Help button with support tickets and live chat',
      'Message when your internet connection drops or comes back'
    ]
  }
];

export interface PricingPlan {
  id: string;
  name: string;
  minEmployees: number;
  maxEmployees: number;
  monthlyPrice: number;
  features: string[];
}

export const HR_PLAN_FEATURES = ['Full feature access', 'All HR modules', 'Customer support'];

/** ravoHR monthly plans in Sri Lankan rupees (LKR), priced by employee count. */
export const HR_PRICING_PLANS: PricingPlan[] = [
  { id: 'launch', name: 'Launch', minEmployees: 1, maxEmployees: 20, monthlyPrice: 7500, features: HR_PLAN_FEATURES },
  { id: 'grow', name: 'Grow', minEmployees: 21, maxEmployees: 50, monthlyPrice: 12500, features: HR_PLAN_FEATURES },
  { id: 'scale', name: 'Scale', minEmployees: 51, maxEmployees: 100, monthlyPrice: 18500, features: HR_PLAN_FEATURES },
  { id: 'expand', name: 'Expand', minEmployees: 101, maxEmployees: 150, monthlyPrice: 25000, features: HR_PLAN_FEATURES }
];

export const HR_PRICING_MAX_LISTED = 150;

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'general',
    question: 'What is Ravo Labs?',
    answer:
      'Ravo Labs is a software engineering company dedicated to building connected business software that simplifies everyday operations. We design purpose-built systems tailored for specific operational sectors, including customizable HR and payroll for companies in any country (ravoHR), fuel station management (Ravo Fuel), and food & retail point-of-sale (Ravo POS).'
  },
  {
    id: 'faq-2',
    category: 'general',
    question: 'Which products does Ravo Labs offer?',
    answer:
      'Our primary product suite includes three focused solutions: ravoHR for customizable HR and payroll in any country; Ravo Fuel for fuel station tank monitoring and shift reconciliation; and Ravo POS for bakeries, cafes, and food retailers.'
  },
  {
    id: 'faq-3',
    category: 'hr',
    question: 'Can ravoHR be used outside Sri Lanka?',
    answer:
      'Yes. ravoHR is customizable for companies in any country. You set up your own salary components, contributions and tax rules, and the Custom Rule Builder handles the rest without coding. Sri Lankan EPF 8% / 12%, ETF 3% and APIT come ready to use, with the EPF C-Form, ETF report and bank transfer sheet each month.'
  },
  {
    id: 'faq-3a',
    category: 'hr',
    question: 'Can a payroll be changed after it is approved?',
    answer:
      'Not normally. Each month runs in order: calculate, check, approve, lock. The person who prepares a payroll can never approve it, and every selected approver must confirm. Approved payslips and figures are kept as a fixed record. If something is seriously wrong, a Director can reverse the approval with a written reason, but only before the month is locked. After that, corrections go into the next month.'
  },
  {
    id: 'faq-3c',
    category: 'hr',
    question: 'Can ravoHR handle our own salary rules?',
    answer:
      'Yes, without any coding. There are 12 ways to calculate pay, including fixed, per day, quantity × rate, percentage, targets, tiers and daily sales incentives. The Custom Rule Builder handles commissions, dealer rates, incentives and allowances, and you can test a rule before switching it on.'
  },
  {
    id: 'faq-3b',
    category: 'hr',
    question: 'Does ravoHR work with our fingerprint or face attendance devices?',
    answer:
      'Yes. Hikvision fingerprint and face attendance devices send punches straight to ravoHR. You can also upload device export files.'
  },
  {
    id: 'faq-3d',
    category: 'hr',
    question: 'How is our company data kept safe?',
    answer:
      "Each company has its own database, and all files are stored encrypted. Payroll users sign in with an email code, sessions log out automatically when idle, and the audit log shows who changed what, and when. Platform support can open your company only with your Director's approval, for a time limit you choose."
  },
  {
    id: 'faq-4',
    category: 'fuel',
    question: 'Is Ravo Fuel suitable for single-station and multi-station operators?',
    answer:
      'Ravo Fuel is engineered to scale from a single independent filling station up to multi-branch regional dealer networks. It gives owners and managers visibility into underground tank levels, pump meter balances, shift attendant handovers, and sales reconciliation.'
  },
  {
    id: 'faq-4b',
    category: 'fuel',
    question: 'How does Ravo Fuel monitor tank ullage and help find stock variance?',
    answer:
      'Ravo Fuel correlates manual dipstick entries and electronic ATG (Automatic Tank Gauge) readings with nozzle dispenser meter totalizers. It flags evaporation, temperature coefficient discrepancies, and unrecorded deliveries before shift handover sign-offs.'
  },
  {
    id: 'faq-5',
    category: 'pos',
    question: 'Can Ravo POS support bakeries with daily batch menus and custom orders?',
    answer:
      'Absolutely. Ravo POS features specialized fast-touch workflows designed for bakeries and pastry cafes, including morning batch inventory tracking, advance custom cake orders, weight-based items, and flexible payment splits.'
  },
  {
    id: 'faq-5b',
    category: 'pos',
    question: 'Does Ravo POS continue functioning if the internet connection drops?',
    answer:
      'Yes. Ravo POS operates with a resilient offline-first local cache architecture. Cashiers can continue ringing up sales, modifying items, and printing guest receipts offline. When connectivity resumes, transaction logs automatically sync to cloud reporting.'
  },
  {
    id: 'faq-6',
    category: 'implementation',
    question: 'Can we request a live product demonstration?',
    answer:
      'Yes! You can use our demo request form below or contact our solutions team. We provide a guided interactive walk-through tailored to your industry workflow before any commitment.'
  },
  {
    id: 'faq-7',
    category: 'implementation',
    question: 'Are integrations available with existing hardware or biometric devices?',
    answer:
      'Yes. Depending on your configuration and operational requirements, ravoHR works with Hikvision fingerprint and face attendance devices (or their export files), while Ravo POS integrates with standard receipt printers, barcode scanners, and cash drawers.'
  },
  {
    id: 'faq-8',
    category: 'general',
    question: 'How is pricing structured?',
    answer:
      'ravoHR has four monthly plans priced by employee count: Launch (1–20 employees) Rs. 7,500, Grow (21–50) Rs. 12,500, Scale (51–100) Rs. 18,500 and Expand (101–150) Rs. 25,000. For Ravo Fuel, Ravo POS, or ravoHR with more than 150 employees, pricing follows your operational scope. Contact us for a proposal.'
  },
  {
    id: 'faq-8a',
    category: 'pricing',
    question: 'Are any ravoHR features locked to bigger plans?',
    answer:
      'No. Every plan includes full feature access, all HR modules and customer support. The only difference between plans is how many employees you can manage.'
  },
  {
    id: 'faq-8b',
    category: 'pricing',
    question: 'Which currency are ravoHR prices in?',
    answer: 'All ravoHR prices are in Sri Lankan rupees (LKR) and charged per month.'
  },
  {
    id: 'faq-8c',
    category: 'pricing',
    question: 'We have more than 150 employees. Can we use ravoHR?',
    answer:
      'Yes. Book a demo or contact our team and we will prepare a quote for your company size.'
  },
  {
    id: 'faq-8d',
    category: 'pricing',
    question: 'How do we get started?',
    answer:
      'Book a demo and we will walk you through ravoHR. New companies then follow a guided "Getting Started" checklist to set up employees, salary rules and attendance.'
  },
  {
    id: 'faq-9',
    category: 'implementation',
    question: 'How does the implementation and onboarding process work?',
    answer:
      'We follow a disciplined 3-step approach: 1) Understand your operational workflow, 2) Configure the software settings, master data, and permissions, and 3) Support your staff with hands-on walkthroughs and ongoing assistance.'
  }
];

export const COMPANY_VALUES = [
  {
    number: '01',
    title: 'Designed Around Real Operations',
    description:
      'Software should reflect how front-line managers, cashiers, attendants, and HR administrators actually work—not impose rigid academic workflows.'
  },
  {
    number: '02',
    title: 'Connected Information & Clearer Visibility',
    description:
      'Silos create discrepancies. We link transactions to stock, attendance to payroll, and meter logs to banking summaries for immediate clarity.'
  },
  {
    number: '03',
    title: 'Flexible Foundations for Growth',
    description:
      'Whether expanding from one station to five, or growing from twenty employees to hundreds, our platforms configure to your evolving scale.'
  }
];

export const ROADMAP_ITEMS = [
  {
    product: 'ravoHR',
    tier: 'Core Platform',
    status: 'Available for Guided Demo',
    statusColor: 'emerald',
    features: ['EPF, ETF & APIT Payroll', 'Two-Person Payroll Approval', 'Locked Payroll Months', 'Custom Rule Builder', 'Hikvision Attendance Sync', 'Employee Self-Service Portal']
  },
  {
    product: 'Ravo Fuel',
    tier: 'Station Operations',
    status: 'Available for Guided Demo',
    statusColor: 'blue',
    features: ['Underground Tank Stock Gauge', 'Pump Totalizer Shift Logs', 'Attendant Settlement Check', 'Discrepancy Tolerance Alerts', 'Delivery Bowser Dip Auditing']
  },
  {
    product: 'Ravo POS',
    tier: 'Retail & Hospitality',
    status: 'Available for Guided Demo',
    statusColor: 'purple',
    features: ['High-Speed Touch Billing', 'Bakery Category Menus', 'Split Payments & Modifiers', 'Day-End Z-Report Audits', 'Recipe Ingredient Deductions']
  },
  {
    product: 'Ravo Multi-Hub',
    tier: 'Enterprise Analytics',
    status: 'In Active Development',
    statusColor: 'sky',
    features: ['Multi-Branch Executive Dashboard', 'Consolidated Financial Exports', 'Unified Access Management', 'Advanced Anomaly Detection']
  }
];
