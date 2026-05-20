import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../../components/layout/AuthLayout';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { registerSchema, type RegisterInput } from '../schemas/authSchemas';
import { authService } from '../services/authService';

export function RegisterPage() {
  const navigate = useNavigate();
  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', email: '', password: '', phoneNumber: '' }
  });
  const register = useMutation({
    mutationFn: authService.register,
    onSuccess: () => navigate('/login')
  });

  return (
    <AuthLayout title="Daftar warga" subtitle="Pendaftaran publik hanya membuat akun CITIZEN dan perlu diverifikasi pengurus.">
      <form className="space-y-4" onSubmit={form.handleSubmit((value) => register.mutate(value))}>
        <label className="block text-sm font-medium text-slate-700">Nama lengkap<Input className="mt-1" {...form.register('fullName')} /></label>
        <label className="block text-sm font-medium text-slate-700">Email<Input className="mt-1" {...form.register('email')} /></label>
        <label className="block text-sm font-medium text-slate-700">Nomor HP<Input className="mt-1" {...form.register('phoneNumber')} /></label>
        <label className="block text-sm font-medium text-slate-700">Password<Input className="mt-1" type="password" {...form.register('password')} /></label>
        {register.isError && <p className="text-sm text-rose-600">Pendaftaran gagal. Pastikan email belum digunakan.</p>}
        <Button type="submit" className="w-full" disabled={register.isPending}>{register.isPending ? 'Mengirim...' : 'Daftar'}</Button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-600">Sudah punya akun? <Link className="font-semibold text-brand-700" to="/login">Masuk</Link></p>
    </AuthLayout>
  );
}
