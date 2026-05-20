import { ChangeEvent } from 'react';
import { Upload } from 'lucide-react';

export function FileUpload({ onFile }: { onFile: (file: File) => void }) {
  return (
    <label className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white px-4 py-6 text-center text-sm text-slate-600 hover:border-brand-500 hover:bg-brand-50">
      <Upload className="mb-2" size={22} />
      <span className="font-medium">Pilih file untuk diunggah</span>
      <span className="text-xs text-slate-500">CSV, Excel, PDF, JPG, PNG maks 5MB</span>
      <input className="hidden" type="file" onChange={(event: ChangeEvent<HTMLInputElement>) => event.target.files?.[0] && onFile(event.target.files[0])} />
    </label>
  );
}
