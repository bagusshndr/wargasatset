import { ResourcePage } from '../../shared/pages/ResourcePage';

export function TenantManagementPage() {
  return (
    <ResourcePage
      title="Tenant Management"
      description="Kelola kelurahan/domain pelanggan dan status aktif tenant."
      endpoint="/tenants"
      columns={['name', 'slug', 'domain', 'status']}
      fields={[
        { name: 'name', label: 'Nama tenant' },
        { name: 'slug', label: 'Slug' },
        { name: 'domain', label: 'Domain' },
        { name: 'status', label: 'Status', type: 'select', options: ['ACTIVE', 'INACTIVE', 'SUSPENDED'].map((value) => ({ label: value, value })) }
      ]}
    />
  );
}
