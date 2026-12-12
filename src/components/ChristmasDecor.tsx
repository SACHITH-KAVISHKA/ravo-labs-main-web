import React from 'react';

/*
 * Seasonal decorations:
 * - Santa in his sleigh with two galloping reindeer (a Google Flow clip, green screen removed)
 *   flies across the screen now and then.
 * - Light snowfall, a Santa hat for the logo and a string of twinkling lights for the header.
 * Everything is decorative (aria-hidden, pointer-events none); the moving parts are hidden
 * under prefers-reduced-motion (see index.css).
 */

/** Safari cannot play transparent WebM, so it gets the animated WebP of the same clip. */
const canPlayAlphaWebm = () =>
  typeof document !== 'undefined' &&
  document.createElement('video').canPlayType('video/webm; codecs="vp9"') !== '' &&
  !/^((?!chrome|android).)*safari/i.test(navigator.userAgent);

export const SantaSleigh: React.FC = () => {
  const [useVideo] = React.useState(canPlayAlphaWebm);
  const size = 'block h-auto w-[220px] sm:w-[320px] lg:w-[420px]';
  return (
    <div className="xmas-flight pointer-events-none fixed left-0 top-[16vh] z-[45]" aria-hidden="true">
      <div className="xmas-bob">
        {useVideo ? (
          <video
            className={size}
            src="/assets/christmas/santa-sleigh-cutout.webm"
            width={520}
            height={266}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <img className={size} src="/assets/christmas/santa-sleigh-cutout.webp" width={440} height={226} alt="" loading="lazy" />
        )}
      </div>
    </div>
  );
};

/** Light snowfall. Positions are fixed so the layout is stable between renders. */
const FLAKES = Array.from({ length: 34 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 3 + ((i * 7) % 5),
  duration: 9 + ((i * 13) % 9),
  delay: -((i * 17) % 18),
  drift: ((i % 2 ? 1 : -1) * (14 + ((i * 5) % 26)))
}));

export const Snowfall: React.FC = () => (
  <div className="xmas-snow pointer-events-none fixed inset-0 z-[44] overflow-hidden" aria-hidden="true">
    {FLAKES.map((f, i) => (
      <span
        key={i}
        className="xmas-flake"
        style={
          {
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            '--drift': `${f.drift}px`
          } as React.CSSProperties
        }
      />
    ))}
  </div>
);

/** Santa hat that sits on the "r" of the logo. Sized as a share of the logo so it scales with it. */
export const LogoSantaHat: React.FC = () => (
  <svg
    className="xmas-hat pointer-events-none absolute left-[-3%] top-[3%] w-[24%]"
    viewBox="0 0 64 48"
    aria-hidden="true"
  >
    <path d="M8 38 Q12 12 34 6 Q52 4 58 20 L50 24 Q44 14 38 22 L40 38 Z" fill="#DC2626" />
    <path d="M30 10 Q42 8 50 18" stroke="#EF4444" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.7" />
    <rect x="4" y="34" width="42" height="11" rx="5.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
    <circle cx="56" cy="24" r="6.5" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
  </svg>
);

const BULB_COLOURS = ['#EF4444', '#FACC15', '#22C55E', '#3B82F6'];

/** A string of twinkling bulbs hanging along the bottom edge of the header. */
export const HeaderLights: React.FC = () => (
  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-0" aria-hidden="true">
    <svg className="absolute left-0 top-[-2px] h-[18px] w-full" preserveAspectRatio="none" viewBox="0 0 1000 18">
      <path
        d={`M0 2 ${Array.from({ length: 20 }, (_, i) => `Q${i * 50 + 25} 10 ${i * 50 + 50} 2`).join(' ')}`}
        stroke="#2F4A37"
        strokeWidth="1.8"
        fill="none"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
    <div className="absolute inset-x-0 top-[3px] flex justify-around">
      {Array.from({ length: 20 }, (_, i) => (
        <span
          key={i}
          className="xmas-bulb block h-[9px] w-[6px] rounded-b-full"
          style={{ background: BULB_COLOURS[i % 4], animationDelay: `${(i % 4) * 0.45 + (i % 3) * 0.2}s`, color: BULB_COLOURS[i % 4] }}
        />
      ))}
    </div>
  </div>
);
