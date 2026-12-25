import test from 'node:test';
import assert from 'node:assert/strict';
import {
  REAL_PLAN_SPECS,
  REAL_ACTION_COSTS,
  formatJobStage,
  getNextActionLabel,
  clampMagneticOffset,
  formatLeadScanCap,
  computeRealJobStage,
  extractTownFromDescription,
} from './corvaneRules';

test('plan specs reflect exact server credit and lead scan limits', () => {
  assert.deepEqual(
    REAL_PLAN_SPECS.map((p) => ({
      id: p.id,
      daily: p.dailyCredits,
      bonus: p.bonusCredits,
      leads: p.leadsPerScan,
    })),
    [
      { id: 'free', daily: 10, bonus: 40, leads: 3 },
      { id: 'starter', daily: 50, bonus: 0, leads: 5 },
      { id: 'pro', daily: 200, bonus: 0, leads: 10 },
      { id: 'agency', daily: 600, bonus: 0, leads: 'unlimited' },
    ]
  );
  const costMap = Object.fromEntries(REAL_ACTION_COSTS.map((c) => [c.key, c.credits]));
  assert.equal(costMap.full_generation, 40);
  assert.equal(costMap.section_regeneration, 12);
  assert.equal(costMap.small_edit, 3);
  assert.equal(costMap.lead_search, 5);
  assert.equal(costMap.finance_pitch, 7);
});

test('job stage formatting maps pipeline enums cleanly', () => {
  assert.equal(formatJobStage('no_website'), 'Found');
  assert.equal(formatJobStage('drafted'), 'Drafted');
  assert.equal(formatJobStage('pitched'), 'Sent');
  assert.equal(formatJobStage('paid'), 'Paid');
  assert.equal(formatJobStage(undefined), 'Found');
});

test('Paid stage only comes from a real paid invoice', () => {
  assert.equal(computeRealJobStage({ hasPaidInvoice: false, hasPitch: true, hasProject: true }), 'Sent');
  assert.equal(computeRealJobStage({ hasPaidInvoice: false, hasPitch: false, hasProject: true }), 'Drafted');
  assert.equal(computeRealJobStage({ hasPaidInvoice: false, hasPitch: false, hasProject: false }), 'Found');
  assert.equal(computeRealJobStage({ hasPaidInvoice: true, hasPitch: false, hasProject: true }), 'Paid');
});

test('each stage exposes one crisp next action label', () => {
  assert.equal(getNextActionLabel('Found'), 'Draft site');
  assert.equal(getNextActionLabel('Drafted'), 'Send pitch');
  assert.equal(getNextActionLabel('Sent'), 'Open preview');
  assert.equal(getNextActionLabel('Paid'), 'View invoice');
});

test('magnetic label offset stays within 6px and resets outside radius', () => {
  const inside = clampMagneticOffset(120, 100, 100, 100, 6, 80);
  assert.ok(Math.hypot(inside.x, inside.y) <= 6);
  assert.ok(inside.x > 0);

  const far = clampMagneticOffset(260, 100, 100, 100, 6, 80);
  assert.deepEqual(far, { x: 0, y: 0 });

  const exactCenter = clampMagneticOffset(50, 50, 50, 50, 6, 80);
  assert.deepEqual(exactCenter, { x: 0, y: 0 });
});

test('lead scan cap and town extraction format cleanly', () => {
  assert.equal(formatLeadScanCap(3), '3 businesses per scan');
  assert.equal(formatLeadScanCap('unlimited'), 'Unlimited businesses per scan');
  assert.equal(extractTownFromDescription('Auto repair garage in Portland. Same-day brakes.'), 'Portland');
  assert.equal(extractTownFromDescription('Neighborhood bakery'), '');
});
