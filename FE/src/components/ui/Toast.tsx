import { cn } from '../../lib/utils';

export function Toast({ message, tone = 'green' }: { message: string; tone?: 'green' | 'red' }) {
  return <div className={cn('fixed bottom-4 right-4 z-50 rounded-md px-4 py-3 text-sm font-medium text-white shadow-lg', tone === 'green' ? 'bg-brand-600' : 'bg-rose-600')}>{message}</div>;
}
