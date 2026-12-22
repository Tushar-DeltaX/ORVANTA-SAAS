import React, { useMemo } from 'react';

/**
 * Stable, site-wide SVG path field.
 *
 * The paths are intentionally animated with CSS rather than 60+ independent
 * Framer Motion timelines. This keeps the background deterministic, avoids
 * pathLength/pathOffset loop resets, and remains independent of ScrollTrigger.
 */
function FloatingPaths({ position = 1, layer = 'one' }) {
  const paths = useMemo(() => Array.from({ length: 18 }, (_, index) => {
    const y = 88 + index * 43;
    const wave = ((index % 5) - 2) * 22;
    const lift = ((index % 4) - 1.5) * 34 * position;
    const d = [
      `M -180 ${y + wave}`,
      `C 130 ${y - 132 * position + lift}`,
      `450 ${y + 154 * position - wave}`,
      `760 ${y + lift * 0.28}`,
      `S 1260 ${y - 112 * position + wave}`,
      `1780 ${y + 52 * position - lift}`,
    ].join(' ');

    return {
      id: `${layer}-${index}`,
      d,
      width: index % 6 === 0 ? 1.45 : 0.9 + (index % 3) * 0.16,
      delay: -((index * 1.73) % 28),
      duration: 28 + (index % 7) * 3.5,
      dash: 95 + (index % 4) * 24,
      opacity: 0.18 + (index % 5) * 0.035,
    };
  }), [position, layer]);

  return (
    <svg
      className="background-paths-svg"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`orvanta-path-gradient-${layer}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#174C37" stopOpacity="0.04" />
          <stop offset="34%" stopColor="#27C982" stopOpacity="0.68" />
          <stop offset="65%" stopColor="#38D995" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#174C37" stopOpacity="0.05" />
        </linearGradient>
      </defs>
      {paths.map((path) => (
        <g key={path.id}>
          <path
            d={path.d}
            className="background-path-base"
            stroke="#216647"
            strokeWidth={path.width}
            strokeOpacity={path.opacity}
            strokeLinecap="round"
          />
          <path
            d={path.d}
            className="background-path-flow"
            pathLength="1000"
            stroke={`url(#orvanta-path-gradient-${layer})`}
            strokeWidth={path.width + 0.35}
            strokeLinecap="round"
            strokeDasharray={`${path.dash} ${1000 - path.dash}`}
            style={{
              '--path-duration': `${path.duration}s`,
              '--path-delay': `${path.delay}s`,
              '--path-opacity': 0.62 + (path.opacity - 0.18) * 0.8,
            }}
          />
        </g>
      ))}
    </svg>
  );
}

export default function BackgroundPaths({ className = '' }) {
  return (
    <div className={`background-paths ${className}`} aria-hidden="true">
      <div className="background-paths-layer background-paths-layer--one">
        <FloatingPaths position={1} layer="one" />
      </div>
      <div className="background-paths-layer background-paths-layer--two">
        <FloatingPaths position={-1} layer="two" />
      </div>
    </div>
  );
}
