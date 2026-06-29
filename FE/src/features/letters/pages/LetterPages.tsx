import { type ReactNode, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CheckCircle2, Download, Eye, FileCheck2, FilePlus2, PenLine, QrCode, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { EmptyState } from '../../../components/ui/EmptyState';
import { Input } from '../../../components/ui/Input';
import { LoadingSkeleton } from '../../../components/ui/LoadingSkeleton';
import { Modal } from '../../../components/ui/Modal';
import { Select } from '../../../components/ui/Select';
import { Textarea } from '../../../components/ui/Textarea';
import { Toast } from '../../../components/ui/Toast';
import { getActiveAccess } from '../../../lib/auth';
import { statusTone } from '../../../lib/constants';
import { formatDate } from '../../../lib/formatters';
import type { ResourceRecord } from '../../../types';
import { ResourcePage } from '../../shared/pages/ResourcePage';
import { letterService, publicDownloadUrl, type LetterPreview } from '../services/letterService';

const reviewActions = [
  { value: 'UNDER_REVIEW', label: 'Mulai pemeriksaan' },
  { value: 'REVISION_REQUIRED', label: 'Minta revisi' },
  { value: 'APPROVED', label: 'Setujui' },
  { value: 'REJECTED', label: 'Tolak' }
];

export function LetterTypePage() {
  return (
    <ResourcePage
      title="Jenis Surat"
      description="Jenis surat menggunakan satu template universal. Kode dipakai untuk nomor surat resmi."
      endpoint="/letters/types"
      columns={['code', 'name', 'description', 'isActive']}
      fields={[
        { name: 'code', label: 'Kode surat' },
        { name: 'name', label: 'Nama surat' },
        { name: 'description', label: 'Deskripsi', type: 'textarea' }
      ]}
    />
  );
}

export function LetterRequestPage() {
  const access = getActiveAccess();
  const isCitizen = access?.roleCode === 'CITIZEN';
  const isRtAdmin = access?.roleCode === 'RT_ADMIN';
  const queryClient = useQueryClient();
  const [requestOpen, setRequestOpen] = useState(false);
  const [signerOpen, setSignerOpen] = useState(false);
  const [letterTypeId, setLetterTypeId] = useState('');
  const [purpose, setPurpose] = useState('');
  const [preview, setPreview] = useState<LetterPreview | null>(null);
  const [signerForm, setSignerForm] = useState<ResourceRecord>({});
  const [toast, setToast] = useState('');

  const requests = useQuery({ queryKey: ['letter-requests'], queryFn: () => letterService.list() });
  const types = useQuery({ queryKey: ['letter-types'], queryFn: letterService.types });
  const signer = useQuery({
    queryKey: ['letter-signer-profile'],
    queryFn: letterService.signerProfile,
    enabled: isRtAdmin
  });

  const previewMutation = useMutation({
    mutationFn: () => letterService.preview({ letterTypeId, purpose }),
    onSuccess: setPreview
  });
  const createMutation = useMutation({
    mutationFn: () => letterService.create({ letterTypeId, purpose }),
    onSuccess: () => {
      setRequestOpen(false);
      setLetterTypeId('');
      setPurpose('');
      setPreview(null);
      setToast('Permohonan surat berhasil dikirim ke RT.');
      queryClient.invalidateQueries({ queryKey: ['letter-requests'] });
    }
  });
  const signerMutation = useMutation({
    mutationFn: () => letterService.saveSignerProfile(signerForm),
    onSuccess: () => {
      setSignerOpen(false);
      setToast('Profil penandatangan berhasil disimpan.');
      queryClient.invalidateQueries({ queryKey: ['letter-signer-profile'] });
    }
  });

  const openSigner = () => {
    setSignerForm(signer.data ?? { fullName: '', position: 'Ketua RT', isActive: true });
    setSignerOpen(true);
  };

  const rows = requests.data?.items ?? [];

  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-slate-950">{isCitizen ? 'Pengajuan Surat Saya' : 'Permohonan Surat Warga'}</h1>
            <p className="mt-1 text-sm text-slate-600">
              {isCitizen ? 'Pilih tipe surat dan isi alasan. Data identitas diambil otomatis dari data warga terverifikasi.' : 'Periksa, setujui, dan tandatangani surat warga secara digital.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {isRtAdmin && (
              <Button className="bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50" onClick={openSigner}>
                <PenLine size={16} /> Profil Penandatangan
              </Button>
            )}
            {isCitizen && (
              <Button onClick={() => setRequestOpen(true)}>
                <FilePlus2 size={16} /> Ajukan Surat
              </Button>
            )}
          </div>
        </div>
      </section>

      {isRtAdmin && (
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-md bg-brand-50 text-brand-700"><QrCode size={20} /></div>
            <div>
              <p className="font-semibold text-slate-950">Tanda tangan digital RT</p>
              <p className="text-sm text-slate-600">
                {signer.data ? `${String(signer.data.fullName)} · ${String(signer.data.position)} · ${signer.data.isActive ? 'Aktif' : 'Tidak aktif'}` : 'Profil penandatangan belum tersedia. Surat tidak dapat ditandatangani.'}
              </p>
            </div>
          </div>
        </Card>
      )}

      <Card className="overflow-hidden">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="font-semibold text-slate-950">Daftar Permohonan</h2>
          <p className="text-sm text-slate-500">Klik detail untuk melihat data warga, riwayat, dan tindakan yang tersedia.</p>
        </div>
        <div className="divide-y divide-slate-200">
          {requests.isLoading ? (
            <div className="p-5"><LoadingSkeleton /></div>
          ) : !rows.length ? (
            <div className="p-5"><EmptyState /></div>
          ) : (
            rows.map((row) => (
              <div key={String(row.id)} className="flex flex-col gap-3 px-5 py-4 hover:bg-slate-50 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-slate-950">{String(row.letterTypeName)}</p>
                    <Badge tone={statusTone[String(row.status)] ?? 'gray'}>{statusLabel(String(row.status))}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{String(row.purpose)}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {String(row.requestNumber)} · {isCitizen ? formatDate(String(row.createdAt)) : `${String(row.citizenName)} · ${formatDate(String(row.createdAt))}`}
                  </p>
                </div>
                <Link to={`/letters/requests/${String(row.id)}`}>
                  <Button className="bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"><Eye size={16} /> Detail</Button>
                </Link>
              </div>
            ))
          )}
        </div>
      </Card>

      <Modal open={requestOpen} title="Ajukan Surat" onClose={() => setRequestOpen(false)}>
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Tipe surat
            <Select className="mt-1" value={letterTypeId} onChange={(event) => { setLetterTypeId(event.target.value); setPreview(null); }}>
              <option value="">Pilih tipe surat</option>
              {types.data?.map((item) => <option key={String(item.id)} value={String(item.id)}>{String(item.name)}</option>)}
            </Select>
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Alasan atau keperluan
            <Textarea className="mt-1" value={purpose} onChange={(event) => { setPurpose(event.target.value); setPreview(null); }} placeholder="Contoh: Pengajuan pinjaman" />
          </label>
          {preview && <LetterPreviewCard preview={preview} />}
          {(previewMutation.isError || createMutation.isError) && <p className="text-sm text-rose-600">Permohonan gagal diproses. Pastikan data warga sudah aktif dan seluruh field terisi.</p>}
          <div className="flex justify-end gap-2">
            <Button className="bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50" disabled={!letterTypeId || !purpose.trim()} onClick={() => previewMutation.mutate()}>
              <Eye size={16} /> Preview
            </Button>
            <Button disabled={!preview || createMutation.isPending} onClick={() => createMutation.mutate()}>
              {createMutation.isPending ? 'Mengirim...' : 'Konfirmasi & Kirim'}
            </Button>
          </div>
        </div>
      </Modal>

      <Modal open={signerOpen} title="Profil Penandatangan RT" onClose={() => setSignerOpen(false)}>
        <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); signerMutation.mutate(); }}>
          <label className="block text-sm font-medium text-slate-700">Nama penandatangan<Input className="mt-1" value={String(signerForm.fullName ?? '')} onChange={(event) => setSignerForm((value) => ({ ...value, fullName: event.target.value }))} /></label>
          <label className="block text-sm font-medium text-slate-700">Jabatan<Input className="mt-1" value={String(signerForm.position ?? 'Ketua RT')} onChange={(event) => setSignerForm((value) => ({ ...value, position: event.target.value }))} /></label>
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input type="checkbox" checked={signerForm.isActive !== false} onChange={(event) => setSignerForm((value) => ({ ...value, isActive: event.target.checked }))} />
            Profil aktif dan dapat menandatangani surat
          </label>
          {signerMutation.isError && <p className="text-sm text-rose-600">Profil gagal disimpan.</p>}
          <div className="flex justify-end"><Button type="submit">Simpan Profil</Button></div>
        </form>
      </Modal>

      {toast && <Toast message={toast} />}
    </div>
  );
}

