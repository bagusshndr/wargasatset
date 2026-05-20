import { NavLink } from 'react-router-dom';
import { Box, ChevronDown, X } from 'lucide-react';
import { menuItems, canAccess } from '../../lib/permissions';
import { getActiveAccess } from '../../lib/auth';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';

export function Sidebar({ open, collapsed, onClose }: { open: boolean; collapsed: boolean; onClose: () => void }) {
  const access = getActiveAccess();
  const visibleItems = menuItems.filter((item) => canAccess(item, access));

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-40 border-r border-slate-900 bg-slate-950 text-slate-100 shadow-xl transition-all duration-200 lg:static lg:translate-x-0',
        collapsed ? 'w-20' : 'w-72',
        open ? 'translate-x-0' : '-translate-x-full'
      )}
    >
      <div className={cn('flex h-16 items-center border-b border-slate-800 px-4', collapsed ? 'justify-center' : 'justify-between')}>
        <div className={cn('flex min-w-0 items-center gap-3', collapsed && 'justify-center')}>
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-brand-500 text-white">
            <Box size={20} />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <div className="truncate text-lg font-semibold text-white">WargaSatSet</div>
              <div className="truncate text-xs text-slate-400">Urusan warga jadi sat-set.</div>
            </div>
          )}
        </div>
        <Button className="h-9 w-9 bg-slate-900 p-0 text-slate-300 shadow-none ring-1 ring-slate-700 hover:bg-slate-800 lg:hidden" onClick={onClose} aria-label="Tutup menu">
          <X size={18} />
        </Button>
      </div>
      <nav className="space-y-1 px-3 py-4">
        {!collapsed && <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Main</div>}
        {visibleItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                cn(
                  'group flex h-11 items-center rounded-md text-sm font-medium text-slate-300 transition hover:bg-slate-900 hover:text-white',
                  collapsed ? 'justify-center px-0' : 'justify-between px-3',
                  isActive && 'bg-brand-600 text-white'
                )
              }
            >
              <span className={cn('flex min-w-0 items-center gap-3', collapsed && 'justify-center')}>
                <Icon size={18} />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </span>
              {!collapsed && <ChevronDown size={14} className="text-slate-500 opacity-0 transition group-hover:opacity-100" />}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
