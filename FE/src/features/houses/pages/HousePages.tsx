import { ResourcePage } from '../../shared/pages/ResourcePage';

export function HouseListPage() {
  return (
    <ResourcePage
      title="Data Rumah"
      description="Pantau rumah terisi, kosong, sewa, kos, dan jumlah penghuni."
      endpoint="/houses"
      columns={['houseNumber', 'block', 'status', 'ownerName', 'currentOccupantName', 'occupantCount']}
      fields={[
        { name: 'address', label: 'Alamat' },
        { name: 'houseNumber', label: 'No rumah' },
        { name: 'block', label: 'Blok' },
        { name: 'status', label: 'Status', type: 'select', options: ['OCCUPIED', 'EMPTY', 'RENTED', 'BOARDING_HOUSE', 'OWNED'].map((value) => ({ label: value, value })) },
        { name: 'ownerName', label: 'Pemilik' },
        { name: 'currentOccupantName', label: 'Penghuni saat ini' },
        { name: 'occupantCount', label: 'Jumlah penghuni', type: 'number' }
      ]}
    />
  );
}

export const HouseCreateEditPage = HouseListPage;
