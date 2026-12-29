import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  clearActiveSession,
  loadActiveProfile,
  saveLocalLearnerProfile,
  type RegistrationDetails,
  type UserProfile,
} from '../../firebase/FirebaseUserService';

interface SessionContextValue {
  authReady: boolean;
  profile: UserProfile | null;
  authNotice: string | null;
  clearNotice: () => void;
  startSessionWithDetails: (details: RegistrationDetails) => UserProfile;
  signOut: () => Promise<void>;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export const SessionManager: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  useEffect(() => {
    const saved = loadActiveProfile();
    setProfile(saved);
    setAuthReady(true);
  }, []);

  const startSessionWithDetails = useCallback((details: RegistrationDetails) => {
    const saved = saveLocalLearnerProfile(details);
    setProfile(saved);
    setAuthNotice(`Welcome to the Digital Learning Portal, ${saved.fullName}!`);
    return saved;
  }, []);

  const handleSignOut = useCallback(async () => {
    clearActiveSession();
    setProfile(null);
    setAuthNotice('You have been logged out. Your saved profile details and learning progress remain preserved in this browser.');
  }, []);

  const clearNotice = useCallback(() => setAuthNotice(null), []);

  return (
    <SessionContext.Provider
      value={{
        authReady,
        profile,
        authNotice,
        clearNotice,
        startSessionWithDetails,
        signOut: handleSignOut,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
};

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error('useSession must be used inside a SessionManager.');
  }
  return ctx;
}
