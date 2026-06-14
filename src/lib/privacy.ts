import type { CrspRecord } from "./crsp/types";

export const sensitiveCategories = new Set([
  "code case",
  "encampment",
  "private property complaint",
  "sharps",
  "needles",
  "dead animal",
  "residential complaint"
]);

export function requiresAggregation(category: string): boolean {
  return sensitiveCategories.has(category.trim().toLowerCase());
}

export function redactCrspRecord(record: CrspRecord): CrspRecord {
  if (!requiresAggregation(record.category)) {
    return record;
  }

  return {
    requestId: record.requestId,
    category: record.category,
    status: record.status,
    submittedDate: record.submittedDate,
    updatedDate: record.updatedDate,
    closedDate: record.closedDate,
    department: record.department,
    publicAddressBlock: record.publicAddressBlock
  };
}

export function aggregateByCategory(records: CrspRecord[]) {
  return records.reduce<Record<string, number>>((accumulator, record) => {
    accumulator[record.category] = (accumulator[record.category] ?? 0) + 1;
    return accumulator;
  }, {});
}
