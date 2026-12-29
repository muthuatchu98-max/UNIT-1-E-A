import React from 'react';
import { LotusLoader } from '../NatureAnimations';
import { useSession } from './SessionManager';
import { WelcomePage } from './WelcomePage';

interface ProtectedRouteProps {
  children: React.ReactNode;
  onAuthenticated?: () => void;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  onAuthenticated = () => {},
}) => {
  const { authReady, profile } = useSession();

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#f6f9f6] flex items-center justify-center p-4">
        <LotusLoader
          active={true}
          caption="Checking your session..."
          enabled={true}
        />
      </div>
    );
  }

  if (!profile) {
    return <WelcomePage onAuthenticated={onAuthenticated} />;
  }

  return <>{children}</>;
};
