export interface Access {
  id: string;
  roleCode: string;
  roleName?: string;
  tenantId?: string | null;
  villageId?: string | null;
  rwId?: string | null;
  rtId?: string | null;
  citizenId?: string | null;
  isDefault?: boolean;
}

export interface UserProfile {
  id: string;
  tenantId?: string | null;
  fullName: string;
  email: string;
  phoneNumber?: string | null;
  status: string;
}

export interface Paginated<T> {
  items: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ResourceRecord {
  [key: string]: string | number | boolean | null | undefined | ResourceRecord | ResourceRecord[];
}
