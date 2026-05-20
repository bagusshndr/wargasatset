import { DetailPage } from '../../shared/pages/DetailPage';
import { ResourcePage } from '../../shared/pages/ResourcePage';

const fields = [
  { name: 'familyCardNumber', label: 'Nomor KK' },
  { name: 'familyHeadCitizenId', label: 'Kepala Keluarga', type: 'resource-select' as const, resource: '/citizens', labelField: 'fullName', descriptionField: 'nik', placeholder: 'Pilih kepala keluarga' },
  { name: 'address', label: 'Alamat' },
  { name: 'houseNumber', label: 'No rumah' },
  { name: 'block', label: 'Blok' },
  { name: 'occupancyStatus', label: 'Status hunian', type: 'select' as const, options: ['OWNED', 'RENTED', 'BOARDING_HOUSE', 'EMPTY'].map((value) => ({ label: value, value })) }
];

export function HouseholdListPage() {
  return <ResourcePage title="Data Keluarga" description="Kelola data kartu keluarga, kepala keluarga, anggota, dan status hunian." endpoint="/households" columns={['familyCardNumber', 'address', 'houseNumber', 'block', 'occupancyStatus']} fields={fields} exportPath="/households/export" />;
}

export const HouseholdCreateEditPage = HouseholdListPage;

export function HouseholdDetailPage() {
  return <DetailPage title="Detail Keluarga" endpoint="/households" />;
}
