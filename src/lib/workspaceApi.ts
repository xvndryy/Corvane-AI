import { Project } from '../types';

export interface FormSubmissionItem {
  id: string;
  projectId: string;
  previewSlug: string;
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  message: string;
  fields: Record<string, string>;
  forwardedStatus: 'stored' | 'forwarded' | 'failed';
  forwardedDetail: string;
  createdAt: string;
}

export interface WorkspaceBootstrapData {
  projects: Project[];
  clients: any[];
  invoices: any[];
  revenueEntries: any[];
  businessLinks: Record<string, any>;
}

function getAuthHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('corvane_auth_token') || localStorage.getItem('token') || ''
      : '';
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extra
  };
}

export async function fetchWorkspaceBootstrap(): Promise<WorkspaceBootstrapData | null> {
  try {
    const res = await fetch('/api/workspace/bootstrap', {
      method: 'GET',
      headers: getAuthHeaders()
    });
    if (!res.ok) return null;
    return (await res.json()) as WorkspaceBootstrapData;
  } catch {
    return null;
  }
}

export async function syncProjectsToServer(projects: Project[]): Promise<boolean> {
  try {
    const res = await fetch('/api/workspace/projects', {
      method: 'PUT',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ projects })
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function syncClientsToServer(clients: any[]): Promise<boolean> {
  try {
    const res = await fetch('/api/workspace/clients', {
      method: 'PUT',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ clients })
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function syncInvoicesToServer(invoices: any[]): Promise<boolean> {
  try {
    const res = await fetch('/api/workspace/invoices', {
      method: 'PUT',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ invoices })
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function syncRevenueToServer(revenueEntries: any[]): Promise<boolean> {
  try {
    const res = await fetch('/api/workspace/revenue', {
      method: 'PUT',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ revenueEntries })
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function syncBusinessLinksToServer(businessLinks: Record<string, any>): Promise<boolean> {
  try {
    const res = await fetch('/api/workspace/business-links', {
      method: 'PUT',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ businessLinks })
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchProjectSubmissions(projectId: string): Promise<{
  previewSlug: string | null;
  liveUrl: string | null;
  forwardEmail: string;
  webhookUrl: string;
  submissions: FormSubmissionItem[];
} | null> {
  try {
    const res = await fetch(`/api/projects/${encodeURIComponent(projectId)}/submissions`, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function saveProjectForwarding(
  projectId: string,
  forwardEmail: string,
  webhookUrl: string
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(`/api/projects/${encodeURIComponent(projectId)}/forwarding`, {
      method: 'PUT',
      headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ forwardEmail, webhookUrl })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, error: data.error || 'Could not save forwarding settings.' };
    }
    return { ok: true };
  } catch {
    return { ok: false, error: 'Network error while saving settings.' };
  }
}

export async function deleteFormSubmission(submissionId: string): Promise<boolean> {
  try {
    const res = await fetch(`/api/submissions/${encodeURIComponent(submissionId)}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.ok;
  } catch {
    return false;
  }
}
