import { ReactNode } from 'react';
import { cn } from '../../lib/utils';

export function Tabs({ tabs, active, onChange }: { tabs: string[]; active: string; onChange: (tab: string) => void }) {
  return <div className="inline-flex rounded-md border border-slate-200 bg-white p-1">{tabs.map((tab) => <button key={tab} className={cn('rounded px-3 py-1.5 text-sm', active === tab ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-50')} onClick={() => onChange(tab)}>{tab}</button>)}</div>;
}

export function TabPanel({ children }: { children: ReactNode }) {
  return <div className="mt-4">{children}</div>;
}
