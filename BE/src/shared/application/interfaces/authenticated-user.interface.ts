export interface ActiveAccess {
  id?: string;
  roleCode: string;
  tenantId?: string | null;
  provinceId?: string | null;
  cityId?: string | null;
  districtId?: string | null;
  villageId?: string | null;
  rwId?: string | null;
  rtId?: string | null;
  citizenId?: string | null;
}

export interface AuthenticatedUser {
  sub: string;
  email?: string;
  tenantId?: string | null;
  activeAccess?: ActiveAccess | null;
  accesses?: ActiveAccess[];
}
