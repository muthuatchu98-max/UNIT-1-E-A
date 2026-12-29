import React from 'react';
import { Leaf } from 'lucide-react';
import { COLLEGE_INFO } from '../../config/lectures';
import { EnvironmentalBackgroundAnimation } from './EnvironmentalBackgroundAnimation';
import { RegistrationForm } from './RegistrationForm';
import { useSession } from './SessionManager';

interface WelcomePageProps {
  onAuthenticated: () => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({ onAuthenticated }) => {
  const { authNotice, clearNotice } = useSession();

  return (
    <div className="relative min-h-screen flex flex-col justify-between bg-white text-[#17201a] overflow-hidden">
      <EnvironmentalBackgroundAnimation />

      {/* Top Institutional Header */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-2">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#144a31] text-white flex items-center justify-center shrink-0 shadow-sm">
              <Leaf className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold tracking-wide text-[#144a31] uppercase truncate">
                {COLLEGE_INFO.name}
              </div>
              <div className="text-[11px] sm:text-xs text-[#4f6356] font-medium truncate">
                {COLLEGE_INFO.courseCode} · {COLLEGE_INFO.courseName} · Digital Learning Portal
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Centered Layout over Transparent Falling Leaves */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-8">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Welcome Copy */}
          <section className="lg:col-span-6 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2d7a45]">
              <span className="w-6 h-[2px] bg-[#2d7a45] rounded-full hidden lg:inline-block" />
              Unit I — Environmental Concerns
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-[#143d2a] tracking-tight leading-[1.15]">
              Welcome to the Digital Learning of Environment and Agriculture
            </h1>

            <p className="text-sm sm:text-[15px] text-[#455a4c] leading-relaxed max-w-xl mx-auto lg:mx-0">
              &ldquo;Please provide your basic information to access the digital learning and experience the learning through digital.&rdquo;
            </p>
          </section>

          {/* Right White Registration Card */}
          <section className="lg:col-span-6 w-full max-w-md mx-auto">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-[#d3e2d7] shadow-[0_14px_40px_-16px_rgba(20,74,49,0.18)] p-6 sm:p-7">
              <div className="mb-5 pb-4 border-b border-[#e8f0ea]">
                <h2 className="text-lg font-bold text-[#144a31]">Welcome &amp; Access</h2>
                <p className="text-xs text-[#526056] mt-0.5">
                  Enter your basic details below to begin learning.
                </p>
              </div>

              {authNotice && (
                <div className="mb-4 rounded-xl bg-[#edf6f0] border border-[#b9dfc5] p-3 text-xs text-[#144a31] flex items-start justify-between gap-2">
                  <span>{authNotice}</span>
                  <button
                    type="button"
                    onClick={clearNotice}
                    className="font-semibold underline shrink-0 cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              )}

              <RegistrationForm onAuthenticated={onAuthenticated} />
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pb-5 pt-2 text-center text-[11px] text-[#5c6f62]">
        {COLLEGE_INFO.name} · {COLLEGE_INFO.courseCode} {COLLEGE_INFO.courseName} · Digital Learning Portal
      </footer>
    </div>
  );
};
