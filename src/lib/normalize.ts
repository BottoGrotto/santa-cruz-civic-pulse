import { z } from "zod";
import type { CrspRecord } from "./crsp/types";

const rawCrspSchema = z.object({
  request_id: z.string().min(1),
  category: z.string().min(1),
  status: z.string().min(1),
  submitted_date: z.string().min(1),
  updated_date: z.string().optional(),
  closed_date: z.string().optional(),
  department: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  public_address_block: z.string().optional(),
  public_description: z.string().optional()
});

export function normalizeCrspRecord(input: unknown): CrspRecord {
  const raw = rawCrspSchema.parse(input);
  return {
    requestId: raw.request_id,
    category: raw.category,
    status: raw.status,
    submittedDate: raw.submitted_date,
    updatedDate: raw.updated_date,
    closedDate: raw.closed_date,
    department: raw.department,
    latitude: raw.latitude,
    longitude: raw.longitude,
    publicAddressBlock: raw.public_address_block,
    publicDescription: raw.public_description
  };
}
