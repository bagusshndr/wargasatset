import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Bell, Mail, Menu, Moon, Settings, LogOut, UserRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { clearSession, getActiveAccess, getCurrentUser } from '../../lib/auth';
import { roleLabels } from '../../lib/constants';
import { formatDate } from '../../lib/formatters';
import { notificationService } from '../../features/notifications/services/notificationService';
import { Button } from '../ui/Button';

export function Navbar({ onMenu, onToggleSidebar, collapsed }: { onMenu: () => void; onToggleSidebar: () => void; collapsed: boolean }) {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const access = getActiveAccess();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const queryClient = useQueryClient();
  const notifications = useQuery({ queryKey: ['notifications'], queryFn: notificationService.list, refetchInterval: 30000 });
  const markRead = useMutation({
    mutationFn: notificationService.markRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] })
  });
  const markAllRead = useMutation({
    mutationFn: notificationService.markAllRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] })
  });

  const openNotification = (item: Record<string, unknown>) => {
    if (!item.readAt) markRead.mutate(String(item.id));
    setNotificationsOpen(false);
    if (item.link) navigate(String(item.link));
  };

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
          <div className="relative">
            <Button className="relative h-9 w-9 bg-white p-0 text-slate-600 shadow-none hover:bg-slate-50" aria-label="Notifikasi" onClick={() => setNotificationsOpen((value) => !value)}>
              <Bell size={17} />
              {Boolean(notifications.data?.unreadCount) && <span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white">{notifications.data?.unreadCount}</span>}
            </Button>
            {notificationsOpen && (
              <div className="absolute right-0 top-11 z-50 w-80 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                  <p className="text-sm font-semibold text-slate-900">Notifikasi</p>
                  <button className="text-xs font-semibold text-brand-700" onClick={() => markAllRead.mutate()}>Tandai dibaca</button>
                </div>
                <div className="max-h-96 divide-y divide-slate-100 overflow-y-auto">
                  {!notifications.data?.items.length ? (
                    <p className="px-4 py-6 text-center text-sm text-slate-500">Belum ada notifikasi.</p>
                  ) : notifications.data.items.map((item) => (
                    <button key={String(item.id)} className={`block w-full px-4 py-3 text-left hover:bg-slate-50 ${item.readAt ? 'bg-white' : 'bg-brand-50/70'}`} onClick={() => openNotification(item as Record<string, unknown>)}>
                      <p className="text-sm font-semibold text-slate-900">{String(item.title)}</p>
                      <p className="mt-1 text-xs text-slate-600">{String(item.message)}</p>
                      <p className="mt-1 text-[11px] text-slate-400">{formatDate(String(item.createdAt))}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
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
