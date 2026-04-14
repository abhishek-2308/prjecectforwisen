import { differenceInCalendarDays, parseISO, isValid } from 'date-fns';

// Given cycleStartDate and a target date, return 1 or 2
export function getWeekParity(cycleStartDate, targetDateStr) {
  const targetDate = parseISO(targetDateStr);
  if (!isValid(targetDate) || !cycleStartDate) return 1;
  const diffDays = Math.max(0, differenceInCalendarDays(targetDate, cycleStartDate));
  const weekNumber = Math.floor(diffDays / 7);
  return (weekNumber % 2 === 0) ? 1 : 2;
}

// Helper to determine if a batch is designated for a given date
// Batch 1: W1 -> Mon, Tue, Wed | W2 -> Thu, Fri
// Batch 2: W1 -> Thu, Fri      | W2 -> Mon, Tue, Wed
export function isDesignatedDay(batchId, weekParity, targetDateStr) {
  const targetDate = parseISO(targetDateStr);
  if (!isValid(targetDate)) return false;
  
  const dayOfWeek = targetDate.getDay(); // 0: Sun, 1: Mon, ..., 5: Fri, 6: Sat
  
  // Weekends are never designated days
  if (dayOfWeek === 0 || dayOfWeek === 6) return false;
  
  if (batchId === 1) {
    if (weekParity === 1) return [1, 2, 3].includes(dayOfWeek); // Mon, Tue, Wed
    if (weekParity === 2) return [4, 5].includes(dayOfWeek);    // Thu, Fri
  } else if (batchId === 2) {
    if (weekParity === 1) return [4, 5].includes(dayOfWeek);    // Thu, Fri
    if (weekParity === 2) return [1, 2, 3].includes(dayOfWeek); // Mon, Tue, Wed
  }
  
  return false;
}
