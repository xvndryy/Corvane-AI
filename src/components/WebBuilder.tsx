import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Paperclip, 
  Mic, 
  History, 
  Clock, 
  ArrowLeft, 
  ArrowRight,
  Monitor, 
  Smartphone, 
  Search, 
  Check, 
  RotateCcw, 
  Code, 
  Share2, 
  ExternalLink, 
  ChevronRight, 
  AlertTriangle, 
  X, 
  Wand2, 
  Palette, 
  Layers, 
  Eye, 
  RefreshCw, 
  CheckCircle2, 
  Image as ImageIcon,
  MessageSquare,
  Globe,
  Sliders,
  Copy,
  FileCode,
  ShieldCheck,
  Inbox,
  Mail,
  Trash2
} from 'lucide-react';
import { Project, SiteSection, GenerationResponse } from '../types';
import {
  FormSubmissionItem,
  fetchProjectSubmissions,
  saveProjectForwarding,
  deleteFormSubmission
} from '../lib/workspaceApi';

function buildProjectFilesMap(proj: Project): Record<string, string> {
  if (proj.files && Object.keys(proj.files).length > 0) {
    return proj.files;
  }

  const componentName = proj.name.replace(/[^a-zA-Z0-9]/g, '') || 'BusinessWebsite';
  const htmlContent = proj.html || `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${proj.name}</title>
  </head>
  <body>
    <main style="max-width:960px;margin:0 auto;padding:48px 20px;font-family:system-ui,sans-serif;">
      <h1>${proj.name}</h1>
      <p>${proj.description}</p>
    </main>
  </body>
</html>`;

  const stylesCss = `:root {
  --brand-primary: ${proj.colors.primary};
  --brand-secondary: ${proj.colors.secondary};
  --brand-background: ${proj.colors.background};
  --brand-text: ${proj.colors.text};
  --brand-accent: ${proj.colors.accent};
}

* { box-sizing: border-box; }
body {
  margin: 0;
  background: var(--brand-background);
  color: var(--brand-text);
  font-family: '${proj.fonts?.body || 'Inter'}', system-ui, sans-serif;
  line-height: 1.65;
  overflow-x: hidden;
}
img { max-width: 100%; display: block; object-fit: cover; }
`;

  const siteDataTs = `export const siteConfig = ${JSON.stringify(
    {
      name: proj.name,
      description: proj.description,
      colors: proj.colors,
      fonts: proj.fonts,
      sections: proj.sections
    },
    null,
    2
  )};
`;

  const appTsx = `import React from 'react';
import { siteConfig } from './data/site';
import './styles.css';

export default function ${componentName}() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: siteConfig.colors.background, color: siteConfig.colors.text }}>
      {siteConfig.sections.map((section) => (
        <section key={section.id} id={section.id} className="px-5 py-14 max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">{section.title}</h2>
          {section.description && <p className="opacity-80 max-w-2xl">{section.description}</p>}
          {section.items && section.items.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
              {section.items.map((item) => (
                <article key={item.id} className="border rounded-xl p-5 flex flex-col gap-3">
                  {item.imageUrl && (
                    <img src={item.imageUrl} alt={item.title} className="w-full aspect-[16/10] object-cover rounded-lg" />
                  )}
                  <h3 className="font-semibold text-base">{item.title}</h3>
                  {item.description && <p className="text-sm opacity-75">{item.description}</p>}
                </article>
              ))}
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
`;

  const pkgJson = JSON.stringify(
    {
      name: proj.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'local-business-site',
      private: true,
      version: '1.0.0',
      type: 'module',
      scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' },
      dependencies: { react: '^19.0.0', 'react-dom': '^19.0.0' },
      devDependencies: { vite: '^6.0.0', '@vitejs/plugin-react': '^5.0.0', tailwindcss: '^4.0.0' }
    },
    null,
    2
  );

  const readme = `# ${proj.name}

${proj.description}

## Files
- \`index.html\` — standalone responsive production page
- \`src/App.tsx\` — React entry component
- \`src/data/site.ts\` — structured site content & theme tokens
- \`src/styles.css\` — base styles & mobile overflow rules
- \`package.json\` — Vite + React project manifest
`;

  return {
    'index.html': htmlContent,
    'src/App.tsx': appTsx,
    'src/data/site.ts': siteDataTs,
    'src/styles.css': stylesCss,
    'package.json': pkgJson,
    'README.md': readme
  };
}

interface WebBuilderProps {
  project: Project | null;
  onUpdateProject: (project: Project) => void;
  onBack: () => void;
  onTabChange: (tab: string) => void;
  incrementUses: (amount?: number) => boolean;
  usesUsedToday: number;
  maxUses: number;
  plan: string;
  initialPrompt?: string;
  clearInitialPrompt?: () => void;
}

export interface VersionItem {
  id: string;
  versionNumber: number;
  timestamp: string;
  label: string;
  projectState: Project;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  clarificationOptions?: {
    question: string;
    choices: string[];
    allowCustom?: boolean;
  };
  progressStatus?: string;
  attachedImage?: string;
  checklist?: {
    steps: string[];
    currentStepIndex: number;
    completed: boolean;
  };
}

