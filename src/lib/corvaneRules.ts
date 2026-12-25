import type { PipelineStage } from '../types';

export type CanonicalPlan = 'free' | 'starter' | 'pro' | 'agency';
export type JobStageLabel = 'Found' | 'Drafted' | 'Sent' | 'Paid';

export interface PlanSpec {
  id: CanonicalPlan;
  name: string;
  dailyCredits: number;
  bonusCredits: number;
  leadsPerScan: number | 'unlimited';
  summary: string;
}

/**
 * Exact server-enforced limits mirrored from PLAN_LIMITS and maxAllowedByPlan in server.ts.
 */
export const REAL_PLAN_SPECS: PlanSpec[] = [
  {
    id: 'free',
    name: 'Free',
    dailyCredits: 10,
    bonusCredits: 40,
    leadsPerScan: 3,
    summary: 'For trying a first local site draft.',
  },
  {
    id: 'starter',
    name: 'Starter',
    dailyCredits: 50,
    bonusCredits: 0,
    leadsPerScan: 5,
    summary: 'For a couple of client drafts a day.',
  },
  {
    id: 'pro',
    name: 'Pro',
    dailyCredits: 200,
    bonusCredits: 0,
    leadsPerScan: 10,
    summary: 'For steady weekly outreach and edits.',
  },
  {
    id: 'agency',
    name: 'Agency',
    dailyCredits: 600,
    bonusCredits: 0,
    leadsPerScan: 'unlimited',
    summary: 'For high-volume local site work.',
  },
];

export const REAL_ACTION_COSTS: Array<{ key: string; label: string; credits: number }> = [
  { key: 'full_generation', label: 'Full website draft', credits: 40 },
  { key: 'section_regeneration', label: 'Section regenerate', credits: 12 },
  { key: 'finance_pitch', label: 'Pitch email draft', credits: 7 },
  { key: 'lead_search', label: 'Lead search', credits: 5 },
  { key: 'small_edit', label: 'Small edit', credits: 3 },
];

/**
 * Maps internal PipelineStage enum to the plain Job stage label.
 * "Paid" is only returned for a true 'paid' stage (backed by a real paid invoice).
 */
export function formatJobStage(stage: PipelineStage | string | null | undefined): JobStageLabel {
  switch (stage) {
    case 'paid':
      return 'Paid';
    case 'pitched':
    case 'sent':
      return 'Sent';
    case 'drafted':
      return 'Drafted';
    case 'no_website':
    case 'found':
    default:
      return 'Found';
  }
}

export function getNextActionLabel(stage: JobStageLabel): string {
  switch (stage) {
    case 'Paid':
      return 'View invoice';
    case 'Sent':
      return 'Open preview';
    case 'Drafted':
      return 'Send pitch';
    case 'Found':
    default:
      return 'Draft site';
  }
}

/**
 * Computes strictly bounded magnetic label shift in pixels (max ±maxOffset).
 */
export function clampMagneticOffset(
  pointerX: number,
  pointerY: number,
  centerX: number,
  centerY: number,
  maxOffset = 6,
  radius = 80
): { x: number; y: number } {
  const dx = pointerX - centerX;
  const dy = pointerY - centerY;
  const dist = Math.hypot(dx, dy);
  if (dist > radius || dist === 0) {
    return { x: 0, y: 0 };
  }
  const factor = Math.min(1, maxOffset / Math.max(radius * 0.5, 1));
  const rawX = dx * factor;
  const rawY = dy * factor;
  const clampedLen = Math.hypot(rawX, rawY);
  if (clampedLen > maxOffset) {
    const scale = maxOffset / clampedLen;
    return { x: Number((rawX * scale).toFixed(2)), y: Number((rawY * scale).toFixed(2)) };
  }
  return { x: Number(rawX.toFixed(2)), y: Number(rawY.toFixed(2)) };
}

export function formatLeadScanCap(cap: number | 'unlimited'): string {
  return cap === 'unlimited' ? 'Unlimited businesses per scan' : `${cap} businesses per scan`;
}

export function extractTownFromDescription(description?: string | null): string {
  if (!description) return '';
  const match = description.match(/\bin\s+([A-Z][a-zA-Z\s'-]{2,28})(?:[.,;]|$)/);
  return match ? match[1].trim() : '';
}

export function computeRealJobStage(input: {
  hasPaidInvoice: boolean;
  hasPitch: boolean;
  hasProject: boolean;
}): JobStageLabel {
  if (input.hasPaidInvoice) return 'Paid';
  if (input.hasPitch) return 'Sent';
  if (input.hasProject) return 'Drafted';
  return 'Found';
}
