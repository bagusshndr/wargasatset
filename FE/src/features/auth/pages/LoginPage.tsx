import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../../components/layout/AuthLayout';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { loginSchema, type LoginInput } from '../schemas/authSchemas';
import { authService } from '../services/authService';

export function LoginPage() {
  const navigate = useNavigate();
  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: 'rtadmin@wargasatset.test', password: 'password123' }
  });
  const login = useMutation({
    mutationFn: authService.login,
    onSuccess: () => navigate('/dashboard')
  });

  return (
    <AuthLayout title="Masuk ke akun" subtitle="Gunakan akun sesuai peran RT/RW, kelurahan, atau warga.">
      <form className="space-y-4" onSubmit={form.handleSubmit((value) => login.mutate(value))}>
        <label className="block text-sm font-medium text-slate-700">
          Email
          <Input className="mt-1" {...form.register('email')} />
          <span className="text-xs text-rose-600">{form.formState.errors.email?.message}</span>
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Password
          <Input className="mt-1" type="password" {...form.register('password')} />
          <span className="text-xs text-rose-600">{form.formState.errors.password?.message}</span>
        </label>
        {login.isError && <p className="text-sm text-rose-600">Login gagal. Periksa email dan password.</p>}
        <Button type="submit" className="w-full" disabled={login.isPending}>{login.isPending ? 'Memproses...' : 'Masuk'}</Button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-600">Belum punya akun warga? <Link className="font-semibold text-brand-700" to="/register">Daftar warga</Link></p>
    </AuthLayout>
  );
}
