export interface LicenseValidator {
  canActivateTenant(tenantId: string): Promise<boolean>;
}
