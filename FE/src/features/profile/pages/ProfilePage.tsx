import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { getActiveAccess, getCurrentUser } from '../../../lib/auth';
import { roleLabels } from '../../../lib/constants';

export function ProfilePage() {
  const user = getCurrentUser();
  const access = getActiveAccess();

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-950">Profil Saya</h1>
        <p className="mt-1 text-sm text-slate-600">Informasi akun dan akses aktif.</p>
      </div>
      <Card className="p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">{user?.fullName ?? '-'}</h2>
            <p className="text-sm text-slate-600">{user?.email ?? '-'}</p>
          </div>
          <Badge tone="green">{roleLabels[access?.roleCode ?? ''] ?? access?.roleCode ?? '-'}</Badge>
        </div>
        <dl className="mt-6 grid gap-4 md:grid-cols-2">
          <div><dt className="text-xs font-semibold uppercase text-slate-500">Tenant</dt><dd className="mt-1 text-sm">{access?.tenantId ?? 'Platform'}</dd></div>
          <div><dt className="text-xs font-semibold uppercase text-slate-500">RW</dt><dd className="mt-1 text-sm">{access?.rwId ?? '-'}</dd></div>
          <div><dt className="text-xs font-semibold uppercase text-slate-500">RT</dt><dd className="mt-1 text-sm">{access?.rtId ?? '-'}</dd></div>
          <div><dt className="text-xs font-semibold uppercase text-slate-500">Status Akun</dt><dd className="mt-1 text-sm">{user?.status ?? '-'}</dd></div>
        </dl>
      </Card>
    </div>
  );
}
