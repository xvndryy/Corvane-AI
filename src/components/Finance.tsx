import React, { useState, useEffect } from 'react';
import { triggerToast } from './GlobalToast';
import { 
  DollarSign, 
  Send, 
  PhoneCall, 
  FileText, 
  Users, 
  TrendingUp, 
  AlertCircle, 
  Check, 
  Copy, 
  Download, 
  Plus, 
  ChevronRight, 
  Calendar, 
  Clock, 
  Building2, 
  Mail, 
  Phone, 
  CreditCard, 
  ArrowRight,
  ShieldAlert,
  Info,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Edit3
} from 'lucide-react';
import {
  isExampleClientRecord,
  isExampleInvoiceRecord,
  isExampleRevenueRecord,
  isExampleLeadId,
  upsertBusinessLink,
  findLinkByLeadId
} from '../lib/businessPipeline';
import {
  fetchWorkspaceBootstrap,
  syncClientsToServer,
  syncInvoicesToServer,
  syncRevenueToServer
} from '../lib/workspaceApi';

export type ClientStatus = 'Pitched' | 'Negotiating' | 'Won' | 'Lost' | 'Completed';

export interface HistoryItem {
  id: string;
  date: string;
  type: 'pitch' | 'invoice' | 'status_change' | 'revenue';
  title: string;
  description: string;
}

export interface Client {
  id: string;
  businessId?: string;
  isExample?: boolean;
  name: string;
  category: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  status: ClientStatus;
  dealCost: number;
  revenueLogged: number;
  notes: string;
  history: HistoryItem[];
  createdAt: string;
  updatedAt: string;
}

export interface InvoiceLineItem {
  description: string;
  amount: number;
}

export interface Invoice {
  id: string;
  businessId?: string;
  isExample?: boolean;
  clientId: string;
  clientName: string;
  clientAddress: string;
  date: string;
  dueDate: string;
  items: InvoiceLineItem[];
  totalAmount: number;
  paymentTerms: 'one_time' | 'recurring_monthly' | 'recurring_yearly';
  paymentDetails: string;
  status: 'pending' | 'paid' | 'overdue' | 'failed';
  createdAt: string;
}

export interface RevenueEntry {
  id: string;
  businessId?: string;
  isExample?: boolean;
  clientId: string;
  clientName: string;
  amount: number;
  category: 'Completed' | 'Pending' | 'Failed';
  date: string;
  note?: string;
}

export interface FinanceProps {
  selectedLeadFromFinder?: {
    id?: string;
    name: string;
    formattedAddress?: string;
    phone?: string;
    email?: string;
    category?: string;
    score?: string;
  } | null;
  receivingMethod: {
    type: 'bank' | 'paypal';
    details: string;
  };
  onNavigateToSettings: () => void;
  userEmail?: string;
}

