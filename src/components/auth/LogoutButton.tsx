import React, { useState } from 'react';
import { Loader2, LogOut } from 'lucide-react';
import { useSession } from './SessionManager';

interface LogoutButtonProps {
  className?: string;
  label?: string;
  variant?: 'default' | 'subtle' | 'menu';
  onAfterLogout?: () => void;
}

export const LogoutButton: React.FC<LogoutButtonProps> = ({
  className = '',
  label = 'Logout',
  variant = 'default',
  onAfterLogout,
}) => {
  const { signOut } = useSession();
  const [busy, setBusy] = useState(false);

  const handleClick = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await signOut();
      onAfterLogout?.();
    } finally {
      setBusy(false);
    }
  };

  const styles =
    variant === 'menu'
      ? 'w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#9a2e22] hover:bg-[#fdf2f0] rounded-lg transition-colors cursor-pointer disabled:opacity-60'
      : variant === 'subtle'
        ? 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#e2c6c2] bg-white hover:bg-[#fdf2f0] text-xs font-semibold text-[#9a2e22] transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap'
        : 'inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#c9d6cd] bg-white hover:bg-[#fdf2f0] hover:border-[#dfb5af] text-xs font-semibold text-[#144a31] hover:text-[#9a2e22] transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap';

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={busy}
      className={`${styles} ${className}`}
    >
      {busy ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
      ) : (
        <LogOut className="w-3.5 h-3.5 shrink-0" />
      )}
      <span>{busy ? 'Signing out...' : label}</span>
    </button>
  );
};
