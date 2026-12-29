/**
 * The company facts shown on the policy pages and in the footer.
 * A `null` value is left out of the website until it is filled in. Never guess one.
 */
export const COMPANY = {
  legalName: 'Ravo Labs (Pvt) Ltd',
  registrationNumber: null as string | null,
  address: null as string | null,
  phone: null as string | null,
  email: 'sales@ravolabs.cloud',
  country: 'Sri Lanka',
};

/** The date the current policies started to apply. Change it whenever a policy changes. */
export const POLICY_EFFECTIVE_DATE = '29 December 2026';

/**
 * The refund rule in one or two plain sentences, e.g. what happens after a
 * mid-month cancellation. While null, the refund page is not published.
 */
export const REFUND_RULE: string | null = null;
