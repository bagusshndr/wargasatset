import { ResourcePage } from '../../shared/pages/ResourcePage';

export function LicensePlaceholderPage() {
  return (
    <ResourcePage
      title="License Placeholder"
      description="Kelola lisensi placeholder. Tenant hanya dapat aktif jika memiliki lisensi ACTIVE."
      endpoint="/licenses"
      columns={['licenseKey', 'packageName', 'status', 'startDate', 'endDate', 'maxRW', 'maxRT']}
      fields={[
        { name: 'tenantId', label: 'Tenant ID' },
        { name: 'licenseKey', label: 'License Key' },
        { name: 'packageName', label: 'Package' },
        { name: 'status', label: 'Status', type: 'select', options: ['ACTIVE', 'INACTIVE', 'EXPIRED'].map((value) => ({ label: value, value })) },
        { name: 'startDate', label: 'Mulai', type: 'date' },
        { name: 'endDate', label: 'Berakhir', type: 'date' },
        { name: 'maxRW', label: 'Maks RW', type: 'number' },
        { name: 'maxRT', label: 'Maks RT', type: 'number' },
        { name: 'maxUsers', label: 'Maks User', type: 'number' }
      ]}
    />
  );
}
