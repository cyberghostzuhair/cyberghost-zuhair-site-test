import React from 'react';

interface BrandMarkProps {
  size?: number;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 26, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={className}
    style={{ display: 'block', flexShrink: 0 }}
  >
    <rect x="3" y="3" width="58" height="58" rx="14" stroke="currentColor" strokeWidth="2.5" strokeOpacity="0.28" />
    <path
      d="M27 20H18C14.686 20 12 22.686 12 26V38C12 41.314 14.686 44 18 44H27"
      stroke="currentColor"
      strokeWidth="4.2"
      strokeLinecap="square"
    />
    <path
      d="M35 20H51L36 44H52"
      stroke="currentColor"
      strokeWidth="4.2"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    <circle cx="31" cy="20" r="3" fill="#FB2629" />
  </svg>
);

export const BrandWordmark: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <span
    style={{
      display: 'inline-flex',
      flexDirection: 'column',
      lineHeight: 1,
      letterSpacing: '-0.03em',
    }}
  >
    <span
      style={{
        fontSize: compact ? '14px' : '15.5px',
        fontWeight: 700,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
      }}
    >
      CYBERGHOST
    </span>
    <span
      style={{
        fontSize: '9px',
        fontWeight: 500,
        letterSpacing: '0.24em',
        textTransform: 'uppercase',
        opacity: 0.6,
        marginTop: '2px',
      }}
    >
      ZUHAIR · SKYGHOST
    </span>
  </span>
);
