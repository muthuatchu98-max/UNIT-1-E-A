import React from 'react';
import { Award, CheckCircle2, X } from 'lucide-react';

export const SunflowerTransition: React.FC<{ active: boolean; enabled: boolean }> = ({
  active,
  enabled,
}) => {
  if (!active || !enabled) return null;
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[90] pointer-events-none flex items-center justify-center bg-[#f6f7f2]/35"
    >
      <svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        className="anim-sunflower-bloom drop-shadow-lg"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse
            key={i}
            cx="60"
            cy="24"
            rx="9"
            ry="20"
            fill={i % 2 === 0 ? '#f5b81d' : '#f7ca3e'}
            transform={`rotate(${i * 30} 60 60)`}
          />
        ))}
        <circle cx="60" cy="60" r="22" fill="#5e3a18" />
        <circle cx="60" cy="60" r="15" fill="#734821" />
        <circle cx="54" cy="54" r="2.2" fill="#c99342" />
        <circle cx="66" cy="55" r="2.2" fill="#c99342" />
        <circle cx="60" cy="65" r="2.2" fill="#c99342" />
      </svg>
    </div>
  );
};

export const LotusLoader: React.FC<{ active: boolean; caption?: string; enabled: boolean }> = ({
  active,
  caption = 'Growing Knowledge...',
  enabled,
}) => {
  if (!active) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      <svg
        width="96"
        height="96"
        viewBox="0 0 120 120"
        className={enabled ? 'drop-shadow-sm' : ''}
      >
        {/* Outer petals */}
        {[-52, -26, 0, 26, 52].map((deg, idx) => (
          <ellipse
            key={`outer-${idx}`}
            cx="60"
            cy="52"
            rx="13"
            ry="32"
            fill={idx % 2 === 0 ? '#8ac7a0' : '#4a9e67'}
            opacity="0.88"
            transform={`rotate(${deg} 60 80)`}
            className={enabled ? 'anim-lotus-petal' : ''}
            style={{ animationDelay: `${idx * 120}ms` }}
          />
        ))}
        {/* Inner petals */}
        {[-22, 0, 22].map((deg, idx) => (
          <ellipse
            key={`inner-${idx}`}
            cx="60"
            cy="56"
            rx="10"
            ry="24"
            fill="#f7d358"
            transform={`rotate(${deg} 60 82)`}
            className={enabled ? 'anim-lotus-petal' : ''}
            style={{ animationDelay: `${200 + idx * 140}ms` }}
          />
        ))}
        <ellipse cx="60" cy="84" rx="28" ry="8" fill="#1d6b48" />
      </svg>
      <div className="mt-3 text-sm font-semibold text-[#144a31] tracking-wide">
        {caption}
      </div>
    </div>
  );
};

export const FloatingLeaves: React.FC<{ enabled: boolean; count?: number }> = ({
  enabled,
  count = 6,
}) => {
  if (!enabled) return null;
  const leaves = Array.from({ length: count }).map((_, i) => ({
    left: `${8 + ((i * 17) % 86)}%`,
    delay: `${(i * 1.1) % 5}s`,
    duration: `${6 + (i % 3) * 2}s`,
    color: i % 2 === 0 ? '#4d9c54' : '#7bbd5e',
    size: 14 + (i % 3) * 4,
  }));

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-[5]">
      {leaves.map((l, i) => (
        <svg
          key={i}
          width={l.size}
          height={l.size}
          viewBox="0 0 24 24"
          className="absolute -top-6 anim-leaf-drift"
          style={{
            left: l.left,
            animationDelay: l.delay,
            animationDuration: l.duration,
          }}
        >
          <path
            d="M12 2C7 5 4 10 4 15c0 4 3 7 8 7s8-3 8-7c0-5-3-10-8-13z"
            fill={l.color}
            opacity="0.72"
          />
        </svg>
      ))}
    </div>
  );
};

