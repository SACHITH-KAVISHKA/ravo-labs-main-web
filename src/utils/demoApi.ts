import type { DemoFormData } from './validation';
import { COMPANY } from '../data/company';

/**
 * The ravoHR platform (Team360) receives demo requests, emails them to
 * Ravo Labs and confirms to the visitor. In production it is the same origin
 * (ravolabs.cloud/hr); in development Vite proxies /hr to the local app.
 */
export const DEMO_API_URL: string =
  import.meta.env.VITE_DEMO_API_URL ?? '/hr/api/public/v1/demo-requests';

export const SALES_EMAIL = COMPANY.email;

export type DemoSubmitResult =
  | { ok: true; reference: string }
  | { ok: false; kind: 'validation'; errors: Record<string, string> }
  | { ok: false; kind: 'rate-limited' | 'network' };

/** Server field name → form field name. */
const FIELD_MAP: Record<string, keyof DemoFormData> = {
  full_name: 'fullName',
  email: 'workEmail',
  phone: 'phone',
  product: 'product',
  team_size: 'companySize',
  consent: 'agreeToPolicy',
};

export async function submitDemoRequest(data: DemoFormData, honeypot: string): Promise<DemoSubmitResult> {
  let res: Response;
  try {
    res = await fetch(DEMO_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        full_name: data.fullName.trim(),
        email: data.workEmail.trim(),
        phone: data.phone?.trim() || null,
        product: data.product,
        team_size: data.companySize,
        consent: data.agreeToPolicy,
        source_url: window.location.href.slice(0, 255),
        website: honeypot,
      }),
    });
  } catch {
    return { ok: false, kind: 'network' };
  }

  if (res.status === 201) {
    const json = await res.json().catch(() => ({}));
    return { ok: true, reference: String(json.reference ?? '') };
  }

  if (res.status === 422) {
    const json = await res.json().catch(() => ({ errors: {} }));
    const errors: Record<string, string> = {};
    for (const [field, messages] of Object.entries<string[]>(json.errors ?? {})) {
      errors[FIELD_MAP[field] ?? field] = messages[0];
    }
    return { ok: false, kind: 'validation', errors };
  }

  if (res.status === 429) {
    return { ok: false, kind: 'rate-limited' };
  }

  return { ok: false, kind: 'network' };
}
