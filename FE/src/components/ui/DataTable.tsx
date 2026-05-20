import { ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Pencil } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Badge } from './Badge';
import { Button } from './Button';
import { Select } from './Select';
import { Table, Td, Th } from './Table';
import { statusTone } from '../../lib/constants';
import type { ResourceRecord } from '../../types';

interface DataTableProps {
  rows: ResourceRecord[];
  columns: string[];
  onEdit?: (row: ResourceRecord) => void;
}

export function DataTable({ rows, columns, onEdit }: DataTableProps) {
  const [sortKey, setSortKey] = useState(columns[0] ?? '');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const sortedRows = useMemo(() => {
    const copy = [...rows];
    if (!sortKey) return copy;
    return copy.sort((a, b) => {
      const aValue = normalizeSortValue(a[sortKey]);
      const bValue = normalizeSortValue(b[sortKey]);
      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [rows, sortDirection, sortKey]);

  const totalPages = Math.max(Math.ceil(sortedRows.length / pageSize), 1);
  const currentPage = Math.min(page, totalPages);
  const start = sortedRows.length ? (currentPage - 1) * pageSize + 1 : 0;
  const end = Math.min(currentPage * pageSize, sortedRows.length);
  const pageRows = sortedRows.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const changeSort = (column: string) => {
    if (sortKey === column) {
      setSortDirection((current) => (current === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(column);
      setSortDirection('asc');
    }
    setPage(1);
  };

  return (
    <div className="space-y-4">
      <Table>
        <thead>
          <tr>
            {columns.map((column) => (
              <Th key={column}>
                <button className="inline-flex items-center gap-1 font-semibold" onClick={() => changeSort(column)}>
                  {formatHeader(column)}
                  <ChevronDown className={sortKey === column && sortDirection === 'desc' ? 'rotate-180 text-brand-600' : 'text-slate-400'} size={14} />
                </button>
              </Th>
            ))}
            {onEdit && <Th>Aksi</Th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {pageRows.map((row, index) => (
            <tr key={String(row.id ?? JSON.stringify(row))} className={index % 2 === 0 ? 'bg-slate-100/80 hover:bg-brand-50/80' : 'bg-white hover:bg-brand-50/80'}>
              {columns.map((column) => {
                const value = row[column];
                const isStatus = column.toLowerCase().includes('status') || ['status'].includes(column);
                return <Td key={column}>{isStatus && value ? <Badge tone={statusTone[String(value)] ?? 'gray'}>{String(value)}</Badge> : formatCell(value)}</Td>;
              })}
              {onEdit && (
                <Td>
                  <Button className="h-8 bg-white px-2 text-slate-700 shadow-none ring-1 ring-slate-300 hover:bg-slate-50" onClick={() => onEdit(row)} aria-label="Edit">
                    <Pencil size={14} /> Edit
                  </Button>
                </Td>
              )}
            </tr>
          ))}
        </tbody>
      </Table>
      <div className="flex flex-col gap-3 border-t border-slate-200 pt-4 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <span>
            Showing <strong>{start}</strong> to <strong>{end}</strong> of <strong>{sortedRows.length}</strong> entries
          </span>
          <label className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">Show</span>
            <Select
              className="h-9 w-20"
              value={String(pageSize)}
              onChange={(event) => {
                setPageSize(Number(event.target.value));
                setPage(1);
              }}
            >
              {[5, 10, 25, 50].map((value) => <option key={value} value={value}>{value}</option>)}
            </Select>
          </label>
        </div>
        <div className="flex items-center gap-1">
          <Button className="h-9 w-9 bg-white p-0 text-slate-700 shadow-none ring-1 ring-slate-200 hover:bg-slate-50" disabled={currentPage === 1} onClick={() => setPage(1)} aria-label="Halaman awal">
            <ChevronsLeft size={16} />
          </Button>
          <Button className="h-9 w-9 bg-white p-0 text-slate-700 shadow-none ring-1 ring-slate-200 hover:bg-slate-50" disabled={currentPage === 1} onClick={() => setPage((value) => Math.max(value - 1, 1))} aria-label="Halaman sebelumnya">
            <ChevronLeft size={16} />
          </Button>
          {Array.from({ length: Math.min(totalPages, 5) }).map((_, index) => {
            const pageNumber = getPageNumber(currentPage, totalPages, index);
            return (
              <Button
                key={pageNumber}
                className={pageNumber === currentPage ? 'h-9 w-9 p-0' : 'h-9 w-9 bg-white p-0 text-slate-700 shadow-none ring-1 ring-slate-200 hover:bg-slate-50'}
                onClick={() => setPage(pageNumber)}
              >
                {pageNumber}
              </Button>
            );
          })}
          <Button className="h-9 w-9 bg-white p-0 text-slate-700 shadow-none ring-1 ring-slate-200 hover:bg-slate-50" disabled={currentPage === totalPages} onClick={() => setPage((value) => Math.min(value + 1, totalPages))} aria-label="Halaman berikutnya">
            <ChevronRight size={16} />
          </Button>
          <Button className="h-9 w-9 bg-white p-0 text-slate-700 shadow-none ring-1 ring-slate-200 hover:bg-slate-50" disabled={currentPage === totalPages} onClick={() => setPage(totalPages)} aria-label="Halaman akhir">
            <ChevronsRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}

function formatHeader(value: string) {
  return value.replace(/([A-Z])/g, ' $1').replace(/^./, (letter) => letter.toUpperCase());
}

function formatCell(value: ResourceRecord[string]) {
  if (value === null || value === undefined || value === '') return '-';
  if (typeof value === 'object') return '-';
  const text = String(value);
  if (/^\d{4}-\d{2}-\d{2}T/.test(text)) return text.slice(0, 10);
  return text;
}

function normalizeSortValue(value: ResourceRecord[string]) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'number') return value;
  if (typeof value === 'boolean') return value ? 1 : 0;
  if (typeof value === 'object') return '';
  return String(value).toLowerCase();
}

function getPageNumber(currentPage: number, totalPages: number, index: number) {
  if (totalPages <= 5) return index + 1;
  if (currentPage <= 3) return index + 1;
  if (currentPage >= totalPages - 2) return totalPages - 4 + index;
  return currentPage - 2 + index;
}
