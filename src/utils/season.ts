export type SeasonId = 'new-year' | 'avurudu' | 'vesak' | 'deepavali';

export const SEASON_IDS: SeasonId[] = ['new-year', 'avurudu', 'vesak', 'deepavali'];

/**
 * Festivals that follow the moon move every year, so each year needs its own window (inclusive).
 * Add the next year's dates once the Sri Lankan government gazettes them; a missing year shows nothing.
 * Windows are wide enough to absorb a one-day change in the official date.
 */
const MOVING_WINDOWS: { id: SeasonId; from: string; to: string }[] = [
  { id: 'vesak', from: '2027-05-13', to: '2027-05-22' },
  { id: 'deepavali', from: '2027-10-22', to: '2027-10-30' },
  { id: 'vesak', from: '2028-05-02', to: '2028-05-11' },
  { id: 'deepavali', from: '2028-10-11', to: '2028-10-19' }
];

/** The seasonal decoration for a date, or null on ordinary days. Uses the visitor's local date. */
export const getSeason = (date: Date = new Date()): SeasonId | null => {
  const monthDay = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

  // New Year: 30 December to 10 January
  if (monthDay >= '12-30' || monthDay <= '01-10') return 'new-year';
  // Sinhala and Tamil New Year: 8 to 18 April (the festival is 13–14 April)
  if (monthDay >= '04-08' && monthDay <= '04-18') return 'avurudu';

  const day = `${date.getFullYear()}-${monthDay}`;
  return MOVING_WINDOWS.find((w) => day >= w.from && day <= w.to)?.id ?? null;
};
