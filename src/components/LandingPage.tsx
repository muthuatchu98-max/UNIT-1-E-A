import React from 'react';
import { ArrowRight, BookOpen, FlaskConical, PlayCircle, CheckSquare } from 'lucide-react';
import { COLLEGE_INFO } from '../config/lectures';
import type { PortalTab } from '../types/portal';

interface LandingPageProps {
  onStart: () => void;
  onNavigate: (tab: PortalTab) => void;
  overallPercent: number;
  animationsEnabled: boolean;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStart,
  onNavigate,
  overallPercent,
  animationsEnabled,
}) => {
  return (
    <div className="space-y-8 anim-fade-up">
      {/* Animated Agricultural Landscape Hero */}
      <section className="relative rounded-3xl overflow-hidden border border-[#dce4de] bg-gradient-to-b from-[#d9effa] via-[#eef7eb] to-[#dcecd4] shadow-sm">
        {/* Background animated landscape SVG */}
        <svg
          viewBox="0 0 1440 520"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          preserveAspectRatio="xMidYMax slice"
          aria-hidden="true"
        >
          {/* Warm sunlight glow */}
          <defs>
            <radialGradient id="heroSunGlow" cx="82%" cy="22%" r="42%">
              <stop offset="0%" stopColor="#ffe27a" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#ffe27a" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8ac282" />
              <stop offset="100%" stopColor="#589c5d" />
            </linearGradient>
            <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4c9452" />
              <stop offset="100%" stopColor="#1e6338" />
            </linearGradient>
          </defs>

          <rect width="1440" height="520" fill="url(#heroSunGlow)" />
          <circle cx="1180" cy="112" r="46" fill="#ffd452" />

          {/* Sun rays */}
          <polygon points="1180,112 720,420 980,420" fill="#ffe27a" opacity="0.16" />
          <polygon points="1180,112 1020,420 1320,420" fill="#ffe27a" opacity="0.14" />

          {/* Gliding bird */}
          {animationsEnabled && (
            <g className="anim-bird-glide">
              <path
                d="M0 120 Q12 106 24 120 Q36 106 48 120"
                stroke="#355240"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Soft clouds */}
          <g opacity="0.72" fill="#ffffff">
            <ellipse cx="260" cy="110" rx="54" ry="22" />
            <ellipse cx="300" cy="96" rx="42" ry="24" />
            <ellipse cx="340" cy="112" rx="46" ry="20" />
            <ellipse cx="780" cy="86" rx="48" ry="18" />
            <ellipse cx="820" cy="74" rx="34" ry="20" />
          </g>

          {/* Distant rolling hills */}
          <path d="M0 365 Q360 250 760 345 Q1140 255 1440 340 L1440 520 L0 520 Z" fill="url(#hillBack)" />

          {/* Foreground agricultural field */}
          <path d="M0 400 Q460 350 960 410 Q1240 435 1440 390 L1440 520 L0 520 Z" fill="url(#hillFront)" />

          {/* Flowing water stream */}
          <path
            d="M0 475 Q320 445 640 478 T1440 462"
            stroke="#5cb5e8"
            strokeWidth="22"
            fill="none"
            opacity="0.82"
          />
          <path
            d="M0 475 Q320 445 640 478 T1440 462"
            stroke="#dff3ff"
            strokeWidth="4"
            strokeDasharray="16 14"
            fill="none"
            className={animationsEnabled ? 'anim-water-flow' : ''}
          />

          {/* Growing plants & blooming sunflower on the right */}
          <g transform="translate(1060, 405)" className={animationsEnabled ? 'anim-gentle-sway' : ''}>
            <path d="M0 24 L0 -68" stroke="#184d2a" strokeWidth="8" strokeLinecap="round" />
            <ellipse cx="-24" cy="-16" rx="22" ry="9" fill="#2f8547" transform="rotate(-24 -24 -16)" />
            <ellipse cx="24" cy="-26" rx="22" ry="9" fill="#2f8547" transform="rotate(24 24 -26)" />
            {Array.from({ length: 12 }).map((_, i) => (
              <ellipse
                key={i}
                cx="0"
                cy="-94"
                rx="7"
                ry="16"
                fill={i % 2 === 0 ? '#f5b81d' : '#f7ca3e'}
                transform={`rotate(${i * 30} 0 -68)`}
              />
            ))}
            <circle cx="0" cy="-68" r="17" fill="#5e3a18" />
          </g>

          {/* Swaying crops along the bottom right */}
          {[920, 965, 1145, 1190, 1235, 1280, 1325].map((cx, i) => (
            <g
              key={cx}
              transform={`translate(${cx}, 435)`}
              className={animationsEnabled ? 'anim-gentle-sway' : ''}
              style={{ animationDelay: `${i * 220}ms` }}
            >
              <path d="M0 0 Q-6 -28 -12 -46" stroke="#8fd16f" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M0 0 Q8 -30 14 -48" stroke="#c8e37f" strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>
          ))}
        </svg>

        {/* Foreground Editorial Hero Content */}
        <div className="relative z-10 max-w-3xl px-6 sm:px-10 py-14 sm:py-20">
          <div className="text-xs font-semibold tracking-wide text-[#144a31]">
            {COLLEGE_INFO.name} · {COLLEGE_INFO.courseCode} · {COLLEGE_INFO.unitNumber}
          </div>

          <h1 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-[#12261a] leading-[1.12] text-balance">
            Explore Nature. Understand Agriculture. Protect the Environment.
          </h1>

          <p className="mt-4 text-sm sm:text-base text-[#294032] leading-relaxed max-w-2xl bg-white/75 backdrop-blur-[2px] p-4 rounded-xl border border-white/80">
            Welcome to the interactive Virtual Learning Laboratory for{' '}
            <strong>
              {COLLEGE_INFO.courseName} ({COLLEGE_INFO.unitNumber} – {COLLEGE_INFO.unitTitle})
            </strong>
            . Watch all six 2-minute animated lectures, read comprehensive university study notes,
            explore interactive scientific diagrams, practise with 120 MCQs and exam questions, and
            watch your learning grow.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#144a31] hover:bg-[#0f3825] text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap"
            >
              {overallPercent > 0 ? 'Continue Learning' : 'Start Learning'}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('lectures')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/95 hover:bg-white text-[#144a31] border border-[#b9cdbf] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <PlayCircle className="w-4 h-4" />
              Watch 6 Lecture Videos
            </button>
          </div>
        </div>
      </section>

      {/* Core Portal Pillars Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            icon: PlayCircle,
            title: '6 Animated Lectures',
            desc: 'All six 2-minute Unit I video modules with narration, subtitles, and configurable external URLs.',
            tab: 'lectures' as PortalTab,
          },
          {
            icon: BookOpen,
            title: 'Academic Study Notes',
            desc: 'Detailed 17-section university notes, 30+ comparison tables, Indian case studies, and print/PDF export.',
            tab: 'notes' as PortalTab,
          },
          {
            icon: FlaskConical,
            title: 'Diagram Laboratory',
            desc: 'Interactive animated SVG scientific diagrams with play/pause, zoom, labels, and exam mode.',
            tab: 'diagrams' as PortalTab,
          },
          {
            icon: CheckSquare,
            title: '120 MCQs & Exam Bank',
            desc: '20 original MCQs per lecture, 108 practice questions (2M/5M/16M), and official QB import support.',
            tab: 'mcqs' as PortalTab,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.title}
              type="button"
              onClick={() => onNavigate(item.tab)}
              className="text-left p-5 rounded-2xl bg-white border border-[#dfe5dd] hover:border-[#2d7a45] hover:shadow-sm transition-all duration-150 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#edf6f0] text-[#144a31] flex items-center justify-center group-hover:bg-[#144a31] group-hover:text-white transition-colors">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="mt-3 text-base font-semibold text-[#17201a] group-hover:text-[#144a31]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-xs text-[#526056] leading-relaxed">{item.desc}</p>
            </button>
          );
        })}
      </section>

      {/* Guiding Motto */}
      <section className="rounded-2xl bg-[#17314a] text-white px-6 py-7 text-center">
        <p className="text-xs font-medium tracking-wide text-[#9cc6e3] mb-1.5">
          {COLLEGE_INFO.themeName}
        </p>
        <p className="text-lg sm:text-xl font-semibold tracking-tight text-balance">
          “{COLLEGE_INFO.tagline}”
        </p>
      </section>
    </div>
  );
};
