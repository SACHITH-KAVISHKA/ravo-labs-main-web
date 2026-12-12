import test from 'node:test';
import assert from 'node:assert/strict';
import { validateEmail, validateDemoForm, validateContactStep } from './validation';

test('validateEmail checks standard email patterns', () => {
  assert.equal(validateEmail('test@ravolabs.com'), true);
  assert.equal(validateEmail('invalid-email'), false);
  assert.equal(validateEmail('@domain.com'), false);
  assert.equal(validateEmail('name@'), false);
});

test('validateDemoForm rejects incomplete forms', () => {
  const result = validateDemoForm({});
  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.workEmail);
  assert.ok(result.errors.product);
  assert.ok(result.errors.companySize);
  assert.ok(result.errors.agreeToPolicy);
});

test('validateDemoForm no longer asks for a company name or message', () => {
  const result = validateDemoForm({
    fullName: 'David Fernando',
    workEmail: 'david@apexpetro.com',
    product: 'fuel',
    companySize: '51-200',
    agreeToPolicy: true
  });
  assert.equal(result.isValid, true);
  assert.equal(Object.keys(result.errors).length, 0);
});

test('validateContactStep allows a blank phone but rejects letters', () => {
  const base = { fullName: 'Nimali Perera', workEmail: 'nimali@example.com', agreeToPolicy: true };
  assert.equal(validateContactStep({ ...base, phone: '' }).isValid, true);
  assert.equal(validateContactStep({ ...base, phone: '+94 (77) 123-4567' }).isValid, true);
  assert.ok(validateContactStep({ ...base, phone: 'call me' }).errors.phone);
});
