import { Bell, Mail, Menu, Moon, Settings, LogOut, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { clearSession, getActiveAccess, getCurrentUser } from '../../lib/auth';
import { roleLabels } from '../../lib/constants';
import { Button } from '../ui/Button';

export function Navbar({ onMenu, onToggleSidebar, collapsed }: { onMenu: () => void; onToggleSidebar: () => void; collapsed: boolean }) {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const access = getActiveAccess();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur lg:px-6">
      <div className="flex items-center gap-3">
        <Button className="h-10 w-10 bg-white p-0 text-slate-700 shadow-none ring-1 ring-slate-200 hover:bg-slate-50 lg:hidden" onClick={onMenu} aria-label="Buka menu">
          <Menu size={18} />
        </Button>
        <Button className="hidden h-10 w-10 bg-white p-0 text-slate-700 shadow-none ring-1 ring-slate-200 hover:bg-slate-50 lg:inline-flex" onClick={onToggleSidebar} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
          <Menu size={18} />
        </Button>
        <div>
          <p className="text-sm font-semibold text-slate-950">Dashboard Operasional</p>
          <p className="text-xs text-slate-500">{access ? roleLabels[access.roleCode] ?? access.roleCode : 'Belum memilih akses'}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-1 md:flex">
          <Button className="h-9 w-9 bg-white p-0 text-slate-600 shadow-none hover:bg-slate-50" aria-label="Pesan"><Mail size={17} /></Button>
          <Button className="h-9 w-9 bg-white p-0 text-slate-600 shadow-none hover:bg-slate-50" aria-label="Notifikasi"><Bell size={17} /></Button>
          <Button className="h-9 w-9 bg-white p-0 text-slate-600 shadow-none hover:bg-slate-50" aria-label="Pengaturan"><Settings size={17} /></Button>
          <Button className="h-9 w-9 bg-white p-0 text-slate-600 shadow-none hover:bg-slate-50" aria-label="Mode gelap"><Moon size={17} /></Button>
        </div>
        <div className="hidden items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700 sm:flex">
          <UserRound size={16} />
          <span className="max-w-40 truncate">{user?.fullName ?? 'Pengguna'}</span>
        </div>
        <Button
          className="h-10 w-10 bg-white p-0 text-slate-700 shadow-none ring-1 ring-slate-200 hover:bg-slate-50"
          aria-label="Keluar"
          onClick={() => {
            clearSession();
            navigate('/login');
          }}
        >
          <LogOut size={18} />
        </Button>
      </div>
    </header>
  );
}
