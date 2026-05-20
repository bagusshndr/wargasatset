import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CalendarDays, Download, RefreshCw } from 'lucide-react';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { Modal } from '../../../components/ui/Modal';
import { Select } from '../../../components/ui/Select';
import { statusTone } from '../../../lib/constants';
import { formatCurrency } from '../../../lib/formatters';
import { api, type ApiEnvelope } from '../../../lib/api';
import type { ResourceRecord } from '../../../types';
import { ResourcePage } from '../../shared/pages/ResourcePage';
import { resourceService } from '../../shared/services/resourceService';

export function DueTypePage() {
  return (
    <ResourcePage
      title="Jenis Iuran"
      description="Atur iuran keamanan, kebersihan, kas RT/RW, dan iuran custom."
      endpoint="/dues/due-types"
      columns={['name', 'defaultAmount', 'billingCycle', 'isActive']}
      fields={[
        { name: 'name', label: 'Nama iuran' },
        { name: 'description', label: 'Deskripsi', type: 'textarea' },
        { name: 'defaultAmount', label: 'Nominal', type: 'number' },
        { name: 'billingCycle', label: 'Siklus', type: 'select', options: ['MONTHLY', 'WEEKLY', 'YEARLY', 'ONCE'].map((value) => ({ label: value, value })) }
      ]}
    />
  );
}

