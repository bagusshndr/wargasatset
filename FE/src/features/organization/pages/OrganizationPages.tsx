import { ResourcePage } from '../../shared/pages/ResourcePage';

export function OrganizationDecreePage() {
  return (
    <ResourcePage
      title="SK Pengurus"
      description="Catat nomor SK, penerbit, periode, dan status aktif kepengurusan RT/RW."
      endpoint="/organization/decrees"
      columns={['decreeNumber', 'title', 'issuedBy', 'status', 'periodStart', 'periodEnd']}
      fields={[
        { name: 'rtId', label: 'RT ID' },
        { name: 'rwId', label: 'RW ID' },
        { name: 'decreeNumber', label: 'Nomor SK' },
        { name: 'title', label: 'Judul SK' },
        { name: 'issuedBy', label: 'Diterbitkan oleh' },
        { name: 'decreeDate', label: 'Tanggal SK', type: 'date' },
        { name: 'periodStart', label: 'Mulai periode', type: 'date' },
        { name: 'periodEnd', label: 'Akhir periode', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', options: ['ACTIVE', 'INACTIVE', 'EXPIRED'].map((value) => ({ label: value, value })) }
      ]}
    />
  );
}

export function OrganizationStructurePage() {
  return (
    <ResourcePage
      title="Struktur Pengurus"
      description="Kelola struktur organisasi RT/RW berdasarkan periode SK."
      endpoint="/organization/structures"
      columns={['name', 'status', 'periodStart', 'periodEnd']}
      fields={[
        { name: 'name', label: 'Nama struktur' },
        { name: 'decreeId', label: 'SK ID' },
        { name: 'rtId', label: 'RT ID' },
        { name: 'rwId', label: 'RW ID' },
        { name: 'periodStart', label: 'Mulai periode', type: 'date' },
        { name: 'periodEnd', label: 'Akhir periode', type: 'date' },
        { name: 'status', label: 'Status', type: 'select', options: ['ACTIVE', 'INACTIVE'].map((value) => ({ label: value, value })) }
      ]}
    />
  );
}

export function OrganizationMemberPage() {
  return (
    <ResourcePage
      title="Anggota & Petugas Operasional"
      description="Kelola Ketua RT, sekretaris, bendahara, PIC, satpam, petugas kebersihan, dan honor bulanan."
      endpoint="/organization/members"
      columns={['fullName', 'position', 'memberType', 'monthlySalary', 'status']}
      fields={[
        { name: 'organizationStructureId', label: 'Structure ID' },
        { name: 'fullName', label: 'Nama lengkap' },
        { name: 'phoneNumber', label: 'Nomor HP' },
        { name: 'position', label: 'Jabatan' },
        { name: 'memberType', label: 'Tipe anggota', type: 'select', options: ['MANAGEMENT', 'SECURITY', 'CLEANING', 'OPERATIONAL'].map((value) => ({ label: value, value })) },
        { name: 'monthlySalary', label: 'Honor bulanan', type: 'number' },
        { name: 'status', label: 'Status', type: 'select', options: ['ACTIVE', 'INACTIVE'].map((value) => ({ label: value, value })) },
        { name: 'notes', label: 'Catatan', type: 'textarea' }
      ]}
    />
  );
}

export const OperationalOfficerPage = OrganizationMemberPage;
