import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, X } from 'lucide-react';
import { SHOWCASE_EXAMPLES } from '../data/showcaseExamples';
import {
  REAL_PLAN_SPECS,
  REAL_ACTION_COSTS,
  formatLeadScanCap,
} from '../lib/corvaneRules';
import {
  MagneticButton,
  ActionButton,
  RevealSection,
  ErrorNotice,
  CORVANE_SPRING,
  CORVANE_FADE,
} from './ui/MotionPrimitives';
import {
  FindScreenPreview,
  BuildScreenPreview,
  PitchScreenPreview,
  PaidScreenPreview,
} from './LandingAppPreviews';

interface MarketingPageProps {
  onLogin: (email?: string, token?: string) => void;
  onSearchToGenerate: (prompt: string) => void;
}

const FAQ_ITEMS = [
  {
    q: 'How do daily credits work?',
    a: 'Every action uses a fixed number of credits: 40 for a full site draft, 12 to regenerate a section, 7 for a pitch email draft, 5 for a lead search, and 3 for a small edit. Daily limits reset each calendar day, and Free accounts start with 40 bonus credits.',
  },
  {
    q: 'Where do client previews live?',
    a: 'Published drafts get a shareable link you can send directly to the business owner. Form submissions sent through a preview arrive inside your workspace.',
  },
  {
    q: 'When does a job move to Paid?',
    a: 'Only when you mark a real invoice matched to that business as paid in Money. Drafted sites and sent pitches never mark themselves paid automatically.',
  },
  {
    q: 'Can I hand off the finished site code?',
    a: 'Yes. Every drafted job lets you copy or export clean HTML and multi-file React code whenever a client is ready to host it themselves.',
  },
];

