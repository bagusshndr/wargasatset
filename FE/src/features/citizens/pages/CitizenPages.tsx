import { DetailPage } from '../../shared/pages/DetailPage';
import { ImportPage } from '../../shared/pages/ImportPage';
import { ResourcePage } from '../../shared/pages/ResourcePage';

const citizenFields = [
  { name: 'fullName', label: 'Nama lengkap' },
  { name: 'nik', label: 'NIK' },
  { name: 'familyCardNumber', label: 'No KK' },
  { name: 'gender', label: 'Jenis kelamin', type: 'select' as const, options: ['MALE', 'FEMALE'].map((value) => ({ label: value, value })) },
  { name: 'address', label: 'Alamat' },
  { name: 'houseNumber', label: 'No rumah' },
  { name: 'block', label: 'Blok' },
  { name: 'citizenStatus', label: 'Status warga', type: 'select' as const, options: ['PERMANENT', 'RENT', 'BOARDING_HOUSE', 'TEMPORARY'].map((value) => ({ label: value, value })) },
  { name: 'status', label: 'Status verifikasi', type: 'select' as const, options: ['ACTIVE', 'PENDING_VERIFICATION', 'REJECTED', 'INACTIVE', 'MOVED_OUT'].map((value) => ({ label: value, value })) }
];

export function CitizenListPage() {
  return <ResourcePage title="Data Warga" description="Kelola profil warga, NIK, KK, status domisili, dan verifikasi." endpoint="/citizens" columns={['fullName', 'nik', 'familyCardNumber', 'citizenStatus', 'status']} fields={citizenFields} exportPath="/citizens/export" />;
}

export const CitizenCreateEditPage = CitizenListPage;
export const CitizenVerificationPage = CitizenListPage;

export function CitizenImportPage() {
  return <ImportPage title="Import Data Warga" description="Unggah CSV dengan kolom fullName, nik, familyCardNumber, gender, dan address." endpoint="/citizens/import" />;
}

export function CitizenDetailPage() {
  return <DetailPage title="Detail Warga" endpoint="/citizens" />;
}
