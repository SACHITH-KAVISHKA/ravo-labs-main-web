import React from 'react';
import { getSeason, SEASON_IDS, SeasonId } from '../utils/season';

/*
 * Seasonal decorations (dates in utils/season.ts):
 * - SeasonalGarland: a string of ornaments hanging from the bottom edge of the header.
 * - SeasonalDrift: confetti or petals that fall a couple of times after the page opens, then stop.
 * Everything is decorative (aria-hidden, pointer-events none). Under prefers-reduced-motion the
 * garland stays still and nothing falls (see index.css).
 */

/** In development, open /?season=vesak (or new-year, avurudu, deepavali, none) to preview a season. */
const resolveSeason = (): SeasonId | null => {
  if (import.meta.env.DEV) {
    const preview = new URLSearchParams(window.location.search).get('season');
    if (preview === 'none') return null;
    const match = SEASON_IDS.find((id) => id === preview);
    if (match) return match;
  }
  return getSeason();
};

const SEASON = resolveSeason();

const COLOURS: Record<SeasonId, string[]> = {
  'new-year': ['#278642', '#F5B301', '#0284C7', '#7756D9'],
  avurudu: ['#DC2F1F', '#F5B301', '#8DB63C'],
  vesak: ['#E8452C', '#F5B301', '#2F7FD1', '#F07F2E'],
  deepavali: ['#F59E0B', '#EA6A12']
};

/** Each ornament hangs from (12, 0) in a 24 × 34 box. */
const ORNAMENTS: Record<SeasonId, (colour: string) => React.ReactNode> = {
  // Party pennant
  'new-year': (colour) => <path d="M3 0 H21 L12 19 Z" fill={colour} />,
  // Young coconut leaf strips (gok kola) with a red erabadu bloom
  avurudu: (colour) => (
    <>
      <path d="M12 0 L5 20 L9 17 L12 28 L15 17 L19 20 Z" fill="#B9CF5A" />
      <path d="M12 0 V27" stroke="#7E9A2E" strokeWidth="1" />
      <circle cx="12" cy="6" r="4.5" fill={colour} />
      <circle cx="12" cy="6" r="1.6" fill="#FFF3C4" />
    </>
  ),
  // Vesak lantern with paper tails
  vesak: (colour) => (
    <>
      <path d="M12 0 V4" stroke={colour} strokeWidth="1.2" />
      <path d="M8 4 H16 L21 11 L16 18 H8 L3 11 Z" fill={colour} />
      <path d="M12 4 L16 11 L12 18 L8 11 Z" fill="#FFF3C4" />
      <path d="M8 18 V30 M12 18 V33 M16 18 V30" stroke={colour} strokeWidth="1.8" />
    </>
  ),
  // Marigold on a mango leaf
  deepavali: (colour) => (
    <>
      <path d="M12 6 Q19 18 12 30 Q5 18 12 6 Z" fill="#3F8F3A" />
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={i} cx={12 + 4.6 * Math.cos((i * Math.PI) / 4)} cy={8 + 4.6 * Math.sin((i * Math.PI) / 4)} r="3" fill={colour} />
      ))}
      <circle cx="12" cy="8" r="3.6" fill="#FFC93C" />
    </>
  )
};

/** Ornaments on a scalloped string. Every second one is hidden on phones. */
export const SeasonalGarland: React.FC = () => {
  if (!SEASON) return null;
  const colours = COLOURS[SEASON];
  return (
    <div className="pointer-events-none absolute inset-x-0 top-full flex h-0" aria-hidden="true">
      {Array.from({ length: 20 }, (_, i) => (
        <div key={i} className={`relative h-9 flex-1 ${i >= 10 ? 'hidden sm:block' : ''}`}>
          <svg className="absolute inset-x-0 top-0 h-2 w-full text-[#5E7A66] dark:text-[#7C9385]" viewBox="0 0 100 8" preserveAspectRatio="none">
            <path d="M0 0 Q50 10 100 0" stroke="currentColor" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" />
          </svg>
          <svg
            className="season-sway absolute left-1/2 top-[5px] -ml-[7px] h-[20px] w-[14px] sm:-ml-[9px] sm:h-[25.5px] sm:w-[18px]"
            viewBox="0 0 24 34"
            style={{ animationDelay: `${-((i * 7) % 10) * 0.4}s` }}
          >
            {ORNAMENTS[SEASON](colours[i % colours.length])}
          </svg>
        </div>
      ))}
    </div>
  );
};

/** Positions are fixed so the layout is stable between renders. */
const PIECES = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 7 + ((i * 7) % 5),
  duration: 8 + ((i * 13) % 6),
  delay: 0.6 + ((i * 17) % 22) * 0.3,
  drift: (i % 2 ? 1 : -1) * (20 + ((i * 5) % 40)),
  spin: (i % 2 ? 1 : -1) * (200 + ((i * 50) % 300))
}));

export const SeasonalDrift: React.FC = () => {
  // Vesak is a quiet observance: lanterns only.
  if (!SEASON || SEASON === 'vesak') return null;
  const colours = COLOURS[SEASON];
  const isConfetti = SEASON === 'new-year';
  return (
    <div className="season-drift pointer-events-none fixed inset-0 z-[44] overflow-hidden" aria-hidden="true">
      {PIECES.map((p, i) => (
        <span
          key={i}
          className="season-piece"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: isConfetti ? p.size * 0.55 : p.size * 1.3,
              borderRadius: isConfetti ? 1 : '80% 10% 80% 10%',
              background: colours[i % colours.length],
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              '--drift': `${p.drift}px`,
              '--spin': `${p.spin}deg`
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
