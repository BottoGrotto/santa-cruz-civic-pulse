export interface CrspRecord {
  requestId: string;
  category: string;
  status: string;
  submittedDate: string;
  updatedDate?: string;
  closedDate?: string;
  department?: string;
  latitude?: number;
  longitude?: number;
  publicAddressBlock?: string;
  publicDescription?: string;
}
