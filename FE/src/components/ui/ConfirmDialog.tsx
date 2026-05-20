import { Modal } from './Modal';
import { Button } from './Button';

export function ConfirmDialog({ open, title, message, onCancel, onConfirm }: { open: boolean; title: string; message: string; onCancel: () => void; onConfirm: () => void }) {
  return (
    <Modal open={open} title={title} onClose={onCancel}>
      <p className="text-sm text-slate-600">{message}</p>
      <div className="mt-5 flex justify-end gap-2">
        <Button className="bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50" onClick={onCancel}>Batal</Button>
        <Button onClick={onConfirm}>Konfirmasi</Button>
      </div>
    </Modal>
  );
}