export const GrowingPlantProgress: React.FC<{
  percent: number;
  size?: number;
  label?: string;
}> = ({ percent, size = 148, label = 'Your Learning is Growing!' }) => {
  const p = Math.max(0, Math.min(100, Math.round(percent)));
  const stage =
    p <= 20
      ? 'Seed'
      : p <= 40
        ? 'Germinating Seed'
        : p <= 60
          ? 'Small Plant'
          : p <= 80
            ? 'Growing Plant with Leaves'
            : p < 100
              ? 'Mature Plant with Bud'
              : 'Fully Blooming Sunflower';

  return (
    <div className="flex flex-col items-center text-center">
      <svg width={size} height={size} viewBox="0 0 140 140" aria-label={`Learning stage: ${stage}`}>
        {/* Soft sky halo */}
        <circle cx="70" cy="68" r="56" fill="#edf6f0" />
        {/* Soil mound */}
        <path d="M22 114 Q70 94 118 114 L118 126 Q70 132 22 126 Z" fill="#8b5e3c" />
        <path d="M30 112 Q70 98 110 112" stroke="#6c462b" strokeWidth="3" fill="none" />

        {/* Stage 1: Seed (0-20%) */}
        {p <= 20 && (
          <ellipse cx="70" cy="108" rx="11" ry="7" fill="#d9a441" stroke="#6b4410" strokeWidth="2" />
        )}

        {/* Stage 2: Germinating seed (21-40%) */}
        {p > 20 && p <= 40 && (
          <g>
            <ellipse cx="70" cy="109" rx="10" ry="6" fill="#d9a441" stroke="#6b4410" strokeWidth="2" />
            <path d="M70 105 Q68 92 74 84" stroke="#459648" strokeWidth="4" strokeLinecap="round" fill="none" />
            <ellipse cx="78" cy="83" rx="7" ry="4" fill="#59b04e" transform="rotate(-20 78 83)" />
          </g>
        )}

        {/* Stage 3: Small plant (41-60%) */}
        {p > 40 && p <= 60 && (
          <g className="anim-gentle-sway">
            <path d="M70 110 L70 72" stroke="#368542" strokeWidth="5" strokeLinecap="round" />
            <ellipse cx="56" cy="86" rx="13" ry="6" fill="#4da34d" transform="rotate(-28 56 86)" />
            <ellipse cx="84" cy="82" rx="13" ry="6" fill="#4da34d" transform="rotate(28 84 82)" />
            <ellipse cx="70" cy="68" rx="9" ry="5" fill="#64ba59" />
          </g>
        )}

        {/* Stage 4: Growing plant with leaves (61-80%) */}
        {p > 60 && p <= 80 && (
          <g className="anim-gentle-sway">
            <path d="M70 110 L70 52" stroke="#2d7a45" strokeWidth="6" strokeLinecap="round" />
            <ellipse cx="52" cy="92" rx="16" ry="7" fill="#3b8f4c" transform="rotate(-25 52 92)" />
            <ellipse cx="88" cy="86" rx="16" ry="7" fill="#3b8f4c" transform="rotate(25 88 86)" />
            <ellipse cx="54" cy="70" rx="15" ry="7" fill="#4da34d" transform="rotate(-22 54 70)" />
            <ellipse cx="86" cy="64" rx="15" ry="7" fill="#4da34d" transform="rotate(22 86 64)" />
          </g>
        )}

        {/* Stage 5: Mature plant with flower bud (81-99%) */}
        {p > 80 && p < 100 && (
          <g className="anim-gentle-sway">
            <path d="M70 110 L70 46" stroke="#246e3c" strokeWidth="6.5" strokeLinecap="round" />
            <ellipse cx="50" cy="92" rx="18" ry="8" fill="#368746" transform="rotate(-24 50 92)" />
            <ellipse cx="90" cy="86" rx="18" ry="8" fill="#368746" transform="rotate(24 90 86)" />
            <ellipse cx="52" cy="68" rx="16" ry="7" fill="#4ca14b" transform="rotate(-22 52 68)" />
            <ellipse cx="88" cy="62" rx="16" ry="7" fill="#4ca14b" transform="rotate(22 88 62)" />
            <circle cx="70" cy="40" r="11" fill="#eab308" stroke="#246e3c" strokeWidth="3" />
          </g>
        )}

        {/* Stage 6: Fully blooming sunflower (100%) */}
        {p >= 100 && (
          <g className="anim-gentle-sway">
            <path d="M70 110 L70 48" stroke="#1e6334" strokeWidth="7" strokeLinecap="round" />
            <ellipse cx="48" cy="92" rx="19" ry="8" fill="#2d7a45" transform="rotate(-25 48 92)" />
            <ellipse cx="92" cy="86" rx="19" ry="8" fill="#2d7a45" transform="rotate(25 92 86)" />
            <ellipse cx="52" cy="68" rx="16" ry="7" fill="#459e4c" transform="rotate(-20 52 68)" />
            <ellipse cx="88" cy="64" rx="16" ry="7" fill="#459e4c" transform="rotate(20 88 64)" />
            {Array.from({ length: 12 }).map((_, i) => (
              <ellipse
                key={i}
                cx="70"
                cy="20"
                rx="5.5"
                ry="12"
                fill={i % 2 === 0 ? '#f5b81d' : '#f7ca3e'}
                transform={`rotate(${i * 30} 70 42)`}
              />
            ))}
            <circle cx="70" cy="42" r="13" fill="#5e3a18" />
            <circle cx="70" cy="42" r="9" fill="#7a4c23" />
          </g>
        )}
      </svg>
      <div className="mt-1 text-lg font-bold text-[#144a31] font-mono tabular-nums">{p}%</div>
      <div className="text-xs font-semibold text-[#17201a]">{stage}</div>
      <div className="text-[11px] text-[#526056] mt-0.5">{label}</div>
    </div>
  );
};

export const CompletionBloomModal: React.FC<{
  message: string | null;
  subtext?: string;
  percent: number;
  allComplete?: boolean;
  onClose: () => void;
}> = ({ message, subtext, percent, allComplete, onClose }) => {
  if (!message) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[95] bg-[#0f1f14]/60 flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-2xl max-w-md w-full p-6 text-center shadow-xl border border-[#dce4de] relative anim-fade-up">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close completion dialog"
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-lg flex items-center justify-center text-[#526056] hover:bg-[#eff2ec]"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="flex justify-center">
          <GrowingPlantProgress
            percent={percent}
            size={132}
            label={allComplete ? 'Unit I Complete!' : 'Your Learning is Growing!'}
          />
        </div>
        <div className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#144a31]">
          {allComplete ? <Award className="w-4 h-4 text-[#d99a1e]" /> : <CheckCircle2 className="w-4 h-4" />}
          {message}
        </div>
        {subtext && <p className="mt-1.5 text-xs text-[#526056] leading-relaxed">{subtext}</p>}
        <button
          type="button"
          onClick={onClose}
          className="mt-5 px-6 py-2.5 rounded-lg bg-[#144a31] hover:bg-[#0f3825] text-white text-sm font-semibold transition-colors"
        >
          Continue Learning
        </button>
      </div>
    </div>
  );
};
