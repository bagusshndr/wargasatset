import { useQuery } from '@tanstack/react-query';
import { Bell, Building2, ClipboardList, Megaphone, ReceiptText, TrendingDown, TrendingUp, Users, WalletCards } from 'lucide-react';
import { Badge } from '../../../components/ui/Badge';
import { Card } from '../../../components/ui/Card';
import { getActiveAccess } from '../../../lib/auth';
import { roleLabels } from '../../../lib/constants';
import { formatCurrency } from '../../../lib/formatters';
import type { ResourceRecord } from '../../../types';
import { resourceService } from '../../shared/services/resourceService';

export function DashboardPage() {
  const access = getActiveAccess();
  const scopedRole = ['RT_ADMIN', 'RW_ADMIN', 'VILLAGE_ADMIN'].includes(access?.roleCode ?? '');
  const year = new Date().getFullYear();
  const month = new Date().getMonth() + 1;

  const citizens = useQuery({ queryKey: ['dashboard-citizens'], queryFn: () => resourceService.list('/citizens', { limit: 1 }), enabled: access?.roleCode !== 'SUPER_ADMIN' });
  const households = useQuery({ queryKey: ['dashboard-households'], queryFn: () => resourceService.list('/households', { limit: 1 }), enabled: access?.roleCode !== 'SUPER_ADMIN' });
  const dues = useQuery({ queryKey: ['dashboard-dues-summary'], queryFn: () => resourceService.detail('/dues', 'summary'), enabled: scopedRole });
  const dueBills = useQuery({ queryKey: ['dashboard-due-bills', year], queryFn: () => resourceService.list('/dues/paid-unpaid', { periodYear: year }), enabled: scopedRole });
  const cashTransactions = useQuery({ queryKey: ['dashboard-cash-transactions'], queryFn: () => resourceService.list('/cash-flow/transactions'), enabled: scopedRole });
  const reports = useQuery({ queryKey: ['dashboard-reports'], queryFn: () => resourceService.list('/reports', { limit: 1 }), enabled: access?.roleCode !== 'SUPER_ADMIN' });
  const announcements = useQuery({ queryKey: ['dashboard-announcements'], queryFn: () => resourceService.list('/announcements', { limit: 1 }), enabled: access?.roleCode !== 'SUPER_ADMIN' });

  const cashRows = cashTransactions.data?.items ?? [];
  const billRows = dueBills.data?.items ?? [];
  const totalIncome = sumBy(cashRows.filter((item) => item.transactionType === 'INCOME'), 'amount');
  const totalExpense = sumBy(cashRows.filter((item) => item.transactionType === 'EXPENSE'), 'amount');
  const cashBalance = totalIncome - totalExpense;
  const currentMonthBills = billRows.filter((item) => Number(item.periodMonth) === month);
  const currentMonthBillTotal = sumBy(currentMonthBills, 'amount');
  const currentMonthPaid = currentMonthBills.reduce((sum, bill) => sum + getBillPaidAmount(bill), 0);
  const currentMonthUnpaidCount = currentMonthBills.filter((bill) => bill.status !== 'PAID').length;
  const dueProgress = currentMonthBillTotal > 0 ? Math.min((currentMonthPaid / currentMonthBillTotal) * 100, 100) : 0;
  const monthlyRows = buildMonthlyRows(cashRows, billRows);
  const maxMonthlyValue = Math.max(...monthlyRows.flatMap((item) => [item.income, item.expense, item.dueBill]), 1);

  const cards = [
    { label: 'Total warga', value: citizens.data?.meta.total ?? 0, icon: Users },
    { label: 'Rumah tangga', value: households.data?.meta.total ?? 0, icon: Building2 },
    { label: 'Tagihan iuran', value: formatCurrency((dues.data?.totalBill as number) ?? 0), icon: ReceiptText },
    { label: 'Iuran terbayar', value: formatCurrency((dues.data?.totalPaid as number) ?? 0), icon: WalletCards },
    { label: 'Kas masuk', value: formatCurrency(totalIncome), icon: TrendingUp },
    { label: 'Kas keluar', value: formatCurrency(totalExpense), icon: TrendingDown },
    { label: 'Saldo kas', value: formatCurrency(cashBalance), icon: WalletCards },
    { label: 'Laporan warga', value: reports.data?.meta.total ?? 0, icon: Bell },
    { label: 'Pengumuman aktif', value: announcements.data?.meta.total ?? 0, icon: Megaphone }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold text-slate-950">Dashboard</h1>
        <p className="text-sm text-slate-600">Ringkasan operasional untuk {roleLabels[access?.roleCode ?? ''] ?? 'pengguna'}.</p>
      </div>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {cards.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-950">{item.value}</p>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-md bg-brand-50 text-brand-700">
                  <Icon size={20} />
                </div>
              </div>
            </Card>
          );
        })}
      </section>
      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-5">
          <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-2 text-slate-900">
              <ClipboardList size={18} />
              <h2 className="font-semibold">Tren Kas & Iuran {year}</h2>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-brand-600" /> Kas Masuk</span>
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-rose-500" /> Kas Keluar</span>
              <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-sky-500" /> Tagihan Iuran</span>
            </div>
          </div>
          <div className="flex h-72 items-end gap-3 rounded-md border border-slate-200 bg-slate-50 px-4 pb-3 pt-6">
            {monthlyRows.map((item) => (
              <div key={item.month} className="flex min-w-10 flex-1 flex-col items-center gap-2">
                <div className="flex h-56 w-full items-end justify-center gap-1">
                  <div className="w-3 rounded-t bg-brand-600" style={{ height: `${barHeight(item.income, maxMonthlyValue)}%` }} title={`Kas masuk ${formatCurrency(item.income)}`} />
                  <div className="w-3 rounded-t bg-rose-500" style={{ height: `${barHeight(item.expense, maxMonthlyValue)}%` }} title={`Kas keluar ${formatCurrency(item.expense)}`} />
                  <div className="w-3 rounded-t bg-sky-500" style={{ height: `${barHeight(item.dueBill, maxMonthlyValue)}%` }} title={`Tagihan ${formatCurrency(item.dueBill)}`} />
                </div>
                <span className="text-xs text-slate-500">{item.label}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Iuran Bulan Ini</h2>
            <Badge tone={currentMonthUnpaidCount > 0 ? 'yellow' : 'green'}>{currentMonthUnpaidCount} belum lunas</Badge>
          </div>
          <div className="mt-4 rounded-md border border-slate-200 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Terkumpul</span>
              <span className="font-semibold text-slate-900">{formatCurrency(currentMonthPaid)}</span>
            </div>
            <div className="mt-2 h-3 rounded-full bg-slate-100">
              <div className="h-3 rounded-full bg-brand-600" style={{ width: `${dueProgress}%` }} />
            </div>
            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>{dueProgress.toFixed(0)}%</span>
              <span>Total {formatCurrency(currentMonthBillTotal)}</span>
            </div>
          </div>
          <h2 className="mt-5 font-semibold text-slate-900">Prioritas Hari Ini</h2>
          <div className="mt-4 space-y-3 text-sm">
            {['Verifikasi pendaftaran warga baru', 'Cek daftar iuran belum bayar', 'Tindak lanjuti laporan warga', 'Publikasikan pengumuman RT/RW'].map((item) => (
              <div key={item} className="rounded-md border border-slate-200 px-3 py-2 text-slate-700">{item}</div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}

function sumBy(rows: ResourceRecord[], key: string) {
  return rows.reduce((sum, item) => sum + Number(item[key] ?? 0), 0);
}

function getBillPaidAmount(bill: ResourceRecord) {
  const payments = Array.isArray(bill.payments) ? bill.payments : [];
  return payments.reduce((sum, payment) => sum + Number((payment as ResourceRecord).amountPaid ?? 0), 0);
}

function buildMonthlyRows(cashRows: ResourceRecord[], billRows: ResourceRecord[]) {
  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  return labels.map((label, index) => {
    const month = index + 1;
    const cashInMonth = cashRows.filter((item) => new Date(String(item.transactionDate)).getMonth() + 1 === month);
    const billsInMonth = billRows.filter((item) => Number(item.periodMonth) === month);
    return {
      month,
      label,
      income: sumBy(cashInMonth.filter((item) => item.transactionType === 'INCOME'), 'amount'),
      expense: sumBy(cashInMonth.filter((item) => item.transactionType === 'EXPENSE'), 'amount'),
      dueBill: sumBy(billsInMonth, 'amount')
    };
  });
}

function barHeight(value: number, max: number) {
  if (value <= 0) return 2;
  return Math.max((value / max) * 100, 6);
}
