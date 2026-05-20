import { ResourcePage } from '../../shared/pages/ResourcePage';

const transactionFields = [
  { name: 'categoryId', label: 'Kategori', type: 'resource-select' as const, resource: '/cash-flow/categories', labelField: 'name', descriptionField: 'type', placeholder: 'Pilih kategori' },
  { name: 'amount', label: 'Nominal', type: 'number' as const },
  { name: 'transactionDate', label: 'Tanggal', type: 'date' as const },
  { name: 'description', label: 'Keterangan', type: 'textarea' as const }
];

export function CashIncomePage() {
  return <ResourcePage title="Pemasukan Kas" description="Catat pemasukan RT/RW dari iuran, donasi, dan bantuan." endpoint="/cash-flow/income" columns={['transactionType', 'categoryName', 'amount', 'transactionDate', 'description', 'recordedByName']} fields={transactionFields} />;
}

export function CashExpensePage() {
  return <ResourcePage title="Pengeluaran Kas" description="Catat gaji satpam, biaya kebersihan, operasional, dan perbaikan fasilitas." endpoint="/cash-flow/expenses" columns={['transactionType', 'categoryName', 'amount', 'transactionDate', 'description', 'recordedByName']} fields={transactionFields} />;
}

export function CashFlowReportPage() {
  return <ResourcePage title="Laporan Kas" description="Ringkasan pemasukan, pengeluaran, saldo awal, dan saldo akhir." endpoint="/cash-flow/transactions" columns={['transactionType', 'categoryName', 'amount', 'transactionDate', 'description', 'recordedByName']} fields={[{ name: 'transactionType', label: 'Tipe', type: 'select', options: ['INCOME', 'EXPENSE'].map((value) => ({ label: value, value })) }, ...transactionFields]} exportPath="/cash-flow/export" />;
}