export function LetterRequestDetailPage() {
  const { id = '' } = useParams();
  const access = getActiveAccess();
  const isCitizen = access?.roleCode === 'CITIZEN';
  const isRtAdmin = access?.roleCode === 'RT_ADMIN';
  const queryClient = useQueryClient();
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewStatus, setReviewStatus] = useState('UNDER_REVIEW');
  const [notes, setNotes] = useState('');
  const [editOpen, setEditOpen] = useState(false);
  const [editType, setEditType] = useState('');
  const [editPurpose, setEditPurpose] = useState('');
  const [revokeOpen, setRevokeOpen] = useState(false);
  const [revokeReason, setRevokeReason] = useState('');
  const [toast, setToast] = useState('');

  const request = useQuery({ queryKey: ['letter-request', id], queryFn: () => letterService.detail(id), enabled: Boolean(id) });
  const types = useQuery({ queryKey: ['letter-types'], queryFn: letterService.types, enabled: isCitizen });
  const signer = useQuery({ queryKey: ['letter-signer-profile'], queryFn: letterService.signerProfile, enabled: isRtAdmin });

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['letter-request', id] });
    queryClient.invalidateQueries({ queryKey: ['letter-requests'] });
  };
  const review = useMutation({
    mutationFn: () => letterService.review(id, { status: reviewStatus, notes }),
    onSuccess: () => { setReviewOpen(false); setNotes(''); setToast('Status permohonan diperbarui.'); refresh(); }
  });
  const sign = useMutation({
    mutationFn: () => letterService.sign(id),
    onSuccess: () => { setToast('Surat berhasil ditandatangani dan PDF final sudah dibuat.'); refresh(); }
  });
  const update = useMutation({
    mutationFn: () => letterService.update(id, { letterTypeId: editType, purpose: editPurpose }),
    onSuccess: () => { setEditOpen(false); setToast('Revisi berhasil dikirim kembali ke RT.'); refresh(); }
  });
  const revoke = useMutation({
    mutationFn: () => letterService.revoke(id, revokeReason),
    onSuccess: () => { setRevokeOpen(false); setToast('Surat berhasil dicabut.'); refresh(); }
  });

  if (request.isLoading) return <LoadingSkeleton />;
  if (!request.data) return <EmptyState title="Permohonan tidak ditemukan" description="Data tidak tersedia atau berada di luar cakupan akses Anda." />;

  const data = request.data;
  const histories = Array.isArray(data.histories) ? data.histories as ResourceRecord[] : [];
  const canEdit = isCitizen && ['SUBMITTED', 'REVISION_REQUIRED'].includes(String(data.status));
  const canReview = isRtAdmin && ['SUBMITTED', 'UNDER_REVIEW'].includes(String(data.status));

  const openEdit = () => {
    setEditType(String(data.letterTypeId ?? ''));
    setEditPurpose(String(data.purpose ?? ''));
    setEditOpen(true);
  };

  return (
    <div className="space-y-5">
      <section className="rounded-lg border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold text-slate-950">{String(data.letterTypeName)}</h1>
              <Badge tone={statusTone[String(data.status)] ?? 'gray'}>{statusLabel(String(data.status))}</Badge>
            </div>
            <p className="mt-1 text-sm text-slate-600">{String(data.requestNumber)}{data.officialLetterNumber ? ` · ${String(data.officialLetterNumber)}` : ''}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {canEdit && <Button onClick={openEdit}><PenLine size={16} /> Edit/Revisi</Button>}
            {canReview && <Button onClick={() => setReviewOpen(true)}><FileCheck2 size={16} /> Proses</Button>}
            {isRtAdmin && data.status === 'APPROVED' && (
              <Button disabled={!signer.data || sign.isPending} onClick={() => sign.mutate()}><QrCode size={16} /> {sign.isPending ? 'Membuat PDF...' : 'Tandatangani'}</Button>
            )}
            {data.status === 'COMPLETED' && data.downloadUrl && (
              <a href={publicDownloadUrl(data.downloadUrl)} target="_blank" rel="noreferrer"><Button><Download size={16} /> Download Surat</Button></a>
            )}
            {isRtAdmin && data.status === 'COMPLETED' && <Button className="bg-rose-600 hover:bg-rose-700" onClick={() => setRevokeOpen(true)}>Cabut Surat</Button>}
          </div>
        </div>
      </section>

      {isRtAdmin && data.status === 'APPROVED' && !signer.data && (
        <Card className="border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">Profil penandatangan RT wajib dibuat sebelum surat dapat ditandatangani.</Card>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="font-semibold text-slate-950">Data Pemohon</h2>
          <InfoRows rows={[
            ['Nama', data.citizenName],
            ['NIK', data.nik],
            ['No. KK', data.familyCardNumber],
            ['Tempat/Tanggal Lahir', `${String(data.birthPlace ?? '-')} / ${formatDate(String(data.birthDate ?? ''))}`],
            ['Alamat', data.citizenAddress]
          ]} />
        </Card>
        <Card className="p-5">
          <h2 className="font-semibold text-slate-950">Isi Permohonan</h2>
          <InfoRows rows={[
            ['Tipe surat', data.letterTypeName],
            ['Alasan/keperluan', data.purpose],
            ['Diajukan', formatDate(String(data.createdAt))],
            ['Catatan RT', data.notes],
            ['Penandatangan', data.signerName]
          ]} />
          {data.documentHash && <p className="mt-4 break-all rounded-md bg-slate-50 p-3 font-mono text-xs text-slate-600">SHA-256: {String(data.documentHash)}</p>}
        </Card>
      </div>

      <Card className="p-5">
        <h2 className="font-semibold text-slate-950">Riwayat Status</h2>
        <div className="mt-4 space-y-4">
          {histories.map((history) => (
            <div key={String(history.id)} className="flex gap-3">
              <div className="mt-1 h-3 w-3 shrink-0 rounded-full bg-brand-600" />
              <div>
                <p className="text-sm font-semibold text-slate-900">{statusLabel(String(history.status))}</p>
                <p className="text-sm text-slate-600">{String(history.notes ?? '-')}</p>
                <p className="text-xs text-slate-400">{formatDate(String(history.createdAt))}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Modal open={reviewOpen} title="Proses Permohonan" onClose={() => setReviewOpen(false)}>
        <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); review.mutate(); }}>
          <label className="block text-sm font-medium text-slate-700">Tindakan<Select className="mt-1" value={reviewStatus} onChange={(event) => setReviewStatus(event.target.value)}>{reviewActions.map((action) => <option key={action.value} value={action.value}>{action.label}</option>)}</Select></label>
          <label className="block text-sm font-medium text-slate-700">Catatan RT<Textarea className="mt-1" value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Wajib untuk revisi atau penolakan" /></label>
          {review.isError && <p className="text-sm text-rose-600">Tindakan gagal. Periksa transisi status dan catatan.</p>}
          <div className="flex justify-end"><Button type="submit">Simpan Keputusan</Button></div>
        </form>
      </Modal>

      <Modal open={editOpen} title="Perbaiki Permohonan" onClose={() => setEditOpen(false)}>
        <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); update.mutate(); }}>
          <label className="block text-sm font-medium text-slate-700">Tipe surat<Select className="mt-1" value={editType} onChange={(event) => setEditType(event.target.value)}>{types.data?.map((item) => <option key={String(item.id)} value={String(item.id)}>{String(item.name)}</option>)}</Select></label>
          <label className="block text-sm font-medium text-slate-700">Alasan atau keperluan<Textarea className="mt-1" value={editPurpose} onChange={(event) => setEditPurpose(event.target.value)} /></label>
          {update.isError && <p className="text-sm text-rose-600">Revisi gagal dikirim.</p>}
          <div className="flex justify-end"><Button type="submit">Kirim Revisi</Button></div>
        </form>
      </Modal>

      <Modal open={revokeOpen} title="Cabut Surat" onClose={() => setRevokeOpen(false)}>
        <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); revoke.mutate(); }}>
          <label className="block text-sm font-medium text-slate-700">Alasan pencabutan<Textarea className="mt-1" value={revokeReason} onChange={(event) => setRevokeReason(event.target.value)} /></label>
          <div className="flex justify-end"><Button className="bg-rose-600 hover:bg-rose-700" type="submit" disabled={!revokeReason.trim()}>Cabut Surat</Button></div>
        </form>
      </Modal>
      {toast && <Toast message={toast} />}
    </div>
  );
}

