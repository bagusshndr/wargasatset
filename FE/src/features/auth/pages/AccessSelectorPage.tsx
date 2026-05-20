import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../../components/layout/AuthLayout';
import { Button } from '../../../components/ui/Button';
import { getAccesses } from '../../../lib/auth';
import { roleLabels } from '../../../lib/constants';
import { authService } from '../services/authService';

export function AccessSelectorPage() {
  const navigate = useNavigate();
  const accesses = getAccesses();
  const selectAccess = useMutation({
    mutationFn: authService.selectAccess,
    onSuccess: () => navigate('/dashboard')
  });

  return (
    <AuthLayout title="Pilih akses" subtitle="Gunakan akses aktif untuk membatasi data tenant dan wilayah.">
      <div className="space-y-3">
        {accesses.map((access) => (
          <button key={access.id} className="w-full rounded-lg border border-slate-200 bg-white p-4 text-left hover:border-brand-500 hover:bg-brand-50" onClick={() => selectAccess.mutate(access.id)}>
            <p className="font-semibold text-slate-950">{roleLabels[access.roleCode] ?? access.roleCode}</p>
            <p className="text-sm text-slate-500">Tenant: {access.tenantId ?? 'Platform'}</p>
          </button>
        ))}
        <Button className="w-full" onClick={() => navigate('/dashboard')}>Lanjut ke dashboard</Button>
      </div>
    </AuthLayout>
  );
}
