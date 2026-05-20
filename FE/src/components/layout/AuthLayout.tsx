import { ReactNode } from 'react';

export function AuthLayout({ children, title, subtitle }: { children: ReactNode; title: string; subtitle: string }) {
  return (
    <main className="grid min-h-screen bg-slate-50 lg:grid-cols-[1fr_520px]">
      <section className="hidden bg-[url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center lg:block">
        <div className="flex h-full items-end bg-slate-950/45 p-12 text-white">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-100">WargaSatSet</p>
            <h1 className="mt-3 max-w-xl text-5xl font-semibold leading-tight">Urusan warga jadi sat-set.</h1>
            <p className="mt-4 max-w-lg text-base text-slate-100">Platform administrasi RT/RW dan kelurahan untuk data warga, iuran, kas, laporan, pengumuman, dan surat pengantar.</p>
          </div>
        </div>
      </section>
      <section className="flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <p className="text-sm font-semibold text-brand-700">WargaSatSet</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-950">{title}</h2>
            <p className="mt-2 text-sm text-slate-600">{subtitle}</p>
          </div>
          {children}
        </div>
      </section>
    </main>
  );
}
