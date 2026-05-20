import { Outlet, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { isAuthenticated } from '../../lib/auth';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { cn } from '../../lib/utils';

export function DashboardLayout() {
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('wss-sidebar-collapsed') === 'true');

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  const toggleSidebar = () => {
    const next = !collapsed;
    setCollapsed(next);
    localStorage.setItem('wss-sidebar-collapsed', String(next));
  };

  return (
    <div className={cn('min-h-screen bg-[#f4f6f8] lg:grid', collapsed ? 'lg:grid-cols-[84px_1fr]' : 'lg:grid-cols-[288px_1fr]')}>
      <Sidebar open={open} collapsed={collapsed} onClose={() => setOpen(false)} />
      {open && <button className="fixed inset-0 z-30 bg-slate-950/20 lg:hidden" aria-label="Tutup menu" onClick={() => setOpen(false)} />}
      <div className="min-w-0">
        <Navbar onMenu={() => setOpen(true)} onToggleSidebar={toggleSidebar} collapsed={collapsed} />
        <main className="px-4 py-6 lg:px-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
