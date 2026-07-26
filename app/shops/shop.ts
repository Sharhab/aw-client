export type Shop = {
  _id: string;
  tenantId?: string;
  categoryKey: string;
  name: string;
  description?: string;
  isOpen: boolean;
  logoUrl?: string;
  location?: {
    address?: string;
    lat?: number;
    lng?: number;
  };
  createdAt?: string;
  updatedAt?: string;
};