export function LetterVerificationPage() {
  const { token = '' } = useParams();
  const verification = useQuery({ queryKey: ['verify-letter', token], queryFn: () => letterService.verifyLetter(token), retry: false });
  return <PublicVerificationCard title="Verifikasi Surat" icon={<ShieldCheck size={26} />} query={verification} />;
}

export function SignatureVerificationPage() {
  const { token = '' } = useParams();
  const verification = useQuery({ queryKey: ['verify-signature', token], queryFn: () => letterService.verifySignature(token), retry: false });
  return <PublicVerificationCard title="Verifikasi Tanda Tangan RT" icon={<QrCode size={26} />} query={verification} />;
}

export const LetterApprovalPage = LetterRequestPage;
export const LetterHistoryPage = LetterRequestPage;

function LetterPreviewCard({ preview }: { preview: LetterPreview }) {
  const citizen = preview.citizen as ResourceRecord;
  return (
    <div className="rounded-md border border-brand-200 bg-brand-50 p-4 text-sm">
      <div className="flex items-center gap-2 font-semibold text-brand-800"><Eye size={16} /> Preview Template Universal</div>
      <div className="mt-3 space-y-1 text-slate-700">
        <p><strong>Judul:</strong> {preview.letterType}</p>
        <p><strong>Nama:</strong> {String(citizen.fullName)}</p>
        <p><strong>NIK:</strong> {String(citizen.nik)}</p>
        <p><strong>Alamat:</strong> {String(citizen.address)}</p>
        <p><strong>Isi dinamis:</strong> {preview.statement}</p>
      </div>
    </div>
  );
}

