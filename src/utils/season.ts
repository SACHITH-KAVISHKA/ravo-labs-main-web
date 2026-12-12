/** Christmas decorations show from 1 December to 6 January (Twelfth Night), then switch off by themselves. */
export const isChristmasSeason = (date: Date = new Date()): boolean => {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 6);
};
