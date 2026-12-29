import React from 'react';

const LEAVES = [
  { left: '4%', delay: '0s', duration: '15s', size: 22, color: '#2d7a45', opacity: 0.24 },
  { left: '12%', delay: '3.2s', duration: '18s', size: 17, color: '#5fa072', opacity: 0.2 },
  { left: '21%', delay: '6.5s', duration: '16s', size: 24, color: '#1d6b48', opacity: 0.18 },
  { left: '31%', delay: '1.8s', duration: '20s', size: 16, color: '#7db88b', opacity: 0.24 },
  { left: '42%', delay: '5.1s', duration: '17s', size: 20, color: '#2d7a45', opacity: 0.16 },
  { left: '53%', delay: '8.4s', duration: '19s', size: 25, color: '#4a9661', opacity: 0.19 },
  { left: '64%', delay: '2.4s', duration: '16s', size: 18, color: '#144a31', opacity: 0.17 },
  { left: '74%', delay: '7.2s', duration: '21s', size: 23, color: '#6ea87e', opacity: 0.22 },
  { left: '84%', delay: '4.0s', duration: '15s', size: 19, color: '#2d7a45', opacity: 0.2 },
  { left: '92%', delay: '9.5s', duration: '18s', size: 21, color: '#8ab895', opacity: 0.25 },
];

const PARTICLES = [
  { left: '10%', top: '24%', size: 6, delay: '0s' },
  { left: '26%', top: '68%', size: 5, delay: '1.5s' },
  { left: '48%', top: '18%', size: 7, delay: '0.8s' },
  { left: '72%', top: '76%', size: 6, delay: '2.1s' },
  { left: '86%', top: '34%', size: 5, delay: '1.2s' },
  { left: '60%', top: '52%', size: 4, delay: '2.8s' },
];

export const EnvironmentalBackgroundAnimation: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-white"
    >
      {/* Subtle organic botanical corner washes */}
      <div
        className="absolute -top-28 -left-28 w-[420px] h-[420px] rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(169, 212, 181, 0.38) 0%, rgba(255, 255, 255, 0) 70%)',
        }}
      />
      <div
        className="absolute -bottom-32 -right-24 w-[480px] h-[480px] rounded-full opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(141, 196, 157, 0.34) 0%, rgba(255, 255, 255, 0) 72%)',
        }}
      />
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[560px] h-[360px] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(ellipse, rgba(214, 232, 212, 0.32) 0%, rgba(255, 255, 255, 0) 72%)',
        }}
      />

      {/* Transparent falling leaves */}
      {LEAVES.map((leaf, idx) => (
        <svg
          key={idx}
          width={leaf.size}
          height={leaf.size}
          viewBox="0 0 28 28"
          className="absolute -top-10 anim-leaf-drift"
          style={{
            left: leaf.left,
            opacity: leaf.opacity,
            animationDuration: leaf.duration,
            animationDelay: leaf.delay,
          }}
        >
          <path
            d="M14 2C20.5 6.2 24.5 13 22 20.5C17.8 23.2 10.2 23.2 6 20.5C3.5 13 7.5 6.2 14 2Z"
            fill={leaf.color}
          />
          <path
            d="M14 5.5V22"
            stroke="#ffffff"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.65"
          />
        </svg>
      ))}

      {/* Soft floating translucent particles */}
      {PARTICLES.map((p, idx) => (
        <span
          key={`particle-${idx}`}
          className="absolute rounded-full bg-[#6da87e]/25 anim-lotus-petal"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
            animationDuration: '4.5s',
          }}
        />
      ))}

      {/* Gentle swaying botanical branch accents */}
      <svg
        viewBox="0 0 220 260"
        className="hidden sm:block absolute bottom-0 left-0 w-44 h-52 opacity-[0.14] anim-gentle-sway"
        fill="none"
      >
        <path
          d="M18 260C36 185 72 132 148 48"
          stroke="#144a31"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <ellipse cx="76" cy="148" rx="22" ry="9" transform="rotate(-38 76 148)" fill="#2d7a45" />
        <ellipse cx="110" cy="108" rx="20" ry="8" transform="rotate(-32 110 108)" fill="#4a9661" />
        <ellipse cx="136" cy="70" rx="16" ry="7" transform="rotate(-24 136 70)" fill="#1d6b48" />
        <ellipse cx="66" cy="190" rx="19" ry="8" transform="rotate(20 66 190)" fill="#5fa072" />
        <ellipse cx="104" cy="154" rx="18" ry="7" transform="rotate(22 104 154)" fill="#2d7a45" />
      </svg>

      <svg
        viewBox="0 0 220 260"
        className="hidden sm:block absolute bottom-0 right-0 w-44 h-52 opacity-[0.13] anim-gentle-sway"
        style={{ animationDelay: '1.4s' }}
        fill="none"
      >
        <path
          d="M202 260C184 185 148 132 72 48"
          stroke="#144a31"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <ellipse cx="144" cy="148" rx="22" ry="9" transform="rotate(38 144 148)" fill="#2d7a45" />
        <ellipse cx="110" cy="108" rx="20" ry="8" transform="rotate(32 110 108)" fill="#4a9661" />
        <ellipse cx="84" cy="70" rx="16" ry="7" transform="rotate(24 84 70)" fill="#1d6b48" />
        <ellipse cx="154" cy="190" rx="19" ry="8" transform="rotate(-20 154 190)" fill="#5fa072" />
        <ellipse cx="116" cy="154" rx="18" ry="7" transform="rotate(-22 116 154)" fill="#2d7a45" />
      </svg>
    </div>
  );
};
