import { DetailPage } from '../../shared/pages/DetailPage';
import { ResourcePage } from '../../shared/pages/ResourcePage';

const reportFields = [
  { name: 'title', label: 'Judul laporan' },
  { name: 'description', label: 'Deskripsi', type: 'textarea' as const },
  { name: 'categoryId', label: 'Kategori laporan', type: 'resource-select' as const, resource: '/reports/categories', labelField: 'name', descriptionField: 'reportType', placeholder: 'Pilih kategori laporan' },
  { name: 'reportType', label: 'Tipe', type: 'select' as const, options: ['SECURITY', 'EMERGENCY', 'ENVIRONMENT', 'PUBLIC_FACILITY', 'OTHER'].map((value) => ({ label: value, value })) },
  { name: 'location', label: 'Lokasi' }
];

export function ReportListPage() {
  return <ResourcePage title="Laporan Warga" description="Kelola laporan keamanan, darurat, lingkungan, dan fasilitas umum." endpoint="/reports" columns={['title', 'categoryName', 'reportType', 'submittedByName', 'submittedByFamilyCardNumber', 'location', 'status', 'createdAt']} fields={reportFields} exportPath="/reports/export" />;
}

export const ReportCreatePage = ReportListPage;
export const ReportStatusUpdatePage = ReportListPage;

export function ReportDetailPage() {
  return <DetailPage title="Detail Laporan" endpoint="/reports" />;
}
