import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { POLICIES, policyAtPath } from './policies';
import { COMPANY, REFUND_RULE } from './company';

describe('policies', () => {
  it('finds each policy by its address, with or without a trailing slash', () => {
    for (const p of POLICIES) {
      assert.equal(policyAtPath(p.path)?.id, p.id);
      assert.equal(policyAtPath(`${p.path}/`)?.id, p.id);
    }
    assert.equal(policyAtPath('/'), null);
    assert.equal(policyAtPath('/hr'), null);
  });

  it('gives the company name and email on every policy', () => {
    for (const p of POLICIES) {
      const text = JSON.stringify(p);
      assert.ok(text.includes(COMPANY.legalName) && text.includes(COMPANY.email), p.id);
    }
  });

  it('publishes the refund page only when there is a refund rule', () => {
    assert.equal(policyAtPath('/refunds') !== null, REFUND_RULE !== null);
  });

  it('never prints an empty fact', () => {
    assert.doesNotMatch(JSON.stringify(POLICIES), /null|undefined|to be added/);
  });
});
