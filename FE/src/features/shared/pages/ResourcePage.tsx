import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Download, Plus, Search, Table2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { DataTable } from '../../../components/ui/DataTable';
import { EmptyState } from '../../../components/ui/EmptyState';
import { Input } from '../../../components/ui/Input';
import { LoadingSkeleton } from '../../../components/ui/LoadingSkeleton';
import { Modal } from '../../../components/ui/Modal';
import { Select } from '../../../components/ui/Select';
import { Textarea } from '../../../components/ui/Textarea';
import { resourceService } from '../services/resourceService';
import type { ResourceRecord } from '../../../types';

export interface ResourceField {
  name: string;
  label: string;
  type?: 'text' | 'number' | 'date' | 'textarea' | 'select' | 'resource-select';
  options?: Array<{ label: string; value: string }>;
  resource?: string;
  valueField?: string;
  labelField?: string;
  descriptionField?: string;
  placeholder?: string;
  params?: Record<string, unknown>;
  getOptionLabel?: (row: ResourceRecord) => string;
}

interface ResourcePageProps {
  title: string;
  description: string;
  endpoint: string;
  columns: string[];
  fields?: ResourceField[];
  exportPath?: string;
}

export function ResourcePage({ title, description, endpoint, columns, fields = [], exportPath }: ResourcePageProps) {
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ResourceRecord>({});
  const queryClient = useQueryClient();
  const queryKey = useMemo(() => [endpoint, search], [endpoint, search]);
  const query = useQuery({ queryKey, queryFn: () => resourceService.list(endpoint, search ? { search } : undefined) });
  const create = useMutation({
    mutationFn: (body: ResourceRecord) => resourceService.create(endpoint, buildPayload(body, fields)),
    onSuccess: () => {
      setOpen(false);
      setEditingId(null);
      setForm({});
      queryClient.invalidateQueries({ queryKey: [endpoint] });
    }
  });
  const update = useMutation({
    mutationFn: (body: ResourceRecord) => resourceService.update(endpoint, editingId as string, buildPayload(body, fields)),
    onSuccess: () => {
      setOpen(false);
      setEditingId(null);
      setForm({});
      queryClient.invalidateQueries({ queryKey: [endpoint] });
    }
  });

  const rows = query.data?.items ?? [];
  const filteredRows = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return rows;
    return rows.filter((row) =>
      columns.some((column) => {
        const value = row[column];
        return value !== null && value !== undefined && typeof value !== 'object' && String(value).toLowerCase().includes(keyword);
      })
    );
  }, [columns, rows, search]);
  const canEdit = fields.length > 0;

  const openCreate = () => {
    setEditingId(null);
    setForm({});
    setOpen(true);
  };

  const openEdit = (row: ResourceRecord) => {
    setEditingId(String(row.id));
    setForm(row);
    setOpen(true);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-lg border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-950">{title}</h1>
            <p className="mt-1 max-w-3xl text-sm text-slate-600">{description}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {exportPath && (
              <Button className="bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50" onClick={() => window.open(`${import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000'}/api${exportPath}`, '_blank')}>
                <Download size={16} /> Ekspor
              </Button>
            )}
            {fields.length > 0 && (
              <Button onClick={openCreate}>
                <Plus size={16} /> Tambah
              </Button>
            )}
          </div>
        </div>
      </div>

      <Card className="overflow-hidden rounded-lg border-slate-200 p-0">
        <div className="border-b border-slate-200 bg-white px-5 py-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-md bg-brand-50 text-brand-700">
                <Table2 size={18} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-950">Pagination & Sort</h2>
                <p className="text-sm text-slate-500">Tabel dengan pencarian, sorting kolom, jumlah baris, dan pagination.</p>
              </div>
            </div>
            <div className="flex w-full items-center gap-2 md:w-96">
              <Search size={18} className="shrink-0 text-slate-400" />
              <Input placeholder="Cari data..." value={search} onChange={(event) => setSearch(event.target.value)} />
            </div>
          </div>
        </div>
        <div className="p-5">
          {query.isLoading ? <LoadingSkeleton /> : filteredRows.length ? <DataTable rows={filteredRows} columns={columns} onEdit={canEdit ? openEdit : undefined} /> : <EmptyState />}
        </div>
      </Card>

      <Modal open={open} title={`${editingId ? 'Edit' : 'Tambah'} ${title}`} onClose={() => setOpen(false)}>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={(event) => { event.preventDefault(); editingId ? update.mutate(form) : create.mutate(form); }}>
          {fields.map((field) => (
            <ResourceFieldInput key={field.name} field={field} value={form[field.name]} onChange={(value) => setForm((prev) => ({ ...prev, [field.name]: value }))} />
          ))}
          {(create.isError || update.isError) && <p className="md:col-span-2 text-sm text-rose-600">Gagal menyimpan data. Periksa field wajib dan hak akses.</p>}
          <div className="flex justify-end gap-2 md:col-span-2">
            <Button className="bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50" onClick={() => setOpen(false)}>Batal</Button>
            <Button type="submit" disabled={create.isPending || update.isPending}>{create.isPending || update.isPending ? 'Menyimpan...' : 'Simpan'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

function buildPayload(body: ResourceRecord, fields: ResourceField[]) {
  return Object.fromEntries(
    fields
      .map((field) => [field.name, body[field.name]] as const)
      .filter(([, value]) => value !== '' && value !== undefined)
  ) as ResourceRecord;
}

function ResourceFieldInput({ field, value, onChange }: { field: ResourceField; value: ResourceRecord[string]; onChange: (value: ResourceRecord[string]) => void }) {
  const optionsQuery = useQuery({
    queryKey: ['resource-options', field.resource, field.params],
    queryFn: () => resourceService.list(field.resource as string, field.params),
    enabled: field.type === 'resource-select' && Boolean(field.resource)
  });

  const resourceOptions = optionsQuery.data?.items ?? [];

  return (
    <label className="block text-sm font-medium text-slate-700">
      {field.label}
      {field.type === 'textarea' ? (
        <Textarea className="mt-1" value={String(value ?? '')} onChange={(event) => onChange(event.target.value)} />
      ) : field.type === 'select' ? (
        <Select className="mt-1" value={String(value ?? '')} onChange={(event) => onChange(event.target.value)}>
          <option value="">{field.placeholder ?? 'Pilih'}</option>
          {field.options?.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </Select>
      ) : field.type === 'resource-select' ? (
        <Select className="mt-1" value={String(value ?? '')} onChange={(event) => onChange(event.target.value)} disabled={optionsQuery.isLoading}>
          <option value="">{optionsQuery.isLoading ? 'Memuat...' : field.placeholder ?? 'Pilih data'}</option>
          {resourceOptions.map((option) => {
            const optionValue = String(option[field.valueField ?? 'id'] ?? '');
            const label = field.getOptionLabel
              ? field.getOptionLabel(option)
              : `${String(option[field.labelField ?? 'name'] ?? option.fullName ?? option.title ?? optionValue)}${field.descriptionField && option[field.descriptionField] ? ` - ${String(option[field.descriptionField])}` : ''}`;
            return <option key={optionValue} value={optionValue}>{label}</option>;
          })}
        </Select>
      ) : (
        <Input
          className="mt-1"
          type={field.type === 'number' ? 'number' : field.type === 'date' ? 'date' : 'text'}
          value={field.type === 'date' ? String(value ?? '').slice(0, 10) : String(value ?? '')}
          onChange={(event) => onChange(field.type === 'number' ? Number(event.target.value) : event.target.value)}
        />
      )}
    </label>
  );
}