function InfoRows({ rows }: { rows: Array<[string, unknown]> }) {
  return (
    <dl className="mt-4 space-y-3">
      {rows.map(([label, value]) => (
        <div key={label} className="grid gap-1 text-sm sm:grid-cols-[160px_1fr]">
          <dt className="font-medium text-slate-500">{label}</dt>
          <dd className="text-slate-900">{value === null || value === undefined || value === '' ? '-' : String(value)}</dd>
        </div>
      ))}
    </dl>
  );
}

function PublicVerificationCard({ title, icon, query }: { title: string; icon: ReactNode; query: { isLoading: boolean; isError: boolean; data?: ResourceRecord } }) {
  return (
    <div className="grid min-h-screen place-items-center bg-slate-100 p-4">
      <Card className="w-full max-w-xl p-6">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-md bg-brand-50 text-brand-700">{icon}</div>
          <div><p className="text-xs font-semibold uppercase tracking-wider text-brand-700">WargaSatSet</p><h1 className="text-xl font-semibold text-slate-950">{title}</h1></div>
        </div>
        {query.isLoading ? <div className="mt-6"><LoadingSkeleton /></div> : query.isError || !query.data ? (
          <div className="mt-6 rounded-md border border-rose-200 bg-rose-50 p-4 text-rose-700">Data verifikasi tidak ditemukan.</div>
        ) : (
          <div className="mt-6">
            <div className={`flex items-center gap-2 rounded-md p-4 ${query.data.valid ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
              {query.data.valid ? <CheckCircle2 size={20} /> : <ShieldCheck size={20} />}
              <strong>{query.data.valid ? 'VALID' : String(query.data.status ?? 'TIDAK VALID')}</strong>
            </div>
            <InfoRows rows={Object.entries(query.data).filter(([key]) => !['valid'].includes(key)).map(([key, value]) => [humanize(key), value])} />
          </div>
        )}
      </Card>
    </div>
  );
}

function statusLabel(status: string) {
  const labels: Record<string, string> = {
    SUBMITTED: 'Diajukan',
    UNDER_REVIEW: 'Diperiksa RT',
    REVISION_REQUIRED: 'Perlu Revisi',
    APPROVED: 'Disetujui',
    REJECTED: 'Ditolak',
    SIGNED: 'Ditandatangani',
    COMPLETED: 'Selesai',
    REVOKED: 'Dicabut'
  };
  return labels[status] ?? status;
}

function humanize(value: string) {
  return value.replace(/([A-Z])/g, ' $1').replace(/^./, (letter) => letter.toUpperCase());
}