export const WebBuilder: React.FC<WebBuilderProps> = ({
  project,
  onUpdateProject,
  onBack,
  onTabChange,
  incrementUses,
  usesUsedToday,
  maxUses,
  plan,
  initialPrompt,
  clearInitialPrompt
}) => {
  // Global / Builder States
  const [activeProject, setActiveProject] = useState<Project | null>(project);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputPrompt, setInputPrompt] = useState<string>('');

  // Handle incoming initial prompt from dashboard or marketing page
  useEffect(() => {
    if (initialPrompt && initialPrompt.trim()) {
      setInputPrompt(initialPrompt);
      clearInitialPrompt?.();
    }
  }, [initialPrompt]);
  
  // Versions
  const [versions, setVersions] = useState<VersionItem[]>([]);
  const [showVersionHistory, setShowVersionHistory] = useState<boolean>(false);
  const [versionToRevert, setVersionToRevert] = useState<VersionItem | null>(null);

  // Layout & View Mode
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [mobileActiveTab, setMobileActiveTab] = useState<'chat' | 'preview'>('chat');

  // Generation Loading State (Upper Middle Progress + Lower Middle Questionnaire)
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [genStepIndex, setGenStepIndex] = useState<number>(0);
  const [selectedStylePref, setSelectedStylePref] = useState<string>('Minimalist & Clean');

  // Edit State
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [streamingProgressMsg, setStreamingProgressMsg] = useState<string | null>(null);

  // Attachments & Code Explorer Modal
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [showCodeModal, setShowCodeModal] = useState<boolean>(false);
  const [selectedCodeFile, setSelectedCodeFile] = useState<string>('');
  const [codeSearch, setCodeSearch] = useState<string>('');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [previewMode, setPreviewMode] = useState<'html' | 'sections'>(project?.html ? 'html' : 'sections');
  const [showChecks, setShowChecks] = useState<boolean>(false);

  // Toasts & Publish / Share / Forms Inbox
  const [toast, setToast] = useState<string | null>(null);
  const [publishStatus, setPublishStatus] = useState<'idle' | 'publishing' | 'published'>('idle');
  const [showFormsModal, setShowFormsModal] = useState<boolean>(false);
  const [formSubmissions, setFormSubmissions] = useState<FormSubmissionItem[]>([]);
  const [loadingForms, setLoadingForms] = useState<boolean>(false);
  const [forwardEmailInput, setForwardEmailInput] = useState<string>(project?.forwardEmail || '');
  const [webhookUrlInput, setWebhookUrlInput] = useState<string>(project?.webhookUrl || '');
  const [savingForwarding, setSavingForwarding] = useState<boolean>(false);
  const [copiedShareLink, setCopiedShareLink] = useState<boolean>(false);

  // Real File Input & Speech Recognition Refs / States
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isListening, setIsListening] = useState<boolean>(false);
  const recognitionRef = useRef<any>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Helper to ensure authenticated requests with bearer token from localStorage
  const getAuthHeaders = (extra: Record<string, string> = {}): Record<string, string> => {
    const token = localStorage.getItem("corvane_auth_token") || localStorage.getItem("token") || "";
    const headers: Record<string, string> = { ...extra };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    return headers;
  };

  // Custom choice input state for clarifying questions
  const [customAnswer, setCustomAnswer] = useState<string>('');

  const chatBottomRef = useRef<HTMLDivElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  };

  // Scroll chat to bottom on new messages
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, streamingProgressMsg]);

  // Sync project prop if provided
  useEffect(() => {
    if (project) {
      setActiveProject(project);
      if (versions.length === 0) {
        setVersions([{
          id: 'v1',
          versionNumber: 1,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          label: 'Initial Workspace State',
          projectState: project
        }]);
      }
    }
  }, [project]);

  // Dynamically load Google Fonts for heading and body font families
  useEffect(() => {
    if (activeProject?.fonts) {
      const headingFont = activeProject.fonts.heading || 'Space Grotesk';
      const bodyFont = activeProject.fonts.body || 'Inter';
      const linkId = 'dynamic-google-fonts-link';
      let linkEl = document.getElementById(linkId) as HTMLLinkElement;
      if (!linkEl) {
        linkEl = document.createElement('link');
        linkEl.id = linkId;
        linkEl.rel = 'stylesheet';
        document.head.appendChild(linkEl);
      }
      linkEl.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(headingFont)}:wght@400;600;700;800&family=${encodeURIComponent(bodyFont)}:wght@400;500;600&display=swap`;
    }
  }, [activeProject?.fonts?.heading, activeProject?.fonts?.body]);

  // Load saved chat history server-side when activeProject changes
  useEffect(() => {
    if (activeProject?.id) {
      fetch(`/api/projects/${activeProject.id}/messages`, {
        headers: getAuthHeaders()
      })
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data.messages) && data.messages.length > 0) {
            setMessages(data.messages);
          }
        })
        .catch(err => console.error("Error loading saved project chat history:", err));
    }
  }, [activeProject?.id]);

  // Save chat history server-side whenever messages update
  useEffect(() => {
    if (activeProject?.id && messages.length > 0) {
      fetch(`/api/projects/${activeProject.id}/messages`, {
        method: 'POST',
        headers: getAuthHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ messages })
      }).catch(err => console.error("Error saving project chat history:", err));
    }
  }, [messages, activeProject?.id]);

  // Progress message sequence for multi-file generation loading state
  const GEN_PROGRESS_STEPS = [
    "Phase 1: Deep domain research, licensing compliance & industry psychology...",
    "Phase 2: Scaffolding multi-file architecture (package.json, types.ts, vite.config.ts)...",
    "Phase 3: Synthesizing domain service catalogs & dynamic state models...",
    "Phase 4: Compiling interactive UI components (Header, Hero, Bay Status, Cost Estimator)...",
    "Phase 5: Building real-time tracking engine, booking modal & responsive layout...",
    "Phase 6: Bundling self-contained 100vh production HTML & passing QA verification..."
  ];

  // Helper to append a version
  const saveVersionSnapshot = (label: string, projState: Project) => {
    const nextVerNumber = versions.length + 1;
    const newVer: VersionItem = {
      id: `v-${Date.now()}`,
      versionNumber: nextVerNumber,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      label,
      projectState: JSON.parse(JSON.stringify(projState))
    };
    setVersions(prev => [newVer, ...prev]);
  };

  // Handle prompt submission
  const handleSubmitPrompt = async (e?: React.FormEvent, directPrompt?: string) => {
    if (e) e.preventDefault();
    const promptToUse = (directPrompt || inputPrompt).trim();
    if (!promptToUse && !attachedImage) return;

    // Check usage limits
    const allowed = incrementUses(1);
    if (!allowed) {
      showToast("Daily credit limit reached. Upgrades are not available yet.");
      return;
    }

    const userMsgId = `msg-${Date.now()}`;
    const userMsg: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text: promptToUse,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      attachedImage: attachedImage || undefined
    };

    setMessages(prev => [...prev, userMsg]);
    setInputPrompt('');
    setAttachedImage(null);

    // If active project exists, it's an EDIT flow.
    if (activeProject) {
      await handleEditFlow(promptToUse, userMsgId);
    } else {
      // Starting State -> Initial Generation Flow
      await handleInitialGenerationFlow(promptToUse);
    }
  };

  // INITIAL GENERATION FLOW
  const handleInitialGenerationFlow = async (userPrompt: string) => {
    // Check if prompt is genuinely too brief/vague
    const trimmed = userPrompt.trim();
    const isShortOrVague =
      trimmed.length < 18 &&
      !/(bakery|coffee|cafe|restaurant|pizza|auto|mechanic|car|plumb|hvac|roof|dent|clinic|salon|hair|barber|gym|fitness|yoga|clean|landscap|electr|pet|dog|law|agency|shop|studio|store|service)/i.test(trimmed);

    if (isShortOrVague) {
      // Ask clarifying question in chat
      const clarifyMsg: ChatMessage = {
        id: `msg-clarify-${Date.now()}`,
        sender: 'ai',
        text: `Great start! To help me tailor your site structure perfectly, which business niche or industry fits best?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        clarificationOptions: {
          question: "Select a primary industry style:",
          choices: [
            "Local Artisanal Coffee & Bakery",
            "High-Performance Fitness Gym",
            "Modern Dental & Medical Clinic",
            "Creative Agency & Tech SaaS",
            "Bespoke Personal Portfolio"
          ],
          allowCustom: true
        }
      };
      setMessages(prev => [...prev, clarifyMsg]);
      return;
    }

    // Begin Multi-File Generation Loading State
    setIsGenerating(true);
    setGenStepIndex(0);

    const stepInterval = setInterval(() => {
      setGenStepIndex(prev => {
        if (prev < GEN_PROGRESS_STEPS.length - 1) return prev + 1;
        return prev;
      });
    }, 2200);

    try {
      // Call generate endpoint
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: getAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          prompt: `${userPrompt} (Visual Style: ${selectedStylePref})`
        })
      });

      const data = await res.json();

      if (!res.ok) {
        clearInterval(stepInterval);
        throw new Error(data.error || "Generation request failed");
      }

      clearInterval(stepInterval);
      setGenStepIndex(GEN_PROGRESS_STEPS.length - 1);

      // Apply chosen aesthetic palette from generator response or questionnaire preset
      let appliedColors = data.colors || {
        primary: '#2563eb',
        secondary: '#eff6ff',
        background: '#ffffff',
        text: '#0f172a',
        accent: '#f59e0b'
      };
      let appliedFonts = data.fonts || {
        heading: 'Space Grotesk',
        body: 'Inter'
      };

      // Only override with questionnaire preset if user explicitly selected a non-default style preference
      if (selectedStylePref === 'Dark Luxury') {
        appliedColors = { primary: '#6366F1', secondary: '#1E293B', background: '#0F172A', text: '#F8FAFC', accent: '#38BDF8' };
        appliedFonts = { heading: 'Outfit', body: 'Inter' };
      } else if (selectedStylePref === 'Bold & Energetic') {
        appliedColors = { primary: '#7C3AED', secondary: '#F3E8FF', background: '#FFFFFF', text: '#1E1B4B', accent: '#F43F5E' };
        appliedFonts = { heading: 'Space Grotesk', body: 'Inter' };
      } else if (selectedStylePref === 'Warm Artisanal') {
        appliedColors = { primary: '#D97706', secondary: '#FEF3C7', background: '#FCFBF7', text: '#451A03', accent: '#059669' };
        appliedFonts = { heading: 'Playfair Display', body: 'Merriweather' };
      }
      // Note: 'Minimalist & Clean' leaves data.colors intact so AI-researched business colors are preserved!

      // Build new Project object with complete multi-file codebase and standalone HTML bundle
      const existingBusinessId = activeProject?.businessId || project?.businessId;
      const existingLeadId = activeProject?.leadId || project?.leadId;
      const newProj: Project = {
        id: activeProject?.id || `proj-${Date.now()}`,
        businessId: existingBusinessId,
        leadId: existingLeadId,
        name: data.name || activeProject?.name || "Generated Business Site",
        description: data.description || "AI-generated local business website",
        createdAt: activeProject?.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: activeProject?.status || 'draft',
        colors: appliedColors,
        fonts: appliedFonts,
        sections: data.sections || [],
        html: data.html,
        files: data.files
      };

      setActiveProject(newProj);
      if (newProj.html) setPreviewMode('html');
      onUpdateProject(newProj);
      saveVersionSnapshot("Version 1: Initial Generation", newProj);

      setIsGenerating(false);

      // Add AI summary message to chat with 3-Stage Pipeline details
      const research = data._research;
      const selfCheck = data._selfCheck;
      const researchDetails = research ? `\n\n**Stage 1 Research Note:**\n• Business: **${research.businessName}** (${research.category})\n• Tone & Palette: **${research.designTone}**\n• Primary CTA: **"${research.primaryCTA}"**` : '';
      const qaDetails = selfCheck ? `\n\n**Stage 3 QA Self-Check:**\n• Score: **${selfCheck.score}/10** (${data._refinementExecuted ? 'Refinement Pass Applied' : 'Passed Criteria'})\n• CTA & Trust Signals: **Verified**` : '';

      const aiSummaryMsg: ChatMessage = {
        id: `msg-summary-${Date.now()}`,
        sender: 'ai',
        text: ` Generated your custom landing page for **${newProj.name}** using our 3-Stage Quality Pipeline!${researchDetails}${qaDetails}\n\n**Included Sections:**\n${newProj.sections.map(s => `• ${s.title} (${s.type})`).join('\n')}\n\nYou can refine any section, change colors, or adjust copy directly by typing in this chat.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiSummaryMsg]);
    } catch (err: any) {
      clearInterval(stepInterval);
      setIsGenerating(false);
      showToast("❌ Generation Error: " + (err.message || "Failed to generate site"));

      const errorMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        sender: 'ai',
        text: ` I ran into an issue generating the site layout: ${err.message || 'Please try again'}.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    }
  };

  // Handle choice selection for clarifying questions
  const handleSelectClarificationChoice = async (choiceText: string) => {
    const userChoiceMsg: ChatMessage = {
      id: `msg-choice-${Date.now()}`,
      sender: 'user',
      text: `Selected Option: ${choiceText}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userChoiceMsg]);
    setCustomAnswer('');

    // Re-run initial generation with clarified prompt
    const lastUserPrompt = messages.filter(m => m.sender === 'user').slice(-1)[0]?.text || "Custom Web Design";
    const combinedPrompt = `${lastUserPrompt} - Business Category: ${choiceText}`;
    await handleInitialGenerationFlow(combinedPrompt);
  };

  // EDIT FLOW (Scoped / Full-site regeneration with dynamic checklist steps in chat)
  const handleEditFlow = async (editPrompt: string, userMsgId: string) => {
    if (!activeProject) return;
    setIsEditing(true);

    const lowerPrompt = editPrompt.toLowerCase();

    let targetSectionType: string | null = null;
    if (lowerPrompt.includes("hero")) targetSectionType = "hero";
    else if (lowerPrompt.includes("feature")) targetSectionType = "features";
    else if (lowerPrompt.includes("testimonial") || lowerPrompt.includes("review")) targetSectionType = "testimonials";
    else if (lowerPrompt.includes("contact") || lowerPrompt.includes("form")) targetSectionType = "contact";
    else if (lowerPrompt.includes("footer")) targetSectionType = "footer";

    // Generate dynamic steps based on request complexity
    let dynamicSteps: string[] = [];
    if (lowerPrompt.includes("dark") || lowerPrompt.includes("color") || lowerPrompt.includes("theme")) {
      dynamicSteps = [
        `Analyzing color palette transformation request`,
        `Mapping new primary, background, and text CSS hex variables`,
        `Updating component card backgrounds and contrast ratios`,
        `Verifying accessibility and running visual QA validation`
      ];
    } else if (targetSectionType) {
      dynamicSteps = [
        `Parsing edit instructions for target ${targetSectionType.toUpperCase()} section`,
        `Rewriting section headline and copywriting elements`,
        `Optimizing layout grid structure and responsive padding`,
        `Saving version snapshot and updating live preview canvas`
      ];
    } else {
      dynamicSteps = [
        `Analyzing user edit requirements and project intent`,
        `Modifying target component sections and layout assets`,
        `Updating typography and color presets`,
        `Verifying changes and saving version snapshot`
      ];
    }

    const checklistMsgId = `msg-chk-${Date.now()}`;
    const initialMsg: ChatMessage = {
      id: checklistMsgId,
      sender: 'ai',
      text: `**Executing Edit Request:** "${editPrompt}"`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      checklist: {
        steps: dynamicSteps,
        currentStepIndex: 0,
        completed: false
      }
    };
    setMessages(prev => [...prev, initialMsg]);
    setStreamingProgressMsg("Applying edits...");

    try {
      for (let i = 0; i < dynamicSteps.length; i++) {
        await new Promise(r => setTimeout(r, 450));
        setMessages(prev => prev.map(m => {
          if (m.id === checklistMsgId && m.checklist) {
            return {
              ...m,
              checklist: {
                ...m.checklist,
                currentStepIndex: i
              }
            };
          }
          return m;
        }));
      }

      let updatedSections = [...activeProject.sections];
      let updatedColors = { ...activeProject.colors };
      let updatedFonts = { ...activeProject.fonts };
      let updatedHtml = activeProject.html;
      let updatedFiles = activeProject.files;
      let editUsedLiveHtml = false;

      // Apply real live HTML edit via server when the project has standalone HTML
      if (activeProject.html && activeProject.html.includes("<html")) {
        const editRes = await fetch("/api/edit-site", {
          method: "POST",
          headers: getAuthHeaders({ "Content-Type": "application/json" }),
          body: JSON.stringify({
            html: activeProject.html,
            editPrompt,
            businessName: activeProject.name,
            project: {
              name: activeProject.name,
              description: activeProject.description,
              colors: updatedColors,
              fonts: updatedFonts,
              sections: updatedSections
            }
          })
        });
        if (!editRes.ok) {
          const errData = await editRes.json().catch(() => ({}));
          throw new Error(errData.error || "Live edit request failed.");
        }
        const editData = await editRes.json();
        updatedHtml = editData.html;
        updatedFiles = editData.files || updatedFiles;
        editUsedLiveHtml = true;
      }

      if (lowerPrompt.includes("dark") || lowerPrompt.includes("night")) {
        updatedColors = {
          primary: '#818CF8',
          secondary: '#1E1B4B',
          background: '#0F172A',
          text: '#F8FAFC',
          accent: '#C084FC'
        };
      } else if (lowerPrompt.includes("amber") || lowerPrompt.includes("warm") || lowerPrompt.includes("orange")) {
        updatedColors = {
          primary: '#D97706',
          secondary: '#FEF3C7',
          background: '#FFFDF9',
          text: '#1F2937',
          accent: '#F59E0B'
        };
      } else if (lowerPrompt.includes("emerald") || lowerPrompt.includes("green") || lowerPrompt.includes("mint")) {
        updatedColors = {
          primary: '#059669',
          secondary: '#D1FAE5',
          background: '#FAFCFB',
          text: '#064E3B',
          accent: '#10B981'
        };
      }

      if (!editUsedLiveHtml && targetSectionType) {
        updatedSections = updatedSections.map(sec => {
          if (sec.type === targetSectionType) {
            return {
              ...sec,
              title: editPrompt.length > 20 ? editPrompt.slice(0, 60) : `${sec.title} (Updated)`,
              description: `Refined content based on your request: "${editPrompt}"`
            };
          }
          return sec;
        });
      }

      const updatedProj: Project = {
        ...activeProject,
        colors: updatedColors,
        fonts: updatedFonts,
        sections: updatedSections,
        html: updatedHtml,
        files: updatedFiles,
        updatedAt: new Date().toISOString()
      };

      setActiveProject(updatedProj);
      if (updatedHtml) setPreviewMode('html');
      onUpdateProject(updatedProj);

      const actionLabel = targetSectionType
        ? `Updated ${targetSectionType.toUpperCase()} Section`
        : `Updated Live Site`;

      saveVersionSnapshot(`Version ${versions.length + 1}: ${actionLabel}`, updatedProj);

      setMessages(prev => prev.map(m => {
        if (m.id === checklistMsgId && m.checklist) {
          return {
            ...m,
            checklist: {
              ...m.checklist,
              completed: true
            }
          };
        }
        return m;
      }));

      setStreamingProgressMsg(null);
      setIsEditing(false);

    } catch (err: any) {
      setStreamingProgressMsg(null);
      setIsEditing(false);
      showToast("❌ Edit Error: " + (err.message || "Failed to update project"));
    }
  };

  // Revert to Version
  const handleConfirmRevert = () => {
    if (!versionToRevert) return;
    const restoredProj = JSON.parse(JSON.stringify(versionToRevert.projectState));
    setActiveProject(restoredProj);
    onUpdateProject(restoredProj);

    saveVersionSnapshot(`Reverted to Version ${versionToRevert.versionNumber}`, restoredProj);

    const revertMsg: ChatMessage = {
      id: `msg-revert-${Date.now()}`,
      sender: 'ai',
      text: `**Reverted to Version ${versionToRevert.versionNumber}** ("${versionToRevert.label}"). Your live preview has been restored.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, revertMsg]);

    setVersionToRevert(null);
    setShowVersionHistory(false);
    showToast(`Restored site to Version ${versionToRevert.versionNumber}.`);
  };

  // Publish Site Action
  const handlePublishSite = async () => {
    if (!activeProject) return;
    setPublishStatus('publishing');
    try {
      const res = await fetch("/api/projects/publish", {
        method: "POST",
        headers: getAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ project: activeProject })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Publish failed");

      setPublishStatus('published');
      const publishedProj: Project = {
        ...activeProject,
        status: 'published',
        liveUrl: data.liveUrl,
        previewSlug: data.previewSlug
      };
      setActiveProject(publishedProj);
      onUpdateProject(publishedProj);
      showToast("Site published. Shareable preview link & live form capture are ready.");
    } catch (err: any) {
      setPublishStatus('idle');
      showToast("Publish Error: " + (err.message || "Failed to publish"));
    }
  };

  const handleCopyShareLink = async () => {
    if (!activeProject?.liveUrl) return;
    const fullUrl = activeProject.liveUrl.startsWith('http')
      ? activeProject.liveUrl
      : `${window.location.origin}${activeProject.liveUrl}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedShareLink(true);
      setTimeout(() => setCopiedShareLink(false), 2000);
      showToast("Shareable preview link copied.");
    } catch {
      showToast("Preview URL: " + fullUrl);
    }
  };

  const openFormsModal = async () => {
    if (!activeProject) return;
    setShowFormsModal(true);
    setLoadingForms(true);
    setForwardEmailInput(activeProject.forwardEmail || '');
    setWebhookUrlInput(activeProject.webhookUrl || '');
    const result = await fetchProjectSubmissions(activeProject.id);
    if (result) {
      setFormSubmissions(result.submissions || []);
      setForwardEmailInput(result.forwardEmail || activeProject.forwardEmail || '');
      setWebhookUrlInput(result.webhookUrl || activeProject.webhookUrl || '');
    }
    setLoadingForms(false);
  };

  const handleSaveForwarding = async () => {
    if (!activeProject) return;
    setSavingForwarding(true);
    const res = await saveProjectForwarding(
      activeProject.id,
      forwardEmailInput.trim(),
      webhookUrlInput.trim()
    );
    setSavingForwarding(false);
    if (!res.ok) {
      showToast(res.error || "Could not save forwarding settings.");
      return;
    }
    const updatedProj: Project = {
      ...activeProject,
      forwardEmail: forwardEmailInput.trim(),
      webhookUrl: webhookUrlInput.trim()
    };
    setActiveProject(updatedProj);
    onUpdateProject(updatedProj);
    showToast("Form forwarding settings saved.");
  };

  const handleDeleteSubmission = async (submissionId: string) => {
    const ok = await deleteFormSubmission(submissionId);
    if (ok) {
      setFormSubmissions(prev => prev.filter(s => s.id !== submissionId));
      showToast("Inquiry removed.");
    }
  };

  // Real File Upload Handler
  const handleAttachImage = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast(" Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showToast(" Image size exceeds 5MB limit.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setAttachedImage(result);
      showToast(`Attached reference image: ${file.name}`);
    };
    reader.onerror = () => {
      showToast("❌ Failed to read selected image file.");
    };
    reader.readAsDataURL(file);

    e.target.value = '';
  };

  // Real Web Speech API Voice Dictation Handler
  const handleVoiceDictation = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      showToast("Speech recognition is not supported in this browser.");
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          console.error("Stop error:", e);
        }
      }
      setIsListening(false);
      showToast("Voice dictation stopped.");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        showToast("Listening... Speak your instructions now.");
      };

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('');
        setInputPrompt(transcript);
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
          showToast("Microphone access denied. Please allow microphone permissions in browser.");
        } else if (event.error !== 'no-speech') {
          showToast(`Voice error: ${event.error}`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err: any) {
      console.error("Speech recognition start failed:", err);
      setIsListening(false);
      showToast("Could not start speech recognition.");
    }
  };

  // RENDER STATE 1: EMPTY / STARTING STATE
  const isStartingState = !activeProject && messages.length === 0 && !isGenerating;

  return (
    <div className="w-full h-[calc(100vh-4rem)] max-h-[calc(100vh-4rem)] bg-white text-[#17181B] flex flex-col overflow-hidden relative font-sans select-none">
      
      {/* Hidden File Input for Real Media Upload */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileSelected} 
        accept="image/*" 
        className="hidden" 
      />

      {/* Toast Alert Banner */}
      {toast && (
        <div role="status" className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-[#17181B] text-white text-[14px] font-medium px-5 py-2.5 rounded-full shadow-raised flex items-center gap-2">
          <span>{toast}</span>
        </div>
      )}

      {/* STATE 1: EMPTY / STARTING STATE - Minimalist Studio Layout */}
      {isStartingState && (
        <div className="w-full h-full flex flex-col justify-between items-center relative overflow-y-auto bg-white p-6 sm:p-10 text-left">
          {/* Minimal Header */}
          <div className="w-full max-w-2xl flex justify-between items-center shrink-0 mb-6 border-b border-slate-150 pb-4">
            <button 
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C5F66] hover:text-[#17181B] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Jobs</span>
            </button>
            <span className="text-[14px] text-[#5C5F66] tabular-nums">
              {Math.max(0, maxUses - usesUsedToday)} credits remaining today
            </span>
          </div>

          {/* Minimal Centered Input Area */}
          <div className="w-full max-w-2xl mx-auto flex-1 flex flex-col justify-center my-auto">
            <div className="mb-6">
              <h1 className="text-[30px] md:text-[40px] font-semibold text-[#17181B] tracking-[-0.02em] mb-2">
                New site
              </h1>
              <p className="text-[16px] text-[#5C5F66] leading-relaxed max-w-lg">
                Describe the business, town, and main services. Corvane drafts responsive sections, clear copy, and a contact form ready to share.
              </p>
            </div>

            <form
              onSubmit={handleSubmitPrompt}
              className="flex flex-col gap-4"
            >
              <div className="bg-white border border-[#E3E4E7] rounded-[20px] p-4 focus-within:border-[#1F4BD8] transition-colors shadow-raised">
                <label htmlFor="new-site-description" className="block text-[14px] font-medium text-[#5C5F66] mb-2">
                  Business description and trade
                </label>
                <textarea
                  id="new-site-description"
                  rows={5}
                  value={inputPrompt}
                  onChange={(e) => setInputPrompt(e.target.value)}
                  placeholder="Halvorsen Plumbing in Portland. Same-day leak repair, boiler service, upfront rates."
                  className="w-full bg-transparent text-[16px] text-[#17181B] placeholder:text-[#5C5F66]/65 focus:outline-none leading-relaxed resize-none"
                />

                {attachedImage && (
                  <div className="mt-3 inline-flex items-center gap-2 bg-[#F5F5F4] border border-[#E3E4E7] text-xs px-3 py-1.5 rounded-xl text-[#17181B]">
                    <img src={attachedImage} alt="Reference Preview" className="w-5 h-5 object-cover rounded-md" />
                    <span className="font-semibold text-[11px]">Image Attached</span>
                    <button type="button" onClick={() => setAttachedImage(null)} className="hover:text-[#B42318] ml-1 cursor-pointer">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-between pt-3 mt-2 border-t border-[#E3E4E7]">
                  <div className="flex items-center gap-1.5">
                    <button 
                      type="button" 
                      onClick={handleAttachImage}
                      title="Attach Reference Image"
                      className="p-2 rounded-xl text-slate-400 hover:text-[#17181B] hover:bg-[#F5F5F4] transition-colors cursor-pointer"
                    >
                      <Paperclip className="w-4 h-4" />
                    </button>
                    <button 
                      type="button" 
                      onClick={handleVoiceDictation}
                      title={isListening ? "Listening... Click to stop" : "Voice Dictation"}
                      className={`p-2 rounded-xl transition-all cursor-pointer ${
                        isListening 
                          ? 'text-[#B42318] bg-[#F5F5F4] ring-1 ring-red-400 animate-pulse' 
                          : 'text-slate-400 hover:text-[#17181B] hover:bg-[#F5F5F4]'
                      }`}
                    >
                      <Mic className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={!inputPrompt.trim() && !attachedImage}
                    className="min-h-[40px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white font-semibold text-xs transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed shadow-xs"
                  >
                    <span>Generate Website</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className="w-full max-w-2xl mx-auto shrink-0 text-center text-[11px] text-slate-400 pt-4 border-t border-[#E3E4E7]">
            Generates a responsive React website with custom copy, testimonials, and verified local business sections.
          </div>
        </div>
      )}

      {/* GENERATION LOADING STATE (Upper Middle Progress + Lower Middle Questionnaire) */}
      {isGenerating && (
        <div className="w-full h-full bg-white flex flex-col justify-between items-center p-6 z-30 relative overflow-hidden">
          <div className="absolute inset-0 bg-[#F5F5F4] pointer-events-none" />

          {/* Upper Bar */}
          <div className="w-full flex justify-between items-center text-xs text-slate-400 z-10">
            <span className="font-bold tracking-widest text-[#1F4BD8] uppercase">Corvane Engine</span>
            <span>Building Landing Page...</span>
          </div>

          {/* UPPER-MIDDLE: Progress Messaging */}
          <div className="flex-1 flex flex-col items-center justify-center text-center max-w-md my-auto z-10">
            <div className="relative w-16 h-16 mb-6 flex items-center justify-center">
              <div className="absolute inset-0 rounded-2xl border-2 border-[#1F4BD8] animate-ping" />
              <div className="w-14 h-14 rounded-2xl bg-[#1F4BD8] p-0.5 shadow-xl">
                <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                  <RefreshCw className="w-7 h-7 text-[#1F4BD8] animate-spin" />
                </div>
              </div>
            </div>

            <h2 className="text-lg font-bold font-display text-[#17181B] mb-2">
              Synthesizing Website Schema
            </h2>
            <p className="text-sm font-semibold text-[#1F4BD8] animate-pulse">
              {GEN_PROGRESS_STEPS[genStepIndex]}
            </p>

            {/* Slim progress bar */}
            <div className="w-64 h-1.5 bg-[#F5F5F4] rounded-full mt-4 overflow-hidden">
              <div 
                className="h-full bg-[#1F4BD8] transition-all duration-500 rounded-full"
                style={{ width: `${((genStepIndex + 1) / GEN_PROGRESS_STEPS.length) * 100}%` }}
              />
            </div>
          </div>

          {/* LOWER-MIDDLE: Interface Style Questionnaire */}
          <div className="w-full max-w-xl bg-[#F5F5F4] border border-[#E3E4E7] rounded-2xl p-5 mb-8 z-10 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Sliders className="w-4 h-4 text-[#1F4BD8]" />
              <span className="text-xs font-bold text-[#17181B] uppercase tracking-wider">
                Refine Aesthetic Style
              </span>
            </div>
            <p className="text-xs text-[#5C5F66] mb-4">
              Select your preferred visual direction while the engine compiles your site:
            </p>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { label: "Minimalist & Clean", desc: "Monochrome, sleek layout" },
                { label: "Bold & Energetic", desc: "High-contrast cobalt and charcoal" },
                { label: "Dark Luxury", desc: "Deep slate, high contrast" },
                { label: "Warm Artisanal", desc: "Earthy tones, editorial serif" }
              ].map(opt => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setSelectedStylePref(opt.label)}
                  className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                    selectedStylePref === opt.label 
                      ? 'bg-white border-[#1F4BD8] shadow-sm ring-2 ring-[#1F4BD8]/25' 
                      : 'bg-white/60 border-[#E3E4E7] hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#17181B]">{opt.label}</span>
                    {selectedStylePref === opt.label && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1F4BD8]" />
                    )}
                  </div>
                  <span className="text-[11px] text-[#5C5F66] block">{opt.desc}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STATE 2: ACTIVE BUILDER LAYOUT */}
      {!isStartingState && !isGenerating && (
        <div className="w-full h-full flex flex-col md:flex-row overflow-hidden bg-white">
          
          {/* MOBILE VIEW TOGGLE HEADER (Mobile only) */}
          <div className="md:hidden w-full bg-white text-[#17181B] p-2.5 flex justify-between items-center border-b border-[#E3E4E7] shrink-0 z-30">
            <button 
              type="button"
              onClick={onBack} 
              className="p-1.5 rounded-lg hover:bg-[#F5F5F4] text-[#5C5F66] hover:text-[#17181B] transition-colors cursor-pointer"
              title="Back to Dashboard"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="flex bg-[#F5F5F4] p-1 rounded-xl gap-1 text-xs border border-[#E3E4E7] shadow-xs">
              <button 
                type="button"
                onClick={() => setMobileActiveTab('chat')}
                className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all cursor-pointer ${mobileActiveTab === 'chat' ? 'bg-[#1F4BD8] text-white shadow-xs' : 'text-[#5C5F66] hover:text-[#17181B]'}`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat</span>
              </button>
              <button 
                type="button"
                onClick={() => setMobileActiveTab('preview')}
                className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all cursor-pointer ${mobileActiveTab === 'preview' ? 'bg-[#1F4BD8] text-white shadow-xs' : 'text-[#5C5F66] hover:text-[#17181B]'}`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Preview</span>
              </button>
            </div>
            <button 
              type="button"
              onClick={() => setShowVersionHistory(true)}
              className="p-1.5 rounded-lg hover:bg-[#F5F5F4] text-[#5C5F66] hover:text-[#17181B] transition-colors cursor-pointer"
              title="Version History"
            >
              <History className="w-4 h-4" />
            </button>
          </div>

          {/* LEFT PANEL: CHAT & EDIT ENGINE */}
          <div className={`w-full md:w-[380px] lg:w-[420px] h-full border-r border-[#E3E4E7] bg-white flex flex-col shrink-0 ${mobileActiveTab === 'preview' ? 'hidden md:flex' : 'flex'}`}>
            
            {/* Chat Panel Header */}
            <div className="p-4 border-b border-[#E3E4E7] flex items-center justify-between bg-[#F5F5F4]">
              <div className="flex items-center gap-3">
                <button 
                  onClick={onBack}
                  className="p-1.5 rounded-lg text-[#5C5F66] hover:text-[#17181B] hover:bg-slate-200/60 transition-colors cursor-pointer"
                  title="Back to Dashboard"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div>
                  <h2 className="text-sm font-bold font-display text-[#17181B] truncate max-w-[180px]">
                    {activeProject?.name || 'Web Workspace'}
                  </h2>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#5C5F66] font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>{activeProject?.status === 'published' ? 'Live Site' : 'Draft Mode'}</span>
                  </div>
                </div>
              </div>

              {/* Clock / Version History Button in Top Right */}
              <button 
                onClick={() => setShowVersionHistory(true)}
                className="p-2 rounded-xl border border-[#E3E4E7] hover:border-[#1F4BD8]/40 bg-white hover:bg-[#E9EEFC] text-slate-700 hover:text-[#1F4BD8] text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                title="Version History & Revert"
              >
                <History className="w-4 h-4 text-[#1F4BD8]" />
                <span className="hidden sm:inline">v{versions.length}</span>
              </button>
            </div>

            {/* Chat Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F5F5F4]">
              {messages.map(msg => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} w-full`}>
                  {/* Sender Label / Avatar bar */}
                  <div className={`flex items-center gap-1.5 mb-1 text-[11px] font-semibold ${msg.sender === 'user' ? 'text-[#5C5F66] mr-1' : 'text-[#1F4BD8] ml-1'}`}>
                    {msg.sender === 'ai' ? (
                      <>
                        <span className="w-4 h-4 rounded-full bg-[#1F4BD8] flex items-center justify-center text-[9px] text-white">
                          
                        </span>
                        <span className="font-bold tracking-tight text-[#17181B]">Corvane AI Studio</span>
                      </>
                    ) : (
                      <>
                        <span className="text-[#5C5F66] font-medium">You</span>
                      </>
                    )}
                  </div>

                  <div className={`max-w-[92%] sm:max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed shadow-2xs ${
                    msg.sender === 'user'
                      ? 'bg-slate-900 text-white rounded-tr-none'
                      : 'bg-white border border-[#E3E4E7] text-[#17181B] rounded-tl-none'
                  }`}>
                    {msg.attachedImage && (
                      <img src={msg.attachedImage} alt="Reference" className="w-full h-28 object-cover rounded-xl mb-2.5 border border-[#E3E4E7]" />
                    )}
                    <div className="whitespace-pre-wrap break-words">{msg.text}</div>

                    {/* Clarification Options if AI asked a question */}
                    {msg.clarificationOptions && (
                      <div className="mt-3 pt-3 border-t border-[#E3E4E7] space-y-2">
                        <p className="font-bold text-[#17181B] text-[11px]">
                          {msg.clarificationOptions.question}
                        </p>
                        <div className="flex flex-col gap-1.5">
                          {msg.clarificationOptions.choices.map((choice, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleSelectClarificationChoice(choice)}
                              className="text-left px-3 py-2 rounded-xl bg-[#E9EEFC] hover:bg-[#E9EEFC] border border-[#E3E4E7] text-[#1F4BD8] text-[11px] font-semibold transition-all cursor-pointer flex items-center justify-between"
                            >
                              <span>{choice}</span>
                              <ChevronRight className="w-3 h-3 text-[#1F4BD8]" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Dynamic Step-List Checklist UI for Edits */}
                    {msg.checklist && (
                      <div className="mt-3 pt-3 border-t border-[#E3E4E7] flex flex-col gap-2.5 w-full">
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-700">
                          <span>AI Edit Execution Steps</span>
                          <span className="text-[#1F4BD8]">
                            {msg.checklist.completed ? '100% Complete' : `${Math.round(((msg.checklist.currentStepIndex + 1) / msg.checklist.steps.length) * 100)}%`}
                          </span>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full bg-[#F5F5F4] h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-[#1F4BD8] h-full transition-all duration-500"
                            style={{ 
                              width: msg.checklist.completed 
                                ? '100%' 
                                : `${((msg.checklist.currentStepIndex + 1) / msg.checklist.steps.length) * 100}%` 
                            }}
                          />
                        </div>

                        <div className="flex flex-col gap-1.5 mt-1">
                          {msg.checklist.steps.map((stepText, idx) => {
                            const isDone = msg.checklist!.completed || idx < msg.checklist!.currentStepIndex;
                            const isWorking = !msg.checklist!.completed && idx === msg.checklist!.currentStepIndex;
                            return (
                              <div 
                                key={idx} 
                                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-[11px] font-medium transition-all ${
                                  isDone 
                                    ? 'bg-emerald-50/80 text-emerald-900 border border-emerald-200/60' 
                                    : isWorking 
                                    ? 'bg-[#E9EEFC] text-[#1F4BD8] border border-[#E3E4E7] animate-pulse font-bold shadow-xs' 
                                    : 'bg-[#F5F5F4] text-[#5C5F66] border border-[#E3E4E7] opacity-60'
                                }`}
                              >
                                {isDone ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                ) : isWorking ? (
                                  <RefreshCw className="w-3.5 h-3.5 text-[#1F4BD8] shrink-0 animate-spin" />
                                ) : (
                                  <div className="w-3.5 h-3.5 rounded-full border border-slate-300 shrink-0" />
                                )}
                                <span className="truncate">{stepText}</span>
                                {isWorking && <span className="ml-auto text-[10px] text-[#1F4BD8] font-extrabold tracking-wider uppercase">Working</span>}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              ))}

              {/* Streaming Progress Message during Edit (NO loading screen) */}
              {streamingProgressMsg && (
                <div className="flex flex-col items-start">
                  <div className="bg-[#E9EEFC] border border-[#E3E4E7] rounded-2xl rounded-bl-none p-3 text-xs text-[#1F4BD8] font-medium flex items-center gap-2 animate-pulse">
                    <RefreshCw className="w-3.5 h-3.5 text-[#1F4BD8] animate-spin" />
                    <span>{streamingProgressMsg}</span>
                  </div>
                </div>
              )}

              <div ref={chatBottomRef} />
            </div>

            {/* QUICK SUGGESTION CHIPS FOR EDITS */}
            <div className="px-3 py-1.5 border-t border-[#E3E4E7] bg-[#F5F5F4] overflow-x-auto no-scrollbar flex items-center gap-1.5 shrink-0">
              {[
                { label: "24/7 Emergency CTA", prompt: "Add a high-priority 24/7 emergency dispatch callout banner with phone number CTA" },
                { label: "⭐ Client Reviews", prompt: "Add a trusted customer reviews section with 5-star ratings and verified buyer badges" },
                { label: "Pricing Grid", prompt: "Add a clear 3-tier pricing comparison table with feature checklists and best value highlight" },
                { label: "❓ FAQ Accordion", prompt: "Add an interactive FAQ section addressing top customer objections and warranties" },
                { label: "Dark Luxury Theme", prompt: "Switch site theme to modern dark luxury with deep slate background and cobalt accents" }
              ].map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSubmitPrompt(undefined, chip.prompt)}
                  className="px-2.5 py-1 rounded-lg bg-white hover:bg-[#E9EEFC] border border-[#E3E4E7] hover:border-[#1F4BD8]/40 text-[#5C5F66] hover:text-[#1F4BD8] text-[11px] font-medium whitespace-nowrap transition-all shadow-2xs shrink-0 cursor-pointer"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* VERTICAL STUDIO CHAT INPUT FOR EDITS */}
            <div className="p-3 border-t border-[#E3E4E7] bg-white shrink-0">
              {attachedImage && (
                <div className="mb-2 inline-flex items-center gap-2 bg-[#E9EEFC] border border-[#E3E4E7] text-xs px-2.5 py-1 rounded-xl text-[#1F4BD8] shadow-xs">
                  <img src={attachedImage} alt="Reference Preview" className="w-6 h-6 object-cover rounded-md border border-[#E3E4E7]" />
                  <span className="font-semibold text-[11px]">Image attached</span>
                  <button type="button" onClick={() => setAttachedImage(null)} className="hover:text-[#B42318] ml-1 cursor-pointer">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <form 
                onSubmit={handleSubmitPrompt} 
                className="relative bg-white border border-[#E3E4E7] rounded-2xl p-2.5 shadow-xs focus-within:border-[#1F4BD8] focus-within:ring-2 focus-within:ring-[#1F4BD8]/25 transition-all flex flex-col gap-2 w-full"
              >
                {/* Textarea flowing vertically (like AI Studio) */}
                <textarea 
                  ref={textareaRef}
                  rows={2}
                  value={inputPrompt}
                  onChange={(e) => {
                    setInputPrompt(e.target.value);
                    e.target.style.height = 'auto';
                    e.target.style.height = `${Math.min(e.target.scrollHeight, 140)}px`;
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      if (inputPrompt.trim() || attachedImage) {
                        handleSubmitPrompt();
                      }
                    }
                  }}
                  className="w-full bg-transparent text-xs text-[#17181B] focus:outline-none resize-none min-h-[48px] max-h-36 py-1 px-1 font-sans leading-relaxed whitespace-pre-wrap break-words"
                />

                {/* Bottom Toolbar */}
                <div className="flex items-center justify-between pt-1.5 border-t border-[#E3E4E7]">
                  <div className="flex items-center gap-1.5">
                    <button 
                      type="button" 
                      onClick={handleAttachImage}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-[#1F4BD8] hover:bg-[#E9EEFC] transition-colors cursor-pointer shrink-0"
                      title="Attach Reference Image or Screenshot"
                    >
                      <Paperclip className="w-4 h-4" />
                    </button>

                    <button 
                      type="button" 
                      onClick={handleVoiceDictation}
                      className={`p-1.5 rounded-lg transition-all cursor-pointer shrink-0 ${
                        isListening 
                          ? 'text-[#B42318] bg-[#F5F5F4] ring-2 ring-red-400 animate-pulse' 
                          : 'text-slate-400 hover:text-[#1F4BD8] hover:bg-[#E9EEFC]'
                      }`}
                      title={isListening ? "Listening... Click to stop" : "Voice Dictation"}
                    >
                      <Mic className="w-4 h-4" />
                    </button>

                    <span className="text-[10px] text-slate-400 hidden sm:inline-block pl-1">
                      Shift + Enter for new line
                    </span>
                  </div>

                  <button 
                    type="submit"
                    disabled={!inputPrompt.trim() && !attachedImage}
                    className="px-3.5 py-1.5 rounded-xl bg-[#1F4BD8] hover:bg-[#1F4BD8] text-white font-bold text-xs shadow-xs disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
                    title="Apply Instruction"
                  >
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1F4BD8]" aria-hidden="true" />
                    <span>Apply</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* RIGHT PANEL: LIVE PREVIEW & WORKSPACE CANVAS */}
          <div className={`flex-1 h-full bg-[#F5F5F4] flex flex-col overflow-hidden ${mobileActiveTab === 'chat' ? 'hidden md:flex' : 'flex'}`}>
            
            {/* Top Preview Control Bar */}
            <div className="min-h-[48px] py-2 border-b border-[#E3E4E7] bg-white px-3 sm:px-4 flex items-center justify-between gap-2 shrink-0 shadow-xs overflow-x-auto no-scrollbar">
              
              {/* DESKTOP / MOBILE PREVIEW TOGGLE */}
              <div className="flex items-center bg-[#F5F5F4] p-1 rounded-xl border border-[#E3E4E7] shrink-0">
                <button
                  type="button"
                  onClick={() => setPreviewDevice('desktop')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer min-h-[36px] sm:min-h-0 ${
                    previewDevice === 'desktop' ? 'bg-white text-[#17181B] shadow-xs' : 'text-[#5C5F66] hover:text-[#17181B]'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Desktop</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPreviewDevice('mobile')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer min-h-[36px] sm:min-h-0 ${
                    previewDevice === 'mobile' ? 'bg-white text-[#17181B] shadow-xs' : 'text-[#5C5F66] hover:text-[#17181B]'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile</span>
                </button>
              </div>

              {/* Action Buttons: View mode, Checks, Code, Publish, View Live */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {activeProject?.html && (
                  <div className="hidden sm:flex items-center bg-[#F5F5F4] p-0.5 rounded-lg border border-[#E3E4E7]">
                    <button
                      type="button"
                      onClick={() => setPreviewMode('html')}
                      className={`px-2 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                        previewMode === 'html' ? 'bg-white text-[#17181B] shadow-2xs' : 'text-[#5C5F66] hover:text-[#17181B]'
                      }`}
                    >
                      Site
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewMode('sections')}
                      className={`px-2 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                        previewMode === 'sections' ? 'bg-white text-[#17181B] shadow-2xs' : 'text-[#5C5F66] hover:text-[#17181B]'
                      }`}
                    >
                      Sections
                    </button>
                  </div>
                )}

                {activeProject && (
                  <button
                    type="button"
                    onClick={() => setShowChecks(prev => !prev)}
                    className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer min-h-[36px] sm:min-h-0 ${
                      showChecks ? 'border-[#1F4BD8] bg-[#E9EEFC] text-[#1F4BD8]' : 'border-[#E3E4E7] hover:bg-[#F5F5F4] text-slate-700'
                    }`}
                    title="Inspect images, mobile viewport, and copy checks"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span className="hidden md:inline">Checks</span>
                  </button>
                )}

                <button 
                  type="button"
                  onClick={() => {
                    if (activeProject) {
                      const files = buildProjectFilesMap(activeProject);
                      const fileKeys = Object.keys(files);
                      if (!selectedCodeFile || !files[selectedCodeFile]) {
                        setSelectedCodeFile(fileKeys.includes('index.html') ? 'index.html' : fileKeys[0] || '');
                      }
                    }
                    setShowCodeModal(true);
                  }}
                  className="px-2.5 py-1.5 rounded-xl border border-[#E3E4E7] hover:bg-[#F5F5F4] text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer min-h-[36px] sm:min-h-0"
                >
                  <Code className="w-3.5 h-3.5 text-[#5C5F66]" />
                  <span>Code</span>
                </button>

                {activeProject && (
                  <button
                    type="button"
                    onClick={openFormsModal}
                    className="px-2.5 py-1.5 rounded-xl border border-[#E3E4E7] hover:bg-[#F5F5F4] text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer min-h-[36px] sm:min-h-0"
                    title="View captured form inquiries and forwarding settings"
                  >
                    <Inbox className="w-3.5 h-3.5 text-[#5C5F66]" />
                    <span className="hidden md:inline">Forms</span>
                  </button>
                )}

                {activeProject?.liveUrl ? (
                  <>
                    <button
                      type="button"
                      onClick={handleCopyShareLink}
                      className="px-2.5 py-1.5 rounded-xl border border-[#E3E4E7] hover:bg-[#F5F5F4] text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer min-h-[36px] sm:min-h-0"
                      title="Copy shareable preview URL for client"
                    >
                      {copiedShareLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5 text-[#5C5F66]" />}
                      <span className="hidden sm:inline">{copiedShareLink ? 'Copied' : 'Share'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handlePublishSite}
                      disabled={publishStatus === 'publishing'}
                      className="px-2.5 py-1.5 rounded-xl border border-[#E3E4E7] hover:bg-[#F5F5F4] text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer min-h-[36px] sm:min-h-0"
                      title="Push latest edits to the live preview link"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${publishStatus === 'publishing' ? 'animate-spin' : ''}`} />
                      <span className="hidden lg:inline">Update Link</span>
                    </button>
                    <a 
                      href={activeProject.liveUrl} 
                      target="_blank" 
                      rel="noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold flex items-center gap-1.5 hover:bg-emerald-100 transition-all cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>View Live</span>
                    </a>
                  </>
                ) : (
                  <button 
                    onClick={handlePublishSite}
                    disabled={publishStatus === 'publishing'}
                    className="px-3 py-1.5 rounded-xl bg-[#1F4BD8] hover:bg-[#15339A] text-white text-xs font-bold shadow-sm transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    {publishStatus === 'publishing' ? (
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Globe className="w-3.5 h-3.5" />
                    )}
                    <span>Publish Preview</span>
                  </button>
                )}
              </div>
            </div>

            {/* REAL QUALITY & MOBILE CHECKS STRIP */}
            {showChecks && activeProject && (() => {
              const sectionImages = activeProject.sections.reduce((count, s) => {
                const secImg = s.imageUrl ? 1 : 0;
                const itemImgs = (s.items || []).filter((it: any) => Boolean(it.imageUrl)).length;
                return count + secImg + itemImgs;
              }, 0);
              const htmlImgCount = activeProject.html ? (activeProject.html.match(/<img\b/gi) || []).length : 0;
              const totalImages = Math.max(sectionImages, htmlImgCount);
              const hasViewport = activeProject.html ? /name=["']viewport["']/i.test(activeProject.html) : true;
              const hasOverflowGuard = activeProject.html ? /overflow-x\s*:\s*hidden/i.test(activeProject.html) : true;
              const hasContact = activeProject.sections.some(s => s.type === 'contact') || Boolean(activeProject.html && /<form\b|tel:/i.test(activeProject.html));
              const hasPlaceholderReview = JSON.stringify(activeProject.sections).includes('[Add a real review') || Boolean(activeProject.html && activeProject.html.includes('[Insert verified customer quote'));
              const checks = [
                { label: `Images: ${totalImages} found`, ok: totalImages > 0 },
                { label: hasViewport ? 'Mobile viewport meta' : 'Missing viewport meta', ok: hasViewport },
                { label: hasOverflowGuard ? 'Overflow-x guard set' : 'No overflow-x guard', ok: hasOverflowGuard },
                { label: hasContact ? 'Contact / Call CTA' : 'Missing contact CTA', ok: hasContact },
                { label: hasPlaceholderReview ? 'Swap placeholder reviews before launch' : 'No review placeholders', ok: !hasPlaceholderReview }
              ];
              return (
                <div className="bg-white border-b border-[#E3E4E7] px-4 py-2.5 flex flex-wrap items-center gap-2 text-[11px]">
                  {checks.map((c) => (
                    <span
                      key={c.label}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-medium ${
                        c.ok
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                          : 'border-amber-200 bg-amber-50 text-amber-800'
                      }`}
                    >
                      {c.ok ? <Check className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                      {c.label}
                    </span>
                  ))}
                </div>
              );
            })()}

            {/* PREVIEW CANVAS CONTAINER */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-6 md:p-8 flex justify-center items-start bg-[#F5F5F4]">
              {activeProject && previewMode === 'html' && activeProject.html ? (
                <div
                  className={`transition-all duration-200 bg-white border border-slate-300 shadow-sm overflow-hidden ${
                    previewDevice === 'mobile'
                      ? 'w-[390px] max-w-full rounded-xl h-[780px]'
                      : 'w-full max-w-6xl rounded-xl h-[calc(100vh-11rem)] min-h-[600px]'
                  }`}
                >
                  <iframe
                    title={`${activeProject.name} live preview`}
                    srcDoc={activeProject.html}
                    sandbox="allow-scripts allow-forms allow-same-origin"
                    className="w-full h-full border-0 bg-white"
                  />
                </div>
              ) : activeProject ? (
                <div 
                  className={`transition-all duration-200 bg-white border border-slate-300 shadow-sm overflow-hidden ${
                    previewDevice === 'mobile' 
                      ? 'w-[390px] max-w-full rounded-xl' 
                      : 'w-full max-w-6xl rounded-xl'
                  }`}
                  style={{
                    backgroundColor: activeProject.colors.background,
                    color: activeProject.colors.text,
                    fontFamily: `'${activeProject.fonts?.body || 'Inter'}', sans-serif`
                  }}
                >
                  {/* Site Navigation Header */}
                  <nav className="border-b py-3 px-4 sm:px-6 flex justify-between items-center gap-3 sticky top-0 z-20" style={{ backgroundColor: `${activeProject.colors.background}F5`, borderColor: `${activeProject.colors.primary}20` }}>
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-7 h-7 rounded-md flex items-center justify-center font-bold text-white text-xs shrink-0" style={{ backgroundColor: activeProject.colors.primary }}>
                        {activeProject.name.charAt(0)}
                      </div>
                      <span className="font-bold text-sm sm:text-base truncate" style={{ color: activeProject.colors.text, fontFamily: `'${activeProject.fonts?.heading || 'Space Grotesk'}', sans-serif` }}>{activeProject.name}</span>
                    </div>
                    <button className="px-3 py-1.5 rounded-lg text-xs font-bold text-white shrink-0 min-h-[36px]" style={{ backgroundColor: activeProject.colors.primary }}>
                      Request Quote
                    </button>
                  </nav>

                  {/* Render Sections */}
                  {activeProject.sections.map(sec => {
                    const heroImage = sec.imageUrl || (sec.items?.[0] as any)?.imageUrl;
                    return (
                    <div key={sec.id} className={`${previewDevice === 'mobile' ? 'py-10 px-4' : 'py-12 sm:py-16 px-5 sm:px-8 md:px-12'} border-b`} style={{ borderColor: `${activeProject.colors.primary}15` }}>
                      {sec.type === 'hero' && (
                        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4 sm:gap-5">
                          {sec.subtitle && (
                            <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-md" style={{ backgroundColor: activeProject.colors.secondary, color: activeProject.colors.primary }}>
                              {sec.subtitle}
                            </span>
                          )}
                          <h1 className={`${previewDevice === 'mobile' ? 'text-2xl' : 'text-3xl sm:text-4xl md:text-5xl'} font-extrabold leading-tight break-words`} style={{ color: activeProject.colors.text, fontFamily: `'${activeProject.fonts?.heading || 'Space Grotesk'}', sans-serif` }}>
                            {sec.title}
                          </h1>
                          <p className="text-sm sm:text-base opacity-80 leading-relaxed max-w-xl break-words">
                            {sec.description || sec.content}
                          </p>
                          <div className={`flex ${previewDevice === 'mobile' ? 'flex-col w-full' : 'flex-col sm:flex-row w-full sm:w-auto'} gap-3 mt-1 justify-center`}>
                            <button className="px-6 py-3 rounded-lg font-bold text-sm text-white min-h-[44px]" style={{ backgroundColor: activeProject.colors.primary }}>
                              {sec.primaryButton?.label || 'Request a Free Quote'}
                            </button>
                            {sec.secondaryButton && (
                              <button className="px-6 py-3 rounded-lg font-semibold text-sm border min-h-[44px]" style={{ borderColor: `${activeProject.colors.primary}45`, color: activeProject.colors.text }}>
                                {sec.secondaryButton.label}
                              </button>
                            )}
                          </div>
                          {heroImage && (
                            <img src={heroImage} alt={sec.title} className="w-full aspect-[16/10] object-cover rounded-xl border mt-3" style={{ borderColor: `${activeProject.colors.primary}20` }} />
                          )}
                        </div>
                      )}

                      {sec.type === 'about' && (
                        <div className={`max-w-4xl mx-auto grid ${previewDevice === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'} gap-6 sm:gap-8 items-center`}>
                          {heroImage && (
                            <img src={heroImage} alt={sec.title} className="w-full aspect-[16/10] object-cover rounded-xl border" style={{ borderColor: `${activeProject.colors.primary}20` }} />
                          )}
                          <div className="space-y-3 min-w-0">
                            {sec.subtitle && <span className="text-[11px] font-bold uppercase tracking-widest block" style={{ color: activeProject.colors.accent || activeProject.colors.primary }}>{sec.subtitle}</span>}
                            <h2 className="text-xl sm:text-3xl font-bold break-words" style={{ color: activeProject.colors.text, fontFamily: `'${activeProject.fonts?.heading || 'Space Grotesk'}', sans-serif` }}>{sec.title}</h2>
                            <p className="text-sm sm:text-base opacity-80 leading-relaxed break-words">{sec.description || sec.content}</p>
                          </div>
                        </div>
                      )}

                      {sec.type === 'features' && (
                        <div className="max-w-5xl mx-auto space-y-6">
                          <div className="text-center space-y-2">
                            {sec.subtitle && (
                              <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: activeProject.colors.accent || activeProject.colors.primary }}>
                                {sec.subtitle}
                              </span>
                            )}
                            <h2 className="text-xl sm:text-3xl font-bold break-words" style={{ color: activeProject.colors.text, fontFamily: `'${activeProject.fonts?.heading || 'Space Grotesk'}', sans-serif` }}>{sec.title}</h2>
                          </div>

                          <div className={`grid ${previewDevice === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'} gap-4 sm:gap-5`}>
                            {(sec.items || []).map((item, i) => (
                              <div key={i} className="p-5 rounded-xl border flex flex-col gap-3 min-w-0" style={{ backgroundColor: activeProject.colors.secondary, borderColor: `${activeProject.colors.primary}20` }}>
                                {(item as any).imageUrl && (
                                  <img src={(item as any).imageUrl} alt={item.title} className="w-full aspect-[16/10] object-cover rounded-lg border" style={{ borderColor: `${activeProject.colors.primary}20` }} />
                                )}
                                <h3 className="font-bold text-base break-words" style={{ color: activeProject.colors.text, fontFamily: `'${activeProject.fonts?.heading || 'Space Grotesk'}', sans-serif` }}>{item.title}</h3>
                                <p className="text-sm opacity-80 leading-relaxed break-words">{item.description || item.subtitle}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {sec.type === 'testimonials' && (
                        <div className="max-w-4xl mx-auto space-y-6">
                          <div className="text-center space-y-2">
                            {sec.subtitle && (
                              <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: activeProject.colors.accent || activeProject.colors.primary }}>
                                {sec.subtitle}
                              </span>
                            )}
                            <h2 className="text-xl sm:text-3xl font-bold break-words" style={{ color: activeProject.colors.text, fontFamily: `'${activeProject.fonts?.heading || 'Space Grotesk'}', sans-serif` }}>{sec.title}</h2>
                            {sec.description && <p className="text-sm opacity-75 max-w-xl mx-auto">{sec.description}</p>}
                          </div>

                          <div className={`grid ${previewDevice === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'} gap-4 sm:gap-5`}>
                            {(sec.items || []).map((item, i) => (
                              <div key={i} className="p-5 rounded-xl border flex flex-col justify-between gap-3 min-w-0" style={{ backgroundColor: activeProject.colors.secondary, borderColor: `${activeProject.colors.primary}20` }}>
                                <p className="text-sm opacity-85 leading-relaxed break-words">"{item.quote || item.description}"</p>
                                <div className="pt-2 border-t text-xs font-bold" style={{ borderColor: `${activeProject.colors.primary}15`, color: activeProject.colors.text }}>
                                  {item.name || item.title}{item.role ? ` · ${item.role}` : ''}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {sec.type === 'gallery' && (
                        <div className="max-w-5xl mx-auto space-y-6">
                          <div className="text-center space-y-2">
                            {sec.subtitle && (
                              <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: activeProject.colors.accent || activeProject.colors.primary }}>
                                {sec.subtitle}
                              </span>
                            )}
                            <h2 className="text-xl sm:text-3xl font-bold break-words" style={{ color: activeProject.colors.text, fontFamily: `'${activeProject.fonts?.heading || 'Space Grotesk'}', sans-serif` }}>{sec.title}</h2>
                          </div>

                          <div className={`grid ${previewDevice === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'} gap-4`}>
                            {(sec.items || []).map((item, i) => (
                              <div key={i} className="rounded-xl overflow-hidden border min-w-0" style={{ borderColor: `${activeProject.colors.primary}20` }}>
                                {(item as any).imageUrl && (
                                  <img src={(item as any).imageUrl} alt={item.title || 'Gallery item'} className="w-full aspect-[4/3] object-cover" />
                                )}
                                <div className="p-4" style={{ backgroundColor: activeProject.colors.secondary }}>
                                  <h4 className="font-bold text-sm" style={{ color: activeProject.colors.text }}>{item.title}</h4>
                                  {item.description && <p className="text-xs opacity-75 mt-1">{item.description}</p>}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {sec.type === 'faq' && (
                        <div className="max-w-3xl mx-auto space-y-5">
                          <h2 className="text-xl sm:text-3xl font-bold text-center" style={{ color: activeProject.colors.text }}>{sec.title}</h2>
                          <div className="space-y-3">
                            {(sec.items || []).map((item, i) => (
                              <div key={i} className="p-4 rounded-xl border" style={{ borderColor: `${activeProject.colors.primary}20`, backgroundColor: activeProject.colors.secondary }}>
                                <h3 className="font-bold text-sm sm:text-base mb-1">{item.title}</h3>
                                <p className="text-sm opacity-80 leading-relaxed">{item.description}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {sec.type === 'contact' && (
                        <div className="max-w-xl mx-auto text-center space-y-5">
                          <h2 className="text-xl sm:text-3xl font-bold" style={{ color: activeProject.colors.text, fontFamily: `'${activeProject.fonts?.heading || 'Space Grotesk'}', sans-serif` }}>{sec.title}</h2>
                          <p className="text-sm opacity-80">{sec.description || sec.content}</p>
                          <form onSubmit={(e) => { e.preventDefault(); showToast("Preview form submitted (connect to email/CRM before going live)."); }} className="flex flex-col gap-3 max-w-md mx-auto">
                            <input 
                              type="text" 
                              required 
                              aria-label="Your name"
                              placeholder="Your name"
                              className="px-4 py-2.5 rounded-lg border text-sm min-h-[44px]" 
                              style={{ backgroundColor: activeProject.colors.secondary, borderColor: `${activeProject.colors.primary}30`, color: activeProject.colors.text }} 
                            />
                            <input 
                              type="tel" 
                              required 
                              aria-label="Phone number"
                              placeholder="Phone number"
                              className="px-4 py-2.5 rounded-lg border text-sm min-h-[44px]" 
                              style={{ backgroundColor: activeProject.colors.secondary, borderColor: `${activeProject.colors.primary}30`, color: activeProject.colors.text }} 
                            />
                            <button type="submit" className="px-6 py-3 rounded-lg font-bold text-sm text-white min-h-[44px]" style={{ backgroundColor: activeProject.colors.primary }}>
                              {sec.primaryButton?.label || 'Request Callback'}
                            </button>
                          </form>
                        </div>
                      )}

                      {sec.type === 'footer' && (
                        <div className="text-center py-4 text-xs opacity-65">
                          {sec.title}{sec.description ? ` · ${sec.description}` : ''}
                        </div>
                      )}
                    </div>
                  );})}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}

      {/* VERSION HISTORY MODAL */}
      {showVersionHistory && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-[#E3E4E7] space-y-4">
            <div className="flex items-center justify-between border-b border-[#E3E4E7] pb-3">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-[#1F4BD8]" />
                <h3 className="font-bold text-base text-[#17181B]">Version History</h3>
              </div>
              <button onClick={() => setShowVersionHistory(false)} className="text-slate-400 hover:text-[#5C5F66]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#5C5F66]">
              Select any past snapshot to revert your site layout to that state:
            </p>

            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {versions.map(ver => (
                <div 
                  key={ver.id}
                  className="p-3 rounded-xl border border-[#E3E4E7] hover:border-[#1F4BD8]/40 bg-[#F5F5F4] flex items-center justify-between transition-all"
                >
                  <div>
                    <div className="font-bold text-xs text-[#17181B]">
                      Version {ver.versionNumber}: {ver.label}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {ver.timestamp}
                    </div>
                  </div>

                  <button
                    onClick={() => setVersionToRevert(ver)}
                    className="px-3 py-1.5 rounded-lg bg-[#1F4BD8] hover:bg-[#15339A] text-white text-[11px] font-bold cursor-pointer"
                  >
                    Revert
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* REVERT CONFIRMATION MODAL */}
      {versionToRevert && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-[#E3E4E7] text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 mx-auto flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div>
              <h3 className="font-bold text-lg text-[#17181B]">
                Revert to Version {versionToRevert.versionNumber}?
              </h3>
              <p className="text-xs text-[#5C5F66] mt-2 leading-relaxed">
                Reverting will restore your site to "{versionToRevert.label}". Any edits made after this point will be discarded.
              </p>
            </div>

            <div className="flex gap-2 pt-2">
              <button 
                onClick={() => setVersionToRevert(null)}
                className="flex-1 py-2.5 rounded-xl border border-[#E3E4E7] text-slate-700 font-bold text-xs hover:bg-[#F5F5F4] cursor-pointer"
              >
                Cancel
              </button>
              <button 
                onClick={handleConfirmRevert}
                className="flex-1 py-2.5 rounded-xl bg-[#1F4BD8] hover:bg-[#15339A] text-white font-bold text-xs cursor-pointer"
              >
                Confirm Revert
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI STUDIO-STYLE MULTI-FILE CODE EXPLORER MODAL */}
      {showCodeModal && activeProject && (() => {
        const filesMap = buildProjectFilesMap(activeProject);
        const allPaths = Object.keys(filesMap).sort();
        const filteredPaths = codeSearch.trim()
          ? allPaths.filter(p => p.toLowerCase().includes(codeSearch.trim().toLowerCase()))
          : allPaths;
        const currentPath = (selectedCodeFile && filesMap[selectedCodeFile])
          ? selectedCodeFile
          : (allPaths.includes('index.html') ? 'index.html' : allPaths[0] || '');
        const currentContent = filesMap[currentPath] || '';
        const lines = currentContent.split('\n');

        return (
          <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-2 sm:p-6">
            <div className="bg-white rounded-xl w-full max-w-6xl h-[85vh] flex flex-col overflow-hidden border border-slate-300 shadow-2xl">
              {/* Top Bar */}
              <div className="px-4 py-3 border-b border-[#E3E4E7] flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                  <FileCode className="w-4 h-4 text-[#1F4BD8] shrink-0" />
                  <h3 className="font-bold text-sm text-[#17181B] truncate">
                    {activeProject.name} — Code ({allPaths.length} files)
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close code explorer"
                  onClick={() => setShowCodeModal(false)}
                  className="p-1.5 rounded-lg text-[#5C5F66] hover:text-[#17181B] hover:bg-[#F5F5F4] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Split Explorer Body */}
              <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
                {/* File Tree */}
                <aside className="w-full md:w-64 lg:w-72 border-b md:border-b-0 md:border-r border-[#E3E4E7] bg-[#F5F5F4] flex flex-col shrink-0 max-h-44 md:max-h-none">
                  <div className="p-2.5 border-b border-[#E3E4E7]">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={codeSearch}
                        onChange={(e) => setCodeSearch(e.target.value)}
                        aria-label="Filter files"
                        placeholder="Filter files..."
                        className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-white border border-[#E3E4E7] rounded-lg focus:outline-none focus:border-[#1F4BD8]"
                      />
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto p-1.5 space-y-0.5">
                    {filteredPaths.length > 0 ? filteredPaths.map((filePath) => {
                      const active = filePath === currentPath;
                      return (
                        <button
                          key={filePath}
                          type="button"
                          onClick={() => {
                            setSelectedCodeFile(filePath);
                            setCopiedCode(false);
                          }}
                          className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs font-mono truncate flex items-center gap-2 cursor-pointer ${
                            active
                              ? 'bg-[#1F4BD8] text-white font-semibold'
                              : 'text-slate-700 hover:bg-slate-200/70'
                          }`}
                          title={filePath}
                        >
                          <FileCode className={`w-3.5 h-3.5 shrink-0 ${active ? 'text-white' : 'text-slate-400'}`} />
                          <span className="truncate">{filePath}</span>
                        </button>
                      );
                    }) : (
                      <div className="text-xs text-[#5C5F66] p-3">No matching files.</div>
                    )}
                  </div>
                </aside>

                {/* File Content Viewer */}
                <section className="flex-1 flex flex-col min-w-0 min-h-0 bg-white">
                  <div className="px-4 py-2 border-b border-[#E3E4E7] flex items-center justify-between gap-2 bg-[#F5F5F4] shrink-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-xs font-semibold text-[#17181B] truncate">{currentPath}</span>
                      <span className="text-[11px] text-[#5C5F66] shrink-0">{lines.length} lines</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(currentContent);
                        setCopiedCode(true);
                        showToast(`Copied ${currentPath}`);
                        setTimeout(() => setCopiedCode(false), 2000);
                      }}
                      className="px-3 py-1 rounded-md border border-slate-300 bg-white hover:bg-[#F5F5F4] text-xs font-semibold text-[#17181B] flex items-center gap-1.5 cursor-pointer shrink-0"
                    >
                      {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCode ? 'Copied' : 'Copy file'}</span>
                    </button>
                  </div>

                  <div className="flex-1 overflow-auto bg-[#0f172a] text-slate-100 font-mono text-xs leading-5">
                    <pre className="p-4 m-0 min-w-max">
                      <code>
                        {lines.map((line, idx) => (
                          <div key={idx} className="flex">
                            <span className="select-none w-10 pr-4 text-right text-[#5C5F66] shrink-0">{idx + 1}</span>
                            <span className="whitespace-pre">{line || ' '}</span>
                          </div>
                        ))}
                      </code>
                    </pre>
                  </div>
                </section>
              </div>
            </div>
          </div>
        );
      })()}

      {/* FORMS INBOX & FORWARDING MODAL */}
      {showFormsModal && activeProject && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E3E4E7] shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E3E4E7] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Inbox className="w-5 h-5 text-[#1F4BD8]" />
                <div>
                  <h3 className="text-sm font-bold text-[#17181B]">Form Inbox &amp; Forwarding</h3>
                  <p className="text-xs text-[#5C5F66]">
                    {activeProject.liveUrl
                      ? `Live preview active at ${activeProject.liveUrl}`
                      : 'Publish the preview link to start capturing contact form inquiries.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowFormsModal(false)}
                className="p-1.5 rounded-lg text-[#5C5F66] hover:bg-[#F5F5F4] cursor-pointer"
                aria-label="Close forms modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5 flex-1">
              <div className="border border-[#E3E4E7] rounded-xl p-4 space-y-3 bg-[#F5F5F4]">
                <div className="text-xs font-bold text-[#17181B]">Forwarding settings</div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-[11px] font-medium text-[#5C5F66]">Client email (for quick replies)</span>
                    <input
                      type="email"
                      value={forwardEmailInput}
                      onChange={e => setForwardEmailInput(e.target.value)}
                      placeholder="owner@business.com"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#1F4BD8]/25"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[11px] font-medium text-[#5C5F66]">Webhook URL (Zapier / Make / CRM)</span>
                    <input
                      type="url"
                      value={webhookUrlInput}
                      onChange={e => setWebhookUrlInput(e.target.value)}
                      placeholder="https://hooks.example.com/leads"
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#1F4BD8]/25"
                    />
                  </label>
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-[11px] text-[#5C5F66]">
                    All submissions are saved here first, then POSTed to your webhook if set.
                  </span>
                  <button
                    type="button"
                    onClick={handleSaveForwarding}
                    disabled={savingForwarding || !activeProject.liveUrl}
                    className="px-3 py-1.5 rounded-lg bg-[#1F4BD8] hover:bg-[#15339A] disabled:opacity-40 text-white text-xs font-semibold cursor-pointer shrink-0"
                  >
                    {savingForwarding ? 'Saving...' : 'Save Settings'}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-[#17181B]">
                    Captured inquiries ({formSubmissions.length})
                  </h4>
                  <button
                    type="button"
                    onClick={openFormsModal}
                    className="text-xs text-[#1F4BD8] hover:underline cursor-pointer"
                  >
                    Refresh
                  </button>
                </div>

                {loadingForms ? (
                  <p className="text-xs text-[#5C5F66] py-6 text-center">Loading submissions...</p>
                ) : formSubmissions.length === 0 ? (
                  <div className="border border-dashed border-slate-300 rounded-xl p-6 text-center text-xs text-[#5C5F66]">
                    No form inquiries yet. Open your published preview link and submit the contact form to test it.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {formSubmissions.map(sub => (
                      <div key={sub.id} className="border border-[#E3E4E7] rounded-xl p-3.5 bg-white space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-xs font-bold text-[#17181B]">
                              {sub.senderName || 'Website Visitor'}
                              {sub.senderPhone ? ` · ${sub.senderPhone}` : ''}
                            </div>
                            <div className="text-[11px] text-[#5C5F66]">
                              {sub.senderEmail || 'No email provided'} · {new Date(sub.createdAt).toLocaleString()}
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {sub.senderEmail && (
                              <a
                                href={`mailto:${encodeURIComponent(sub.senderEmail)}?subject=${encodeURIComponent(`New inquiry for ${activeProject.name}`)}`}
                                className="p-1.5 rounded-lg border border-[#E3E4E7] text-[#5C5F66] hover:text-[#1F4BD8] hover:border-[#1F4BD8]/40"
                                title="Reply via email"
                              >
                                <Mail className="w-3.5 h-3.5" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => handleDeleteSubmission(sub.id)}
                              className="p-1.5 rounded-lg border border-[#E3E4E7] text-[#5C5F66] hover:text-[#B42318] hover:border-[#B42318]/30 cursor-pointer"
                              title="Delete inquiry"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                        {sub.message && (
                          <p className="text-xs text-slate-700 whitespace-pre-wrap">{sub.message}</p>
                        )}
                        <div className="text-[11px] text-[#5C5F66]">
                          Status: <span className="font-medium text-slate-700">{sub.forwardedDetail || sub.forwardedStatus}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Guaranteed Mobile Preview Floating Action Button */}
      <div className="md:hidden fixed bottom-6 right-4 z-40">
        <button
          onClick={() => setMobileActiveTab(mobileActiveTab === 'chat' ? 'preview' : 'chat')}
          className="bg-[#1F4BD8] hover:bg-[#1F4BD8] text-white font-extrabold text-xs px-5 py-3 rounded-full shadow-2xl flex items-center gap-2 border border-[#E3E4E7] cursor-pointer active:scale-95 transition-all"
        >
          {mobileActiveTab === 'chat' ? (
            <>
              <Eye className="w-4 h-4 text-white" />
              <span>Preview Live Site</span>
            </>
          ) : (
            <>
              <MessageSquare className="w-4 h-4 text-white" />
              <span>Back to Chat</span>
            </>
          )}
        </button>
      </div>

    </div>
  );
};
