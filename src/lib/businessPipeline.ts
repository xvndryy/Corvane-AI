import { PipelineStage } from '../types';

export interface BusinessLinkRecord {
  businessId: string;
  name: string;
  leadId?: string;
  projectId?: string;
  clientId?: string;
  invoiceIds: string[];
  hasPaidInvoice: boolean;
  hasPitch: boolean;
  hasProject: boolean;
  updatedAt: string;
}

export const PIPELINE_EVENT = 'corvane:pipeline-updated';

const storageKey = (userEmail: string) =>
  `corvane_business_links_${(userEmail || 'guest').toLowerCase()}`;

export function isExampleLeadId(id?: string | null): boolean {
  if (!id) return false;
  return id.startsWith('lead-default-') || id.startsWith('example-');
}

export function isExampleClientRecord(client?: { id?: string; isExample?: boolean } | null): boolean {
  if (!client) return false;
  return Boolean(client.isExample) || client.id === 'client-1' || client.id === 'client-2' || Boolean(client.id?.startsWith('example-'));
}

export function isExampleInvoiceRecord(invoice?: { id?: string; clientId?: string; isExample?: boolean } | null): boolean {
  if (!invoice) return false;
  return (
    Boolean(invoice.isExample) ||
    invoice.id === 'INV-1001' ||
    invoice.id === 'INV-1002' ||
    invoice.clientId === 'client-1' ||
    invoice.clientId === 'client-2'
  );
}

export function isExampleRevenueRecord(entry?: { id?: string; clientId?: string; isExample?: boolean } | null): boolean {
  if (!entry) return false;
  return (
    Boolean(entry.isExample) ||
    entry.id === 'rev-1' ||
    entry.id === 'rev-2' ||
    entry.clientId === 'client-1' ||
    entry.clientId === 'client-2'
  );
}

export function readBusinessLinks(userEmail: string): Record<string, BusinessLinkRecord> {
  try {
    const raw = localStorage.getItem(storageKey(userEmail));
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function hydrateBusinessLinks(
  userEmail: string,
  serverLinks: Record<string, BusinessLinkRecord>
): Record<string, BusinessLinkRecord> {
  const local = readBusinessLinks(userEmail);
  const merged: Record<string, BusinessLinkRecord> = { ...local };
  for (const [id, rec] of Object.entries(serverLinks || {})) {
    if (!rec || isExampleLeadId(id) || id === 'client-1' || id === 'client-2') continue;
    const prev = merged[id];
    if (!prev || String(rec.updatedAt || '') >= String(prev.updatedAt || '')) {
      merged[id] = rec;
    }
  }
  try {
    localStorage.setItem(storageKey(userEmail), JSON.stringify(merged));
    window.dispatchEvent(new CustomEvent(PIPELINE_EVENT, { detail: { hydrated: true } }));
  } catch {
    // ignore quota errors
  }
  return merged;
}

function pushLinksToServer(all: Record<string, BusinessLinkRecord>): void {
  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('corvane_auth_token') || localStorage.getItem('token') || ''
      : '';
  fetch('/api/workspace/business-links', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify({ businessLinks: all })
  }).catch(() => {});
}

export function upsertBusinessLink(
  userEmail: string,
  businessId: string,
  patch: Partial<Omit<BusinessLinkRecord, 'businessId' | 'updatedAt'>>
): BusinessLinkRecord | null {
  if (!businessId || isExampleLeadId(businessId) || businessId === 'client-1' || businessId === 'client-2') {
    return null;
  }
  const all = readBusinessLinks(userEmail);
  const existing: BusinessLinkRecord = all[businessId] || {
    businessId,
    name: patch.name || 'Untitled business',
    invoiceIds: [],
    hasPaidInvoice: false,
    hasPitch: false,
    hasProject: false,
    updatedAt: new Date().toISOString()
  };

  const mergedInvoiceIds = Array.from(
    new Set([...(existing.invoiceIds || []), ...(patch.invoiceIds || [])])
  );

  const next: BusinessLinkRecord = {
    ...existing,
    ...patch,
    businessId,
    name: patch.name || existing.name,
    invoiceIds: mergedInvoiceIds,
    hasPaidInvoice: patch.hasPaidInvoice ?? existing.hasPaidInvoice,
    hasPitch: patch.hasPitch ?? existing.hasPitch,
    hasProject: patch.hasProject ?? existing.hasProject,
    updatedAt: new Date().toISOString()
  };

  all[businessId] = next;
  try {
    localStorage.setItem(storageKey(userEmail), JSON.stringify(all));
    window.dispatchEvent(new CustomEvent(PIPELINE_EVENT, { detail: { businessId } }));
  } catch {
    // ignore storage quota failures
  }
  pushLinksToServer(all);
  return next;
}

export function getBusinessStage(record?: BusinessLinkRecord | null): PipelineStage {
  if (!record) return 'no_website';
  // Paid comes strictly from a real (non-Example) paid invoice matched by ID
  if (record.hasPaidInvoice) return 'paid';
  if (record.hasPitch) return 'pitched';
  if (record.hasProject) return 'drafted';
  return 'no_website';
}

export function getStageLabel(stage: PipelineStage): string {
  switch (stage) {
    case 'paid':
      return 'Paid';
    case 'pitched':
      return 'Pitched';
    case 'drafted':
      return 'Site drafted';
    case 'no_website':
    default:
      return 'No website';
  }
}

export function findLinkByProjectId(userEmail: string, projectId?: string | null): BusinessLinkRecord | null {
  if (!projectId) return null;
  const all = readBusinessLinks(userEmail);
  return Object.values(all).find((r) => r.projectId === projectId) || null;
}

export function findLinkByLeadId(userEmail: string, leadId?: string | null): BusinessLinkRecord | null {
  if (!leadId || isExampleLeadId(leadId)) return null;
  const all = readBusinessLinks(userEmail);
  if (all[leadId]) return all[leadId];
  return Object.values(all).find((r) => r.leadId === leadId) || null;
}
