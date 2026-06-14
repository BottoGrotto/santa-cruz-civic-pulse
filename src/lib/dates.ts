import { differenceInCalendarDays, isValid, parseISO } from "date-fns";

export function parsePublicDate(value: string | null | undefined): Date | null {
  if (!value) {
    return null;
  }
  const date = parseISO(value);
  return isValid(date) ? date : null;
}

export function ageInDays(value: string, now = new Date()): number | null {
  const date = parsePublicDate(value);
  if (!date) {
    return null;
  }
  return Math.max(0, differenceInCalendarDays(now, date));
}
