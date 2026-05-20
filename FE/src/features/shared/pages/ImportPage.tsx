import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { FileUpload } from '../../../components/ui/FileUpload';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { resourceService } from '../services/resourceService';

export function ImportPage({ title, description, endpoint }: { title: string; description: string; endpoint: string }) {
  const [file, setFile] = useState<File | null>(null);
  const upload = useMutation({ mutationFn: () => resourceService.upload(endpoint, file as File) });

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-semibold text-slate-950">{title}</h1>
        <p className="mt-1 text-sm text-slate-600">{description}</p>
      </div>
      <Card className="p-5">
        <FileUpload onFile={setFile} />
        {file && <p className="mt-3 text-sm text-slate-600">File dipilih: {file.name}</p>}
        <Button className="mt-4" disabled={!file || upload.isPending} onClick={() => upload.mutate()}>
          {upload.isPending ? 'Mengunggah...' : 'Import Data'}
        </Button>
        {upload.isSuccess && <p className="mt-3 text-sm text-brand-700">Import selesai.</p>}
        {upload.isError && <p className="mt-3 text-sm text-rose-600">Import gagal. Cek format kolom dan hak akses.</p>}
      </Card>
    </div>
  );
}
