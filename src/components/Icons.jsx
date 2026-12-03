const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const Check = ({ size = 15, width = 3 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth={width} {...base}>
    <path d="M5 12l5 5L20 7" />
  </svg>
);

export const ArrowLeft = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" strokeWidth="2" {...base}>
    <path d="M19 12H5M11 18l-6-6 6-6" />
  </svg>
);

export const ArrowRight = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" strokeWidth="2.2" {...base}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ChevronRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" strokeWidth="2" {...base}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);

export const Lock = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" strokeWidth="2" {...base}>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

export const Sparkle = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" strokeWidth="2" {...base}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />
  </svg>
);
