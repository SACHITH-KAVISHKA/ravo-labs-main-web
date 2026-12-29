import { COMPANY, REFUND_RULE } from './company';

export type PolicyId = 'privacy' | 'terms' | 'cookies' | 'refunds';

export interface PolicySection {
  heading: string;
  /** One line shown above the items. */
  lead?: string;
  paragraphs?: string[];
  items?: string[];
}

export interface Policy {
  id: PolicyId;
  path: string;
  title: string;
  intro: string;
  sections: PolicySection[];
}

const contactSection: PolicySection = {
  heading: 'Contact us',
  items: [
    `Company: ${COMPANY.legalName}, ${COMPANY.country}`,
    ...(COMPANY.registrationNumber ? [`Registration number: ${COMPANY.registrationNumber}`] : []),
    ...(COMPANY.address ? [`Address: ${COMPANY.address}`] : []),
    ...(COMPANY.phone ? [`Phone: ${COMPANY.phone}`] : []),
    `Email: ${COMPANY.email}`,
  ],
};

const ALL_POLICIES: Policy[] = [
  {
    id: 'privacy',
    path: '/privacy',
    title: 'Privacy Policy',
    intro: `This policy explains what personal information ${COMPANY.legalName} collects through this website, why, and what you can ask us to do with it.`,
    sections: [
      {
        heading: 'What this policy covers',
        paragraphs: [
          'It covers this website and the requests you send us through it.',
          'ravoHR, our HR and payroll system, has its own privacy policy and data processing agreement. When a company uses ravoHR, that company decides what employee information is kept, and we handle it for them. If you are an employee of one of our customers, please ask your employer first.',
        ],
      },
      {
        heading: 'What we collect when you book a demo',
        items: [
          'Your name and email address',
          'Your phone number, only if you choose to give it',
          'The product you are interested in and your team size',
          'When you sent the request and that you agreed to be contacted',
          'Technical details sent with the form: your IP address, your browser type and the page you sent it from',
        ],
      },
      {
        heading: 'Why we use it',
        items: [
          'To reply to you and arrange the demo you asked for. We do this with your consent, given on the form.',
          'To email you a confirmation of your request',
          'To protect the form from spam and misuse, using the technical details',
        ],
        paragraphs: ['We do not sell your information, and we do not use it for advertising.'],
      },
      {
        heading: 'Who can see it',
        paragraphs: [
          'Our own team, and the hosting and email companies that run our website and mailboxes for us. Some of them may store information outside Sri Lanka.',
          'We may also give information to an authority when the law requires it.',
        ],
      },
      {
        heading: 'Fonts from Google',
        paragraphs: [
          'This website loads its fonts from Google Fonts. To send the font files, Google receives your IP address and browser details. We send Google nothing else about you.',
        ],
      },
      {
        heading: 'How long we keep it',
        paragraphs: [
          'We keep a demo request while we are talking with you about our products, and afterwards only as long as we need it for our business records. You can ask us to delete it sooner.',
        ],
      },
      {
        heading: 'What you can ask us to do',
        items: [
          'Show you the information we hold about you',
          'Correct it if it is wrong',
          'Delete it, or stop contacting you',
        ],
        paragraphs: [`Email ${COMPANY.email}. We may ask you to confirm who you are first. You can take back your consent at any time.`],
      },
      {
        heading: 'Changes to this policy',
        paragraphs: ['If we change this policy, we will publish the new version on this page with its new date.'],
      },
      contactSection,
    ],
  },
  {
    id: 'terms',
    path: '/terms',
    title: 'Terms and Conditions',
    intro: `These terms apply when you use this website. It is run by ${COMPANY.legalName}.`,
    sections: [
      {
        heading: 'This website and our products',
        paragraphs: [
          'This website describes our products and lets you book a demo. Using a product needs a separate agreement with us, which sets out the plan, price, support and other terms. ravoHR customers also accept the ravoHR terms, privacy policy and data processing agreement before they create a company.',
          'If this website and your signed agreement say different things, your agreement applies.',
        ],
      },
      {
        heading: 'Product information',
        paragraphs: [
          'We try to keep this website correct and up to date. Features can change, and some depend on your setup or equipment. The screens shown here are examples with made-up names and figures.',
          'Ask us to confirm anything you are relying on before you buy.',
        ],
      },
      {
        heading: 'Prices',
        paragraphs: [
          'ravoHR prices on this website are in Sri Lankan rupees, per month, and depend on how many employees you manage. We confirm your final price, including any tax that applies, before you agree to pay.',
          'Ravo Fuel and Ravo POS prices are given in a quote.',
        ],
      },
      {
        heading: 'Demo requests',
        paragraphs: ['Booking a demo is free and does not commit you to buy anything. Please give correct details so that we can reach you.'],
      },
      {
        heading: 'Fair use of this website',
        items: [
          'Do not try to break into the website or stop it from working',
          'Do not send harmful code, spam or false requests',
          'Do not copy our name, logo, pictures or text for your own business without our written permission',
        ],
      },
      {
        heading: 'Payroll, tax and legal advice',
        paragraphs: [
          'Our products help you do the work, but they do not replace a lawyer, accountant or payroll adviser. You are responsible for checking your own figures and following the laws that apply to you.',
        ],
      },
      {
        heading: 'Our responsibility',
        paragraphs: [
          'This website is provided free of charge. We cannot promise it will always be available or free of errors. Our responsibility for a product you buy is set out in your agreement with us.',
          'Nothing here removes a right or a responsibility that the law does not allow us to remove.',
        ],
      },
      {
        heading: 'Law',
        paragraphs: ['These terms follow the laws of Sri Lanka.'],
      },
      contactSection,
    ],
  },
  {
    id: 'cookies',
    path: '/cookies',
    title: 'Cookie Policy',
    intro: 'Cookies are small files a website keeps in your browser. This page lists what we keep there and why.',
    sections: [
      {
        heading: 'This website',
        paragraphs: [
          'This website sets no advertising or tracking cookies, and we do not use visitor analytics.',
          'If you choose the light or dark look, that choice is kept in your browser’s local storage so the site opens the same way next time. It is not sent to us.',
        ],
      },
      {
        heading: 'ravoHR',
        lead: 'ravoHR, at ravolabs.cloud/hr, uses only what it needs to work:',
        items: [
          'A session cookie that keeps you signed in',
          'A security cookie that protects forms from misuse',
          'Your screen choices, such as theme and menu size, kept in your browser',
        ],
      },
      {
        heading: 'Other companies',
        paragraphs: ['Our pages load fonts from Google Fonts. See “Fonts from Google” in our privacy policy.'],
      },
      {
        heading: 'Your choices',
        paragraphs: [
          'You can delete or block cookies in your browser settings. This website will still work, but you cannot sign in to ravoHR without its cookies.',
          'If we ever add analytics or advertising cookies, we will update this page and ask for your permission first.',
        ],
      },
      contactSection,
    ],
  },
  {
    id: 'refunds',
    path: '/refunds',
    title: 'Refund and Cancellation Policy',
    intro: 'How monthly plans, cancellations and refunds work for our products.',
    sections: [
      {
        heading: 'Monthly plans',
        paragraphs: [
          'ravoHR plans are charged per month, and the price depends on how many employees you manage. Demos are free.',
          'Your subscription agreement gives the payment dates and any setup charges. Read it before you pay.',
        ],
      },
      {
        heading: 'How to cancel',
        paragraphs: [`Email ${COMPANY.email} from an address we know belongs to your company, and tell us which company and product you want to cancel. We will confirm by email.`],
      },
      {
        heading: 'Refunds',
        paragraphs: [
          ...(REFUND_RULE ? [REFUND_RULE] : []),
          'If you were charged by mistake, tell us and we will correct it.',
          'Nothing here takes away a refund right that the law gives you.',
        ],
      },
      {
        heading: 'Your data after you cancel',
        paragraphs: [
          'We keep your company’s ravoHR data for 30 days after cancellation so that you can export it. After that we delete it from the working system, unless the law requires us to keep it. Backup copies are removed later, as they are replaced.',
        ],
      },
      contactSection,
    ],
  },
];

/** The published policies. The refund page waits for the refund rule. */
export const POLICIES = ALL_POLICIES.filter((p) => p.id !== 'refunds' || REFUND_RULE);

/** The policy at a page address, ignoring a trailing slash; null for the home page. */
export const policyAtPath = (pathname: string): Policy | null => {
  const path = pathname.toLowerCase().replace(/\/+$/, '');
  return POLICIES.find((p) => p.path === path) ?? null;
};
