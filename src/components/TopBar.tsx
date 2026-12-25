import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CORVANE_SPRING } from './ui/MotionPrimitives';
import type { SidebarTab } from './Sidebar';

export type AppNavTab = 'jobs' | 'leads' | 'finance' | 'university' | 'settings';

export function mapSidebarTabToNav(tab: SidebarTab): AppNavTab {
  if (tab === 'dashboard' || tab === 'builder') return 'jobs';
  return tab;
}

const NAV_ITEMS: Array<{ id: AppNavTab; label: string; target: SidebarTab }> = [
  { id: 'jobs', label: 'Jobs', target: 'dashboard' },
  { id: 'leads', label: 'Find', target: 'leads' },
  { id: 'finance', label: 'Money', target: 'finance' },
  { id: 'university', label: 'Guides', target: 'university' },
  { id: 'settings', label: 'Settings', target: 'settings' },
];

interface TopBarProps {
  activeTab: SidebarTab;
  onTabChange: (tab: SidebarTab) => void;
  userEmail: string;
  onLogout: () => void;
}

export default function TopBar({ activeTab, onTabChange, userEmail, onLogout }: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const current = mapSidebarTabToNav(activeTab);

  const handleSelect = (target: SidebarTab) => {
    onTabChange(target);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-[#E3E4E7] shrink-0">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleSelect('dashboard')}
          className="text-[18px] font-semibold tracking-[-0.02em] text-[#17181B] whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] inline-flex items-center"
        >
          Corvane
        </button>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = current === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.target)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative min-h-[44px] px-4 rounded-full text-[15px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#E9EEFC] text-[#1F4BD8] font-medium'
                    : 'text-[#5C5F66] hover:text-[#17181B] hover:bg-[#F5F5F4]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-4 shrink-0">
          <span
            title={userEmail}
            className="text-[14px] text-[#5C5F66] max-w-[180px] truncate"
          >
            {userEmail || 'Account'}
          </span>
          <button
            type="button"
            onClick={onLogout}
            className="min-h-[44px] px-3 rounded-full text-[14px] font-medium text-[#5C5F66] hover:text-[#17181B] hover:bg-[#F5F5F4] transition-colors cursor-pointer whitespace-nowrap"
          >
            Log out
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="md:hidden min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#17181B] hover:bg-[#F5F5F4] transition-colors cursor-pointer"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={CORVANE_SPRING}
            className="md:hidden bg-white border-t border-[#E3E4E7] px-4 py-3"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = current === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.target)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[44px] px-4 rounded-full text-left text-[16px] cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-[#E9EEFC] text-[#1F4BD8] font-medium'
                        : 'text-[#17181B] hover:bg-[#F5F5F4]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="mt-2 pt-2 border-t border-[#E3E4E7] flex items-center justify-between gap-3 px-2">
                <span className="text-[14px] text-[#5C5F66] truncate">{userEmail}</span>
                <button
                  type="button"
                  onClick={onLogout}
                  className="min-h-[44px] px-4 rounded-full text-[14px] font-medium text-[#17181B] hover:bg-[#F5F5F4] cursor-pointer whitespace-nowrap"
                >
                  Log out
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
