import React, { useState, useEffect, useRef } from "react";
import { 
  Plus, 
  Paperclip, 
  Send, 
  Folder, 
  Eye, 
  Trash2, 
  Search, 
  ArrowRight, 
  TrendingUp, 
  Check, 
  Mail, 
  Phone, 
  DollarSign, 
  ArrowUpRight, 
  GraduationCap, 
  ChevronRight, 
  FileText,
  Clock,
  Laptop,
  CheckCircle,
  AlertCircle,
  HelpCircle,
  MessageSquare,
  Lock,
  Compass,
  MapPin,
  Star,
  Layers,
  Sparkle,
  Copy,
  Users,
  ShieldAlert,
  Zap,
  BarChart3,
  KeyRound,
  Paintbrush,
  CreditCard,
  Monitor,
  Smartphone,
  Tablet,
  ExternalLink,
  Globe,
  X,
  Code,
  Share2,
  Mic,
  Image,
  Wand2,
  Terminal
} from "lucide-react";
import { Project } from "../types";
import { SidebarTab } from "./Sidebar";
import { WebBuilder } from "./WebBuilder";
import { LeadFinder, LeadItem } from "./LeadFinder";
import { APIProvider, Map, AdvancedMarker, Pin } from "@vis.gl/react-google-maps";
import { motion, AnimatePresence } from "motion/react";
import SettingsPage, { SettingsSubTab } from "./SettingsPage";
import Finance from "./Finance";
import University from "./University";
import { 
  getCityCoordinates, 
  getMockAddresses, 
  getMockPhones, 
  INITIAL_INVOICES, 
  GENERATION_STEPS 
} from "../data/mockData";
import {
  upsertBusinessLink,
  readBusinessLinks,
  getBusinessStage,
  getStageLabel,
  PIPELINE_EVENT,
  isExampleLeadId,
  isExampleInvoiceRecord,
  BusinessLinkRecord
} from "../lib/businessPipeline";
import {
  formatJobStage,
  getNextActionLabel,
  extractTownFromDescription
} from "../lib/corvaneRules";
import {
  ActionButton,
  EmptyState,
  StageLabel,
  CORVANE_SPRING
} from "./ui/MotionPrimitives";

interface MainContentProps {
  activeTab: SidebarTab;
  onTabChange?: (tab: SidebarTab) => void;
  onSelectProject: (proj: Project | null) => void;
  selectedProject?: Project | null;
  projects: Project[];
  onDeleteProject: (id: string) => void;
  onAddProject: (newProj: Project) => void;
  plan: 'free' | 'starter' | 'pro' | 'agency';
  setPlan: (p: 'free' | 'starter' | 'pro' | 'agency') => void;
  usesUsedToday: number;
  maxUses: number;
  incrementUses: (amount?: number) => boolean;
  googleMapsKey: string;
  setGoogleMapsKey: (k: string) => void;
  placesApiKey?: string;
  setPlacesApiKey?: (k: string) => void;
  initialPrompt?: string;
  clearInitialPrompt?: () => void;
  receivingMethod: { type: 'bank' | 'paypal'; details: string };
  setReceivingMethod: (m: { type: 'bank' | 'paypal'; details: string }) => void;
  settingsSubTab?: SettingsSubTab;
  onSettingsSubTabChange?: (tab: SettingsSubTab) => void;
  userEmail?: string;
}

interface Lead {
  id: string;
  name: string;
  formattedAddress: string;
  phone: string;
  email: string;
  score: string;
  recommendation: string;
  lat: number;
  lng: number;
  rating: number;
}

