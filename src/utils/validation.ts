export type DemoProduct = 'hr' | 'fuel' | 'pos' | 'all';
export type DemoTeamSize = '1-10' | '11-50' | '51-200' | '200+';

export interface DemoFormData {
  fullName: string;
  workEmail: string;
  phone?: string;
  product: DemoProduct;
  companySize: DemoTeamSize;
  agreeToPolicy: boolean;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export const DEMO_PRODUCTS: DemoProduct[] = ['hr', 'fuel', 'pos', 'all'];
export const DEMO_TEAM_SIZES: DemoTeamSize[] = ['1-10', '11-50', '51-200', '200+'];

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

export function validatePhone(phone: string): boolean {
  return /^[0-9+\-()\s]{0,40}$/.test(phone.trim());
}

/** The contact step: name, email, optional phone and consent. */
export function validateContactStep(data: Partial<DemoFormData>): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!data.workEmail || !validateEmail(data.workEmail)) {
    errors.workEmail = 'Please enter a valid email address.';
  }

  if (data.phone && !validatePhone(data.phone)) {
    errors.phone = 'Phone numbers can use digits, spaces and + - ( ) only.';
  }

  if (!data.agreeToPolicy) {
    errors.agreeToPolicy = 'Please agree so we can contact you about the demo.';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}

export function validateDemoForm(data: Partial<DemoFormData>): ValidationResult {
  const { errors } = validateContactStep(data);

  if (!data.product || !DEMO_PRODUCTS.includes(data.product)) {
    errors.product = 'Please choose a product.';
  }

  if (!data.companySize || !DEMO_TEAM_SIZES.includes(data.companySize)) {
    errors.companySize = 'Please choose your team size.';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}
