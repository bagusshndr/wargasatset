import { ResourcePage } from '../../shared/pages/ResourcePage';

export function LetterTypePage() {
  return <ResourcePage title="Jenis Surat" description="Kelola jenis surat pengantar dan keterangan yang umum diproses RT/RW." endpoint="/letters/types" columns={['name', 'description', 'isActive']} fields={[{ name: 'name', label: 'Nama surat' }, { name: 'description', label: 'Deskripsi', type: 'textarea' }]} />;
}

export function LetterRequestPage() {
  return (
    <ResourcePage
      title="Permohonan Surat"
      description="Ajukan dan pantau permohonan surat warga."
      endpoint="/letters/requests"
      columns={['requestNumber', 'citizenName', 'familyCardNumber', 'letterTypeName', 'purpose', 'status']}
      fields={[
        { name: 'citizenId', label: 'Warga pemohon', type: 'resource-select', resource: '/citizens', labelField: 'fullName', descriptionField: 'nik', placeholder: 'Pilih warga' },
        { name: 'letterTypeId', label: 'Jenis surat', type: 'resource-select', resource: '/letters/types', labelField: 'name', placeholder: 'Pilih jenis surat' },
        { name: 'purpose', label: 'Keperluan', type: 'textarea' },
        { name: 'status', label: 'Status', type: 'select', options: ['SUBMITTED', 'REVIEWED', 'APPROVED', 'REJECTED', 'COMPLETED'].map((value) => ({ label: value, value })) }
      ]}
      exportPath="/letters/export"
    />
  );
}

export const LetterApprovalPage = LetterRequestPage;
export const LetterHistoryPage = LetterRequestPage;
