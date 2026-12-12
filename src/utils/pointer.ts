import type React from 'react';

/** Writes the pointer position (relative to the element) into --mx / --my for spotlight effects. */
export const trackPointer = (event: React.PointerEvent<HTMLElement>) => {
  if (event.pointerType !== 'mouse') return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
};

/** Writes a normalised pointer offset (-1..1) into --px / --py for depth parallax. */
export const trackParallax = (event: React.PointerEvent<HTMLElement>) => {
  if (event.pointerType !== 'mouse') return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
  event.currentTarget.style.setProperty('--px', x.toFixed(3));
  event.currentTarget.style.setProperty('--py', y.toFixed(3));
};

export const resetParallax = (event: React.PointerEvent<HTMLElement>) => {
  event.currentTarget.style.setProperty('--px', '0');
  event.currentTarget.style.setProperty('--py', '0');
};