export const Finance: React.FC<FinanceProps> = ({
  selectedLeadFromFinder,
  receivingMethod,
  onNavigateToSettings,
  userEmail = "guest@example.com"
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'pitch' | 'clients' | 'invoicing' | 'revenue'>('pitch');

  // Persistence keys
  const clientsStorageKey = `siteai_finance_clients_${userEmail}`;
  const invoicesStorageKey = `siteai_finance_invoices_${userEmail}`;
  const revenueStorageKey = `siteai_finance_revenue_${userEmail}`;

  // State
  const [clients, setClients] = useState<Client[]>(() => {
    const saved = localStorage.getItem(clientsStorageKey);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    // Default seed clients
    return [
      {
        id: 'client-1',
        isExample: true,
        name: 'Apex Fitness & Performance',
        category: 'Gym & Health Club',
        contactEmail: 'contact@apexfitness.com',
        contactPhone: '(555) 234-8901',
        address: '104 Market St, Downtown',
        status: 'Negotiating',
        dealCost: 1450,
        revenueLogged: 0,
        notes: 'Requested online class scheduling and member portal demo.',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        history: [
          {
            id: 'h-1',
            date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toLocaleDateString(),
            type: 'pitch',
            title: 'Cold Email Pitch Sent',
            description: 'Custom pitch generated and dispatched via Corvane AI.'
          },
          {
            id: 'h-2',
            date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toLocaleDateString(),
            type: 'status_change',
            title: 'Status Updated: Negotiating',
            description: 'Owner replied with interest in monthly recurring maintenance.'
          }
        ]
      },
      {
        id: 'client-2',
        isExample: true,
        name: 'Lumina Dental Studio',
        category: 'Healthcare & Dentistry',
        contactEmail: 'dr.lumina@luminadental.com',
        contactPhone: '(555) 892-1244',
        address: '420 Oak Ave, Suite 300',
        status: 'Completed',
        dealCost: 2200,
        revenueLogged: 2200,
        notes: 'Full website delivered with automated patient intake forms.',
        createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        history: [
          {
            id: 'h-3',
            date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toLocaleDateString(),
            type: 'pitch',
            title: 'Cold Call Pitch Completed',
            description: 'Read call script, scheduled follow-up demo.'
          },
          {
            id: 'h-4',
            date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toLocaleDateString(),
            type: 'invoice',
            title: 'Invoice INV-1001 Generated',
            description: 'Amount $2,200.00 for Web Platform & SEO.'
          },
          {
            id: 'h-5',
            date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toLocaleDateString(),
            type: 'revenue',
            title: 'Payment Received & Completed',
            description: 'Logged $2,200.00 as secured revenue.'
          }
        ]
      }
    ];
  });

  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    const saved = localStorage.getItem(invoicesStorageKey);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: 'INV-1001',
        isExample: true,
        clientId: 'client-2',
        clientName: 'Lumina Dental Studio',
        clientAddress: '420 Oak Ave, Suite 300',
        date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        dueDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        items: [
          { description: 'Custom Modern Web Platform', amount: 1800 },
          { description: 'Automated Patient Booking Module', amount: 400 }
        ],
        totalAmount: 2200,
        paymentTerms: 'one_time',
        paymentDetails: receivingMethod.details,
        status: 'paid',
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 'INV-1002',
        isExample: true,
        clientId: 'client-1',
        clientName: 'Apex Fitness & Performance',
        clientAddress: '104 Market St, Downtown',
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        dueDate: new Date(Date.now() + 13 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        items: [
          { description: 'High-Converting Web Platform & Mobile App Portal', amount: 1450 }
        ],
        totalAmount: 1450,
        paymentTerms: 'recurring_monthly',
        paymentDetails: receivingMethod.details,
        status: 'pending',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      }
    ];
  });

  const [revenueEntries, setRevenueEntries] = useState<RevenueEntry[]>(() => {
    const saved = localStorage.getItem(revenueStorageKey);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: 'rev-1',
        isExample: true,
        clientId: 'client-2',
        clientName: 'Lumina Dental Studio',
        amount: 2200,
        category: 'Completed',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        note: 'Invoice INV-1001 settled via Bank Wire'
      },
      {
        id: 'rev-2',
        isExample: true,
        clientId: 'client-1',
        clientName: 'Apex Fitness & Performance',
        amount: 1450,
        category: 'Pending',
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toLocaleDateString(),
        note: 'Invoice INV-1002 sent'
      }
    ];
  });

  const [hydratedFromServer, setHydratedFromServer] = useState(false);

  // Hydrate real clients, invoices, and revenue from SQLite (migrating legacy localStorage once)
  useEffect(() => {
    let cancelled = false;
    setHydratedFromServer(false);
    (async () => {
      const boot = await fetchWorkspaceBootstrap();
      if (cancelled) return;
      if (boot) {
        const realLocalClients = clients.filter(c => !isExampleClientRecord(c));
        const realLocalInvoices = invoices.filter(i => !isExampleInvoiceRecord(i));
        const realLocalRevenue = revenueEntries.filter(r => !isExampleRevenueRecord(r));

        if (Array.isArray(boot.clients) && boot.clients.length > 0) {
          const examples = clients.filter(c => isExampleClientRecord(c));
          setClients([...boot.clients, ...examples]);
        } else if (realLocalClients.length > 0) {
          syncClientsToServer(realLocalClients);
        }

        if (Array.isArray(boot.invoices) && boot.invoices.length > 0) {
          const examples = invoices.filter(i => isExampleInvoiceRecord(i));
          setInvoices([...boot.invoices, ...examples]);
        } else if (realLocalInvoices.length > 0) {
          syncInvoicesToServer(realLocalInvoices);
        }

        if (Array.isArray(boot.revenueEntries) && boot.revenueEntries.length > 0) {
          const examples = revenueEntries.filter(r => isExampleRevenueRecord(r));
          setRevenueEntries([...boot.revenueEntries, ...examples]);
        } else if (realLocalRevenue.length > 0) {
          syncRevenueToServer(realLocalRevenue);
        }
      }
      if (!cancelled) setHydratedFromServer(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [userEmail]);

  // Save changes to local cache and SQLite database
  useEffect(() => {
    localStorage.setItem(clientsStorageKey, JSON.stringify(clients));
    if (hydratedFromServer) {
      syncClientsToServer(clients.filter(c => !isExampleClientRecord(c)));
    }
  }, [clients, clientsStorageKey, hydratedFromServer]);

  useEffect(() => {
    localStorage.setItem(invoicesStorageKey, JSON.stringify(invoices));
    if (hydratedFromServer) {
      syncInvoicesToServer(invoices.filter(i => !isExampleInvoiceRecord(i)));
    }
  }, [invoices, invoicesStorageKey, hydratedFromServer]);

  useEffect(() => {
    localStorage.setItem(revenueStorageKey, JSON.stringify(revenueEntries));
    if (hydratedFromServer) {
      syncRevenueToServer(revenueEntries.filter(r => !isExampleRevenueRecord(r)));
    }
  }, [revenueEntries, revenueStorageKey, hydratedFromServer]);

  // Pitch Form State
  const [pitchBusinessId, setPitchBusinessId] = useState('');
  const [pitchLeadId, setPitchLeadId] = useState('');
  const [pitchBusinessName, setPitchBusinessName] = useState('');
  const [pitchCategory, setPitchCategory] = useState('');
  const [pitchEmail, setPitchEmail] = useState('');
  const [pitchPhone, setPitchPhone] = useState('');
  const [pitchApproachType, setPitchApproachType] = useState<'Email' | 'Cold Call'>('Email');
  const [pitchApproachStyle, setPitchApproachStyle] = useState('Professional / Formal');
  const [pitchUrgency, setPitchUrgency] = useState('Medium');
  const [pitchCost, setPitchCost] = useState('1250');
  const [pitchFeatures, setPitchFeatures] = useState('Online booking, mobile responsive layout, fast load speed');

  const [isGeneratingPitch, setIsGeneratingPitch] = useState(false);
  const [generatedPitch, setGeneratedPitch] = useState<any | null>(null);
  const [emailServiceNotice, setEmailServiceNotice] = useState<string | null>(null);
  const [copiedPitch, setCopiedPitch] = useState(false);

  // Pre-fill pitch form if real lead was passed from Lead Finder (never Example IDs)
  useEffect(() => {
    if (selectedLeadFromFinder && !isExampleLeadId(selectedLeadFromFinder.id)) {
      const leadId = selectedLeadFromFinder.id || '';
      const existingLink = leadId ? findLinkByLeadId(userEmail, leadId) : null;
      setPitchBusinessId(existingLink?.businessId || leadId);
      setPitchLeadId(leadId);
      setPitchBusinessName(selectedLeadFromFinder.name || '');
      setPitchCategory(selectedLeadFromFinder.category || 'Local Business');
      setPitchEmail(selectedLeadFromFinder.email || '');
      setPitchPhone(selectedLeadFromFinder.phone || '');
      setActiveSubTab('pitch');
    }
  }, [selectedLeadFromFinder, userEmail]);

  // Selected Client for detail modal
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [manualRevenueAmount, setManualRevenueAmount] = useState('');
  const [manualRevenueNote, setManualRevenueNote] = useState('');
  const [clientNoteText, setClientNoteText] = useState('');

  // Invoice Form State
  const [invClientId, setInvClientId] = useState('');
  const [invClientName, setInvClientName] = useState('');
  const [invClientAddress, setInvClientAddress] = useState('');
  const [invNumber, setInvNumber] = useState(`INV-${1000 + invoices.length + 1}`);
  const [invDate, setInvDate] = useState(new Date().toISOString().split('T')[0]);
  const [invDueDate, setInvDueDate] = useState(
    new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );
  const [invAmount, setInvAmount] = useState('1250');
  const [invFeatures, setInvFeatures] = useState('Custom Website Design & Mobile Development');
  const [invTerms, setInvTerms] = useState<'one_time' | 'recurring_monthly' | 'recurring_yearly'>('one_time');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // Verification check for Payment Method in Settings -> Billing
  const isPaymentConfigured = Boolean(
    receivingMethod && 
    receivingMethod.details && 
    receivingMethod.details.trim().length > 5
  );

  // Sync client name/address when real client dropdown changes in Invoice form
  useEffect(() => {
    if (invClientId) {
      const found = clients.find(c => !isExampleClientRecord(c) && c.id === invClientId);
      if (found) {
        setInvClientName(found.name);
        setInvClientAddress(found.address || `${found.category} • ${found.contactPhone}`);
        setInvAmount(String(found.dealCost || 1250));
      }
    }
  }, [invClientId, clients]);

  // Handle Pitch Generation Submit
  const handleGeneratePitch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pitchBusinessName.trim() || !pitchCost) {
      triggerToast("Please enter a business name and quoted price.");
      return;
    }

    setIsGeneratingPitch(true);
    setEmailServiceNotice(null);

    const isEmail = pitchApproachType === 'Email';

    const getFallbackPitch = () => {
      if (isEmail) {
        return {
          subject: `${pitchUrgency === 'High' ? 'Priority: ' : ''}Custom Website Proposal for ${pitchBusinessName}`,
          body: `Hi ${pitchBusinessName} Team,\n\nI was looking at local ${pitchCategory || 'businesses'} in your area and put together a mobile-ready website concept tailored for ${pitchBusinessName}. Key highlights include:\n${pitchFeatures ? pitchFeatures.split(',').map((f: string) => `• ${f.trim()}`).join('\n') : '• Clear service list and mobile-friendly layout\n• Simple inquiry or booking flow\n• Easy-to-find phone, hours, and location'}\n\nWe can launch this complete site for a flat rate of $${pitchCost}.\n\nWould you be open to a quick 5-minute preview link this week to see how it looks for ${pitchBusinessName}?\n\nBest regards,`
        };
      }
      return {
        openingLine: `Hi there! Am I speaking with the owner or manager at ${pitchBusinessName}?`,
        keyPoints: [
          `1. Built a mobile-friendly website draft tailored specifically for ${pitchBusinessName} in ${pitchCategory || 'your area'}.`,
          `2. Features: ${pitchFeatures || 'Clear services, fast mobile loading, and a direct inquiry form'}.`,
          `3. Straightforward pricing: $${pitchCost} flat build with clear scope before any commitment.`,
          `4. Offer to text or email a direct preview link right now.`
        ],
        objectionHandling: [
          {
            objection: "We already have a Facebook page or old website.",
            response: "That makes sense. A dedicated mobile-friendly site gives local customers one clear place to check your services, hours, and contact details without needing a social account."
          },
          {
            objection: "We don't have budget for a new website right now.",
            response: `Understood—that's why I keep the scope tight at $${pitchCost} flat with no surprise extras. I'm happy to send the draft first so you can judge if it's worth it.`
          },
          {
            objection: "Can you send me some info first?",
            response: `Of course. What's the best email or phone number to send the preview link to?`
          }
        ],
        closingCta: `Great—what's the best email or number for me to send the preview link for ${pitchBusinessName}?`
      };
    };

    try {
      const storedToken = localStorage.getItem("corvane_auth_token");
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (storedToken) {
        headers["Authorization"] = `Bearer ${storedToken}`;
      }
      const res = await fetch('/api/finance/pitch/generate', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          businessName: pitchBusinessName.trim(),
          category: pitchCategory.trim(),
          approachType: pitchApproachType,
          approachStyle: pitchApproachStyle,
          urgency: pitchUrgency,
          cost: pitchCost,
          websiteFeatures: pitchFeatures
        })
      });

      let pitchData: any = null;
      if (res.ok) {
        const data = await res.json();
        pitchData = data.pitch;
        triggerToast(`Sales pitch generated for ${pitchBusinessName}!`);
      } else {
        pitchData = getFallbackPitch();
        triggerToast(`Pitch generated for ${pitchBusinessName}!`);
      }

      if (pitchData) {
        setGeneratedPitch(pitchData);

        // Strict ID-only matching (never match clients by business name)
        const activeId = pitchBusinessId && !isExampleLeadId(pitchBusinessId) ? pitchBusinessId : '';
        const existingIdx = activeId
          ? clients.findIndex(c => !isExampleClientRecord(c) && (c.id === activeId || c.businessId === activeId))
          : -1;
        const dateStr = new Date().toLocaleDateString();

        if (existingIdx !== -1) {
          const updatedClients = [...clients];
          const existing = updatedClients[existingIdx];
          const resolvedBusinessId = existing.businessId || activeId || existing.id;
          updatedClients[existingIdx] = {
            ...existing,
            businessId: resolvedBusinessId,
            status: 'Pitched',
            dealCost: Number(pitchCost) || existing.dealCost,
            updatedAt: new Date().toISOString(),
            history: [
              {
                id: `h-${Date.now()}`,
                date: dateStr,
                type: 'pitch',
                title: `${pitchApproachType} Pitch Generated`,
                description: `Pitch generated ($${pitchCost}) with ${pitchApproachStyle} tone.`
              },
              ...existing.history
            ]
          };
          setClients(updatedClients);
          upsertBusinessLink(userEmail, resolvedBusinessId, {
            name: existing.name,
            clientId: existing.id,
            leadId: pitchLeadId || undefined,
            hasPitch: true
          });
        } else {
          const newClientId = `client-${Date.now()}`;
          const resolvedBusinessId = activeId || newClientId;
          const newClient: Client = {
            id: newClientId,
            businessId: resolvedBusinessId,
            name: pitchBusinessName.trim(),
            category: pitchCategory || 'Local Business',
            contactEmail: pitchEmail || '',
            contactPhone: pitchPhone || '',
            address: selectedLeadFromFinder?.formattedAddress || '',
            status: 'Pitched',
            dealCost: Number(pitchCost) || 1250,
            revenueLogged: 0,
            notes: `Initial pitch created via Pitch Generator (${pitchApproachType}).`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            history: [
              {
                id: `h-${Date.now()}`,
                date: dateStr,
                type: 'pitch',
                title: `${pitchApproachType} Pitch Generated`,
                description: `Created initial pitch ($${pitchCost}) for ${pitchBusinessName.trim()}.`
              }
            ]
          };
          setClients([newClient, ...clients]);
          setPitchBusinessId(resolvedBusinessId);
          upsertBusinessLink(userEmail, resolvedBusinessId, {
            name: newClient.name,
            clientId: newClient.id,
            leadId: pitchLeadId || undefined,
            hasPitch: true
          });
        }
      }
    } catch (err) {
      console.error("Pitch generation failed:", err);
      const fallback = getFallbackPitch();
      setGeneratedPitch(fallback);
      triggerToast(`Pitch generated for ${pitchBusinessName}!`);
    } finally {
      setIsGeneratingPitch(false);
    }
  };

  // Handle Email Pitch Send Attempt
  const handleSendEmailPitch = async () => {
    if (!generatedPitch || !generatedPitch.subject) return;

    try {
      const res = await fetch('/api/finance/pitch/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipientEmail: pitchEmail,
          subject: generatedPitch.subject,
          body: generatedPitch.body
        })
      });

      const data = await res.json();
      if (data.requiresService) {
        setEmailServiceNotice(data.message);
      } else {
        triggerToast("Email pitch sent successfully.");
      }
    } catch (err) {
      console.error("Send email error:", err);
    }
  };

  // Status Change Handler (Example records are isolated and Paid comes only from paid invoices)
  const handleUpdateClientStatus = (clientId: string, newStatus: ClientStatus) => {
    const target = clients.find(c => c.id === clientId);
    if (!target || isExampleClientRecord(target)) return;

    const updated = clients.map(client => {
      if (client.id === clientId) {
        const oldStatus = client.status;
        const dateStr = new Date().toLocaleDateString();

        const newHistory = [
          {
            id: `h-${Date.now()}`,
            date: dateStr,
            type: 'status_change' as const,
            title: `Status Changed: ${oldStatus} → ${newStatus}`,
            description: `Manually transitioned stage to ${newStatus}.`
          },
          ...client.history
        ];

        // Sync pipeline pitch status by ID (never mark Paid from client status alone)
        if (newStatus === 'Pitched') {
          upsertBusinessLink(userEmail, client.businessId || client.id, {
            name: client.name,
            clientId: client.id,
            hasPitch: true
          });
        }

        // AUTOMATION: If status changed to "Completed", automatically log deal cost as Completed revenue
        if (newStatus === 'Completed' && client.revenueLogged < client.dealCost) {
          const autoRevAmount = client.dealCost - client.revenueLogged;
          
          // Log revenue entry
          const newRevEntry: RevenueEntry = {
            id: `rev-${Date.now()}`,
            clientId: client.id,
            clientName: client.name,
            amount: autoRevAmount,
            category: 'Completed',
            date: dateStr,
            note: 'Automated revenue log on project status completion'
          };
          setRevenueEntries(prev => [newRevEntry, ...prev]);

          // Update client revenue logged
          return {
            ...client,
            status: newStatus,
            revenueLogged: client.dealCost,
            updatedAt: new Date().toISOString(),
            history: [
              {
                id: `h-rev-${Date.now()}`,
                date: dateStr,
                type: 'revenue' as const,
                title: 'Automated Revenue Logged ($' + autoRevAmount + ')',
                description: 'Logged full deal amount upon status completion.'
              },
              ...newHistory
            ]
          };
        }

        return {
          ...client,
          status: newStatus,
          updatedAt: new Date().toISOString(),
          history: newHistory
        };
      }
      return client;
    });

    setClients(updated);
    if (selectedClient && selectedClient.id === clientId) {
      const refreshed = updated.find(c => c.id === clientId);
      if (refreshed) setSelectedClient(refreshed);
    }
  };

  // Manual Revenue Log Handler
  const handleLogManualRevenue = (clientId: string) => {
    const amount = Number(manualRevenueAmount);
    if (!amount || amount <= 0) return;

    const client = clients.find(c => c.id === clientId);
    if (!client || isExampleClientRecord(client)) return;

    const dateStr = new Date().toLocaleDateString();
    const newRevEntry: RevenueEntry = {
      id: `rev-${Date.now()}`,
      clientId: client.id,
      clientName: client.name,
      amount: amount,
      category: 'Completed',
      date: dateStr,
      note: manualRevenueNote || 'Manual revenue adjustment'
    };

    setRevenueEntries(prev => [newRevEntry, ...prev]);

    // Update client history
    const updatedClients = clients.map(c => {
      if (c.id === clientId) {
        return {
          ...c,
          revenueLogged: c.revenueLogged + amount,
          history: [
            {
              id: `h-${Date.now()}`,
              date: dateStr,
              type: 'revenue' as const,
              title: `Manual Revenue Logged ($${amount.toLocaleString()})`,
              description: manualRevenueNote || 'Manual revenue entry logged.'
            },
            ...c.history
          ]
        };
      }
      return c;
    });

    setClients(updatedClients);
    if (selectedClient && selectedClient.id === clientId) {
      const refreshed = updatedClients.find(c => c.id === clientId);
      if (refreshed) setSelectedClient(refreshed);
    }

    setManualRevenueAmount('');
    setManualRevenueNote('');
  };

  // Add Client Free-Text Notes
  const handleSaveClientNotes = (clientId: string) => {
    const target = clients.find(c => c.id === clientId);
    if (!clientNoteText || !target || isExampleClientRecord(target)) return;
    const dateStr = new Date().toLocaleDateString();

    const updated = clients.map(c => {
      if (c.id === clientId) {
        const appendedNotes = c.notes ? `${c.notes}\n• [${dateStr}] ${clientNoteText}` : `[${dateStr}] ${clientNoteText}`;
        return {
          ...c,
          notes: appendedNotes,
          history: [
            {
              id: `h-${Date.now()}`,
              date: dateStr,
              type: 'pitch' as const,
              title: 'Note Added',
              description: clientNoteText
            },
            ...c.history
          ]
        };
      }
      return c;
    });

    setClients(updated);
    if (selectedClient && selectedClient.id === clientId) {
      const refreshed = updated.find(c => c.id === clientId);
      if (refreshed) setSelectedClient(refreshed);
    }
    setClientNoteText('');
  };

  // PDF Invoice Generation Handler using server endpoint
  const handleGeneratePdfInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPaymentConfigured) return;

    const amountNum = Number(invAmount) || 1250;
    const clientNameFinal = invClientName || 'Valued Client';
    const clientAddressFinal = invClientAddress || 'Local Address';

    setIsGeneratingPdf(true);

    try {
      const payload = {
        invoiceNumber: invNumber,
        clientName: clientNameFinal,
        clientAddress: clientAddressFinal,
        date: invDate,
        dueDate: invDueDate,
        items: [
          { description: invFeatures || 'Custom Website Design & Development', amount: amountNum }
        ],
        totalAmount: amountNum,
        paymentTerms: invTerms,
        paymentDetails: receivingMethod.details
      };

      const res = await fetch('/api/finance/invoices/generate-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Invoice-${invNumber}.pdf`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);

        // Record invoice in state, strictly linked by ID (never by business name)
        const selectedRealClient = invClientId
          ? clients.find(c => !isExampleClientRecord(c) && c.id === invClientId)
          : undefined;
        const resolvedClientId = selectedRealClient?.id || `client-${Date.now()}`;
        const resolvedBusinessId = selectedRealClient?.businessId || resolvedClientId;

        const newInvoice: Invoice = {
          id: invNumber,
          businessId: resolvedBusinessId,
          clientId: resolvedClientId,
          clientName: clientNameFinal,
          clientAddress: clientAddressFinal,
          date: invDate,
          dueDate: invDueDate,
          items: [{ description: invFeatures || 'Web Design & Development', amount: amountNum }],
          totalAmount: amountNum,
          paymentTerms: invTerms,
          paymentDetails: receivingMethod.details,
          status: 'pending',
          createdAt: new Date().toISOString()
        };

        setInvoices(prev => [newInvoice, ...prev]);

        // Add to pending revenue
        const newPendingRev: RevenueEntry = {
          id: `rev-pending-${Date.now()}`,
          businessId: resolvedBusinessId,
          clientId: resolvedClientId,
          clientName: clientNameFinal,
          amount: amountNum,
          category: 'Pending',
          date: invDate,
          note: `Invoice ${invNumber} generated`
        };
        setRevenueEntries(prev => [newPendingRev, ...prev]);

        upsertBusinessLink(userEmail, resolvedBusinessId, {
          name: clientNameFinal,
          clientId: resolvedClientId,
          invoiceIds: [newInvoice.id]
        });

        // Auto increment next invoice number
        setInvNumber(`INV-${1000 + invoices.length + 2}`);
        triggerToast(`Invoice ${invNumber} generated.`);
      } else {
        triggerToast("Failed to generate PDF on server. Please try again.");
      }
    } catch (err) {
      console.error("Generate PDF error:", err);
      triggerToast("Could not reach invoice generator.");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // Mark a real (non-Example) invoice as paid -> sole source of "Paid" stage
  const handleMarkInvoicePaid = (inv: Invoice) => {
    if (isExampleInvoiceRecord(inv) || inv.status === 'paid') return;
    const dateStr = new Date().toLocaleDateString();
    const resolvedBusinessId = inv.businessId || inv.clientId;

    setInvoices(prev =>
      prev.map(item => (item.id === inv.id ? { ...item, status: 'paid' } : item))
    );

    const paidEntry: RevenueEntry = {
      id: `rev-paid-${Date.now()}`,
      businessId: resolvedBusinessId,
      clientId: inv.clientId,
      clientName: inv.clientName,
      amount: inv.totalAmount,
      category: 'Completed',
      date: dateStr,
      note: `Invoice ${inv.id} marked paid`
    };
    setRevenueEntries(prev => [paidEntry, ...prev]);

    setClients(prev =>
      prev.map(c => {
        if (isExampleClientRecord(c)) return c;
        const matchById = c.id === inv.clientId || (inv.businessId && c.businessId === inv.businessId);
        if (!matchById) return c;
        return {
          ...c,
          status: 'Completed',
          revenueLogged: c.revenueLogged + inv.totalAmount,
          updatedAt: new Date().toISOString(),
          history: [
            {
              id: `h-paid-${Date.now()}`,
              date: dateStr,
              type: 'revenue',
              title: `Invoice ${inv.id} Paid ($${inv.totalAmount.toLocaleString()})`,
              description: 'Marked paid in Invoicing registry.'
            },
            ...c.history
          ]
        };
      })
    );

    upsertBusinessLink(userEmail, resolvedBusinessId, {
      name: inv.clientName,
      clientId: inv.clientId,
      invoiceIds: [inv.id],
      hasPaidInvoice: true
    });

    triggerToast(`Invoice ${inv.id} marked as paid.`);
  };

  // Real (non-Example) counts and revenue totals
  const realClients = clients.filter(c => !isExampleClientRecord(c));

  const completedRevTotal = revenueEntries
    .filter(r => !isExampleRevenueRecord(r) && r.category === 'Completed')
    .reduce((sum, r) => sum + r.amount, 0);

  const pendingRevTotal = invoices
    .filter(i => !isExampleInvoiceRecord(i) && i.status === 'pending')
    .reduce((sum, i) => sum + i.totalAmount, 0);

  const failedRevTotal = revenueEntries
    .filter(r => !isExampleRevenueRecord(r) && r.category === 'Failed')
    .reduce((sum, r) => sum + r.amount, 0);

  const grandTotal = completedRevTotal + pendingRevTotal + failedRevTotal || 1;

  return (
    <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-4 flex flex-col gap-6 font-sans text-[#17181B] pb-16">

      {/* HEADER */}
      <div className="bg-white border-b border-[#E3E4E7] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-[30px] md:text-[44px] leading-[1.1] font-semibold text-[#17181B] tracking-[-0.02em]">
            Money
          </h1>
          <p className="text-[16px] text-[#5C5F66] mt-2">
            Draft client pitches, issue PDF invoices, and mark paid deals to update Jobs by ID.
          </p>
        </div>

        {/* SUB-TAB NAVIGATOR */}
        <div className="bg-[#F5F5F4] p-1.5 rounded-2xl flex items-center gap-1 border border-[#E3E4E7] shrink-0 flex-wrap sm:flex-nowrap">
          <button
            onClick={() => setActiveSubTab('pitch')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeSubTab === 'pitch' 
                ? 'bg-[#1F4BD8] text-white shadow-sm' 
                : 'text-[#5C5F66] hover:text-[#17181B]'
            }`}
          >
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1F4BD8]" aria-hidden="true" />
            Pitch Generator
          </button>

          <button
            onClick={() => setActiveSubTab('clients')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeSubTab === 'clients' 
                ? 'bg-[#1F4BD8] text-white shadow-sm' 
                : 'text-[#5C5F66] hover:text-[#17181B]'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            Clients ({realClients.length})
          </button>

          <button
            onClick={() => setActiveSubTab('invoicing')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeSubTab === 'invoicing' 
                ? 'bg-[#1F4BD8] text-white shadow-sm' 
                : 'text-[#5C5F66] hover:text-[#17181B]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Invoicing
          </button>

          <button
            onClick={() => setActiveSubTab('revenue')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
              activeSubTab === 'revenue' 
                ? 'bg-[#1F4BD8] text-white shadow-sm' 
                : 'text-[#5C5F66] hover:text-[#17181B]'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            Revenue
          </button>
        </div>
      </div>

      {/* PRE-FILLED LEAD BANNER IF ARRIVING FROM LEAD FINDER */}
      {selectedLeadFromFinder && activeSubTab === 'pitch' && (
        <div className="bg-[#1F4BD8] border border-[#E3E4E7] rounded-2xl p-4 flex items-center justify-between gap-3 animate-in fade-in duration-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#1F4BD8] text-white flex items-center justify-center font-bold text-xs shrink-0">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1F4BD8]" aria-hidden="true" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase text-[#1F4BD8] tracking-wider">Lead Pre-filled from Finder</span>
              <h4 className="font-extrabold text-xs text-[#17181B]">{selectedLeadFromFinder.name}</h4>
              <p className="text-[11px] text-[#5C5F66]">{selectedLeadFromFinder.formattedAddress || selectedLeadFromFinder.phone}</p>
            </div>
          </div>
          <span className="text-[10px] font-bold text-[#1F4BD8] bg-white border border-[#E3E4E7] px-3 py-1 rounded-full">
            Ready to generate custom pitch
          </span>
        </div>
      )}

      {/* ========================================================= */}
      {/* SUB-TAB 1: PITCH GENERATOR */}
      {/* ========================================================= */}
      {activeSubTab === 'pitch' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in duration-300">
          
          {/* Pitch Form */}
          <div className="lg:col-span-5 bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-xs flex flex-col gap-4">
            <div>
              <h2 className="font-display font-extrabold text-base text-[#17181B] flex items-center gap-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1F4BD8]" aria-hidden="true" />
                AI Pitch Generator
              </h2>
              <p className="text-xs text-[#5C5F66] font-medium mt-1">
                Generate high-converting cold email pitches or live call scripts.
              </p>
            </div>

            <form onSubmit={handleGeneratePitch} className="flex flex-col gap-3.5">
              <div>
                <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                  Business Name *
                </label>
                <input
                  type="text"
                  required
                  value={pitchBusinessName}
                  onChange={(e) => {
                    const val = e.target.value;
                    setPitchBusinessName(val);
                    if (!val.trim()) {
                      setPitchBusinessId('');
                      setPitchLeadId('');
                    }
                  }}
                  className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#17181B] focus:outline-none focus:border-[#1F4BD8] focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                    Category
                  </label>
                  <input
                    type="text"
                    value={pitchCategory}
                    onChange={(e) => setPitchCategory(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#17181B] focus:outline-none focus:border-[#1F4BD8] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                    Quoted Cost ($) *
                  </label>
                  <input
                    type="number"
                    required
                    value={pitchCost}
                    onChange={(e) => setPitchCost(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#17181B] focus:outline-none focus:border-[#1F4BD8] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                    Approach Type
                  </label>
                  <select
                    value={pitchApproachType}
                    onChange={(e) => setPitchApproachType(e.target.value as any)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-bold text-[#17181B] focus:outline-none focus:border-[#1F4BD8] focus:bg-white"
                  >
                    <option value="Email">Email (Cold Pitch)</option>
                    <option value="Cold Call">Cold Call (Script)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                    Approach Tone
                  </label>
                  <select
                    value={pitchApproachStyle}
                    onChange={(e) => setPitchApproachStyle(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-bold text-[#17181B] focus:outline-none focus:border-[#1F4BD8] focus:bg-white"
                  >
                    <option value="Friendly / Casual">Friendly / Casual</option>
                    <option value="Professional / Formal">Professional / Formal</option>
                    <option value="Direct / Urgent">Direct / Urgent</option>
                    <option value="Value-First / Educational">Value-First / Educational</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                    Urgency
                  </label>
                  <select
                    value={pitchUrgency}
                    onChange={(e) => setPitchUrgency(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-bold text-[#17181B] focus:outline-none focus:border-[#1F4BD8] focus:bg-white"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={pitchEmail}
                    onChange={(e) => setPitchEmail(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#17181B] focus:outline-none focus:border-[#1F4BD8] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                  Website Features to Mention (Optional)
                </label>
                <input
                  type="text"
                  value={pitchFeatures}
                  onChange={(e) => setPitchFeatures(e.target.value)}
                  className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#17181B] focus:outline-none focus:border-[#1F4BD8] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={isGeneratingPitch}
                className="w-full mt-2 bg-[#1F4BD8] hover:opacity-95 text-white font-extrabold text-xs py-3 rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01]"
              >
                {isGeneratingPitch ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Generating AI Pitch...</span>
                  </>
                ) : (
                  <>
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1F4BD8]" aria-hidden="true" />
                    <span>Generate Pitch ({pitchApproachType})</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Generated Pitch Display */}
          <div className="lg:col-span-7 bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-xs flex flex-col justify-between">
            {generatedPitch ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-[#E3E4E7] pb-3">
                  <div className="flex items-center gap-2">
                    {pitchApproachType === 'Email' ? (
                      <Mail className="w-4 h-4 text-[#1F4BD8]" />
                    ) : (
                      <PhoneCall className="w-4 h-4 text-emerald-600" />
                    )}
                    <h3 className="font-display font-extrabold text-sm text-[#17181B] uppercase tracking-wider">
                      Generated Pitch for {pitchBusinessName}
                    </h3>
                  </div>
                  <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full uppercase">
                    Client Auto-Saved as "Pitched"
                  </span>
                </div>

                {/* EMAIL OUTPUT */}
                {generatedPitch.subject ? (
                  <div className="flex flex-col gap-3">
                    <div className="bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl p-3 text-xs font-bold text-[#17181B]">
                      <span className="text-slate-400 font-mono uppercase text-[10px] block mb-0.5">Subject:</span>
                      {generatedPitch.subject}
                    </div>

                    <div className="bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl p-4 text-xs font-medium text-slate-700 leading-relaxed whitespace-pre-wrap max-h-[320px] overflow-y-auto">
                      {generatedPitch.body}
                    </div>

                    {emailServiceNotice && (
                      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-xs text-amber-900 flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div>
                          <strong className="block font-bold mb-0.5">Email Delivery Service Required:</strong>
                          <p className="text-[11px] text-amber-800 leading-normal">
                            {emailServiceNotice}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-3 pt-2">
                      {pitchEmail ? (
                        <button
                          type="button"
                          onClick={handleSendEmailPitch}
                          className="bg-slate-900 hover:bg-black text-white font-extrabold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 shadow-xs"
                        >
                          <Send className="w-3.5 h-3.5 text-[#1F4BD8]" />
                          <span>Send Email to Lead</span>
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400 font-medium">
                          No email address listed for lead — copy pitch text below.
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          const fullText = `Subject: ${generatedPitch.subject}\n\n${generatedPitch.body}`;
                          navigator.clipboard.writeText(fullText);
                          setCopiedPitch(true);
                          setTimeout(() => setCopiedPitch(false), 3000);
                        }}
                        className="bg-[#F5F5F4] hover:bg-slate-200 text-[#17181B] font-extrabold text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 border border-[#E3E4E7]"
                      >
                        {copiedPitch ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedPitch ? 'Copied to Clipboard!' : 'Copy Email Text'}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  /* COLD CALL SCRIPT OUTPUT */
                  <div className="flex flex-col gap-3.5 max-h-[420px] overflow-y-auto pr-1">
                    <div className="bg-[#E9EEFC] border border-[#E3E4E7] rounded-xl p-3.5 text-xs text-[#17181B]">
                      <span className="text-[#1F4BD8] font-extrabold uppercase text-[10px] block mb-1">
                        1. Opening Line (Read Live):
                      </span>
                      <p className="font-semibold italic text-[#17181B]">
                        "{generatedPitch.openingLine}"
                      </p>
                    </div>

                    <div className="bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl p-3.5">
                      <span className="text-[#5C5F66] font-extrabold uppercase text-[10px] block mb-2">
                        2. Key Points to Mention:
                      </span>
                      <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                        {generatedPitch.keyPoints?.map((pt: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-[#1F4BD8] font-bold">•</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {generatedPitch.objectionHandling && (
                      <div className="space-y-2">
                        <span className="text-[#5C5F66] font-extrabold uppercase text-[10px] block">
                          3. Live Objection Handling:
                        </span>
                        {generatedPitch.objectionHandling.map((item: any, idx: number) => (
                          <div key={idx} className="bg-white border border-[#E3E4E7] rounded-xl p-3 text-xs">
                            <span className="font-extrabold text-[#B42318] block mb-0.5">
                              Pushback: "{item.objection}"
                            </span>
                            <span className="text-slate-700 font-medium block">
                              Response: {item.response}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-900 font-semibold">
                      <span className="text-emerald-700 font-extrabold uppercase text-[10px] block mb-0.5">
                        4. Closing CTA:
                      </span>
                      "{generatedPitch.closingCta}"
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-20 text-center text-slate-400 font-medium flex flex-col items-center justify-center">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1F4BD8]" aria-hidden="true" />
                <h4 className="font-extrabold text-sm text-slate-700">Ready to Generate Pitch</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-sm">
                  Fill out the form on the left or select a lead from Lead Finder to generate a tailored proposal.
                </p>
              </div>
            )}

            <div className="border-t border-[#E3E4E7] pt-3 text-[11px] text-slate-400 font-medium flex items-center justify-between mt-4">
              <span>All pitches automatically record in Client History.</span>
              <button
                type="button"
                onClick={() => setActiveSubTab('clients')}
                className="text-[#1F4BD8] font-bold hover:underline flex items-center gap-0.5"
              >
                View Clients Directory <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      )}

      {/* ========================================================= */}
      {/* SUB-TAB 2: CLIENTS SECTION */}
      {/* ========================================================= */}
      {activeSubTab === 'clients' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-300">
          
          <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E3E4E7] pb-4 mb-4">
              <div>
                <h2 className="font-display font-extrabold text-base text-[#17181B]">
                  Clients & Prospect Directory
                </h2>
                <p className="text-xs text-[#5C5F66] font-medium mt-0.5">
                  Track client progress from initial pitch through negotiation, deal win, and project completion.
                </p>
              </div>

              <div className="text-xs font-bold text-[#5C5F66] bg-[#F5F5F4] border border-[#E3E4E7] px-3 py-1.5 rounded-xl">
                {realClients.length} Saved Client{realClients.length !== 1 ? 's' : ''}
              </div>
            </div>

            {/* Clients Table / List */}
            <div className="grid grid-cols-1 gap-3">
              {clients.map((client) => {
                const isExample = isExampleClientRecord(client);
                return (
                <div
                  key={client.id}
                  onClick={() => setSelectedClient(client)}
                  className="bg-[#F5F5F4] hover:bg-white border border-[#E3E4E7] rounded-2xl p-4 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#E9EEFC] border border-[#E3E4E7] text-[#1F4BD8] flex items-center justify-center font-extrabold text-sm shrink-0">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-extrabold text-sm text-[#17181B]">{client.name}</h3>
                        {isExample && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                            Example
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs font-medium text-[#5C5F66] mt-0.5 flex-wrap">
                        <span>{client.category}</span>
                        <span>•</span>
                        <span>{client.contactEmail}</span>
                        <span>•</span>
                        <span>{client.contactPhone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 justify-between sm:justify-end">
                    <div className="text-right">
                      <span className="text-xs font-extrabold text-[#17181B] block">
                        ${client.dealCost.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">
                        {isExample ? 'Excluded from totals' : `Revenue Logged: $${client.revenueLogged.toLocaleString()}`}
                      </span>
                    </div>

                    <span className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full border ${
                      client.status === 'Pitched' ? 'bg-[#E9EEFC] text-[#1F4BD8] border-[#E3E4E7]' :
                      client.status === 'Negotiating' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                      client.status === 'Won' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      client.status === 'Lost' ? 'bg-[#F5F5F4] text-[#B42318] border-[#B42318]/30' :
                      'bg-slate-800 text-white border-slate-900'
                    }`}>
                      {client.status}
                    </span>

                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </div>
                </div>
                );
              })}
            </div>
          </div>

          {/* CLIENT DETAIL MODAL / DRAWER */}
          {selectedClient && (
            <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
              <div className="bg-white border border-[#E3E4E7] rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col gap-5">
                
                <div className="flex items-start justify-between border-b border-[#E3E4E7] pb-4">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase text-[#1F4BD8] tracking-wider">
                      {isExampleClientRecord(selectedClient) ? 'Example Client (Read-only)' : 'Client Management'}
                    </span>
                    <h3 className="font-display font-extrabold text-lg text-[#17181B]">{selectedClient.name}</h3>
                    <p className="text-xs text-[#5C5F66] font-medium">{selectedClient.category} • {selectedClient.contactEmail}</p>
                  </div>

                  <button
                    onClick={() => setSelectedClient(null)}
                    className="w-8 h-8 rounded-full bg-[#F5F5F4] hover:bg-slate-200 text-[#5C5F66] font-bold flex items-center justify-center cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                {isExampleClientRecord(selectedClient) ? (
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-xs text-amber-900 font-medium">
                    Example record — excluded from revenue totals, invoices, and your saved pipeline. Generate a real pitch to track a client here.
                  </div>
                ) : (
                  <>
                {/* STATUS STEPPER / CHANGE */}
                <div>
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-2">
                    Client Pipeline Stage (Order: Pitched → Negotiating → Won → Lost → Completed)
                  </label>
                  
                  <div className="grid grid-cols-5 gap-1.5 bg-[#F5F5F4] p-1.5 rounded-2xl border border-[#E3E4E7]">
                    {(['Pitched', 'Negotiating', 'Won', 'Lost', 'Completed'] as ClientStatus[]).map((st) => {
                      const isActive = selectedClient.status === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          onClick={() => handleUpdateClientStatus(selectedClient.id, st)}
                          className={`py-2 text-[10px] font-extrabold rounded-xl transition-all cursor-pointer ${
                            isActive 
                              ? 'bg-[#1F4BD8] text-white shadow-xs' 
                              : 'text-[#5C5F66] hover:text-[#17181B] hover:bg-white/60'
                          }`}
                        >
                          {st}
                        </button>
                      );
                    })}
                  </div>
                  {selectedClient.status === 'Completed' && (
                    <p className="text-[10px] text-emerald-600 font-semibold mt-1">
                      ✓ Deal marked as Completed — revenue entry logged. Mark an invoice paid in Invoicing to set pipeline stage to Paid.
                    </p>
                  )}
                </div>

                {/* MANUAL REVENUE LOGGING */}
                <div className="bg-[#F5F5F4] border border-[#E3E4E7] rounded-2xl p-4 flex flex-col gap-2.5">
                  <h4 className="font-extrabold text-xs text-[#17181B] flex items-center gap-1.5">
                    <DollarSign className="w-4 h-4 text-emerald-600" />
                    Log Revenue Manually
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input
                      type="number"
                      value={manualRevenueAmount}
                      onChange={(e) => setManualRevenueAmount(e.target.value)}
                      className="bg-white border border-[#E3E4E7] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#17181B]"
                    />
                    <input
                      type="text"
                      value={manualRevenueNote}
                      onChange={(e) => setManualRevenueNote(e.target.value)}
                      className="bg-white border border-[#E3E4E7] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#17181B] sm:col-span-2"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => handleLogManualRevenue(selectedClient.id)}
                    className="self-end bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer shadow-xs"
                  >
                    Log Revenue Entry
                  </button>
                </div>

                {/* FREE TEXT NOTES */}
                <div className="flex flex-col gap-2">
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700">
                    Relationship & Deal Notes
                  </label>
                  
                  {selectedClient.notes && (
                    <div className="bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl p-3 text-xs text-slate-700 font-medium leading-relaxed whitespace-pre-wrap max-h-32 overflow-y-auto">
                      {selectedClient.notes}
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={clientNoteText}
                      onChange={(e) => setClientNoteText(e.target.value)}
                      className="flex-1 bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#17181B]"
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveClientNotes(selectedClient.id)}
                      className="bg-slate-900 hover:bg-black text-white text-xs font-bold px-4 py-2 rounded-xl transition-all cursor-pointer"
                    >
                      Add Note
                    </button>
                  </div>
                </div>
                  </>
                )}

                {/* HISTORY TIMELINE */}
                <div className="flex flex-col gap-2 border-t border-[#E3E4E7] pt-3">
                  <span className="text-[11px] font-extrabold uppercase text-slate-700">
                    Full Deal Timeline & Log
                  </span>

                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {selectedClient.history?.map((item) => (
                      <div key={item.id} className="bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl p-3 text-xs flex items-start justify-between gap-2">
                        <div>
                          <span className="font-extrabold text-[#17181B] block">{item.title}</span>
                          <span className="text-[#5C5F66] text-[11px]">{item.description}</span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono shrink-0">{item.date}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>
      )}

      {/* ========================================================= */}
      {/* SUB-TAB 3: INVOICING & SERVER PDF GENERATOR */}
      {/* ========================================================= */}
      {activeSubTab === 'invoicing' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-300">
          
          {/* PAYMENT METHOD SETUP VERIFICATION CHECK */}
          {!isPaymentConfigured ? (
            <div className="bg-amber-50 border-2 border-amber-300 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <ShieldAlert className="w-8 h-8 text-amber-600 shrink-0 mt-1" />
                <div>
                  <h3 className="font-extrabold text-sm text-amber-900 uppercase tracking-wide">
                    Payment Method Setup Required Before Generating Invoices
                  </h3>
                  <p className="text-xs text-amber-800 font-medium mt-1 leading-relaxed">
                    To generate valid client invoices with auto-filled remittance instructions, please complete your payment receiving setup in <strong>Settings → Billing</strong> (Bank Account or PayPal) first.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onNavigateToSettings}
                className="bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs px-5 py-3 rounded-2xl shadow-md transition-all cursor-pointer shrink-0 flex items-center gap-2 hover:scale-[1.02]"
              >
                <span>Go to Settings → Billing</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            /* INVOICE GENERATOR FORM */
            <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-xs flex flex-col gap-5">
              <div className="flex items-center justify-between border-b border-[#E3E4E7] pb-3">
                <div>
                  <h2 className="font-display font-extrabold text-base text-[#17181B] flex items-center gap-2">
                    <FileText className="w-4 h-4 text-[#1F4BD8]" />
                    PDF Invoice Generator
                  </h2>
                  <p className="text-xs text-[#5C5F66] font-medium mt-0.5">
                    Generates server-side PDF documents matching our brand layout via <code className="font-mono text-[#1F4BD8] font-bold">pdf-lib</code>.
                  </p>
                </div>

                <div className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Payment Method Configured</span>
                </div>
              </div>

              <form onSubmit={handleGeneratePdfInvoice} className="grid grid-cols-1 md:grid-cols-12 gap-4">
                
                <div className="md:col-span-6">
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                    Select Client or Enter Business Name *
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={invClientId}
                      onChange={(e) => setInvClientId(e.target.value)}
                      className="bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3 py-2 text-xs font-bold text-[#17181B]"
                    >
                      <option value="">-- Choose Existing Client --</option>
                      {realClients.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                    <input
                      type="text"
                      required
                      value={invClientName}
                      onChange={(e) => setInvClientName(e.target.value)}
                      className="flex-1 bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#17181B]"
                    />
                  </div>
                </div>

                <div className="md:col-span-3">
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                    Invoice Number
                  </label>
                  <input
                    type="text"
                    required
                    value={invNumber}
                    onChange={(e) => setInvNumber(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#17181B] font-mono"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                    Total Amount ($) *
                  </label>
                  <input
                    type="number"
                    required
                    value={invAmount}
                    onChange={(e) => setInvAmount(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-extrabold text-[#17181B]"
                  />
                </div>

                <div className="md:col-span-6">
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                    Client Address / Location
                  </label>
                  <input
                    type="text"
                    value={invClientAddress}
                    onChange={(e) => setInvClientAddress(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#17181B]"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                    Issue Date
                  </label>
                  <input
                    type="date"
                    value={invDate}
                    onChange={(e) => setInvDate(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#17181B]"
                  />
                </div>

                <div className="md:col-span-3">
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                    Due Date (Default: 14 Days)
                  </label>
                  <input
                    type="date"
                    value={invDueDate}
                    onChange={(e) => setInvDueDate(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#17181B]"
                  />
                </div>

                {/* PAYMENT TERMS: ONE-TIME (PRIMARY) VS RECURRING */}
                <div className="md:col-span-6">
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                    Payment Terms
                  </label>
                  
                  <div className="grid grid-cols-3 gap-2 bg-[#F5F5F4] p-1.5 rounded-xl border border-[#E3E4E7]">
                    <button
                      type="button"
                      onClick={() => setInvTerms('one_time')}
                      className={`py-2 text-[10px] font-extrabold rounded-lg transition-all cursor-pointer ${
                        invTerms === 'one_time'
                          ? 'bg-[#1F4BD8] text-white shadow-xs'
                          : 'text-[#5C5F66] hover:text-[#17181B]'
                      }`}
                    >
                      One-Time (Primary)
                    </button>

                    <button
                      type="button"
                      onClick={() => setInvTerms('recurring_monthly')}
                      className={`py-2 text-[10px] font-extrabold rounded-lg transition-all cursor-pointer ${
                        invTerms === 'recurring_monthly'
                          ? 'bg-[#1F4BD8] text-white shadow-xs'
                          : 'text-[#5C5F66] hover:text-[#17181B]'
                      }`}
                    >
                      Recurring Monthly
                    </button>

                    <button
                      type="button"
                      onClick={() => setInvTerms('recurring_yearly')}
                      className={`py-2 text-[10px] font-extrabold rounded-lg transition-all cursor-pointer ${
                        invTerms === 'recurring_yearly'
                          ? 'bg-[#1F4BD8] text-white shadow-xs'
                          : 'text-[#5C5F66] hover:text-[#17181B]'
                      }`}
                    >
                      Recurring Yearly
                    </button>
                  </div>
                </div>

                <div className="md:col-span-6">
                  <label className="block text-[11px] font-extrabold uppercase text-slate-700 mb-1">
                    Line Item Features Description
                  </label>
                  <input
                    type="text"
                    value={invFeatures}
                    onChange={(e) => setInvFeatures(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#17181B]"
                  />
                </div>

                <div className="md:col-span-12 bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl p-3 text-xs text-[#5C5F66] flex items-center justify-between">
                  <div>
                    <span className="font-extrabold text-[#17181B] block">Auto-Injected Payment Instructions:</span>
                    <span className="text-[11px]">{receivingMethod.details}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onNavigateToSettings}
                    className="text-[10px] font-bold text-[#1F4BD8] hover:underline"
                  >
                    Edit in Settings →
                  </button>
                </div>

                <div className="md:col-span-12">
                  <button
                    type="submit"
                    disabled={isGeneratingPdf}
                    className="w-full bg-[#1F4BD8] hover:opacity-95 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01]"
                  >
                    {isGeneratingPdf ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Generating Server PDF via pdf-lib...</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>Generate & Download Server PDF Invoice ({invNumber})</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          )}

          {/* INVOICE REGISTRY LIST */}
          <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-xs">
            <h3 className="font-display font-extrabold text-base text-[#17181B] mb-3">
              Generated Invoice Registry
            </h3>

            <div className="space-y-2.5">
              {invoices.map((inv) => {
                const isExample = isExampleInvoiceRecord(inv);
                return (
                <div key={inv.id} className="bg-[#F5F5F4] border border-[#E3E4E7] rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-extrabold text-[#1F4BD8]">{inv.id}</span>
                      <span className="font-extrabold text-[#17181B]">{inv.clientName}</span>
                      {isExample && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                          Example
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-[#5C5F66] block mt-0.5">
                      Issued {inv.date} • Due {inv.dueDate} ({inv.paymentTerms === 'one_time' ? 'One-time' : 'Recurring'})
                      {isExample ? ' • Excluded from totals' : ''}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-[#17181B] text-sm">
                      ${inv.totalAmount.toLocaleString()}
                    </span>
                    <span className={`text-[9px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${
                      inv.status === 'paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                    }`}>
                      {inv.status}
                    </span>
                    {!isExample && inv.status !== 'paid' && (
                      <button
                        type="button"
                        onClick={() => handleMarkInvoicePaid(inv)}
                        className="bg-[#1F4BD8] hover:bg-[#1F4BD8] text-white text-[11px] font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                      >
                        Mark paid
                      </button>
                    )}
                  </div>
                </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================= */}
      {/* SUB-TAB 4: UNDERSTATED REVENUE TRACKING & ANALYTICS */}
      {/* ========================================================= */}
      {activeSubTab === 'revenue' && (
        <div className="flex flex-col gap-6 animate-in fade-in duration-300">
          
          {/* UNDERSTATED REVENUE SUMMARY CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            <div className="bg-white border border-[#E3E4E7] rounded-2xl p-5 shadow-xs">
              <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                Completed Revenue
              </span>
              <h3 className="font-display font-extrabold text-2xl text-[#17181B] mt-1">
                ${completedRevTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </h3>
              <p className="text-[10px] text-emerald-600 font-bold mt-1 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Fully Secured Cashflow
              </p>
            </div>

            <div className="bg-white border border-[#E3E4E7] rounded-2xl p-5 shadow-xs">
              <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                Pending Revenue
              </span>
              <h3 className="font-display font-extrabold text-2xl text-[#17181B] mt-1">
                ${pendingRevTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </h3>
              <p className="text-[10px] text-amber-600 font-bold mt-1 flex items-center gap-1">
                <Clock className="w-3 h-3" /> Invoiced / Negotiating
              </p>
            </div>

            <div className="bg-white border border-[#E3E4E7] rounded-2xl p-5 shadow-xs">
              <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                Unsuccessful / Failed
              </span>
              <h3 className="font-display font-extrabold text-2xl text-[#17181B] mt-1">
                ${failedRevTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </h3>
              <p className="text-[10px] text-slate-400 font-medium mt-1">
                Lost opportunities or expired
              </p>
            </div>

          </div>

          {/* UNDERSTATED VISUAL CHART (CALM PRESENTATION) */}
          <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-xs flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-[#E3E4E7] pb-3">
              <div>
                <h3 className="font-display font-extrabold text-sm text-[#17181B] uppercase tracking-wider">
                  Agency Revenue Breakdown
                </h3>
                <p className="text-xs text-[#5C5F66] font-medium mt-0.5">
                  Calm, understated presentation of completed, pending, and lost deal flow.
                </p>
              </div>
            </div>

            {/* Clean Segmented Progress Bar */}
            <div className="space-y-2">
              <div className="w-full bg-[#F5F5F4] h-4 rounded-full overflow-hidden flex">
                <div 
                  style={{ width: `${(completedRevTotal / grandTotal) * 100}%` }}
                  className="bg-emerald-500 h-full transition-all duration-500"
                  title="Completed"
                />
                <div 
                  style={{ width: `${(pendingRevTotal / grandTotal) * 100}%` }}
                  className="bg-[#1F4BD8] h-full transition-all duration-500"
                  title="Pending"
                />
                <div 
                  style={{ width: `${(failedRevTotal / grandTotal) * 100}%` }}
                  className="bg-slate-300 h-full transition-all duration-500"
                  title="Failed"
                />
              </div>

              {/* Legend */}
              <div className="flex items-center justify-between text-xs font-bold pt-2 border-t border-[#E3E4E7]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-[#17181B]">Completed: ${completedRevTotal.toLocaleString()}</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#1F4BD8]" />
                  <span className="text-[#17181B]">Pending: ${pendingRevTotal.toLocaleString()}</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-slate-300" />
                  <span className="text-[#5C5F66]">Failed / Lost: ${failedRevTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* REVENUE LOG TABLE */}
          <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-xs">
            <h3 className="font-display font-extrabold text-base text-[#17181B] mb-3">
              Revenue Entry Log
            </h3>

            <div className="space-y-2">
              {revenueEntries.map((rev) => {
                const isExample = isExampleRevenueRecord(rev);
                return (
                <div key={rev.id} className="bg-[#F5F5F4] border border-[#E3E4E7] rounded-2xl p-3.5 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-extrabold text-[#17181B]">{rev.clientName}</span>
                      {isExample && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                          Example
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-[#5C5F66]">
                      {rev.note || 'Revenue entry'} • {rev.date}{isExample ? ' • Excluded from totals' : ''}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-[#17181B] text-sm">
                      ${rev.amount.toLocaleString()}
                    </span>
                    <span className={`text-[9px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${
                      rev.category === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                      rev.category === 'Pending' ? 'bg-[#E9EEFC] text-[#1F4BD8] border-[#E3E4E7]' :
                      'bg-[#F5F5F4] text-[#5C5F66] border-[#E3E4E7]'
                    }`}>
                      {rev.category}
                    </span>
                  </div>
                </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};

export default Finance;
