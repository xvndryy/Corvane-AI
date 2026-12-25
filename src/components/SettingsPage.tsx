import React, { useState, useEffect, useRef } from "react";
import { 
  User, 
  CreditCard, 
  Shield, 
  AlertCircle, 
  Check, 
  Lock, 
  Laptop, 
  Smartphone, 
  Mail, 
  Download, 
  Trash2,
  CheckCircle2,
  ShieldAlert,
  Building2,
  Wallet
} from "lucide-react";
import { triggerToast } from "./GlobalToast";

export type SettingsSubTab = 'account' | 'billing' | 'security';

interface SettingsPageProps {
  plan: 'free' | 'starter' | 'pro' | 'agency';
  setPlan: (p: 'free' | 'starter' | 'pro' | 'agency') => void;
  receivingMethod: { type: 'bank' | 'paypal'; details: string };
  setReceivingMethod: (m: { type: 'bank' | 'paypal'; details: string }) => void;
  activeSubTab?: SettingsSubTab;
  onSubTabChange?: (tab: SettingsSubTab) => void;
  userEmail?: string;
  usesUsedToday?: number;
  maxUses?: number;
}

export default function SettingsPage({ 
  plan, 
  setPlan, 
  receivingMethod,
  setReceivingMethod,
  activeSubTab = 'account',
  onSubTabChange,
  userEmail = "alex@corvane.co",
  usesUsedToday = 0,
  maxUses = 50
}: SettingsPageProps) {
  // Purge any dark class or dark mode setting
  useEffect(() => {
    document.documentElement.classList.remove("dark");
    localStorage.removeItem("corvane_dark_mode");
  }, []);

  // Sub-tab navigation state
  const [currentSubTab, setCurrentSubTab] = useState<SettingsSubTab>(
    activeSubTab === ('appearance' as any) ? 'account' : activeSubTab
  );

  useEffect(() => {
    if (activeSubTab === ('appearance' as any)) {
      setCurrentSubTab('account');
    } else {
      setCurrentSubTab(activeSubTab);
    }
  }, [activeSubTab]);

  const handleTabClick = (tab: SettingsSubTab) => {
    setCurrentSubTab(tab);
    if (onSubTabChange) onSubTabChange(tab);
  };

  // Account Profile States
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState(userEmail);

  useEffect(() => {
    if (userEmail) setProfileEmail(userEmail);
  }, [userEmail]);

  // Avatar file upload state
  const [avatarUrl, setAvatarUrl] = useState<string | null>(() => {
    return localStorage.getItem("siteai_user_avatar") || null;
  });
  const avatarFileInputRef = useRef<HTMLInputElement>(null);

  // Name Change Modal
  const [showNameModal, setShowNameModal] = useState(false);
  const [newNameInput, setNewNameInput] = useState("");
  const [namePasswordConfirm, setNamePasswordConfirm] = useState("");
  const [nameModalError, setNameModalError] = useState<string | null>(null);
  const [isSubmittingName, setIsSubmittingName] = useState(false);

  // Email Change Modal
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [newEmailInput, setNewEmailInput] = useState("");
  const [emailPasswordConfirm, setEmailPasswordConfirm] = useState("");
  const [emailModalError, setEmailModalError] = useState<string | null>(null);
  const [isSubmittingEmail, setIsSubmittingEmail] = useState(false);

  // Receiving Method Form States (no fake defaults)
  const [receivingType, setReceivingType] = useState<'bank' | 'paypal'>(receivingMethod.type || 'bank');
  const [bankName, setBankName] = useState(() => {
    const m = receivingMethod.details?.match(/Bank:\s*([^•]+)/);
    return m ? m[1].trim() : "";
  });
  const [accountNumber, setAccountNumber] = useState(() => {
    const m = receivingMethod.details?.match(/ACCT:\s*([^•]+)/);
    return m ? m[1].trim() : "";
  });
  const [routingNumber, setRoutingNumber] = useState(() => {
    const m = receivingMethod.details?.match(/Routing:\s*(.+)$/);
    return m ? m[1].trim() : "";
  });
  const [paypalEmail, setPaypalEmail] = useState(() => {
    const m = receivingMethod.details?.match(/PayPal:\s*(.+)$/);
    return m ? m[1].trim() : "";
  });

  // Plan Downgrade Modal State
  const [pendingPlan, setPendingPlan] = useState<'free' | 'starter' | 'pro' | 'agency' | null>(null);

  // Security Form
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  // Active Sessions
  const [activeSessions, setActiveSessions] = useState([
    { id: "s-1", device: "Current Browser Session", location: "This device", active: "Active now", current: true }
  ]);

  // Account Deletion Modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteEmailConfirm, setDeleteEmailConfirm] = useState("");
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  // Handle Avatar Selection
  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        triggerToast("Image file size must be less than 5MB.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        setAvatarUrl(dataUrl);
        localStorage.setItem("siteai_user_avatar", dataUrl);
        
        // Save to backend
        fetch("/api/user/profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ avatarUrl: dataUrl })
        }).catch(() => {});

        triggerToast("Avatar updated successfully");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveAvatar = () => {
    setAvatarUrl(null);
    localStorage.removeItem("siteai_user_avatar");
    fetch("/api/user/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ avatarUrl: null })
    }).catch(() => {});
    triggerToast("Avatar removed");
  };

  // Plan level hierarchy for upgrade vs downgrade detection
  const planLevels = { free: 1, starter: 2, pro: 3, agency: 4 };

  const handlePlanSelect = (targetPlan: 'free' | 'starter' | 'pro' | 'agency') => {
    if (targetPlan === plan) return;

    if (planLevels[targetPlan] > planLevels[plan]) {
      // Immediate Upgrade - server response triggers authoritative single toast in App.tsx
      setPlan(targetPlan);
    } else {
      // Downgrade requires confirmation
      setPendingPlan(targetPlan);
    }
  };

  const confirmPlanDowngrade = () => {
    if (pendingPlan) {
      setPlan(pendingPlan);
      setPendingPlan(null);
    }
  };

  // Handle Receiving Method Submit
  const handleSaveReceivingMethod = (e: React.FormEvent) => {
    e.preventDefault();
    let details = "";
    if (receivingType === 'bank') {
      details = `Bank: ${bankName} • ACCT: ${accountNumber} • Routing: ${routingNumber}`;
    } else {
      details = `PayPal: ${paypalEmail}`;
    }
    setReceivingMethod({ type: receivingType, details });
    triggerToast("Payment receiving method updated");
  };

  // Handle Password Change
  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters.");
      return;
    }

    setIsChangingPassword(true);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword })
      });
      const data = await res.json();
      if (!res.ok) {
        setPasswordError(data.error || "Failed to update password.");
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      triggerToast("Password updated successfully");
    } catch (err) {
      setPasswordError("Server connection error during password update.");
    } finally {
      setIsChangingPassword(false);
    }
  };

  // Handle Logout All Devices
  const handleLogoutAllDevices = async () => {
    try {
      await fetch("/api/auth/logout-all", { method: "POST" });
    } catch (e) {}
    localStorage.removeItem("corvane_auth_token");
    triggerToast("Logged out from all devices");
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  // Handle Account Deletion
  const handleDeleteAccountSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setDeleteError(null);

    if (deleteEmailConfirm.trim().toLowerCase() !== profileEmail.trim().toLowerCase()) {
      setDeleteError("Confirmation email does not match your profile email.");
      return;
    }

    setIsDeletingAccount(true);
    try {
      const res = await fetch("/api/user/delete-account", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: profileEmail })
      });
      const data = await res.json();
      if (!res.ok) {
        setDeleteError(data.error || "Failed to execute account deletion.");
        return;
      }
      localStorage.clear();
      triggerToast("Account permanently deleted.");
      setTimeout(() => {
        window.location.reload();
      }, 1200);
    } catch (err) {
      setDeleteError("Server error while executing account deletion.");
    } finally {
      setIsDeletingAccount(false);
    }
  };

  return (
    <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 py-6 md:py-10 space-y-8 font-sans selection:bg-[#E9EEFC] selection:text-[#1F4BD8]">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E3E4E7]">
        <div>
          <h1 className="text-[30px] md:text-[44px] leading-[1.1] font-semibold text-[#17181B] tracking-[-0.02em]">
            Settings
          </h1>
          <p className="text-[16px] text-[#5C5F66] mt-2">
            Manage your account, daily credit limits, and security settings.
          </p>
        </div>

        {/* Sub-tab Selector */}
        <div className="flex items-center gap-1 self-start sm:self-auto" role="tablist" aria-label="Settings sections">
          {[
            { id: 'account' as SettingsSubTab, label: 'Account', icon: User },
            { id: 'billing' as SettingsSubTab, label: 'Plan & limits', icon: CreditCard },
            { id: 'security' as SettingsSubTab, label: 'Security', icon: Shield },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = currentSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabClick(tab.id)}
                className={`flex items-center gap-1.5 min-h-[44px] px-4 rounded-full text-[15px] whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#E9EEFC] text-[#1F4BD8] font-medium"
                    : "text-[#5C5F66] hover:text-[#17181B] hover:bg-[#F5F5F4]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: ACCOUNT */}
      {/* ========================================================================= */}
      {currentSubTab === 'account' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          
          {/* Avatar Section */}
          <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="relative group">
                {avatarUrl ? (
                  <img 
                    src={avatarUrl} 
                    alt="User Avatar" 
                    className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-[#1F4BD8] text-white font-display font-extrabold text-xl flex items-center justify-center border-2 border-white shadow-md">
                    {profileName.split(' ').map(n => n[0]).join('').toUpperCase() || 'AV'}
                  </div>
                )}
              </div>

              <div>
                <h3 className="font-display font-extrabold text-base text-[#17181B]">Profile Photo</h3>
                <p className="text-xs text-[#5C5F66] font-medium mt-0.5">
                  Upload a PNG, JPG, or WEBP image (max 5MB).
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input 
                type="file" 
                ref={avatarFileInputRef} 
                onChange={handleAvatarFileChange} 
                accept="image/*" 
                className="hidden" 
              />
              <button
                type="button"
                onClick={() => avatarFileInputRef.current?.click()}
                className="bg-[#1F4BD8] hover:bg-[#1A3FB8] text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm cursor-pointer transition-all active:scale-95"
              >
                Upload Avatar
              </button>
              {avatarUrl && (
                <button
                  type="button"
                  onClick={handleRemoveAvatar}
                  className="bg-[#F5F5F4] hover:bg-slate-200 text-[#5C5F66] font-bold text-xs px-3.5 py-2.5 rounded-xl transition-all cursor-pointer"
                >
                  Remove
                </button>
              )}
            </div>
          </div>

          {/* Profile Read-Only Information & Change Actions */}
          <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-xs space-y-6">
            <h2 className="font-display font-extrabold text-lg text-[#17181B]">
              Personal Information
            </h2>

            <div className="divide-y divide-slate-100">
              
              {/* Name Row */}
              <div className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Full Name</span>
                  <span className="text-sm font-bold text-[#17181B] mt-0.5 block">{profileName}</span>
                </div>
                <button
                  onClick={() => {
                    setNewNameInput(profileName);
                    setNamePasswordConfirm("");
                    setNameModalError(null);
                    setShowNameModal(true);
                  }}
                  className="px-4 py-2 bg-[#F5F5F4] hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
                >
                  Change Name
                </button>
              </div>

              {/* Email Row */}
              <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Account Email</span>
                  <span className="text-sm font-bold text-[#17181B] mt-0.5 block">{profileEmail}</span>
                </div>
                <button
                  onClick={() => {
                    setNewEmailInput(profileEmail);
                    setEmailPasswordConfirm("");
                    setEmailModalError(null);
                    setShowEmailModal(true);
                  }}
                  className="px-4 py-2 bg-[#F5F5F4] hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer"
                >
                  Change Email
                </button>
              </div>

            </div>
          </div>

          {/* CHANGE NAME MODAL */}
          {showNameModal && (
            <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-[99999] flex items-center justify-center p-4">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const trimmed = newNameInput.trim();
                  if (!trimmed || trimmed.length < 2) {
                    setNameModalError("Please enter a valid full name.");
                    return;
                  }
                  if (!namePasswordConfirm) {
                    setNameModalError("Current password is required to change profile name.");
                    return;
                  }
                  setIsSubmittingName(true);
                  setNameModalError(null);
                  try {
                    const res = await fetch("/api/user/profile", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ username: trimmed, currentPassword: namePasswordConfirm })
                    });
                    const data = await res.json();
                    if (!res.ok) {
                      setNameModalError(data.error || "Failed to update profile name.");
                      return;
                    }
                    setProfileName(trimmed);
                    setShowNameModal(false);
                    triggerToast("Full name updated successfully");
                  } catch (err) {
                    setNameModalError("Server connection error.");
                  } finally {
                    setIsSubmittingName(false);
                  }
                }}
                className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-2xl max-w-sm w-full space-y-4 animate-in zoom-in-95 duration-150"
              >
                <div>
                  <h3 className="font-display font-extrabold text-[#17181B] text-base">Confirm Name Change</h3>
                  <p className="text-xs text-[#5C5F66] font-medium mt-1">
                    Enter your new full name and verify your current password to authorize this update.
                  </p>
                </div>

                {nameModalError && (
                  <div className="bg-[#F5F5F4] border border-[#B42318]/30 text-[#B42318] text-xs p-3 rounded-xl font-medium">
                    {nameModalError}
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">New Full Name</label>
                  <input
                    type="text"
                    required
                    value={newNameInput}
                    onChange={(e) => setNewNameInput(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#17181B] focus:outline-none focus:border-[#1F4BD8]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Current Password</label>
                  <input
                    type="password"
                    required
                    value={namePasswordConfirm}
                    onChange={(e) => setNamePasswordConfirm(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#17181B] focus:outline-none focus:border-[#1F4BD8] font-mono"
                  />
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowNameModal(false)}
                    className="px-4 py-2 bg-[#F5F5F4] hover:bg-slate-200 text-[#5C5F66] font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingName}
                    className="px-4 py-2 bg-[#1F4BD8] text-white font-bold text-xs rounded-xl cursor-pointer disabled:opacity-50"
                  >
                    {isSubmittingName ? "Updating..." : "Save Name"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* CHANGE EMAIL MODAL */}
          {showEmailModal && (
            <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-[99999] flex items-center justify-center p-4">
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const trimmedEmail = newEmailInput.trim().toLowerCase();
                  if (!trimmedEmail || !trimmedEmail.includes("@")) {
                    setEmailModalError("Please enter a valid email address.");
                    return;
                  }
                  if (!emailPasswordConfirm) {
                    setEmailModalError("Current password is required to change account email.");
                    return;
                  }
                  setIsSubmittingEmail(true);
                  setEmailModalError(null);
                  try {
                    const res = await fetch("/api/user/profile", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ email: trimmedEmail, currentPassword: emailPasswordConfirm })
                    });
                    const data = await res.json();
                    if (!res.ok) {
                      setEmailModalError(data.error || "Failed to update email address.");
                      return;
                    }
                    setProfileEmail(trimmedEmail);
                    setShowEmailModal(false);
                    triggerToast("Account email updated successfully");
                  } catch (err) {
                    setEmailModalError("Server connection error.");
                  } finally {
                    setIsSubmittingEmail(false);
                  }
                }}
                className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-2xl max-w-sm w-full space-y-4 animate-in zoom-in-95 duration-150"
              >
                <div>
                  <h3 className="font-display font-extrabold text-[#17181B] text-base">Confirm Email Update</h3>
                  <p className="text-xs text-[#5C5F66] font-medium mt-1">
                    Enter your new email address and verify your current password to authorize this change.
                  </p>
                </div>

                {emailModalError && (
                  <div className="bg-[#F5F5F4] border border-[#B42318]/30 text-[#B42318] text-xs p-3 rounded-xl font-medium">
                    {emailModalError}
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">New Email Address</label>
                  <input
                    type="email"
                    required
                    value={newEmailInput}
                    onChange={(e) => setNewEmailInput(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#17181B] focus:outline-none focus:border-[#1F4BD8]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Current Password</label>
                  <input
                    type="password"
                    required
                    value={emailPasswordConfirm}
                    onChange={(e) => setEmailPasswordConfirm(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#17181B] focus:outline-none focus:border-[#1F4BD8] font-mono"
                  />
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowEmailModal(false)}
                    className="px-4 py-2 bg-[#F5F5F4] hover:bg-slate-200 text-[#5C5F66] font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmittingEmail}
                    className="px-4 py-2 bg-[#1F4BD8] text-white font-bold text-xs rounded-xl cursor-pointer disabled:opacity-50"
                  >
                    {isSubmittingEmail ? "Updating..." : "Save Email"}
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: BILLING & PLAN MANAGEMENT */}
      {/* ========================================================================= */}
      {currentSubTab === 'billing' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          
          {/* Payment Method for Receiving Money from Clients */}
          <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-xs space-y-6">
            <div>
              <h2 className="font-display font-extrabold text-lg text-[#17181B]">
                Client Payment Receiving Method
              </h2>
              <p className="text-xs text-[#5C5F66] font-medium mt-0.5">
                Configure your Bank Account or PayPal address to receive client invoice payouts.
              </p>
            </div>

            <form onSubmit={handleSaveReceivingMethod} className="space-y-5 max-w-xl">
              
              {/* Selector Tabs: Bank vs PayPal */}
              <div className="grid grid-cols-2 gap-3 p-1 bg-[#F5F5F4] rounded-2xl border border-[#E3E4E7]">
                <button
                  type="button"
                  onClick={() => setReceivingType('bank')}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                    receivingType === 'bank' 
                      ? "bg-white text-[#17181B] shadow-xs" 
                      : "text-[#5C5F66] hover:text-[#17181B]"
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  <span>Bank Account</span>
                </button>

                <button
                  type="button"
                  onClick={() => setReceivingType('paypal')}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                    receivingType === 'paypal' 
                      ? "bg-white text-[#17181B] shadow-xs" 
                      : "text-[#5C5F66] hover:text-[#17181B]"
                  }`}
                >
                  <Wallet className="w-4 h-4" />
                  <span>PayPal</span>
                </button>
              </div>

              {/* Form Fields for Bank */}
              {receivingType === 'bank' ? (
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Bank Name</label>
                    <input
                      type="text"
                      required
                      value={bankName}
                      onChange={(e) => setBankName(e.target.value)}
                      className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#17181B] focus:outline-none focus:border-[#1F4BD8]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Account Number</label>
                      <input
                        type="text"
                        required
                        value={accountNumber}
                        onChange={(e) => setAccountNumber(e.target.value)}
                        className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#17181B] focus:outline-none focus:border-[#1F4BD8] font-mono"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Routing Number</label>
                      <input
                        type="text"
                        required
                        value={routingNumber}
                        onChange={(e) => setRoutingNumber(e.target.value)}
                        className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#17181B] focus:outline-none focus:border-[#1F4BD8] font-mono"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                /* Form Fields for PayPal */
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">PayPal Email Address</label>
                  <input
                    type="email"
                    required
                    value={paypalEmail}
                    onChange={(e) => setPaypalEmail(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#17181B] focus:outline-none focus:border-[#1F4BD8]"
                  />
                </div>
              )}

              <button
                type="submit"
                className="bg-[#1F4BD8] hover:bg-[#1A3FB8] text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer"
              >
                Save Receiving Method
              </button>
            </form>
          </div>

          {/* Plan Management Section */}
          <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E3E4E7]">
              <div>
                <span className="text-[10px] font-bold text-[#1F4BD8] uppercase tracking-widest block">ACTIVE SUBSCRIPTION</span>
                <h2 className="font-display font-extrabold text-xl text-[#17181B] mt-0.5">
                  Current Plan: {plan.toUpperCase()}
                </h2>
                <p className="text-xs text-[#5C5F66] font-medium mt-0.5">
                  Usage status today: {usesUsedToday}/{maxUses} generations used.
                </p>
              </div>

              <div className="bg-[#E9EEFC] border border-[#E3E4E7] px-4 py-2 rounded-2xl flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-[#1F4BD8]">
                  {maxUses - usesUsedToday} Credits Remaining Today
                </span>
              </div>
            </div>

            {/* Plan Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { 
                  id: 'free' as const, 
                  name: 'Free Tier', 
                  price: '$0', 
                  period: '/mo', 
                  credits: '10 credits/day', 
                  features: ['Basic Web Builder Access', '10 Daily AI Credits', '1 Active Site (Draft Only)', '10 Lead Finder Searches/mo', 'AI Pitch Generator Preview'] 
                },
                { 
                  id: 'starter' as const, 
                  name: 'Starter', 
                  price: '$19', 
                  period: '/mo', 
                  credits: '50 credits/day', 
                  features: ['Standard Web Builder', '50 Daily AI Credits', '3 Active Sites', '50 Lead Finder Searches/mo', 'AI Pitch Generator & University (Basic)'] 
                },
                { 
                  id: 'pro' as const, 
                  name: 'Pro Plan', 
                  price: '$39', 
                  period: '/mo', 
                  credits: '200 credits/day', 
                  popular: true,
                  features: ['Full Web Builder & Lead Finder', '200 Daily AI Credits', '10 Active Sites', '200 Lead Finder Searches/mo', 'Finance Hub (PDF + Tracking)', 'Full Corvane University Access'] 
                },
                { 
                  id: 'agency' as const, 
                  name: 'Agency', 
                  price: '$79', 
                  period: '/mo', 
                  credits: '600 credits/day', 
                  features: ['Whitelabel Client Portals', '600 Daily AI Credits', 'Unlimited Active Sites', '600 Lead Finder Searches/mo', 'Custom Domain Connecting', 'Enterprise SOPs & Contracts'] 
                },
              ].map((pCard) => {
                const isCurrent = plan === pCard.id;
                const isHigher = planLevels[pCard.id] > planLevels[plan];

                return (
                  <div 
                    key={pCard.id}
                    className={`rounded-2xl p-5 border transition-all flex flex-col justify-between relative ${
                      isCurrent 
                        ? "bg-white border-2 border-[#1F4BD8] text-[#17181B] shadow-md ring-2 ring-[#1F4BD8]/25" 
                        : "bg-[#F5F5F4] border-[#E3E4E7] text-[#17181B] hover:border-slate-300"
                    }`}
                  >
                    {pCard.popular && !isCurrent && (
                      <span className="absolute -top-2.5 right-4 bg-[#1F4BD8] text-white text-[9px] font-extrabold uppercase px-2.5 py-0.5 rounded-full shadow-xs">
                        Most Popular
                      </span>
                    )}

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-display font-extrabold text-base">{pCard.name}</span>
                        {isCurrent && (
                          <span className="text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-200">
                            Current
                          </span>
                        )}
                      </div>

                      <div>
                        <span className="font-display font-black text-2xl">{pCard.price}</span>
                        <span className="text-xs opacity-70">{pCard.period}</span>
                      </div>

                      <div className="text-xs font-bold opacity-90 pb-2 border-b border-[#E3E4E7]">
                        {pCard.credits}
                      </div>

                      <ul className="space-y-1.5 text-[11px] font-medium opacity-80">
                        {pCard.features.map((feat, idx) => (
                          <li key={idx} className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 shrink-0 text-[#1F4BD8]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 mt-auto">
                      {isCurrent ? (
                        <div className="w-full py-2 bg-[#E9EEFC] text-[#1F4BD8] font-bold text-xs rounded-xl text-center">
                          Current Plan
                        </div>
                      ) : (
                        <div className="w-full py-2 bg-[#F5F5F4] text-[#5C5F66] font-medium text-[11px] rounded-xl text-center">
                          Upgrades are not available yet.
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-[#5C5F66] font-medium">
              Upgrades are not available yet. Plan changes will open once live payments are connected.
            </p>
          </div>

          {/* DOWNGRADE CONFIRMATION MODAL */}
          {pendingPlan && (
            <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-[99999] flex items-center justify-center p-4">
              <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-2xl max-w-md w-full space-y-4 animate-in zoom-in-95 duration-150">
                <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                  <AlertCircle className="w-5 h-5" />
                </div>

                <div>
                  <h3 className="font-display font-extrabold text-[#17181B] text-base">
                    Confirm Plan Downgrade to {pendingPlan.toUpperCase()}
                  </h3>
                  <p className="text-xs text-[#5C5F66] font-medium mt-1 leading-relaxed">
                    Downgrading your subscription will change your daily generation limit and feature availability:
                  </p>
                </div>

                 <div className="bg-amber-50/60 border border-amber-200/80 rounded-2xl p-3.5 text-xs text-amber-900 space-y-1.5 font-medium">
                  <div className="flex items-center gap-2 font-bold">
                    <span>• Daily Generation Limit:</span>
                    <span>{pendingPlan === 'free' ? '10' : pendingPlan === 'starter' ? '50' : pendingPlan === 'pro' ? '200' : '600'} uses/day</span>
                  </div>
                  {(pendingPlan === 'free' || pendingPlan === 'starter') && (
                    <div className="text-[11px] text-amber-800">
                      • Access to <strong>Corvane University</strong> full guides will be locked until you re-upgrade to Pro Plan.
                    </div>
                  )}
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    onClick={() => setPendingPlan(null)}
                    className="px-4 py-2 bg-[#F5F5F4] hover:bg-slate-200 text-[#5C5F66] font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Keep Current Plan
                  </button>
                  <button
                    onClick={confirmPlanDowngrade}
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Confirm Downgrade
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Invoice / Payment History */}
          <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-xs space-y-4">
            <div>
              <h2 className="font-display font-extrabold text-lg text-[#17181B]">
                Billing Receipts & Invoice History
              </h2>
              <p className="text-xs text-[#5C5F66] font-medium mt-0.5">
                Download past subscription invoices and payment records.
              </p>
            </div>

            <div className="border border-[#E3E4E7] rounded-2xl p-6 text-center text-xs text-[#5C5F66]">
              No billing receipts yet. Upgrades are not available yet.
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: SECURITY */}
      {/* ========================================================================= */}
      {currentSubTab === 'security' && (
        <div className="space-y-8 animate-in fade-in duration-200">
          
          {/* Update Password Form */}
          <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-xs space-y-6 max-w-2xl">
            <div>
              <h2 className="font-display font-extrabold text-lg text-[#17181B]">
                Update Account Password
              </h2>
              <p className="text-xs text-[#5C5F66] font-medium mt-0.5">
                Ensure your account is using a long, random password.
              </p>
            </div>

            {passwordError && (
              <div className="bg-[#F5F5F4] border border-[#B42318]/30 text-[#B42318] text-xs p-3 rounded-xl font-medium">
                {passwordError}
              </div>
            )}

            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Current Password</label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#17181B] focus:outline-none focus:border-[#1F4BD8] font-mono"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">New Password</label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#17181B] focus:outline-none focus:border-[#1F4BD8] font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#17181B] focus:outline-none focus:border-[#1F4BD8] font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isChangingPassword}
                className="bg-[#1F4BD8] hover:bg-[#1A3FB8] text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer disabled:opacity-50"
              >
                {isChangingPassword ? "Updating Password..." : "Update Password"}
              </button>
            </form>
          </div>

          {/* Active Logged-In Sessions */}
          <div className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E3E4E7]">
              <div>
                <h3 className="font-display font-extrabold text-base text-[#17181B]">Active Sessions</h3>
                <p className="text-xs text-[#5C5F66] font-medium mt-0.5">
                  Devices currently authenticated with your Corvane user account.
                </p>
              </div>

              <button
                onClick={handleLogoutAllDevices}
                className="px-4 py-2 bg-[#F5F5F4] hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all cursor-pointer self-start sm:self-auto"
              >
                Logout from All Devices
              </button>
            </div>

            <div className="space-y-3">
              {activeSessions.map((session) => (
                <div key={session.id} className="p-4 bg-[#F5F5F4] border border-[#E3E4E7] rounded-2xl flex items-center justify-between text-xs font-semibold">
                  <div className="flex items-center gap-3">
                    <Laptop className="w-4 h-4 text-slate-400" />
                    <div>
                      <span className="text-[#17181B] font-bold block">{session.device}</span>
                      <span className="text-[10px] text-slate-400 font-medium">{session.location} • {session.active}</span>
                    </div>
                  </div>
                  {session.current ? (
                    <span className="bg-emerald-50 text-emerald-600 text-[9px] font-bold px-2.5 py-1 rounded-full border border-emerald-200 uppercase">
                      This Device
                    </span>
                  ) : (
                    <button 
                      onClick={() => {
                        setActiveSessions(activeSessions.filter(s => s.id !== session.id));
                        triggerToast("Session revoked");
                      }}
                      className="text-[10px] text-[#B42318] hover:underline font-bold"
                    >
                      Revoke
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* DANGER ZONE: ACCOUNT DELETION */}
          <div className="bg-[#F5F5F4] border border-[#B42318]/30 rounded-3xl p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-3 text-[#B42318]">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              <h3 className="font-display font-extrabold text-base">Danger Zone: Permanent Account Deletion</h3>
            </div>

            <p className="text-xs text-rose-900/80 font-medium leading-relaxed">
              Permanently delete your user account, all your projects, and take down ALL of your published websites — regardless of whether they are on a Corvane subdomain or a connected custom domain. Account deletion is final and permanent.
            </p>

            <button
              onClick={() => {
                setDeleteEmailConfirm("");
                setDeleteError(null);
                setShowDeleteModal(true);
              }}
              className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl transition-all shadow-sm cursor-pointer"
            >
              Delete Account & Workspaces
            </button>
          </div>

          {/* ACCOUNT DELETION CONFIRMATION MODAL */}
          {showDeleteModal && (
            <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-[99999] flex items-center justify-center p-4">
              <form
                onSubmit={handleDeleteAccountSubmit}
                className="bg-white border border-[#E3E4E7] rounded-3xl p-6 shadow-2xl max-w-md w-full space-y-4 animate-in zoom-in-95 duration-150"
              >
                <div className="w-12 h-12 rounded-full bg-[#F5F5F4] border border-[#B42318]/30 flex items-center justify-center text-[#B42318]">
                  <Trash2 className="w-6 h-6" />
                </div>

                <div>
                  <h3 className="font-display font-extrabold text-[#B42318] text-base">
                    Permanently Delete Account & All Projects?
                  </h3>
                  <p className="text-xs text-[#5C5F66] font-medium mt-1 leading-relaxed">
                    This operation is <strong>final and irreversible</strong>. Confirming will permanently delete your user profile, all saved projects, and instantly <strong>take down all of your published websites</strong>.
                  </p>
                </div>

                {deleteError && (
                  <div className="bg-[#F5F5F4] border border-[#B42318]/30 text-[#B42318] text-xs p-3 rounded-xl font-medium">
                    {deleteError}
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">
                    Type your account email ({profileEmail}) to confirm
                  </label>
                  <input
                    type="email"
                    required
                    value={deleteEmailConfirm}
                    onChange={(e) => setDeleteEmailConfirm(e.target.value)}
                    className="w-full bg-[#F5F5F4] border border-[#E3E4E7] rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#17181B] focus:outline-none focus:border-rose-600"
                  />
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setShowDeleteModal(false)}
                    className="px-4 py-2 bg-[#F5F5F4] hover:bg-slate-200 text-[#5C5F66] font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Abort / Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isDeletingAccount || deleteEmailConfirm.trim().toLowerCase() !== profileEmail.trim().toLowerCase()}
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl cursor-pointer disabled:opacity-40"
                  >
                    {isDeletingAccount ? "Deleting..." : "Delete Account Permanently"}
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