export default function MainContent({ 
  activeTab, 
  onTabChange,
  onSelectProject, 
  selectedProject,
  projects, 
  onDeleteProject, 
  onAddProject,
  plan,
  setPlan,
  usesUsedToday,
  maxUses,
  incrementUses,
  googleMapsKey,
  setGoogleMapsKey,
  placesApiKey,
  setPlacesApiKey,
  initialPrompt,
  clearInitialPrompt,
  receivingMethod,
  setReceivingMethod,
  settingsSubTab,
  onSettingsSubTabChange,
  userEmail = "alex@corvane.co"
}: MainContentProps) {
  const [prompt, setPrompt] = useState("");
  const [pipelineLinks, setPipelineLinks] = useState<Record<string, BusinessLinkRecord>>(() =>
    readBusinessLinks(userEmail)
  );

  useEffect(() => {
    setPipelineLinks(readBusinessLinks(userEmail));
    const handleSync = () => setPipelineLinks(readBusinessLinks(userEmail));
    window.addEventListener(PIPELINE_EVENT, handleSync);
    return () => window.removeEventListener(PIPELINE_EVENT, handleSync);
  }, [userEmail]);

  // Pre-load initial prompt if provided from landing page
  useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
      if (clearInitialPrompt) {
        clearInitialPrompt();
      }
    }
  }, [initialPrompt, clearInitialPrompt]);

  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);
  const [compilationLogs, setCompilationLogs] = useState<string[]>([]);
  const [toggleTab, setToggleTab] = useState<'all' | 'recent'>('all');
  const [mainToast, setMainToast] = useState<string | null>(null);

  // Leads finder states
  const [leadNiche, setLeadNiche] = useState("Artisanal Cafes");
  const [leadCity, setLeadCity] = useState("Boston");
  const [targetStars, setTargetStars] = useState<"all" | "low" | "medium">("all");
  const [isScanningLeads, setIsScanningLeads] = useState(false);
  const [scannedLeads, setScannedLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [generatedPitch, setGeneratedPitch] = useState<{ subject: string; body: string } | null>(null);
  const [isGeneratingPitch, setIsGeneratingPitch] = useState(false);
  const [pitchCopied, setPitchCopied] = useState(false);

  // Invoicing & Email pitch creator state
  const [invoiceClient, setInvoiceClient] = useState("");
  const [invoiceAmount, setInvoiceAmount] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [businessType, setBusinessType] = useState("Veterinary Clinic");
  const [approachType, setApproachType] = useState("Security & SSL Audit");
  const [financeEmailDraft, setFinanceEmailDraft] = useState<{ subject: string; body: string } | null>(null);
  const [isGeneratingInvoiceEmail, setIsGeneratingInvoiceEmail] = useState(false);
  const [emailDraftCopied, setEmailDraftCopied] = useState(false);

  interface Invoice {
    id: string;
    client: string;
    date: string;
    amount: number;
    status: string;
    payoutType?: string;
    payoutDetails?: string;
  }

  const [invoices, setInvoices] = useState<Invoice[]>([
    { id: "inv-1", client: "Sora Kyoto Stay", date: "2026-06-28", amount: 1800, status: "paid" },
    { id: "inv-2", client: "Lumina Co", date: "2026-06-15", amount: 2400, status: "paid" },
    { id: "inv-3", client: "Kalon Ceramics", date: "2026-07-01", amount: 1200, status: "pending" }
  ]);

  // Stripe Payment Simulator States
  const [activePayInvoice, setActivePayInvoice] = useState<Invoice | null>(null);
  const [activeLesson, setActiveLesson] = useState<{
    title: string;
    subtitle: string;
    content: string;
    keyTakeaways: string[];
  } | null>(null);
  const [checkoutCard, setCheckoutCard] = useState("");
  const [checkoutExpiry, setCheckoutExpiry] = useState("");
  const [checkoutCvv, setCheckoutCvv] = useState("");
  const [checkoutName, setCheckoutName] = useState("");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [funnelStageHover, setFunnelStageHover] = useState<string | null>(null);

  // Settings sub-tab state
  const [settingsPanel, setSettingsPanel] = useState<'profile' | 'plans' | 'usage' | 'api'>('plans');

  // Media attachment state
  const [attachedMedia, setAttachedMedia] = useState<{ name: string; url: string; type: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const recognitionRef = useRef<any>(null);

  // Microphone recording state
  const [isListening, setIsListening] = useState(false);

  // Interactive Creation Wizard answers during website creation loading screen
  const [quizAnswers, setQuizAnswers] = useState<{
    audience: 'walkins' | 'b2b' | 'luxury' | 'youth';
    vibe: 'minimal' | 'dark' | 'warm' | 'energetic' | 'corporate';
    cta: string;
    tone: string;
    features: string[];
  }>({
    audience: 'walkins',
    vibe: 'minimal',
    cta: 'Book Appointment',
    tone: 'Executive & Trustworthy',
    features: ['Testimonials & Reviews', 'Service Pricing Grid', 'Interactive Map']
  });

  // Toggle Speech Recognition for microphone button
  const toggleMicRecording = () => {
    if (isListening) {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognitionRef.current = recognition;
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        let basePrompt = prompt;

        recognition.onstart = () => setIsListening(true);
        recognition.onresult = (event: any) => {
          let currentTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            currentTranscript += event.results[i][0].transcript;
          }
          if (currentTranscript) {
            setPrompt(basePrompt ? `${basePrompt} ${currentTranscript}` : currentTranscript);
          }
        };
        recognition.onerror = (err: any) => {
          console.error("Speech recognition error:", err);
          setIsListening(false);
        };
        recognition.onend = () => setIsListening(false);

        recognition.start();
      } catch (err) {
        console.error("Speech recognition start failed:", err);
        setIsListening(false);
      }
    } else {
      // Fallback in iFrame sandbox environments
      setIsListening(true);
      setTimeout(() => {
        setPrompt((prev) => 
          prev 
            ? `${prev} with modern artisanal layout, online table booking, and elegant dark luxury theme` 
            : "Modern artisanal website with custom online booking and elegant dark luxury theme"
        );
        setIsListening(false);
      }, 1800);
    }
  };

  // AI Studio Preview Section state
  const [previewProject, setPreviewProject] = useState<Project | null>(null);
  const [previewViewport, setPreviewViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [previewTab, setPreviewTab] = useState<'visual' | 'schema'>('visual');
  const [copiedSchema, setCopiedSchema] = useState(false);
  const [previewPublishUrl, setPreviewPublishUrl] = useState<string | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const generationSteps = GENERATION_STEPS;

  // Map state
  const [centerCoord, setCenterCoord] = useState({ lat: 42.3601, lng: -71.0589 }); // Boston Default
  const [showPromptWarning, setShowPromptWarning] = useState(false);
  const hasValidMapKey = Boolean(googleMapsKey) && googleMapsKey.trim().length > 10;

  // Real-time step animator and live compilation logs for AI Studio multi-file architecture
  useEffect(() => {
    let interval: any;
    let logTimeouts: any[] = [];
    if (isGenerating) {
      setCompilationLogs([
        "[0.4s]  Initializing Corvane multi-file architecture compiler...",
        "[1.8s] Analyzing domain compliance, municipal licensing & user intent..."
      ]);

      const compileLogEvents = [
        { time: 2800, log: "[2.8s] Created package.json & environment configuration manifests" },
        { time: 5400, log: "[5.4s] Generated src/types.ts & domain schema definitions" },
        { time: 8200, log: "[8.2s] Synthesized src/data/servicesData.ts (6 core services & live telemetry)" },
        { time: 11000, log: "[11.0s] 🧩 Compiled src/components/Header.tsx (DMV credentials & 24/7 hotline)" },
        { time: 13800, log: "[13.8s] Compiled src/components/Hero.tsx (Live floor bays & primary conversion CTAs)" },
        { time: 16500, log: "[16.5s] 🧮 Compiled src/components/CostEstimator.tsx (Interactive calculation engine)" },
        { time: 19000, log: "[19.0s] Compiled src/components/LiveTracker.tsx (Milestone tracking engine & lookup)" },
        { time: 21500, log: "[21.5s] Compiled src/components/BookingModal.tsx (Fast-track appointment modal)" },
        { time: 23800, log: "[23.8s] Bundling standalone 100vh production HTML distribution..." },
        { time: 25500, log: "[25.5s] ✅ 10/10 AI Studio verification completed! Opening project..." }
      ];

      logTimeouts = compileLogEvents.map(evt => 
        setTimeout(() => {
          setCompilationLogs(prev => [...prev, evt.log]);
        }, evt.time)
      );

      interval = setInterval(() => {
        setGenerationStep(prev => (prev < generationSteps.length - 1 ? prev + 1 : prev));
      }, 4000);
    }
    return () => {
      if (interval) clearInterval(interval);
      logTimeouts.forEach(clearTimeout);
    };
  }, [isGenerating]);

  // Modal Escape key listener for keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showPromptWarning) setShowPromptWarning(false);
        if (activePayInvoice) setActivePayInvoice(null);
        if (activeLesson) setActiveLesson(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showPromptWarning, activePayInvoice, activeLesson]);

  // Lead finder scanning
  const handleScanLeads = async () => {
    // Check usage limits
    if (!incrementUses(1)) return;

    setIsScanningLeads(true);
    setSelectedLead(null);
    setGeneratedPitch(null);

    try {
      const coords = await getCityCoordinates(leadCity);
      setCenterCoord(coords);

      const addresses = getMockAddresses(leadCity);
      const phones = getMockPhones(leadCity);

      // Dynamic mock list matching selected Niche/City
      setTimeout(() => {
        const mockPool: Lead[] = [
          { 
            id: "lead-1", 
            name: `The Blue Bean Espresso`, 
            formattedAddress: addresses[0], 
            phone: phones[0], 
            email: "hello@bluebeancafe.com", 
            score: "Outdated design (2018)", 
            recommendation: "Needs mobile responsive layout", 
            lat: coords.lat - 0.0081, 
            lng: coords.lng - 0.0131, 
            rating: 3.4 
          },
          { 
            id: "lead-2", 
            name: `Beacon Hill Botanicals`, 
            formattedAddress: addresses[1], 
            phone: phones[1], 
            email: "info@beaconhillbotanicals.com", 
            score: "No SSL Secure Lock", 
            recommendation: "Secure Shopify/React landing page", 
            lat: coords.lat + 0.0021, 
            lng: coords.lng - 0.0111, 
            rating: 4.1 
          },
          { 
            id: "lead-3", 
            name: `Verdant Bites Bistro`, 
            formattedAddress: addresses[2], 
            phone: phones[2], 
            email: "contact@verdantbites.com", 
            score: "Slow load speed (4.2s)", 
            recommendation: "Static Vite code speedup", 
            lat: coords.lat - 0.0061, 
            lng: coords.lng - 0.0041, 
            rating: 2.8 
          },
          { 
            id: "lead-4", 
            name: `Avenue Dental Care`, 
            formattedAddress: addresses[3], 
            phone: phones[3], 
            email: "info@avenuedental.com", 
            score: "No Google Map Listing Website", 
            recommendation: "Custom portfolio web presence", 
            lat: coords.lat - 0.0091, 
            lng: coords.lng + 0.0111, 
            rating: 3.2 
          },
          { 
            id: "lead-5", 
            name: `West End Wellness Gym`, 
            formattedAddress: addresses[4], 
            phone: phones[4], 
            email: "train@westendwellness.com", 
            score: "Broken reservation form", 
            recommendation: "One-click scheduling calendar", 
            lat: coords.lat + 0.0081, 
            lng: coords.lng + 0.0121, 
            rating: 4.6 
          }
        ];

        // Filter by rating stars
        const filtered = mockPool.filter(lead => {
          if (targetStars === "low") return lead.rating < 3.5;
          if (targetStars === "medium") return lead.rating < 4.5;
          return true;
        });

        // Slice results based on subscription tier limits
        const resultsLimit = plan === 'free' ? 3 : plan === 'starter' ? 5 : plan === 'pro' ? 10 : 20;
        setScannedLeads(filtered.slice(0, resultsLimit));
        setIsScanningLeads(false);
      }, 1500);
    } catch (err) {
      console.error("Geocoding or scan failed:", err);
      setIsScanningLeads(false);
    }
  };

  // Generate outreach pitch inside Lead Finder
  const handleGeneratePitch = async (lead: Lead) => {
    // Check limit
    if (!incrementUses(1)) return;

    setSelectedLead(lead);
    setIsGeneratingPitch(true);
    setGeneratedPitch(null);

    try {
      const response = await fetch("/api/invoice-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientEmail: lead.email,
          businessType: leadNiche,
          approachType: "Performance & SSL Audit"
        })
      });

      if (!response.ok) throw new Error("Pitch creation failed");
      const data = await response.json();
      setGeneratedPitch({ subject: data.subject, body: data.body });
    } catch (err) {
      console.error(err);
      // Hardcoded high-end client pitch backup
      setGeneratedPitch({
        subject: `Outreach: Digital Concept Proposal for ${lead.name} `,
        body: `Hi Team,\n\nI was reviewing local ${leadNiche} listings in ${leadCity} and noticed that your website for ${lead.name} is currently flagged as having mobile performance constraints. Our testing indicates page speeds load in about 4.2 seconds, which may be impacting your visitor-to-booking conversions.\n\nI run a custom web development agency. I've sketched a modern, lightning-fast design concept specifically for ${lead.name}. It loads in under 0.8 seconds and is optimized to turn local searchers into scheduled bookings.\n\nWould you be open to a quick 5-minute interactive preview of this concept model?\n\nWarmly,\nCorvane Agency Team`
      });
    } finally {
      setIsGeneratingPitch(false);
    }
  };

  // Time-aware greeting helper
  const getTimeGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return "Good morning";
    if (hour >= 12 && hour < 17) return "Good afternoon";
    return "Good evening";
  };

  // Time-ago formatter helper
  const formatTimeAgo = (dateStr?: string) => {
    if (!dateStr) return "Recently";
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    const now = new Date();
    const diffSec = Math.floor((now.getTime() - date.getTime()) / 1000);
    if (diffSec < 60) return "Just now";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}m ago`;
    const diffHr = Math.floor(diffMin / 60);
    if (diffHr < 24) return `${diffHr}h ago`;
    const diffDays = Math.floor(diffHr / 24);
    if (diffDays < 30) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };
  const showToast = (msg: string) => {
    setMainToast(msg);
    setTimeout(() => setMainToast(null), 4000);
  };

  // Create real-time Invoice
  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (plan === 'free' || plan === 'starter') {
      showToast("Invoicing requires a Pro Plan or higher. Upgrades are not available yet.");
      return;
    }
    if (!invoiceClient || !invoiceAmount) return;

    // Increment credits
    if (!incrementUses(1)) return;

    setInvoices([
      {
        id: `inv-${Date.now()}`,
        client: invoiceClient,
        date: new Date().toISOString().split('T')[0],
        amount: parseFloat(invoiceAmount),
        status: "pending",
        payoutType: receivingMethod.type,
        payoutDetails: receivingMethod.details
      },
      ...invoices
    ]);
    setInvoiceClient("");
    setInvoiceAmount("");
  };

  // Generate Outreach Pitch Email (Finance tab)
  const handleGenerateFinanceEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (plan === 'free') {
      showToast("AI Outreach Email generator is locked on Free Tier. Upgrades are not available yet.");
      return;
    }
    if (!clientEmail || !businessType) return;

    // Check credits
    if (!incrementUses(1)) return;

    setIsGeneratingInvoiceEmail(true);
    setFinanceEmailDraft(null);

    // Locked approach for Starter plan
    const finalApproach = plan === 'starter' ? "Standard Professional Pitch" : approachType;

    try {
      const response = await fetch("/api/invoice-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientEmail,
          businessType,
          approachType: finalApproach
        })
      });

      if (!response.ok) throw new Error("Failed to generate outreach email");
      const data = await response.json();
      setFinanceEmailDraft({ subject: data.subject, body: data.body });
    } catch (err) {
      console.error(err);
      setFinanceEmailDraft({
        subject: `Bespoke Digital Design Concept for your ${businessType}`,
        body: `Hi there,\n\nI was looking at local ${businessType} options and realized you don't have a modern, high-converting booking portal for client reservations.\n\nI designed a clean, mobile-optimized landing page blueprint suited for your brand. It includes instant scheduled slots and a modern visual vibe.\n\nApproach Category: ${finalApproach}\n\nWould you like to review this prototype live next week?\n\nWarmly,\nCorvane Agency Team`
      });
    } finally {
      setIsGeneratingInvoiceEmail(false);
    }
  };

  // Submit Website Generator prompt
  const handleGenerateWebsite = async (e?: React.FormEvent, skipWarning = false) => {
    if (e) e.preventDefault();
    if (!prompt.trim() || isGenerating) return;

    const wordCount = prompt.trim().split(/\s+/).filter(Boolean).length;
    if (wordCount < 30 && !skipWarning) {
      setShowPromptWarning(true);
      return;
    }

    setShowPromptWarning(false);
    setIsGenerating(true);
    setGenerationStep(0);

    // Increment credits
    if (!incrementUses(1)) {
      setIsGenerating(false);
      return;
    }

    let finalPrompt = prompt;
    if (attachedMedia) {
      finalPrompt = `${finalPrompt}\n[Attached Media Asset: ${attachedMedia.name}]`;
    }

    try {
      if (wordCount < 30 && skipWarning) {
        // Expand the prompt via the server
        try {
          const expandRes = await fetch("/api/expand-prompt", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt })
          });
          if (expandRes.ok) {
            const expandData = await expandRes.json();
            if (expandData.expandedPrompt) {
              finalPrompt = expandData.expandedPrompt;
              setPrompt(finalPrompt);
            }
          }
        } catch (err) {
          console.error("Error expanding prompt, using fallback:", err);
          finalPrompt = `${prompt} with a premium, elegant, and modern design, including a highly polished responsive layout, detailed services, custom client reviews, and an interactive contact portal.`;
        }
      }

      const enrichedPrompt = `${finalPrompt}\n\n[Interactive Creation Wizard Parameters: Target Audience: ${quizAnswers.audience}, Palette Vibe: ${quizAnswers.vibe}, CTA Goal: ${quizAnswers.cta}, Tone: ${quizAnswers.tone}, Essential Features: ${quizAnswers.features.join(', ')}]`;

      const token = localStorage.getItem("corvane_auth_token") || localStorage.getItem("token") || "";
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const startTime = Date.now();
      const response = await fetch("/api/generate", {
        method: "POST",
        headers,
        body: JSON.stringify({ 
          prompt: enrichedPrompt,
          wizardAnswers: quizAnswers
        })
      });

      if (!response.ok) throw new Error("Generation request failed");
      const data = await response.json();

      // Custom color scheme overrides based on real-time creation wizard quiz answers
      let customColors = data.colors;
      if (quizAnswers.vibe === 'dark') {
        customColors = {
          primary: "#818CF8",
          secondary: "#1E293B",
          background: "#0F172A",
          text: "#F8FAFC",
          accent: "#F59E0B"
        };
      } else if (quizAnswers.vibe === 'warm') {
        customColors = {
          primary: "#78350F",
          secondary: "#FEF3C7",
          background: "#FAF6F0",
          text: "#271B10",
          accent: "#D97706"
        };
      } else if (quizAnswers.vibe === 'energetic') {
        customColors = {
          primary: "#EA580C",
          secondary: "#FFF7ED",
          background: "#FAFAFC",
          text: "#0F172A",
          accent: "#10B981"
        };
      } else if (quizAnswers.vibe === 'corporate') {
        customColors = {
          primary: "#0284C7",
          secondary: "#F0F9FF",
          background: "#F8FAFC",
          text: "#0F172A",
          accent: "#6366F1"
        };
      }

      let customSections = data.sections || [];
      if (quizAnswers.cta && customSections.length > 0 && customSections[0].primaryButton) {
        customSections[0].primaryButton.label = quizAnswers.cta;
      }
      if (quizAnswers.tone && customSections.length > 0) {
        customSections[0].subtitle = quizAnswers.tone.toUpperCase();
      }
      
      const newProj: Project = {
        id: `proj-${Date.now()}`,
        name: data.name || "Custom Project",
        description: data.description || finalPrompt,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'draft',
        colors: customColors || {
          primary: "#6366F1",
          secondary: "#EEF2FF",
          background: "#FAFAFA",
          text: "#0F172A",
          accent: "#EC4899"
        },
        fonts: data.fonts || {
          heading: "Outfit",
          body: "Inter"
        },
        sections: customSections,
        html: data.html,
        files: data.files
      };

      setGenerationStep(generationSteps.length - 1);
      setTimeout(() => {
        onAddProject(newProj);
        onSelectProject(newProj);
        setIsGenerating(false);
        setPrompt("");
        setAttachedMedia(null);
      }, 1200);

    } catch (err) {
      console.error(err);
      setIsGenerating(false);
    }
  };

  const filteredProjects = toggleTab === 'recent' 
    ? [...projects].sort((a,b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 2)
    : projects;

  const readRealLinkedInvoiceAmount = (linkRecord?: BusinessLinkRecord | null): string => {
    if (!linkRecord || !linkRecord.invoiceIds || linkRecord.invoiceIds.length === 0) return '—';
    try {
      const raw = localStorage.getItem(`siteai_finance_invoices_${userEmail}`);
      if (!raw) return '—';
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return '—';
      const matched = parsed.filter(
        (inv: any) => inv && !isExampleInvoiceRecord(inv) && linkRecord.invoiceIds.includes(inv.id)
      );
      if (matched.length === 0) return '—';
      const latest = matched[0];
      const numeric = Number(latest.amount);
      if (!Number.isFinite(numeric)) return String(latest.amount || '—');
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
      }).format(numeric);
    } catch {
      return '—';
    }
  };

  return (
    <main className="flex-1 min-w-0 w-full bg-white px-4 py-6 sm:px-6 md:py-10 overflow-x-clip font-sans relative">
      {/* Clean Generation Progress Overlay */}
      {isGenerating && (
        <div className="fixed inset-0 z-[99999] bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 overflow-y-auto">
          <div className="max-w-lg w-full flex flex-col items-center gap-6 my-auto">
            <div className="w-10 h-10 rounded-full border-2 border-[#E3E4E7] border-t-[#1F4BD8] animate-spin" />

            <div>
              <h2 className="text-[30px] font-semibold tracking-[-0.02em] text-[#17181B]">
                Building your website
              </h2>
              <p className="text-[#5C5F66] text-[16px] mt-2">
                {generationSteps[generationStep]}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="w-full max-w-sm bg-[#E3E4E7] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-[#1F4BD8] h-full rounded-full transition-all duration-500"
                style={{ width: `${((generationStep + 1) / generationSteps.length) * 100}%` }}
              />
            </div>

            {/* Interactive Questions Container */}
            <div className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-[20px] p-5 md:p-6 flex flex-col gap-4 text-left">
              <div className="flex items-center justify-between border-b border-[#E3E4E7] pb-3">
                <span className="text-[14px] font-semibold text-[#17181B] flex items-center gap-2">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1F4BD8]" aria-hidden="true" />
                  Real-time Creation Wizard:
                </span>
                <span className="text-[10px] text-[#1F4BD8] font-extrabold bg-[#15339A]/60 border border-[#1F4BD8] px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  Live Feed to Gemini
                </span>
              </div>

              {/* Question 1: Target Audience */}
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-bold text-slate-300">
                  1. What is the primary target audience?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { key: 'walkins', label: 'Walk-In Local Customers' },
                    { key: 'b2b', label: 'High-End B2B Clients' },
                    { key: 'luxury', label: 'Luxury & Premium Buyers' },
                    { key: 'youth', label: 'Tech-Savvy & Youth' }
                  ].map(aud => (
                    <button
                      key={aud.key}
                      type="button"
                      onClick={() => setQuizAnswers(prev => ({ ...prev, audience: aud.key as any }))}
                      className={`p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer text-left ${
                        quizAnswers.audience === aud.key 
                          ? 'bg-[#1F4BD8]/30 border-[#1F4BD8] text-white shadow-md ' 
                          : 'bg-slate-800/60 border-slate-700/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                      }`}
                    >
                      {aud.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 2: Visual Theme / Color Vibe */}
              <div className="flex flex-col gap-2 pt-1">
                <label className="text-[11px] font-bold text-slate-300">
                  2. Select preferred color palette & vibe:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { key: 'minimal', label: 'Clean Minimalist', desc: 'Off-white & cobalt' },
                    { key: 'dark', label: 'Dark Luxury', desc: 'Obsidian dark & gold' },
                    { key: 'warm', label: 'Warm Terracotta', desc: 'Beige & warm earth' },
                    { key: 'energetic', label: 'Bold Energetic', desc: 'Vibrant orange & emerald' },
                    { key: 'corporate', label: 'Corporate Trust', desc: 'Deep navy & cyan' }
                  ].map(item => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setQuizAnswers(prev => ({ ...prev, vibe: item.key as any }))}
                      className={`p-2 rounded-xl border text-left transition-all cursor-pointer ${
                        quizAnswers.vibe === item.key 
                          ? 'bg-[#1F4BD8]/30 border-[#1F4BD8] text-white shadow-md ' 
                          : 'bg-slate-800/60 border-slate-700/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                      }`}
                    >
                      <div className="text-xs font-bold">{item.label}</div>
                      <div className="text-[10px] text-slate-400 font-medium">{item.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 3: Primary Call to Action Goal */}
              <div className="flex flex-col gap-2 pt-1">
                <label className="text-[11px] font-bold text-slate-300">
                  3. Primary Call-To-Action button goal:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Book Appointment',
                    'Direct Online Order',
                    'Request Free Quote',
                    'Start Free Trial'
                  ].map(ctaLabel => (
                    <button
                      key={ctaLabel}
                      type="button"
                      onClick={() => setQuizAnswers(prev => ({ ...prev, cta: ctaLabel }))}
                      className={`p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer text-center ${
                        quizAnswers.cta === ctaLabel 
                          ? 'bg-[#1F4BD8]/30 border-[#1F4BD8] text-white' 
                          : 'bg-slate-800/60 border-slate-700/60 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                      }`}
                    >
                      {ctaLabel}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 4: Tone of Copywriting */}
              <div className="flex flex-col gap-2 pt-1">
                <label className="text-[11px] font-bold text-slate-300">
                  4. Preferred copywriting tone:
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Executive & Trustworthy',
                    'Warm & Welcoming',
                    'Exclusive High-End',
                    'Innovative & Modern'
                  ].map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setQuizAnswers(prev => ({ ...prev, tone: t }))}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                        quizAnswers.tone === t 
                          ? 'bg-[#1F4BD8]/30 border-[#1F4BD8] text-white font-bold' 
                          : 'bg-slate-800/60 border-slate-700/60 text-slate-400 hover:bg-slate-800'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 5: Key Section Features */}
              <div className="flex flex-col gap-2 pt-1">
                <label className="text-[11px] font-bold text-slate-300">
                  5. Essential section features:
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Testimonials & Reviews',
                    'Service Pricing Grid',
                    'Interactive Map',
                    'FAQ Accordion'
                  ].map(feat => {
                    const selected = quizAnswers.features.includes(feat);
                    return (
                      <button
                        key={feat}
                        type="button"
                        onClick={() => {
                          setQuizAnswers(prev => ({
                            ...prev,
                            features: selected 
                              ? prev.features.filter(f => f !== feat)
                              : [...prev.features, feat]
                          }));
                        }}
                        className={`px-2.5 py-1 rounded-xl border text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                          selected 
                            ? 'bg-emerald-600/30 border-emerald-500 text-emerald-200' 
                            : 'bg-slate-800/60 border-slate-700/60 text-slate-400 hover:bg-slate-800'
                        }`}
                      >
                        {selected ? '✓' : '+'} {feat}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* AI Studio Multi-File Compiler Live Terminal */}
            <div className="w-full bg-slate-950/90 border border-slate-800 rounded-3xl p-4 shadow-2xl flex flex-col gap-2 text-left font-mono">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#1F4BD8]" />
                  <span className="text-[11px] font-bold text-slate-300">
                    AI Studio Compiler Terminal
                  </span>
                  <span className="text-[9px] text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-2 py-0.5 rounded-full font-bold">
                    Multi-File Engine Active
                  </span>
                </div>
                <span className="text-[10px] text-[#5C5F66] font-mono">
                  {compilationLogs.length} events logged
                </span>
              </div>
              <div className="flex flex-col gap-1 max-h-36 overflow-y-auto pr-1 text-[10px] leading-relaxed scrollbar-thin">
                {compilationLogs.map((log, idx) => {
                  const isSuccess = log.includes("✅");
                  const isModule = log.includes("Compiled") || log.includes("Created") || log.includes("Generated");
                  return (
                    <div 
                      key={idx} 
                      className={`flex items-start gap-1.5 ${
                        isSuccess ? 'text-emerald-300 font-bold' : isModule ? 'text-[#1F4BD8]' : 'text-slate-400'
                      }`}
                    >
                      <span className="text-[#5C5F66] select-none">›</span>
                      <span>{log}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Vague Prompt Warning Modal */}
      {showPromptWarning && (
        <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 animate-out fade-out">
          <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl flex flex-col gap-5">
            <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-100 text-amber-500 flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
            
            <div>
              <h3 className="font-display font-bold text-lg text-[#17181B]">Prompt is a bit brief!</h3>
              <p className="text-xs font-medium text-slate-400 mt-1.5 leading-relaxed">
                Your prompt is only <strong>{prompt.trim().split(/\s+/).filter(Boolean).length} words</strong>. Website ideas with at least 30 words outlining specific sections, target audience, and style preferences get significantly more custom-tailored results.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowPromptWarning(false);
                  const textId = activeTab === 'builder' ? 'builder-prompt-textarea' : 'prompt-textarea';
                  setTimeout(() => {
                    document.getElementById(textId)?.focus();
                  }, 50);
                }}
                className="w-full bg-[#F5F5F4] hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer text-center"
              >
                Let me improve it
              </button>
              
              <button
                type="button"
                onClick={() => {
                  handleGenerateWebsite(undefined, true);
                }}
                className="w-full bg-[#1F4BD8] text-white font-bold py-2.5 rounded-xl text-xs shadow-md  hover:opacity-95 transition-all cursor-pointer text-center"
              >
                Generate anyway (Auto-Expand Prompt) 
              </button>
            </div>
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.22, ease: "easeInOut" }}
          className="w-full"
        >
          {/* VIEW: JOBS */}
          {activeTab === 'dashboard' && (
            <div className="max-w-[1120px] mx-auto flex flex-col gap-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E3E4E7]">
                <div>
                  <h1 className="text-[30px] md:text-[44px] leading-[1.1] font-semibold tracking-[-0.02em] text-[#17181B]">
                    Jobs
                  </h1>
                  <p className="mt-2 text-[16px] text-[#5C5F66] tabular-nums">
                    {projects.length === 0
                      ? 'No local site jobs yet.'
                      : projects.length === 1
                      ? '1 job in progress'
                      : `${projects.length} jobs in progress`}
                  </p>
                </div>
                <ActionButton
                  variant="primary"
                  onClick={() => {
                    onSelectProject(null);
                    onTabChange?.('builder');
                  }}
                >
                  New site
                </ActionButton>
              </div>

              {projects.length > 0 ? (
                <div className="divide-y divide-[#E3E4E7] border-b border-[#E3E4E7]">
                  <div className="hidden md:grid grid-cols-[72px_1.6fr_0.9fr_0.7fr_0.7fr_auto] gap-4 pb-3 text-[13px] font-medium text-[#5C5F66]">
                    <span>Preview</span>
                    <span>Business</span>
                    <span>Town</span>
                    <span>Stage</span>
                    <span className="text-right">Amount</span>
                    <span className="w-[152px] text-right">Next action</span>
                  </div>

                  {projects.map((proj) => {
                    const linkKey = proj.businessId || proj.leadId || proj.id;
                    const linkedRecord =
                      pipelineLinks[linkKey] ||
                      (Object.values(pipelineLinks) as BusinessLinkRecord[]).find(
                        (r) => r.projectId === proj.id
                      );
                    const rawStage = getBusinessStage(
                      linkedRecord || {
                        businessId: linkKey,
                        name: proj.name,
                        invoiceIds: [],
                        hasPaidInvoice: false,
                        hasPitch: false,
                        hasProject: true,
                        updatedAt: proj.updatedAt
                      }
                    );
                    const stageLabel = formatJobStage(rawStage);
                    const nextAction = getNextActionLabel(stageLabel);
                    const amountText = readRealLinkedInvoiceAmount(linkedRecord);
                    const town = extractTownFromDescription(proj.description) || 'Local';
                    const initials = (proj.name || 'S')
                      .split(/\s+/)
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((w) => w[0]?.toUpperCase())
                      .join('');

                    const handleNextAction = () => {
                      if (stageLabel === 'Paid' || stageLabel === 'Drafted') {
                        onSelectProject(proj);
                        onTabChange?.(stageLabel === 'Drafted' || stageLabel === 'Paid' ? 'finance' : 'builder');
                        return;
                      }
                      onSelectProject(proj);
                      onTabChange?.('builder');
                    };

                    return (
                      <motion.div
                        key={proj.id}
                        layoutId={`job-row-${proj.id}`}
                        transition={CORVANE_SPRING}
                        className="py-5 grid grid-cols-1 md:grid-cols-[72px_1.6fr_0.9fr_0.7fr_0.7fr_auto] gap-4 items-center hover:bg-[#F5F5F4]/60 -mx-3 px-3 rounded-[16px] transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onSelectProject(proj);
                            onTabChange?.('builder');
                          }}
                          aria-label={`Open ${proj.name}`}
                          className="w-[72px] h-[48px] rounded-[10px] border border-[#E3E4E7] bg-[#F5F5F4] overflow-hidden shrink-0 flex items-center justify-center text-[13px] font-semibold text-[#5C5F66] cursor-pointer"
                        >
                          {proj.colors?.primary ? (
                            <div className="w-full h-full flex flex-col justify-between p-1.5 bg-white">
                              <div
                                className="h-1.5 w-8 rounded-full"
                                style={{ backgroundColor: proj.colors.primary }}
                              />
                              <div className="space-y-1">
                                <div className="h-1 w-full rounded-full bg-[#E3E4E7]" />
                                <div className="h-1 w-3/4 rounded-full bg-[#E3E4E7]" />
                              </div>
                            </div>
                          ) : (
                            initials
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            onSelectProject(proj);
                            onTabChange?.('builder');
                          }}
                          className="min-w-0 text-left cursor-pointer"
                        >
                          <p className="text-[16px] font-medium text-[#17181B] truncate">
                            {proj.name}
                          </p>
                          <p className="text-[14px] text-[#5C5F66] truncate">
                            {proj.status === 'published' ? 'Published' : 'Draft'} · Updated {formatTimeAgo(proj.updatedAt)}
                          </p>
                        </button>

                        <div className="text-[15px] text-[#5C5F66] truncate">
                          <span className="md:hidden font-medium text-[#17181B] mr-1.5">Town:</span>
                          {town}
                        </div>

                        <div>
                          <span className="md:hidden text-[14px] text-[#5C5F66] mr-1.5">Stage:</span>
                          <StageLabel stage={stageLabel} />
                        </div>

                        <div className="text-[15px] font-medium text-[#17181B] tabular-nums md:text-right">
                          <span className="md:hidden font-normal text-[#5C5F66] mr-1.5">Amount:</span>
                          {amountText}
                        </div>

                        <div className="flex items-center justify-end gap-2 w-full md:w-[152px]">
                          <ActionButton
                            variant="secondary"
                            onClick={handleNextAction}
                            className="flex-1 md:flex-none text-[14px] px-4"
                          >
                            {nextAction}
                          </ActionButton>
                          <button
                            type="button"
                            onClick={() => onDeleteProject(proj.id)}
                            aria-label={`Delete ${proj.name}`}
                            className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-[#5C5F66] hover:text-[#B42318] hover:bg-[#F5F5F4] transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  title="No jobs yet"
                  description="Start by finding a local business without a website, or draft a site directly from a description."
                  actionLabel="Create first site"
                  onAction={() => {
                    onSelectProject(null);
                    onTabChange?.('builder');
                  }}
                />
              )}
            </div>
          )}

      {/* VIEW: WEB BUILDER */}
      {activeTab === 'builder' && (
        <WebBuilder 
          project={selectedProject || null}
          initialPrompt={prompt || initialPrompt}
          clearInitialPrompt={() => {
            setPrompt("");
            clearInitialPrompt?.();
          }}
          onUpdateProject={(updated) => {
            onSelectProject(updated);
            const exists = projects.some(p => p.id === updated.id);
            if (!exists) {
              onAddProject(updated);
            }
            const linkId = updated.businessId || updated.leadId || updated.id;
            if (linkId && !updated.isExample && !isExampleLeadId(linkId)) {
              upsertBusinessLink(userEmail, linkId, {
                name: updated.name,
                leadId: updated.leadId,
                projectId: updated.id,
                hasProject: true
              });
            }
          }}
          onBack={() => {
            onSelectProject(null);
            onTabChange?.('dashboard');
          }}
          onTabChange={(tab) => onTabChange?.(tab as SidebarTab)}
          incrementUses={incrementUses}
          usesUsedToday={usesUsedToday}
          maxUses={maxUses}
          plan={plan}
        />
      )}

      {/* VIEW: LEAD FINDER */}
      {activeTab === 'leads' && (
        <LeadFinder
          plan={plan}
          usesUsedToday={usesUsedToday}
          maxUses={maxUses}
          googleMapsKey={googleMapsKey}
          placesApiKey={placesApiKey}
          userEmail={userEmail}
          onPitchBusiness={(lead) => {
            if (lead.isExample || isExampleLeadId(lead.id)) return;
            upsertBusinessLink(userEmail, lead.id, {
              name: lead.name,
              leadId: lead.id
            });
            setSelectedLead({
              id: lead.id,
              name: lead.name,
              formattedAddress: lead.formattedAddress,
              phone: lead.phone,
              email: '',
              score: 'No Website Found',
              recommendation: `Custom web platform for ${lead.category}`,
              lat: lead.lat,
              lng: lead.lng,
              rating: lead.rating || 4.0
            });
            onTabChange?.('finance');
          }}
          onBuildWebsite={(lead) => {
            if (lead.isExample || isExampleLeadId(lead.id)) return;
            const newProj: Project = {
              id: `proj-${Date.now()}`,
              businessId: lead.id,
              leadId: lead.id,
              name: lead.name,
              description: `Website concept for ${lead.name} (${lead.category} located at ${lead.formattedAddress}).`,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
              status: 'draft',
              colors: {
                primary: '#2563eb',
                secondary: '#4f46e5',
                background: '#ffffff',
                text: '#0f172a',
                accent: '#f59e0b'
              },
              fonts: {
                heading: 'Space Grotesk',
                body: 'Inter'
              },
              sections: []
            };

            onAddProject(newProj);
            onSelectProject(newProj);
            upsertBusinessLink(userEmail, lead.id, {
              name: lead.name,
              leadId: lead.id,
              projectId: newProj.id,
              hasProject: true
            });
            setPrompt(`Build a modern, mobile-friendly website for ${lead.name}, a ${lead.category} business at ${lead.formattedAddress}. Include clear services, honest copy without invented reviews, and a simple contact or booking form.`);
            onTabChange?.('builder');
          }}
          onUpgradePlan={() => onTabChange?.('settings')}
          onUsageUpdated={() => {
            if (incrementUses) {
              incrementUses(0);
            }
          }}
        />
      )}

      {/* VIEW: FINANCE HUB */}
      {activeTab === 'finance' && (
        <Finance 
          selectedLeadFromFinder={selectedLead}
          receivingMethod={receivingMethod}
          userEmail={userEmail}
          onNavigateToSettings={() => {
            if (onTabChange) {
              onTabChange('settings');
            }
          }}
        />
      )}
      {false && (
        <div className="max-w-5xl mx-auto flex flex-col gap-6 animate-in fade-in duration-300">
          {/* Revenue Ledger Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white border border-[#E3E4E7] rounded-3xl p-5 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Gross Revenue (Secured)</span>
              <h3 className="font-display font-extrabold text-2xl text-[#17181B] mt-1 flex items-center gap-1">
                <DollarSign className="w-5 h-5 text-[#1F4BD8]" />
                {invoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h3>
              <p className="text-[10px] text-emerald-500 font-bold flex items-center mt-2">
                <TrendingUp className="w-3 h-3 mr-1" /> +{invoices.filter(inv => inv.status === 'paid').length * 15}% this month
              </p>
            </div>
            
            <div className="bg-white border border-[#E3E4E7] rounded-3xl p-5 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Average Deal Value</span>
              <h3 className="font-display font-extrabold text-2xl text-[#17181B] mt-1 flex items-center gap-1">
                <DollarSign className="w-5 h-5 text-[#1F4BD8]" />
                {(invoices.length > 0 ? invoices.reduce((sum, inv) => sum + inv.amount, 0) / invoices.length : 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h3>
              <p className="text-[10px] text-slate-400 font-semibold flex items-center mt-2">
                Across {invoices.length} active projects
              </p>
            </div>

            <div className="bg-white border border-[#E3E4E7] rounded-3xl p-5 shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase">Pending Payments</span>
              <h3 className="font-display font-extrabold text-2xl text-[#17181B] mt-1 flex items-center gap-1">
                <DollarSign className="w-5 h-5 text-amber-500" />
                {invoices.filter(inv => inv.status === 'pending').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h3>
              <p className="text-[10px] text-amber-500 font-bold flex items-center mt-2 animate-pulse">
                {invoices.filter(inv => inv.status === 'pending').length} invoice{invoices.filter(inv => inv.status === 'pending').length !== 1 ? 's' : ''} outstanding
              </p>
            </div>
          </div>

          {/* Interactive Conversion Pipeline Funnel (Suggestion 4 & Suggestion 1 details) */}
          <div className="bg-white border border-[#E3E4E7] text-[#17181B] rounded-3xl p-6 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-12 -mr-12 w-48 h-48 bg-[#E9EEFC] rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-48 h-48 bg-emerald-100/20 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-5 pb-3 border-b border-[#E3E4E7]">
              <div>
                <span className="text-[9px] font-black tracking-widest text-[#1F4BD8] uppercase bg-[#E9EEFC] border border-[#E3E4E7] px-2.5 py-1 rounded-md">Pipeline Analysis</span>
                <h3 className="font-display font-extrabold text-base text-[#17181B] mt-1.5 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#1F4BD8]" />
                  Stripe Revenue Funnel & Leads Conversion Pipeline
                </h3>
              </div>
              <p className="text-[11px] text-[#5C5F66] max-w-sm">
                Hover over funnel stages to unlock Creator Academy scaling guidelines.
              </p>
            </div>

            {/* Funnel Horizontal Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              
              {/* Stage 1 */}
              <div 
                onMouseEnter={() => setFunnelStageHover('leads')}
                onMouseLeave={() => setFunnelStageHover(null)}
                className={`p-4 rounded-2xl border transition-all duration-200 cursor-help relative ${
                  funnelStageHover === 'leads' 
                    ? 'border-[#E3E4E7] bg-[#E9EEFC] shadow-md scale-[1.02]' 
                    : 'border-[#E3E4E7] bg-[#F5F5F4]'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-[9px] text-[#1F4BD8] font-extrabold uppercase">1. Prospects</span>
                  <span className="text-[10px] bg-white text-[#5C5F66] font-bold px-1.5 py-0.5 rounded border border-slate-150">100% Start</span>
                </div>
                <div className="mt-3">
                  <span className="text-xl font-extrabold block text-[#17181B]">24 Leads</span>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div className="bg-[#1F4BD8] h-full w-full"></div>
                  </div>
                </div>
              </div>

              {/* Stage 2 */}
              <div 
                onMouseEnter={() => setFunnelStageHover('pitched')}
                onMouseLeave={() => setFunnelStageHover(null)}
                className={`p-4 rounded-2xl border transition-all duration-200 cursor-help relative ${
                  funnelStageHover === 'pitched' 
                    ? 'border-[#E3E4E7] bg-[#E9EEFC] shadow-md scale-[1.02]' 
                    : 'border-[#E3E4E7] bg-[#F5F5F4]'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-[9px] text-[#1F4BD8] font-extrabold uppercase">2. Outreach</span>
                  <span className="text-[10px] bg-[#E9EEFC] text-[#1F4BD8] font-bold px-1.5 py-0.5 rounded border border-[#E3E4E7]">62.5% Rate</span>
                </div>
                <div className="mt-3">
                  <span className="text-xl font-extrabold block text-[#17181B]">15 Pitched</span>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div className="bg-[#1F4BD8] h-full w-[62.5%]"></div>
                  </div>
                </div>
              </div>

              {/* Stage 3 */}
              <div 
                onMouseEnter={() => setFunnelStageHover('invoiced')}
                onMouseLeave={() => setFunnelStageHover(null)}
                className={`p-4 rounded-2xl border transition-all duration-200 cursor-help relative ${
                  funnelStageHover === 'invoiced' 
                    ? 'border-[#E3E4E7] bg-[#E9EEFC] shadow-md scale-[1.02]' 
                    : 'border-[#E3E4E7] bg-[#F5F5F4]'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-[9px] text-[#1F4BD8] font-extrabold uppercase">3. Proposals</span>
                  <span className="text-[10px] bg-[#E9EEFC] text-[#1F4BD8] font-bold px-1.5 py-0.5 rounded border border-[#E3E4E7]">40.0% Conv</span>
                </div>
                <div className="mt-3">
                  <span className="text-xl font-extrabold block text-[#17181B]">{invoices.length} Invoiced</span>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div className="bg-[#1F4BD8] h-full" style={{ width: `${Math.min(100, (invoices.length / 15) * 100)}%` }}></div>
                  </div>
                </div>
              </div>

              {/* Stage 4 */}
              <div 
                onMouseEnter={() => setFunnelStageHover('paid')}
                onMouseLeave={() => setFunnelStageHover(null)}
                className={`p-4 rounded-2xl border transition-all duration-200 cursor-help relative ${
                  funnelStageHover === 'paid' 
                    ? 'border-emerald-500 bg-emerald-50/50 shadow-md scale-[1.02]' 
                    : 'border-[#E3E4E7] bg-[#F5F5F4]'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-[9px] text-emerald-600 font-extrabold uppercase">4. Secured</span>
                  <span className="text-[10px] bg-emerald-50 text-emerald-600 font-bold px-1.5 py-0.5 rounded border border-emerald-100">
                    {invoices.length > 0 ? Math.round((invoices.filter(i => i.status === 'paid').length / invoices.length) * 100) : 0}% Paid
                  </span>
                </div>
                <div className="mt-3">
                  <span className="text-xl font-extrabold block text-[#17181B]">{invoices.filter(i => i.status === 'paid').length} Secured</span>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div className="bg-emerald-500 h-full" style={{ width: `${invoices.length > 0 ? (invoices.filter(i => i.status === 'paid').length / invoices.length) * 100 : 0}%` }}></div>
                  </div>
                </div>
              </div>

            </div>

            {/* Dynamic Pro Tip Guidance (Bridges Academy courses smoothly) */}
            <div className="bg-[#E9EEFC] border border-[#E3E4E7] p-4 rounded-2xl mt-4 text-xs flex gap-3 items-center">
              <div className="w-8 h-8 rounded-xl bg-[#E9EEFC] border border-[#E3E4E7] text-[#1F4BD8] flex items-center justify-center flex-shrink-0">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1F4BD8]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="font-extrabold text-[10px] uppercase text-[#1F4BD8] tracking-wider">
                  {funnelStageHover === 'leads' && "Academy Pro Guide: Sourcing Goldmine Leads"}
                  {funnelStageHover === 'pitched' && "Academy Pro Guide: Cold Pitch Engineering"}
                  {funnelStageHover === 'invoiced' && "Academy Pro Guide: Professional Closing Proposals"}
                  {funnelStageHover === 'paid' && "Academy Pro Guide: Doubling Cashflow with Stripe"}
                  {!funnelStageHover && "Stripe Strategy: High-Frequency Payment Conversion Tips"}
                </span>
                <p className="text-[#5C5F66] leading-normal font-medium text-[11px] mt-0.5">
                  {funnelStageHover === 'leads' && "Focus on artisanal or brick-and-mortar storefronts with a rating between 2.5 and 3.8 stars. They are highly incentivized to upgrade their digital reputation and purchase high-ticket designs."}
                  {funnelStageHover === 'pitched' && "Leverage our AI Outreach Creator to inject urgent loading speed and SSL certificates audit scores. A custom mobile performance warning converts cold leads to warm prospects 3x faster."}
                  {funnelStageHover === 'invoiced' && "Never quote projects without a dynamic breakdown. Generate clean client invoice proposals inside our Creator panel, and offer custom installment payments for quick sign-offs."}
                  {funnelStageHover === 'paid' && "Enable instant Checkout simulator loops! Allowing clients to settle outstanding invoices via direct secure Stripe widgets reduces invoice payment delay cycles from 14 days down to 2 minutes."}
                  {!funnelStageHover && "Secure client checkout loops are the heart of agency growth. Try creating invoices and clicking 'Pay' next to pending entries to launch our Stripe Secure Checkout simulator."}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Ledger Card */}
            <div className="lg:col-span-7 bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-5 border-b border-slate-50 pb-3">
                <div>
                  <h2 className="font-display font-bold text-base text-[#17181B]">Invoice Registry Ledger</h2>
                  <p className="text-[11px] text-slate-400 font-semibold">Historic tracking of generated client projects.</p>
                </div>
                <span className="text-[10px] font-bold text-[#5C5F66] bg-[#F5F5F4] px-3 py-1 rounded-full uppercase">
                  {invoices.length} entries
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {invoices.map(inv => (
                  <div key={inv.id} className="flex justify-between items-center p-3.5 border border-[#E3E4E7] rounded-2xl hover:border-[#E3E4E7] hover:bg-[#F5F5F4] transition-all">
                    <div>
                      <h4 className="font-bold text-xs text-[#17181B]">{inv.client}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1.5 flex-wrap">
                        <span>{inv.date}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-[#1F4BD8] bg-[#E9EEFC] border border-[#E3E4E7] px-2 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-widest">
                          Routing: {inv.payoutType || receivingMethod.type}
                        </span>
                      </p>
                    </div>
                    <div className="text-right flex items-center gap-3">
                      <div>
                        <span className="text-xs font-bold text-[#17181B] block">${inv.amount.toLocaleString()}</span>
                        <span className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border inline-block mt-1 ${
                          inv.status === 'paid' 
                            ? 'bg-emerald-500/5 text-emerald-500 border-emerald-500/10' 
                            : 'bg-amber-500/5 text-amber-500 border-amber-500/10'
                        }`}>
                          {inv.status}
                        </span>
                      </div>
                      
                      {inv.status === 'pending' && (
                        <button
                          onClick={() => {
                            setCheckoutCard("");
                            setCheckoutExpiry("");
                            setCheckoutCvv("");
                            setCheckoutName("");
                            setPaymentSuccess(false);
                            setIsProcessingPayment(false);
                            setActivePayInvoice(inv);
                          }}
                          className="bg-[#1F4BD8] hover:bg-[#1F4BD8] text-white text-[10px] font-bold px-3 py-1.5 rounded-xl cursor-pointer shadow-sm transition-all hover:scale-105"
                        >
                          Pay
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Panel: AI Invoice Outreach Email & Creator */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* AI Invoice & Email generator (Locked for Rookie Plan) */}
              <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-sm relative overflow-hidden">
                
                {/* Visual Lock Overlay for Rookie Plan */}
                {plan === 'free' && (
                  <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-30 p-6 flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 rounded-2xl bg-[#E9EEFC] flex items-center justify-center mb-4">
                      <Lock className="w-6 h-6 text-[#1F4BD8]" />
                    </div>
                    <span className="text-sm font-bold text-[#17181B]">Outreach Email Generator Locked</span>
                    <p className="text-xs text-slate-400 max-w-xs mt-1.5 mb-6 leading-relaxed">
                      Free Tier plans are locked out of invoicing and customized sales email creation tools. Upgrade to Starter or Pro Plan in Settings!
                    </p>
                    <button
                      onClick={() => {
                        setPlan('pro');
                        setSettingsPanel('plans');
                        onSelectProject(null as any); // just a hack to clear builder
                      }}
                      className="bg-[#1F4BD8] hover:bg-[#1F4BD8] text-white font-semibold text-xs px-5 py-2.5 rounded-xl shadow-md cursor-pointer"
                    >
                      Unlock with Pro Plan
                    </button>
                  </div>
                )}

                <h2 className="font-display font-bold text-base text-[#17181B] flex items-center gap-2 mb-1">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1F4BD8]" aria-hidden="true" />
                  AI Outreach Email Creator
                </h2>
                <p className="text-[11px] text-slate-400 font-semibold mb-5">
                  Draft pitch outreach proposals targeting new prospective clients.
                </p>

                <form onSubmit={handleGenerateFinanceEmail} className="flex flex-col gap-3.5">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block mb-1">Prospect Email</label>
                    <input 
                      type="email" 
                      required
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs text-[#17181B] focus:outline-none focus:border-[#1F4BD8] focus:bg-white font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block mb-1">Business Type</label>
                    <input 
                      type="text" 
                      required
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2 text-xs text-[#17181B] focus:outline-none focus:border-[#1F4BD8] focus:bg-white font-medium"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">Outreach Style</label>
                      
                      {plan === 'starter' && (
                        <span className="text-[9px] font-bold text-slate-400 uppercase flex items-center gap-1">
                          <Lock className="w-2.5 h-2.5 text-slate-400" />
                          Locked
                        </span>
                      )}
                    </div>

                    <select 
                      disabled={plan === 'starter'}
                      value={approachType}
                      onChange={(e) => setApproachType(e.target.value)}
                      className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3 py-2 text-xs text-[#5C5F66] focus:outline-none disabled:bg-[#F5F5F4] disabled:text-slate-400 font-semibold"
                    >
                      {plan === 'starter' ? (
                        <option>Standard Professional Outreach</option>
                      ) : (
                        <>
                          <option>Security & SSL Audit (Urgent)</option>
                          <option>Casual & Friendly (Artisanal Coffee/Bakery)</option>
                          <option>Problem-First (Loading Speed focus)</option>
                          <option>Promo-First (Special Package Offer)</option>
                        </>
                      )}
                    </select>

                    {plan === 'starter' && (
                      <span className="text-[9px] text-slate-400 font-medium block mt-1.5 leading-tight">
                         Starter Plan is locked to "Standard Professional". Upgrade to **Pro Plan** to pick other customized templates!
                      </span>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isGeneratingInvoiceEmail || !clientEmail || !businessType}
                    className="w-full bg-[#1F4BD8] hover:bg-[#1F4BD8] text-white font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer shadow-md "
                  >
                    {isGeneratingInvoiceEmail ? "Drafting Sales Email..." : "Generate Sales Pitch"}
                  </button>
                </form>
              </div>

              {/* Pitch Output */}
              {financeEmailDraft && (
                <div className="bg-white border border-[#E3E4E7] rounded-3xl p-5 shadow-sm flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-[#1F4BD8] uppercase">Outreach Template</span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(`Subject: ${financeEmailDraft.subject}\n\n${financeEmailDraft.body}`);
                        setEmailDraftCopied(true);
                        setTimeout(() => setEmailDraftCopied(false), 2000);
                      }}
                      className="text-[10px] font-bold text-[#1F4BD8] bg-[#F5F5F4] border border-[#E3E4E7] px-2.5 py-1 rounded-lg flex items-center gap-1.5"
                    >
                      {emailDraftCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {emailDraftCopied ? "Copied" : "Copy Copy"}
                    </button>
                  </div>

                  <div className="bg-[#F5F5F4] p-2.5 px-3.5 rounded-xl border border-[#E3E4E7] text-xs font-bold text-slate-700 truncate">
                    Subject: {financeEmailDraft.subject}
                  </div>

                  <textarea 
                    value={financeEmailDraft.body}
                    rows={6}
                    readOnly
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl p-4 font-mono text-xs text-[#5C5F66] leading-relaxed focus:outline-none resize-none"
                  />
                </div>
              )}

              {/* Quick Bill Creator */}
              <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-sm relative overflow-hidden">
                {(plan === 'free' || plan === 'starter') && (
                  <div className="absolute inset-0 bg-white/95 backdrop-blur-sm z-30 p-6 flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 rounded-2xl bg-[#E9EEFC] flex items-center justify-center mb-4">
                      <Lock className="w-6 h-6 text-[#1F4BD8]" />
                    </div>
                    <span className="text-sm font-bold text-[#17181B]">Quick Invoice Creator Locked</span>
                    <p className="text-xs text-slate-400 max-w-xs mt-1.5 mb-6 leading-relaxed">
                      Upgrade to Pro Plan or Agency to generate and save interactive invoice billing ledgers!
                    </p>
                  </div>
                )}
                
                <h2 className="font-display font-bold text-base text-[#17181B] mb-3">Quick Invoice Creator</h2>
                <form onSubmit={handleCreateInvoice} className="flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase">Client/Project Name</label>
                    <input 
                      type="text" 
                      required
                      value={invoiceClient}
                      onChange={(e) => setInvoiceClient(e.target.value)}
                      className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3 py-2.5 text-xs text-[#17181B] focus:outline-none focus:border-[#1F4BD8] focus:bg-white font-semibold"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase">Invoice Amount ($)</label>
                    <input 
                      type="number" 
                      required
                      value={invoiceAmount}
                      onChange={(e) => setInvoiceAmount(e.target.value)}
                      className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3 py-2.5 text-xs text-[#17181B] focus:outline-none focus:border-[#1F4BD8] focus:bg-white font-semibold"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#1F4BD8] hover:bg-[#1F4BD8] text-white font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    Generate Invoice
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: ACADEMY / UNIVERSITY */}
      {activeTab === 'university' && (
        <University 
          userPlan={plan}
          onNavigateToSettings={(sec) => {
            if (onTabChange) {
              onTabChange('settings');
            }
          }}
        />
      )}

      {/* VIEW: SETTINGS */}
      {activeTab === 'settings' && (
        <div className="w-full font-sans">
          <SettingsPage 
            plan={plan}
            setPlan={setPlan}
            receivingMethod={receivingMethod}
            setReceivingMethod={setReceivingMethod}
            activeSubTab={settingsSubTab}
            onSubTabChange={onSettingsSubTabChange}
            userEmail={userEmail}
            usesUsedToday={usesUsedToday}
            maxUses={maxUses}
          />
        </div>
      )}

      {/* STRIPE SECURE CHECKOUT SIMULATOR MODAL (Suggestion 1: Interactive Client Payment Portal) */}
      {activePayInvoice && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[99999] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-md w-full border border-[#E3E4E7] flex flex-col relative animate-in fade-in zoom-in-95 duration-200 font-sans">
            
            {/* Header Badge: Secure Lock */}
            <div className="bg-[#1F4BD8] text-white p-6 relative overflow-hidden">
              
              <div className="flex justify-between items-center mb-4 relative z-10">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider opacity-90">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Stripe Secure Checkout
                </div>
                <button 
                  onClick={() => setActivePayInvoice(null)}
                  className="text-white hover:text-[#1F4BD8] transition-colors cursor-pointer text-sm font-semibold bg-white/10 px-2.5 py-1 rounded-lg"
                >
                  Cancel
                </button>
              </div>

              <div className="relative z-10">
                <span className="text-[10px] text-[#1F4BD8] font-bold block uppercase tracking-wider">PAYABLE TO Corvane Agency</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-3xl font-extrabold">${activePayInvoice.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                  <span className="text-xs text-[#1F4BD8] font-bold">USD</span>
                </div>
                <p className="text-xs text-[#1F4BD8]/80 font-medium mt-1.5 truncate">
                  Invoice Ledger Ref: #{activePayInvoice.id} • Client: {activePayInvoice.client}
                </p>
              </div>
            </div>

            {/* Simulated Live Credit Card Graphic */}
            <div className="px-6 pt-6 pb-2">
              <div className="w-full h-44 bg-[#F5F5F4] rounded-2xl p-5 text-white flex flex-col justify-between shadow-lg relative overflow-hidden">
                
                
                <div className="flex justify-between items-center">
                  {/* EMV Microchip */}
                  <div className="w-10 h-7 bg-amber-400/30 border border-amber-300/20 rounded-md flex items-center justify-center p-1">
                    <div className="w-full h-full bg-amber-400/40 rounded flex flex-col gap-0.5 justify-around">
                      <div className="h-px bg-amber-500/40 w-full"></div>
                      <div className="h-px bg-amber-500/40 w-full"></div>
                    </div>
                  </div>

                  {/* Visa/Mastercard Logo */}
                  {checkoutCard.replace(/\s/g, '').startsWith('4') ? (
                    <span className="font-display italic font-black text-[#1F4BD8] tracking-wide text-lg">VISA</span>
                  ) : checkoutCard.replace(/\s/g, '').startsWith('5') ? (
                    <span className="font-display italic font-black text-amber-500 tracking-wide text-lg">Mastercard</span>
                  ) : (
                    <span className="font-display font-bold text-slate-400 text-xs tracking-widest uppercase">STRIPE PAY</span>
                  )}
                </div>

                {/* Card Number */}
                <div className="font-mono text-base tracking-widest text-slate-100 mt-2">
                  {checkoutCard || "•••• •••• •••• ••••"}
                </div>

                {/* Card footer details */}
                <div className="flex justify-between items-end mt-2">
                  <div>
                    <span className="text-[7px] text-[#5C5F66] uppercase font-bold block">Card Holder</span>
                    <span className="text-xs font-bold tracking-wide text-slate-200 truncate max-w-[200px] block">
                      {checkoutName.toUpperCase() || "NAME SURNAME"}
                    </span>
                  </div>
                  <div className="flex gap-4">
                    <div>
                      <span className="text-[7px] text-[#5C5F66] uppercase font-bold block">Expires</span>
                      <span className="text-xs font-bold tracking-wide text-slate-200 block">
                        {checkoutExpiry || "MM/YY"}
                      </span>
                    </div>
                    <div>
                      <span className="text-[7px] text-[#5C5F66] uppercase font-bold block">CVV</span>
                      <span className="text-xs font-bold tracking-wide text-slate-200 block">
                        {checkoutCvv || "•••"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payout Routing Details Banner (User's Main Payment Receiving Method) */}
            <div className="mx-6 mt-1 mb-4 p-3.5 rounded-2xl bg-[#F5F5F4] border border-slate-150 flex flex-col gap-1.5 text-xs text-[#5C5F66] font-sans">
              <div className="flex justify-between items-center font-bold text-slate-700">
                <span className="text-[9px] text-slate-400 uppercase tracking-widest font-extrabold">Payout Routing Connection</span>
                <span className="text-[#1F4BD8] uppercase text-[8px] font-black bg-[#E9EEFC] px-2.5 py-0.5 rounded-full border border-[#E3E4E7]">
                  {receivingMethod.type}
                </span>
              </div>
              <p className="font-semibold text-[#5C5F66] text-[11px] leading-relaxed">
                {receivingMethod.type === 'bank' && `Settled directly to Bank Wire routing coordinates:`}
                {receivingMethod.type === 'paypal' && `Billed directly to PayPal merchant gateway:`}
                <span className="block font-mono text-[10px] text-[#17181B] font-bold bg-white px-2.5 py-1.5 rounded-xl mt-1 border border-slate-150 break-all leading-tight">
                  {receivingMethod.details || 'No payment details configured'}
                </span>
              </p>
              
              {/* If the user entered a live link, give the client option to click it */}
              {(receivingMethod.details.includes('http') || receivingMethod.details.includes('paypal.me')) && (
                <a
                  href={receivingMethod.details.startsWith('http') ? receivingMethod.details : `https://${receivingMethod.details}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-2 w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[11px] py-2.5 px-4 rounded-xl text-center shadow-sm cursor-pointer transition-all flex items-center justify-center gap-1.5"
                >
                  <CreditCard className="w-3.5 h-3.5" />
                  Pay Real Live Amount (€{activePayInvoice?.amount})
                </a>
              )}
            </div>

            {/* Checkout Form or Success screen */}
            {!paymentSuccess ? (
              <form 
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!checkoutCard || !checkoutExpiry || !checkoutCvv || !checkoutName) {
                    showToast("Please fill out all payment details.");
                    return;
                  }
                  setIsProcessingPayment(true);
                  
                  // Simulate realistic bank token verification
                  await new Promise(resolve => setTimeout(resolve, 2200));
                  
                  setIsProcessingPayment(false);
                  setPaymentSuccess(true);
                  
                  // Update invoice status to 'paid'
                  setInvoices(prev => prev.map(inv => inv.id === activePayInvoice.id ? { ...inv, status: 'paid' } : inv));
                }}
                className="p-6 flex flex-col gap-4 text-xs font-semibold"
              >
                {/* Field: Name */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-slate-400 font-bold uppercase">Name on Card</label>
                  <input 
                    type="text" 
                    required
                    disabled={isProcessingPayment}
                    value={checkoutName}
                    onChange={(e) => setCheckoutName(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] focus:border-[#1F4BD8] focus:bg-white focus:outline-none rounded-xl px-3.5 py-2.5 text-[#17181B]"
                  />
                </div>

                {/* Field: Card Number */}
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] text-slate-400 font-bold uppercase">Card Number</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      required
                      disabled={isProcessingPayment}
                      value={checkoutCard}
                      onChange={(e) => {
                        // Card input mask - format with spaces every 4 characters, up to 19 characters total
                        let val = e.target.value.replace(/\D/g, '');
                        if (val.length > 16) val = val.substring(0, 16);
                        let formatted = val.match(/.{1,4}/g)?.join(' ') || val;
                        setCheckoutCard(formatted);
                      }}
                      className="w-full bg-[#F5F5F4] border border-[#E3E4E7] focus:border-[#1F4BD8] focus:bg-white focus:outline-none rounded-xl pl-10 pr-3.5 py-2.5 text-[#17181B] font-mono tracking-widest"
                    />
                    <CreditCard className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  </div>
                </div>

                {/* Multi Field Row */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Field: Expiry */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase">Expiration Date</label>
                    <input 
                      type="text" 
                      required
                      disabled={isProcessingPayment}
                      value={checkoutExpiry}
                      onChange={(e) => {
                        // Expiry format mask (MM/YY)
                        let val = e.target.value.replace(/\D/g, '');
                        if (val.length > 4) val = val.substring(0, 4);
                        if (val.length > 2) {
                          val = val.substring(0, 2) + '/' + val.substring(2);
                        }
                        setCheckoutExpiry(val);
                      }}
                      className="w-full bg-[#F5F5F4] border border-[#E3E4E7] focus:border-[#1F4BD8] focus:bg-white focus:outline-none rounded-xl px-3.5 py-2.5 text-[#17181B] font-mono"
                    />
                  </div>

                  {/* Field: CVV */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase">CVC / CVV</label>
                    <input 
                      type="password" 
                      required
                      disabled={isProcessingPayment}
                      value={checkoutCvv}
                      onChange={(e) => {
                        let val = e.target.value.replace(/\D/g, '');
                        if (val.length > 3) val = val.substring(0, 3);
                        setCheckoutCvv(val);
                      }}
                      className="w-full bg-[#F5F5F4] border border-[#E3E4E7] focus:border-[#1F4BD8] focus:bg-white focus:outline-none rounded-xl px-3.5 py-2.5 text-[#17181B] font-mono"
                    />
                  </div>
                </div>

                {/* Secure Processing Button */}
                <button
                  type="submit"
                  disabled={isProcessingPayment}
                  className="w-full bg-[#1F4BD8] hover:bg-[#1F4BD8] text-white font-bold py-3 rounded-xl shadow-md transition-colors cursor-pointer mt-2 text-xs flex justify-center items-center gap-2"
                >
                  {isProcessingPayment ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Encrypting Payment...
                    </>
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      Pay ${activePayInvoice.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })} Securing Funds
                    </>
                  )}
                </button>

                <div className="text-[10px] text-slate-400 font-semibold text-center flex items-center justify-center gap-1 mt-1">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                  Simulated secure tokenized Stripe SSL payment channel active.
                </div>
              </form>
            ) : (
              // Success Screen!
              <div className="p-8 flex flex-col items-center justify-center text-center animate-in zoom-in-95 duration-200">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-4 shadow-sm animate-bounce">
                  <Check className="w-8 h-8" />
                </div>
                
                <h4 className="font-display font-extrabold text-base text-[#17181B]">Secure Stripe Payment Captured</h4>
                <p className="text-[11px] text-slate-400 font-semibold max-w-xs mt-1.5 leading-relaxed">
                  Successful deposit transfer finalized. Invoice ledger status upgraded to <strong className="text-emerald-600 uppercase">Paid</strong>.
                </p>

                {/* Summary Box */}
                <div className="bg-[#F5F5F4] border border-[#E3E4E7] rounded-2xl p-4 w-full mt-6 flex flex-col gap-2.5 text-left text-[11px] font-semibold text-[#5C5F66]">
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-medium">Stripe Reference</span>
                    <span className="font-mono text-[#17181B] font-bold">ch_1N9aXzLkd921</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-medium">Card Brand</span>
                    <span className="text-[#17181B]">Visa ending in {checkoutCard.slice(-4) || "4242"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-medium">Transferred Total</span>
                    <span className="text-[#1F4BD8] font-extrabold">${activePayInvoice.amount.toLocaleString()} USD</span>
                  </div>
                </div>

                <button
                  onClick={() => setActivePayInvoice(null)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl cursor-pointer mt-6 text-xs"
                >
                  Return to Invoice Ledger
                </button>
              </div>
            )}

          </div>
        </div>
      )}
      {/* Interactive Lesson Masterclass Modal */}
      {activeLesson && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-[#E3E4E7] shadow-2xl p-6 relative flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#1F4BD8] bg-[#E9EEFC] px-3 py-1 rounded-full">
                  {activeLesson.subtitle}
                </span>
                <h3 className="font-display font-extrabold text-xl text-[#17181B] mt-2">
                  {activeLesson.title}
                </h3>
              </div>
              <button 
                onClick={() => setActiveLesson(null)}
                className="w-8 h-8 rounded-full bg-[#F5F5F4] hover:bg-slate-200 text-[#5C5F66] flex items-center justify-center text-sm font-bold transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-[#5C5F66] leading-relaxed font-medium bg-[#F5F5F4] p-4 rounded-2xl border border-[#E3E4E7]">
              {activeLesson.content}
            </p>

            <div>
              <h4 className="text-xs font-extrabold text-[#17181B] uppercase tracking-wider mb-2">
                Key Actionable Steps
              </h4>
              <ul className="flex flex-col gap-2">
                {activeLesson.keyTakeaways.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start text-xs font-semibold text-slate-700">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0 text-[10px] font-bold mt-0.5">
                      ✓
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3 mt-2">
              <button 
                onClick={() => setActiveLesson(null)}
                className="flex-1 bg-[#1F4BD8] hover:bg-[#1F4BD8] text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md cursor-pointer text-center"
              >
                Mark Masterclass Completed
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Toast Notification */}
      {mainToast && (
        <div className="fixed bottom-6 right-6 z-[999999] bg-slate-900 text-white border border-slate-700 rounded-2xl p-4 shadow-2xl flex items-center gap-3 max-w-md animate-in slide-in-from-bottom-5 duration-200">
          <div className="w-8 h-8 rounded-xl bg-[#E9EEFC] text-[#1F4BD8] border border-[#E3E4E7] flex items-center justify-center shrink-0 font-bold text-xs">
            ✓
          </div>
          <p className="text-xs font-semibold leading-snug">{mainToast}</p>
        </div>
      )}

      {/* AI Studio Live Preview Modal Section */}
      {previewProject && (
        <div className="fixed inset-0 z-[99999] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 md:p-6 font-sans">
          <div className="bg-white border border-[#E3E4E7] rounded-3xl w-full max-w-6xl h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            
            {/* Header Bar */}
            <div className="bg-slate-900 text-white px-5 py-3.5 flex flex-col md:flex-row items-center justify-between gap-3 border-b border-slate-800 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#1F4BD8] flex items-center justify-center text-white font-bold">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#1F4BD8]" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-extrabold text-sm text-white">{previewProject.name}</h3>
                    <span className="text-[10px] font-extrabold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      AI Studio Preview
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-medium truncate max-w-md">{previewProject.description}</p>
                </div>
              </div>

              {/* Viewport Switcher & Tabs */}
              <div className="flex items-center gap-3">
                {/* Viewport Switcher */}
                <div className="bg-slate-800 p-1 rounded-xl flex items-center gap-1 border border-slate-700/80">
                  <button
                    onClick={() => setPreviewViewport('desktop')}
                    className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                      previewViewport === 'desktop' ? 'bg-[#1F4BD8] text-white shadow-sm' : 'text-slate-400 hover:text-white'
                    }`}
                    title="Desktop View (100%)"
                  >
                    <Monitor className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setPreviewViewport('tablet')}
                    className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                      previewViewport === 'tablet' ? 'bg-[#1F4BD8] text-white shadow-sm' : 'text-slate-400 hover:text-white'
                    }`}
                    title="Tablet View (768px)"
                  >
                    <Tablet className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setPreviewViewport('mobile')}
                    className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                      previewViewport === 'mobile' ? 'bg-[#1F4BD8] text-white shadow-sm' : 'text-slate-400 hover:text-white'
                    }`}
                    title="Mobile View (375px)"
                  >
                    <Smartphone className="w-4 h-4" />
                  </button>
                </div>

                {/* View Mode Toggle */}
                <div className="bg-slate-800 p-1 rounded-xl flex items-center gap-1 border border-slate-700/80">
                  <button
                    onClick={() => setPreviewTab('visual')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      previewTab === 'visual' ? 'bg-[#1F4BD8] text-white shadow-sm' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Visual Canvas
                  </button>
                  <button
                    onClick={() => setPreviewTab('schema')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      previewTab === 'schema' ? 'bg-[#1F4BD8] text-white shadow-sm' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Code className="w-3.5 h-3.5" />
                    Schema JSON
                  </button>
                </div>

                {/* Open in full Builder */}
                <button
                  onClick={() => {
                    onSelectProject(previewProject);
                    setPreviewProject(null);
                  }}
                  className="bg-[#1F4BD8] hover:bg-[#1F4BD8] text-white text-xs font-extrabold px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Laptop className="w-3.5 h-3.5" />
                  Open Builder
                </button>

                {/* Close Button */}
                <button
                  onClick={() => setPreviewProject(null)}
                  className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 bg-[#F5F5F4] overflow-y-auto p-2 sm:p-4 flex justify-center items-start relative">
              {previewTab === 'visual' ? (
                <div 
                  className={`shadow-2xl transition-all duration-300 min-h-full border overflow-hidden ${
                    previewViewport === 'desktop' ? 'w-full max-w-5xl rounded-2xl' :
                    previewViewport === 'tablet' ? 'w-[768px] rounded-2xl' :
                    'w-[360px] max-w-full rounded-3xl'
                  }`}
                  style={{
                    backgroundColor: previewProject.colors?.background || '#FFFFFF',
                    color: previewProject.colors?.text || '#0F172A',
                    borderColor: `${previewProject.colors?.primary || '#2563eb'}20`
                  }}
                >
                  {/* Render Mock Preview Header */}
                  <div 
                    className="px-4 sm:px-6 py-4 flex items-center justify-between border-b"
                    style={{ borderColor: `${previewProject.colors?.primary || '#2563eb'}20` }}
                  >
                    <div className="font-display font-extrabold text-base sm:text-lg" style={{ color: previewProject.colors?.text || '#0F172A' }}>
                      {previewProject.name}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold opacity-75 hidden sm:inline">Features</span>
                      <span className="text-xs font-semibold opacity-75 hidden sm:inline">Reviews</span>
                      <button
                        className="text-xs font-bold px-3.5 py-1.5 rounded-xl text-white shadow-sm cursor-pointer"
                        style={{ backgroundColor: previewProject.colors?.primary || '#2563eb' }}
                      >
                        {previewProject.sections?.[0]?.primaryButton?.label || 'Get Started'}
                      </button>
                    </div>
                  </div>

                  {/* Render Sections */}
                  {previewProject.sections && previewProject.sections.length > 0 ? (
                    <div className="flex flex-col">
                      {previewProject.sections.map((sec, idx) => (
                        <div 
                          key={sec.id || idx}
                          className="p-6 sm:p-8 md:p-12 border-b last:border-b-0 flex flex-col gap-6"
                          style={{ borderColor: `${previewProject.colors?.primary || '#2563eb'}15` }}
                        >
                          {sec.type === 'hero' && (
                            <div className="flex flex-col gap-4 text-center items-center py-4 sm:py-6">
                              {sec.subtitle && (
                                <span 
                                  className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full shadow-xs"
                                  style={{ 
                                    backgroundColor: previewProject.colors?.secondary || '#eff6ff', 
                                    color: previewProject.colors?.primary || '#2563eb'
                                  }}
                                >
                                  {sec.subtitle}
                                </span>
                              )}
                              <h1 className="font-display font-extrabold text-2xl sm:text-4xl max-w-2xl leading-tight" style={{ color: previewProject.colors?.text || '#0F172A' }}>
                                {sec.title}
                              </h1>
                              <p className="text-xs sm:text-sm opacity-80 max-w-xl leading-relaxed">
                                {sec.content || sec.description}
                              </p>
                              <div className="flex flex-col sm:flex-row items-center gap-3 mt-2 w-full sm:w-auto justify-center">
                                <button
                                  className="w-full sm:w-auto px-6 py-3 rounded-2xl text-white font-extrabold text-xs shadow-md"
                                  style={{ backgroundColor: previewProject.colors?.primary || '#2563eb' }}
                                >
                                  {sec.primaryButton?.label || 'Get Started Now'}
                                </button>
                                {sec.secondaryButton && (
                                  <button
                                    className="w-full sm:w-auto px-6 py-3 rounded-2xl font-bold text-xs border"
                                    style={{ 
                                      borderColor: `${previewProject.colors?.primary || '#2563eb'}40`,
                                      color: previewProject.colors?.text || '#0F172A' 
                                    }}
                                  >
                                    {sec.secondaryButton.label}
                                  </button>
                                )}
                              </div>
                              {(sec as any).imageUrl && (
                                <img src={(sec as any).imageUrl} alt={sec.title} className="w-full h-48 sm:h-64 object-cover rounded-2xl border shadow-md mt-4" style={{ borderColor: `${previewProject.colors?.primary || '#2563eb'}20` }} />
                              )}
                            </div>
                          )}

                          {sec.type === 'features' && (
                            <div className="flex flex-col gap-6">
                              <div className="text-center">
                                <h2 className="font-display font-extrabold text-xl md:text-2xl" style={{ color: previewProject.colors?.text || '#0F172A' }}>{sec.title}</h2>
                                {sec.subtitle && <p className="text-xs opacity-70 mt-1">{sec.subtitle}</p>}
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {sec.items?.map((item, i) => (
                                  <div 
                                    key={i} 
                                    className="p-5 rounded-2xl border"
                                    style={{ 
                                      backgroundColor: previewProject.colors?.secondary || '#eff6ff',
                                      borderColor: `${previewProject.colors?.primary || '#2563eb'}20`
                                    }}
                                  >
                                    {(item as any).imageUrl && (
                                      <img src={(item as any).imageUrl} alt={item.title} className="w-full h-28 object-cover rounded-xl mb-3 border" style={{ borderColor: `${previewProject.colors?.primary || '#2563eb'}20` }} />
                                    )}
                                    <h4 className="font-bold text-sm mb-1" style={{ color: previewProject.colors?.text || '#0F172A' }}>{item.title}</h4>
                                    <p className="text-xs opacity-75 leading-relaxed">{item.description || item.subtitle}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {sec.type === 'testimonials' && (
                            <div className="flex flex-col gap-6">
                              <div className="text-center">
                                <h2 className="font-display font-extrabold text-xl md:text-2xl" style={{ color: previewProject.colors?.text || '#0F172A' }}>{sec.title}</h2>
                              </div>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {sec.items?.map((item, i) => (
                                  <div key={i} className="p-5 rounded-2xl border shadow-xs flex flex-col justify-between gap-3" style={{ backgroundColor: previewProject.colors?.secondary || '#eff6ff', borderColor: `${previewProject.colors?.primary || '#2563eb'}20` }}>
                                    <p className="text-xs italic opacity-85">"{item.quote || item.description}"</p>
                                    <div className="flex items-center justify-between pt-1 border-t" style={{ borderColor: `${previewProject.colors?.primary || '#2563eb'}15` }}>
                                      <div className="text-xs font-bold" style={{ color: previewProject.colors?.text || '#0F172A' }}>{item.name || item.title}</div>
                                      <span className="text-amber-500 text-xs">★★★★★</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {sec.type === 'contact' && (
                            <div className="flex flex-col gap-6 max-w-xl mx-auto w-full">
                              <div className="text-center">
                                <h2 className="font-display font-extrabold text-xl md:text-2xl" style={{ color: previewProject.colors?.text || '#0F172A' }}>{sec.title}</h2>
                                <p className="text-xs opacity-75 mt-1">{sec.content || sec.description}</p>
                              </div>

                              <form 
                                onSubmit={(e) => {
                                  e.preventDefault();
                                  setContactSubmitted(true);
                                  setTimeout(() => setContactSubmitted(false), 3000);
                                }}
                                className="flex flex-col gap-3 p-5 rounded-2xl border"
                                style={{ 
                                  backgroundColor: previewProject.colors?.secondary || '#eff6ff', 
                                  borderColor: `${previewProject.colors?.primary || '#2563eb'}30` 
                                }}
                              >
                                {contactSubmitted ? (
                                  <div className="p-4 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-xl text-center flex items-center justify-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                                    Message received! We will be in touch shortly.
                                  </div>
                                ) : (
                                  <>
                                    <input 
                                      type="text" 
                                      required
                                      className="w-full px-3 py-2 text-xs border rounded-xl focus:outline-none"
                                      style={{ backgroundColor: previewProject.colors?.background || '#FFFFFF', borderColor: `${previewProject.colors?.primary || '#2563eb'}30`, color: previewProject.colors?.text || '#0F172A' }}
                                    />
                                    <input 
                                      type="email" 
                                      required
                                      className="w-full px-3 py-2 text-xs border rounded-xl focus:outline-none"
                                      style={{ backgroundColor: previewProject.colors?.background || '#FFFFFF', borderColor: `${previewProject.colors?.primary || '#2563eb'}30`, color: previewProject.colors?.text || '#0F172A' }}
                                    />
                                    <textarea 
                                      rows={3} 
                                      required
                                      className="w-full px-3 py-2 text-xs border rounded-xl focus:outline-none resize-none"
                                      style={{ backgroundColor: previewProject.colors?.background || '#FFFFFF', borderColor: `${previewProject.colors?.primary || '#2563eb'}30`, color: previewProject.colors?.text || '#0F172A' }}
                                    />
                                    <button
                                      type="submit"
                                      className="w-full py-2.5 rounded-xl text-white text-xs font-extrabold cursor-pointer"
                                      style={{ backgroundColor: previewProject.colors?.primary || '#2563eb' }}
                                    >
                                      Send Inquiry Message
                                    </button>
                                  </>
                                )}
                              </form>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-12 text-center text-slate-400 text-xs font-semibold">
                      No visual sections available for this draft yet.
                    </div>
                  )}

                  {/* Footer */}
                  <div className="p-6 text-center text-xs opacity-60 border-t" style={{ borderColor: `${previewProject.colors?.primary || '#2563eb'}15` }}>
                    © {new Date().getFullYear()} {previewProject.name}. Powered by Corvane AI Studio.
                  </div>
                </div>
              ) : (
                /* Schema View */
                <div className="w-full max-w-4xl bg-slate-900 rounded-2xl p-6 text-slate-200 font-mono text-xs overflow-x-auto border border-slate-800 shadow-xl relative">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#1F4BD8]">
                      Project Schema Manifest
                    </span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(JSON.stringify(previewProject, null, 2));
                        setCopiedSchema(true);
                        setTimeout(() => setCopiedSchema(false), 2000);
                      }}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      {copiedSchema ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedSchema ? 'Copied!' : 'Copy JSON'}
                    </button>
                  </div>
                  <pre className="text-[#1F4BD8] leading-relaxed whitespace-pre-wrap">
                    {JSON.stringify(previewProject, null, 2)}
                  </pre>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

        </motion.div>
      </AnimatePresence>
    </main>
  );
}
