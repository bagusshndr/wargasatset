import { ResourcePage } from '../../shared/pages/ResourcePage';

export function UserManagementPage() {
  return (
    <ResourcePage
      title="User Management"
      description="Buat dan kelola user admin kelurahan, RW, RT, serta akses warga."
      endpoint="/users"
      columns={['fullName', 'email', 'phoneNumber', 'status', 'tenantId']}
      fields={[
        { name: 'fullName', label: 'Nama lengkap' },
        { name: 'email', label: 'Email' },
        { name: 'phoneNumber', label: 'Nomor HP' },
        { name: 'password', label: 'Password' },
        { name: 'roleCode', label: 'Role', type: 'select', options: ['VILLAGE_ADMIN', 'RW_ADMIN', 'RT_ADMIN', 'CITIZEN'].map((value) => ({ label: value, value })) },
        { name: 'tenantId', label: 'Tenant ID' },
        { name: 'villageId', label: 'Village ID' },
        { name: 'rwId', label: 'RW ID' },
        { name: 'rtId', label: 'RT ID' }
      ]}
    />
  );
}

export function RoleAccessPage() {
  return <ResourcePage title="Role & Access" description="Lihat role aktif dan gunakan User Management untuk menambah akses user." endpoint="/roles" columns={['code', 'name', 'description']} />;
}

export function AppSettingsPage() {
  return <ResourcePage title="App Settings" description="Konfigurasi global aplikasi. Endpoint setting dapat diperluas sesuai kebutuhan enterprise." endpoint="/audit-logs" columns={['module', 'action', 'entityId', 'createdAt']} />;
}