export default function MarketingPage({ onLogin, onSearchToGenerate }: MarketingPageProps) {
  const [prompt, setPrompt] = useState('');
  const [promptError, setPromptError] = useState('');
  const [selectedExampleId, setSelectedExampleId] = useState(SHOWCASE_EXAMPLES[0].id);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [isScrolled, setIsScrolled] = useState(false);

  // Auth modal state (preserving existing endpoints & Google OAuth flow)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<'login' | 'signup'>('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false);

  const selectedExample =
    SHOWCASE_EXAMPLES.find((ex) => ex.id === selectedExampleId) || SHOWCASE_EXAMPLES[0];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'GOOGLE_AUTH_SUCCESS') {
        const { token, user } = event.data;
        if (token) {
          localStorage.setItem('corvane_auth_token', token);
        }
        setIsModalOpen(false);
        onLogin(user?.email, token);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [onLogin]);

  const openAuthModal = (tab: 'login' | 'signup' = 'login') => {
    setModalTab(tab);
    setLoginError('');
    setIsModalOpen(true);
  };

  const handleGoogleClick = async () => {
    setIsGoogleSubmitting(true);
    setLoginError('');
    try {
      const res = await fetch('/api/auth/google/url');
      const data = await res.json();
      if (data.configured && data.url) {
        const authWindow = window.open(data.url, 'google_oauth_popup', 'width=520,height=650');
        if (!authWindow) {
          setLoginError('Allow popups in your browser to sign in with Google.');
        }
      } else {
        setLoginError(
          'Google sign-in is not configured on this server. Use your email and password below.'
        );
      }
    } catch {
      setLoginError('Google sign-in is unavailable right now. Use email and password below.');
    } finally {
      setIsGoogleSubmitting(false);
    }
  };

  const handleModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const email = loginEmail.trim();
    const username = loginUsername.trim();
    const password = loginPassword;

    if (!email) {
      setLoginError('Enter your email address.');
      return;
    }
    if (modalTab === 'signup' && !username) {
      setLoginError('Enter a username.');
      return;
    }
    if (!password || password.length < 6) {
      setLoginError('Password must be at least 6 characters.');
      return;
    }

    setIsSubmitting(true);
    try {
      const endpoint = modalTab === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload = modalTab === 'login' ? { email, password } : { username, email, password };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not sign in.');
      }

      if (data.token) {
        localStorage.setItem('corvane_auth_token', data.token);
      }

      setIsModalOpen(false);
      onLogin(data.user?.email || email, data.token);
    } catch (err: any) {
      setLoginError(err.message || 'Could not reach the server. Your details are still here.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = prompt.trim();
    if (!trimmed) {
      setPromptError('Describe the business and town before building.');
      return;
    }
    setPromptError('');
    onSearchToGenerate(trimmed);
    openAuthModal('signup');
  };

  return (
    <div id="marketing-root" className="min-h-screen bg-white text-[#17181B]">
      {/* 1. Slim Sticky Header */}
      <header
        id="marketing-nav"
        className={`sticky top-0 z-50 bg-white transition-colors duration-200 ${
          isScrolled ? 'border-b border-[#E3E4E7]' : 'border-b border-transparent'
        }`}
      >
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            className="text-[18px] font-semibold tracking-[-0.02em] text-[#17181B] whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center"
          >
            Corvane
          </a>

          <nav aria-label="Landing" className="hidden sm:flex items-center gap-6">
            <a
              href="#how-it-works"
              className="text-[15px] text-[#5C5F66] hover:text-[#17181B] transition-colors whitespace-nowrap shrink-0 min-h-[44px] inline-flex items-center"
            >
              Features
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="min-h-[44px] px-3 rounded-full text-[15px] font-medium text-[#5C5F66] hover:text-[#17181B] transition-colors cursor-pointer whitespace-nowrap"
            >
              Log in
            </button>
            <MagneticButton onClick={() => openAuthModal('signup')}>
              Start building
            </MagneticButton>
          </div>
        </div>
      </header>

      <main id="top">
        {/* 2. Hero */}
        <section className="bg-white pt-16 pb-[72px] md:pt-24 md:pb-[128px]">
          <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
            <div className="max-w-[820px] mx-auto text-center">
              <motion.h1
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={CORVANE_SPRING}
                className="text-[40px] leading-[1.08] md:text-[72px] md:leading-[1.04] font-semibold tracking-[-0.03em] text-[#17181B]"
                style={{ textWrap: 'balance' }}
              >
                Websites for the local businesses that don&apos;t have one.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...CORVANE_SPRING, delay: 0.05 }}
                className="mt-6 text-[17px] leading-[1.55] text-[#5C5F66] max-w-[56ch] mx-auto"
              >
                Find a nearby shop without a site, draft a clean page from a short description, send the link, and track payment when it closes.
              </motion.p>
            </div>

            <motion.form
              onSubmit={handlePromptSubmit}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...CORVANE_SPRING, delay: 0.1 }}
              className="mt-10 md:mt-12 max-w-[780px] mx-auto rounded-[20px] bg-white border border-[#E3E4E7] shadow-raised p-4 sm:p-5"
            >
              <label
                htmlFor="hero-prompt-input"
                className="block text-[14px] font-medium text-[#5C5F66] mb-2"
              >
                Describe the business
              </label>
              <div className="flex flex-col sm:flex-row sm:items-end gap-3">
                <textarea
                  id="hero-prompt-input"
                  rows={2}
                  value={prompt}
                  onChange={(e) => {
                    setPrompt(e.target.value);
                    if (promptError) setPromptError('');
                  }}
                  placeholder="Halvorsen Plumbing in Portland. Same-day leak repair, boiler service, upfront rates."
                  className="flex-1 w-full min-h-[104px] sm:min-h-[76px] rounded-[14px] border border-[#E3E4E7] bg-white px-4 py-3 text-[16px] leading-[1.45] text-[#17181B] placeholder:text-[#5C5F66]/70 resize-none focus:border-[#1F4BD8] focus:outline-none"
                />
                <MagneticButton type="submit" size="lg" className="w-full sm:w-auto">
                  Build site
                </MagneticButton>
              </div>
              {promptError && (
                <p role="alert" className="mt-3 text-[14px] text-[#B42318]">
                  {promptError}
                </p>
              )}
            </motion.form>
          </div>
        </section>

        {/* 3. Real Examples Showcase (6 generated business sites) */}
        <RevealSection id="examples" className="bg-[#F5F5F4] py-[72px] md:py-[128px]">
          <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
            <div className="max-w-[680px]">
              <h2 className="text-[30px] leading-[1.15] md:text-[44px] md:leading-[1.1] font-semibold tracking-[-0.02em] text-[#17181B]">
                Six local trades, built from plain sentences.
              </h2>
              <p className="mt-4 text-[17px] text-[#5C5F66]">
                Select a trade to inspect the prompt beside its finished site direction.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Example businesses"
              className="mt-8 flex flex-wrap items-center gap-2"
            >
              {SHOWCASE_EXAMPLES.map((example) => {
                const isSelected = example.id === selectedExample.id;
                return (
                  <button
                    key={example.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedExampleId(example.id)}
                    className={`min-h-[44px] px-4 rounded-full text-[15px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                      isSelected
                        ? 'bg-[#E9EEFC] text-[#1F4BD8] font-medium'
                        : 'text-[#5C5F66] hover:text-[#17181B] hover:bg-white'
                    }`}
                  >
                    {example.trade}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedExample.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={CORVANE_FADE}
                className="mt-8 grid grid-cols-1 lg:grid-cols-[1.55fr_1fr] gap-8 lg:gap-12 items-center"
              >
                <div className="rounded-[28px] overflow-hidden border border-[#E3E4E7] bg-white shadow-raised hover-lift">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-white">
                    <img
                      src={selectedExample.imageUrl}
                      alt={selectedExample.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-5">
                  <div>
                    <p className="text-[14px] text-[#5C5F66]">
                      {selectedExample.trade} · {selectedExample.town}
                    </p>
                    <h3 className="mt-1 text-[24px] font-semibold tracking-[-0.02em] text-[#17181B]">
                      {selectedExample.businessName}
                    </h3>
                  </div>

                  <div className="rounded-[20px] border border-[#E3E4E7] bg-white p-5">
                    <p className="text-[14px] font-medium text-[#5C5F66] mb-2">Prompt</p>
                    <p className="text-[16px] leading-[1.55] text-[#17181B]">
                      {selectedExample.prompt}
                    </p>
                  </div>

                  <div>
                    <ActionButton
                      variant="secondary"
                      onClick={() => {
                        setPrompt(selectedExample.prompt);
                        document.getElementById('hero-prompt-input')?.focus();
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      Use this prompt
                    </ActionButton>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </RevealSection>

        {/* 4. How It Works: Find, Build, Pitch, Get paid (4 alternating rows) */}
        <section id="how-it-works" className="bg-white py-[72px] md:py-[128px]">
          <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
            <div className="max-w-[640px]">
              <h2 className="text-[30px] leading-[1.15] md:text-[44px] md:leading-[1.1] font-semibold tracking-[-0.02em] text-[#17181B]">
                How it works
              </h2>
              <p className="mt-4 text-[17px] text-[#5C5F66]">
                Four steps inside one workspace, from spotting a shop with no website to marking a real invoice paid.
              </p>
            </div>

            <div className="mt-16 md:mt-24 flex flex-col gap-[72px] md:gap-[128px]">
              {/* Row 1: Find */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={CORVANE_SPRING}
                className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-16 items-center"
              >
                <div>
                  <p className="text-[14px] text-[#5C5F66] tabular-nums">01</p>
                  <h3 className="mt-2 text-[30px] font-semibold tracking-[-0.02em] text-[#17181B]">
                    Find
                  </h3>
                  <p className="mt-4 text-[17px] leading-[1.55] text-[#5C5F66] max-w-[42ch]">
                    Search a trade and town on the map. Filter down to businesses operating without a website so you start with owners who actually need one.
                  </p>
                </div>
                <div className="rounded-[28px] bg-[#F5F5F4] p-4 sm:p-6 hover-lift">
                  <FindScreenPreview />
                </div>
              </motion.div>

              {/* Row 2: Build */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={CORVANE_SPRING}
                className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-16 items-center"
              >
                <div className="order-2 lg:order-1 rounded-[28px] bg-[#F5F5F4] p-4 sm:p-6 hover-lift">
                  <BuildScreenPreview />
                </div>
                <div className="order-1 lg:order-2">
                  <p className="text-[14px] text-[#5C5F66] tabular-nums">02</p>
                  <h3 className="mt-2 text-[30px] font-semibold tracking-[-0.02em] text-[#17181B]">
                    Build
                  </h3>
                  <p className="mt-4 text-[17px] leading-[1.55] text-[#5C5F66] max-w-[42ch]">
                    Draft a complete page tailored to that shop. Check desktop and phone widths side by side, refine sections with plain edits, and publish a preview link.
                  </p>
                </div>
              </motion.div>

              {/* Row 3: Pitch */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={CORVANE_SPRING}
                className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-16 items-center"
              >
                <div>
                  <p className="text-[14px] text-[#5C5F66] tabular-nums">03</p>
                  <h3 className="mt-2 text-[30px] font-semibold tracking-[-0.02em] text-[#17181B]">
                    Pitch
                  </h3>
                  <p className="mt-4 text-[17px] leading-[1.55] text-[#5C5F66] max-w-[42ch]">
                    Send the draft link in a straightforward email. Keep notes tied to the business so every job moves cleanly from Drafted to Sent.
                  </p>
                </div>
                <div className="rounded-[28px] bg-[#F5F5F4] p-4 sm:p-6 hover-lift">
                  <PitchScreenPreview />
                </div>
              </motion.div>

              {/* Row 4: Get paid */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={CORVANE_SPRING}
                className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-16 items-center"
              >
                <div className="order-2 lg:order-1 rounded-[28px] bg-[#F5F5F4] p-4 sm:p-6 hover-lift">
                  <PaidScreenPreview />
                </div>
                <div className="order-1 lg:order-2">
                  <p className="text-[14px] text-[#5C5F66] tabular-nums">04</p>
                  <h3 className="mt-2 text-[30px] font-semibold tracking-[-0.02em] text-[#17181B]">
                    Get paid
                  </h3>
                  <p className="mt-4 text-[17px] leading-[1.55] text-[#5C5F66] max-w-[42ch]">
                    Create a PDF invoice linked to the same business ID. A job turns cobalt Paid only after that real invoice is marked paid in Money.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 5. Plans (Real server limits only, no prices or upgrade buttons) */}
        <RevealSection id="plans" className="bg-[#F5F5F4] py-[72px] md:py-[128px]">
          <div className="max-w-[1120px] mx-auto px-4 sm:px-6">
            <div className="max-w-[640px]">
              <h2 className="text-[30px] leading-[1.15] md:text-[44px] md:leading-[1.1] font-semibold tracking-[-0.02em] text-[#17181B]">
                Plans and daily limits
              </h2>
              <p className="mt-4 text-[17px] text-[#5C5F66]">
                Limits below match what the server enforces today. Paid upgrades are not open until billing is live.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#E3E4E7] divide-y sm:divide-y-0 sm:divide-x divide-[#E3E4E7]">
              {REAL_PLAN_SPECS.map((plan) => (
                <div key={plan.id} className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col gap-4">
                  <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[#17181B]">
                    {plan.name}
                  </h3>
                  <p className="text-[15px] text-[#5C5F66] leading-[1.5]">
                    {plan.summary}
                  </p>
                  <div className="mt-auto pt-4 space-y-2 border-t border-[#E3E4E7] text-[15px]">
                    <p className="text-[#17181B] font-medium tabular-nums">
                      {plan.dailyCredits} credits per day
                    </p>
                    {plan.bonusCredits > 0 && (
                      <p className="text-[#5C5F66] tabular-nums">
                        +{plan.bonusCredits} starter bonus credits
                      </p>
                    )}
                    <p className="text-[#5C5F66] tabular-nums">
                      {formatLeadScanCap(plan.leadsPerScan)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <p className="text-[14px] font-medium text-[#5C5F66] mb-3">
                Credit cost per action
              </p>
              <div className="flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-[#17181B]">
                {REAL_ACTION_COSTS.map((item) => (
                  <span key={item.key} className="whitespace-nowrap">
                    {item.label}{' '}
                    <span className="text-[#5C5F66] tabular-nums">· {item.credits} credits</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </RevealSection>

        {/* 6. Short FAQ + Closing Start building CTA */}
        <RevealSection id="faq" className="bg-white py-[72px] md:py-[128px]">
          <div className="max-w-[760px] mx-auto px-4 sm:px-6">
            <h2 className="text-[30px] leading-[1.15] md:text-[44px] md:leading-[1.1] font-semibold tracking-[-0.02em] text-[#17181B]">
              Questions
            </h2>

            <div className="mt-10 divide-y divide-[#E3E4E7] border-t border-b border-[#E3E4E7]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full min-h-[60px] py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-[18px] font-medium text-[#17181B]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#5C5F66] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={CORVANE_FADE}
                          className="pb-6 pr-8 text-[16px] leading-[1.6] text-[#5C5F66]"
                        >
                          {item.a}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="mt-20 md:mt-24 text-center">
              <h2 className="text-[30px] leading-[1.15] md:text-[44px] md:leading-[1.1] font-semibold tracking-[-0.02em] text-[#17181B]">
                Start with one local business.
              </h2>
              <div className="mt-8">
                <MagneticButton size="lg" onClick={() => openAuthModal('signup')}>
                  Start building
                </MagneticButton>
              </div>
            </div>
          </div>
        </RevealSection>
      </main>

      <footer className="bg-white border-t border-[#E3E4E7] py-10">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[14px] text-[#5C5F66]">
          <span className="text-[#17181B] font-semibold">Corvane</span>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#examples" className="hover:text-[#17181B] transition-colors">Examples</a>
            <a href="#how-it-works" className="hover:text-[#17181B] transition-colors">Features</a>
            <a href="#plans" className="hover:text-[#17181B] transition-colors">Plans</a>
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="hover:text-[#17181B] transition-colors cursor-pointer"
            >
              Log in
            </button>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={CORVANE_FADE}
            className="fixed inset-0 z-[100] bg-[#17181B]/40 flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsModalOpen(false);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="auth-modal-title"
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={CORVANE_SPRING}
              className="relative w-full max-w-[440px] rounded-[20px] bg-white border border-[#E3E4E7] shadow-raised p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close sign in dialog"
                className="absolute top-4 right-4 min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-[#5C5F66] hover:text-[#17181B] hover:bg-[#F5F5F4] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <h2
                id="auth-modal-title"
                className="text-[24px] font-semibold tracking-[-0.02em] text-[#17181B] pr-10"
              >
                {modalTab === 'login' ? 'Log in to Corvane' : 'Create your account'}
              </h2>
              <p className="mt-1 text-[15px] text-[#5C5F66]">
                {prompt.trim()
                  ? 'Your business description will be ready once you enter.'
                  : modalTab === 'login'
                  ? 'Open your jobs, leads, and invoices.'
                  : 'Starts on Free with 40 bonus credits.'}
              </p>

              <div
                className="mt-6 grid grid-cols-2 rounded-full bg-[#F5F5F4] p-1"
                role="tablist"
                aria-label="Account action"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={modalTab === 'login'}
                  onClick={() => {
                    setModalTab('login');
                    setLoginError('');
                  }}
                  className={`min-h-[40px] rounded-full text-[14px] font-medium cursor-pointer transition-colors ${
                    modalTab === 'login' ? 'bg-white text-[#17181B]' : 'text-[#5C5F66]'
                  }`}
                >
                  Log in
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={modalTab === 'signup'}
                  onClick={() => {
                    setModalTab('signup');
                    setLoginError('');
                  }}
                  className={`min-h-[40px] rounded-full text-[14px] font-medium cursor-pointer transition-colors ${
                    modalTab === 'signup' ? 'bg-white text-[#17181B]' : 'text-[#5C5F66]'
                  }`}
                >
                  Sign up
                </button>
              </div>

              {loginError && (
                <div className="mt-4">
                  <ErrorNotice message={loginError} onDismiss={() => setLoginError('')} />
                </div>
              )}

              <button
                type="button"
                onClick={handleGoogleClick}
                disabled={isGoogleSubmitting}
                className="mt-5 w-full min-h-[44px] rounded-full border border-[#E3E4E7] bg-white hover:bg-[#F5F5F4] text-[15px] font-medium text-[#17181B] flex items-center justify-center gap-2.5 cursor-pointer transition-colors disabled:opacity-50"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
                </svg>
                {isGoogleSubmitting ? 'Opening Google...' : 'Continue with Google'}
              </button>

              <div className="my-5 flex items-center gap-3 text-[13px] text-[#5C5F66]">
                <span className="h-px flex-1 bg-[#E3E4E7]" />
                <span>or with email</span>
                <span className="h-px flex-1 bg-[#E3E4E7]" />
              </div>

              <form onSubmit={handleModalSubmit} className="space-y-4">
                {modalTab === 'signup' && (
                  <div>
                    <label htmlFor="auth-username" className="block text-[14px] font-medium text-[#17181B] mb-1.5">
                      Username
                    </label>
                    <input
                      id="auth-username"
                      type="text"
                      required
                      value={loginUsername}
                      onChange={(e) => setLoginUsername(e.target.value)}
                      className="w-full min-h-[44px] rounded-[14px] border border-[#E3E4E7] bg-white px-4 text-[16px] text-[#17181B] focus:border-[#1F4BD8] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="auth-email" className="block text-[14px] font-medium text-[#17181B] mb-1.5">
                    Email
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full min-h-[44px] rounded-[14px] border border-[#E3E4E7] bg-white px-4 text-[16px] text-[#17181B] focus:border-[#1F4BD8] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="auth-password" className="block text-[14px] font-medium text-[#17181B] mb-1.5">
                    Password
                  </label>
                  <input
                    id="auth-password"
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full min-h-[44px] rounded-[14px] border border-[#E3E4E7] bg-white px-4 text-[16px] text-[#17181B] focus:border-[#1F4BD8] focus:outline-none"
                  />
                </div>

                <ActionButton
                  type="submit"
                  variant="primary"
                  disabled={isSubmitting}
                  className="w-full mt-2"
                >
                  {isSubmitting
                    ? 'Working...'
                    : modalTab === 'login'
                    ? 'Log in'
                    : 'Create account'}
                </ActionButton>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
