import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, ChevronDown, Mail, User } from 'lucide-react';
import { getDisplayOccupation, type UserProfile } from '../../firebase/FirebaseUserService';
import { LogoutButton } from './LogoutButton';

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const UserProfileMenu: React.FC<{ profile: UserProfile }> = ({ profile }) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const occupationLabel = getDisplayOccupation(profile);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Open user profile menu"
        className="inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-lg border border-[#d4dfd7] bg-white hover:bg-[#f2f7f3] transition-colors cursor-pointer max-w-[200px]"
      >
        <span className="w-7 h-7 rounded-md bg-[#144a31] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
          {getInitials(profile.fullName)}
        </span>
        <span className="hidden sm:block text-xs font-semibold text-[#17201a] truncate">
          {profile.fullName}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-[#526056] shrink-0" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-72 rounded-2xl bg-white border border-[#d4dfd7] shadow-[0_14px_34px_-12px_rgba(20,74,49,0.22)] p-3.5 z-50 anim-fade-up"
        >
          <div className="flex items-start gap-3 pb-3 border-b border-[#ebf0ec]">
            <div className="w-10 h-10 rounded-xl bg-[#edf6f0] text-[#144a31] font-bold text-sm flex items-center justify-center shrink-0">
              {getInitials(profile.fullName)}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-[#17201a] truncate">{profile.fullName}</div>
              <div className="text-[11px] text-[#526056] truncate flex items-center gap-1 mt-0.5">
                <Mail className="w-3 h-3 shrink-0" />
                <span className="truncate">{profile.email}</span>
              </div>
              <div className="text-[11px] text-[#1d6b48] font-medium flex items-center gap-1 mt-1">
                <Briefcase className="w-3 h-3 shrink-0" />
                <span>{occupationLabel}</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <LogoutButton variant="menu" onAfterLogout={() => setOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
};

export const UserProfileCard: React.FC<{ profile: UserProfile }> = ({ profile }) => {
  const occupationLabel = getDisplayOccupation(profile);

  return (
    <div className="bg-white rounded-2xl border border-[#dce4de] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="w-11 h-11 rounded-xl bg-[#edf6f0] border border-[#c8e2cf] text-[#144a31] flex items-center justify-center font-bold text-sm shrink-0">
          {getInitials(profile.fullName)}
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="text-sm font-bold text-[#17201a] inline-flex items-center gap-1.5 truncate">
              <User className="w-3.5 h-3.5 text-[#144a31] shrink-0" />
              {profile.fullName}
            </span>
            <span className="text-xs text-[#2d7a45] font-semibold inline-flex items-center gap-1">
              <Briefcase className="w-3 h-3 shrink-0" />
              {occupationLabel}
            </span>
          </div>
          <div className="text-xs text-[#526056] truncate inline-flex items-center gap-1.5 mt-0.5">
            <Mail className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{profile.email}</span>
          </div>
        </div>
      </div>

      <LogoutButton variant="subtle" />
    </div>
  );
};
