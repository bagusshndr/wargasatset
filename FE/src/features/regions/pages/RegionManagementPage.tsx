import { useState } from 'react';
import { Tabs } from '../../../components/ui/Tabs';
import { ResourcePage } from '../../shared/pages/ResourcePage';

const configs = {
  Provinsi: { endpoint: '/regions/provinces', columns: ['code', 'name'], fields: [{ name: 'code', label: 'Kode' }, { name: 'name', label: 'Nama' }] },
  Kota: {
    endpoint: '/regions/cities',
    columns: ['code', 'name', 'type', 'provinceId'],
    fields: [{ name: 'provinceId', label: 'Province ID' }, { name: 'code', label: 'Kode' }, { name: 'name', label: 'Nama' }, { name: 'type', label: 'Tipe', type: 'select' as const, options: ['CITY', 'REGENCY'].map((value) => ({ label: value, value })) }]
  },
  Kecamatan: { endpoint: '/regions/districts', columns: ['code', 'name', 'cityId'], fields: [{ name: 'cityId', label: 'City ID' }, { name: 'code', label: 'Kode' }, { name: 'name', label: 'Nama' }] },
  Kelurahan: {
    endpoint: '/regions/villages',
    columns: ['code', 'name', 'type', 'districtId'],
    fields: [{ name: 'districtId', label: 'District ID' }, { name: 'code', label: 'Kode' }, { name: 'name', label: 'Nama' }, { name: 'type', label: 'Tipe', type: 'select' as const, options: ['KELURAHAN', 'DESA'].map((value) => ({ label: value, value })) }]
  },
  RW: { endpoint: '/regions/rws', columns: ['number', 'name', 'villageId'], fields: [{ name: 'villageId', label: 'Village ID' }, { name: 'number', label: 'Nomor RW' }, { name: 'name', label: 'Nama' }] },
  RT: { endpoint: '/regions/rts', columns: ['number', 'name', 'rwId'], fields: [{ name: 'rwId', label: 'RW ID' }, { name: 'number', label: 'Nomor RT' }, { name: 'name', label: 'Nama' }] }
};

export function RegionManagementPage() {
  const [active, setActive] = useState<keyof typeof configs>('Provinsi');
  const config = configs[active];
  return (
    <div className="space-y-4">
      <Tabs tabs={Object.keys(configs)} active={active} onChange={(value) => setActive(value as keyof typeof configs)} />
      <ResourcePage title={`Region Management - ${active}`} description="Kelola master wilayah administratif dan struktur RT/RW." endpoint={config.endpoint} columns={config.columns} fields={config.fields} />
    </div>
  );
}