export function MonthlyDueBillPage() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [generateMonth, setGenerateMonth] = useState(now.getMonth() + 1);
  const [dueTypeId, setDueTypeId] = useState('');
  const [selected, setSelected] = useState<{ household: ResourceRecord; month: number; bills: ResourceRecord[] } | null>(null);
  const queryClient = useQueryClient();
  const dueTypes = useQuery({ queryKey: ['due-types-options'], queryFn: () => resourceService.list('/dues/due-types') });
  const households = useQuery({ queryKey: ['households-calendar'], queryFn: () => resourceService.list('/households', { limit: 500 }) });
  const bills = useQuery({
    queryKey: ['due-calendar', year, dueTypeId],
    queryFn: () => resourceService.list('/dues/paid-unpaid', { periodYear: year, ...(dueTypeId ? { dueTypeId } : {}) })
  });
  const generate = useMutation({
    mutationFn: () => api.post('/dues/generate-monthly', { month: generateMonth, year, ...(dueTypeId ? { dueTypeId } : {}) }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['due-calendar'] })
  });
  const updateStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => api.patch<unknown, ApiEnvelope<ResourceRecord>>(`/dues/bills/${id}/status`, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['due-calendar'] })
  });

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const billRows = bills.data?.items ?? [];
  const householdRows = households.data?.items ?? [];
  const billsByHouseholdMonth = useMemo(() => {
    const map = new Map<string, ResourceRecord[]>();
    for (const bill of billRows) {
      const key = `${bill.householdId}-${bill.periodMonth}`;
      map.set(key, [...(map.get(key) ?? []), bill]);
    }
    return map;
  }, [billRows]);

  const getCell = (householdId: string, month: number) => {
    const cellBills = billsByHouseholdMonth.get(`${householdId}-${month}`) ?? [];
    if (!cellBills.length) {
      return { bills: cellBills, status: 'EMPTY', amount: 0 };
    }
    const amount = cellBills.reduce((sum, bill) => sum + Number(bill.amount ?? 0), 0);
    const statuses = cellBills.map((bill) => String(bill.status));
    const status = statuses.every((item) => item === 'PAID') ? 'PAID' : statuses.includes('PARTIAL') ? 'PARTIAL' : statuses.includes('OVERDUE') ? 'OVERDUE' : 'UNPAID';
    return { bills: cellBills, status, amount };
  };

  const householdLabel = (household: ResourceRecord) => {
    const familyHead = household.familyHead as ResourceRecord | undefined;
    return String(familyHead?.fullName ?? household.familyCardNumber ?? household.id);
  };

  const updateBillStatus = (billId: string, status: string) => {
    setSelected((current) =>
      current
        ? {
            ...current,
            bills: current.bills.map((bill) => (String(bill.id) === billId ? { ...bill, status } : bill))
          }
        : current
    );
    queryClient.setQueryData<{ items: ResourceRecord[] }>(['due-calendar', year, dueTypeId], (current) =>
      current
        ? {
            ...current,
            items: current.items.map((bill) => (String(bill.id) === billId ? { ...bill, status } : bill))
          }
        : current
    );
    updateStatus.mutate({ id: billId, status });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-950">Kalender Iuran Bulanan</h1>
          <p className="mt-1 text-sm text-slate-600">Pantau iuran per kepala keluarga dalam tampilan bulan. Klik sel bulan untuk ubah status tagihan.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Select className="w-28" value={String(year)} onChange={(event) => setYear(Number(event.target.value))}>
            {[year - 1, year, year + 1].map((item) => <option key={item} value={item}>{item}</option>)}
          </Select>
          <Select className="w-44" value={dueTypeId} onChange={(event) => setDueTypeId(event.target.value)}>
            <option value="">Semua iuran</option>
            {dueTypes.data?.items.map((type) => <option key={String(type.id)} value={String(type.id)}>{String(type.name)}</option>)}
          </Select>
          <Select className="w-28" value={String(generateMonth)} onChange={(event) => setGenerateMonth(Number(event.target.value))}>
            {months.map((month, index) => <option key={month} value={index + 1}>{month}</option>)}
          </Select>
          <Button onClick={() => generate.mutate()} disabled={generate.isPending}>
            <RefreshCw size={16} /> Generate
          </Button>
          <Button className="bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50" onClick={() => window.open(`${import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000'}/api/dues/export?periodYear=${year}`, '_blank')}>
            <Download size={16} /> Ekspor
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900">
          <CalendarDays size={18} /> Kalender {year}
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-[1280px] w-full border-collapse text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="sticky left-0 z-10 w-64 border-b border-slate-200 bg-slate-50 px-4 py-3">Kepala Keluarga</th>
                {months.map((month) => <th key={month} className="border-b border-slate-200 px-3 py-3 text-center">{month}</th>)}
              </tr>
            </thead>
            <tbody>
              {householdRows.map((household) => (
                <tr key={String(household.id)} className="border-b border-slate-100">
                  <td className="sticky left-0 z-10 bg-white px-4 py-3">
                    <div className="font-semibold text-slate-900">{householdLabel(household)}</div>
                    <div className="text-xs text-slate-500">KK {String(household.familyCardNumber ?? '-')} - Rumah {String(household.houseNumber ?? '-')}</div>
                  </td>
                  {months.map((month, index) => {
                    const cell = getCell(String(household.id), index + 1);
                    return (
                      <td key={month} className="px-2 py-2 align-top">
                        <button
                          className="min-h-20 w-full rounded-md border border-slate-200 bg-white p-2 text-left hover:border-brand-500 hover:bg-brand-50 disabled:cursor-not-allowed disabled:bg-slate-50"
                          disabled={!cell.bills.length}
                          onClick={() => setSelected({ household, month: index + 1, bills: cell.bills })}
                        >
                          {cell.bills.length ? (
                            <>
                              <Badge tone={statusTone[cell.status] ?? 'gray'}>{cell.status}</Badge>
                              <div className="mt-2 text-xs font-semibold text-slate-900">{formatCurrency(cell.amount)}</div>
                              <div className="text-[11px] text-slate-500">{cell.bills.length} iuran</div>
                            </>
                          ) : (
                            <span className="text-xs text-slate-400">Belum dibuat</span>
                          )}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={Boolean(selected)} title={`Detail Iuran ${selected ? months[selected.month - 1] : ''} ${year}`} onClose={() => setSelected(null)}>
        <div className="space-y-4">
          <div className="rounded-md bg-slate-50 p-3">
            <p className="font-semibold text-slate-900">{selected ? householdLabel(selected.household) : '-'}</p>
            <p className="text-sm text-slate-500">KK {String(selected?.household.familyCardNumber ?? '-')}</p>
          </div>
          <div className="space-y-2">
            {selected?.bills.map((bill) => {
              const dueType = bill.dueType as ResourceRecord | undefined;
              return (
                <div key={String(bill.id)} className="flex flex-col gap-3 rounded-md border border-slate-200 p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{String(dueType?.name ?? bill.dueTypeId)}</p>
                    <p className="text-sm text-slate-500">{formatCurrency(Number(bill.amount ?? 0))}</p>
                  </div>
                  <Select className="w-full sm:w-40" value={String(bill.status)} onChange={(event) => updateBillStatus(String(bill.id), event.target.value)}>
                    {['UNPAID', 'PARTIAL', 'PAID', 'OVERDUE'].map((status) => <option key={status} value={status}>{status}</option>)}
                  </Select>
                </div>
              );
            })}
          </div>
        </div>
      </Modal>
    </div>
  );
}

export function DuePaymentPage() {
  return (
    <ResourcePage
      title="Pembayaran Iuran"
      description="Catat pembayaran iuran warga dan bukti pembayaran."
      endpoint="/dues/payments"
      columns={['familyHeadName', 'householdFamilyCardNumber', 'dueTypeName', 'billPeriod', 'amountPaid', 'paymentDate', 'paymentMethod', 'billStatus']}
      fields={[
        { name: 'dueBillId', label: 'Tagihan', type: 'resource-select', resource: '/dues/paid-unpaid', placeholder: 'Pilih tagihan', getOptionLabel: (row) => {
          const dueType = row.dueType as ResourceRecord | undefined;
          const household = row.household as ResourceRecord | undefined;
          const head = household?.familyHead as ResourceRecord | undefined;
          return `${String(dueType?.name ?? 'Iuran')} - ${String(head?.fullName ?? household?.familyCardNumber ?? row.householdId)} - ${row.periodMonth}/${row.periodYear} - ${formatCurrency(Number(row.amount ?? 0))}`;
        } },
        { name: 'amountPaid', label: 'Nominal bayar', type: 'number' },
        { name: 'paymentDate', label: 'Tanggal bayar', type: 'date' },
        { name: 'paymentMethod', label: 'Metode bayar' },
        { name: 'notes', label: 'Catatan', type: 'textarea' }
      ]}
    />
  );
}

export function PaidUnpaidMonitoringPage() {
  return <ResourcePage title="Monitoring Lunas/Belum" description="Daftar warga atau rumah tangga yang sudah dan belum membayar." endpoint="/dues/paid-unpaid" columns={['dueTypeId', 'householdId', 'amount', 'status', 'periodMonth', 'periodYear']} exportPath="/dues/export" />;
}
