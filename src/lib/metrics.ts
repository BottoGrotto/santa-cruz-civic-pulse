import { ageInDays } from "./dates";
import type { CrspRecord } from "./crsp/types";

export function responseAgeSummary(records: CrspRecord[], now = new Date()) {
  const ages = records
    .map((record) => ageInDays(record.submittedDate, now))
    .filter((age): age is number => age !== null)
    .sort((a, b) => a - b);

  if (ages.length === 0) {
    return { count: 0, medianDaysOpen: null, maxDaysOpen: null };
  }

  const middle = Math.floor(ages.length / 2);
  const median = ages.length % 2 === 0 ? (ages[middle - 1] + ages[middle]) / 2 : ages[middle];
  return { count: ages.length, medianDaysOpen: median, maxDaysOpen: ages[ages.length - 1] };
}
