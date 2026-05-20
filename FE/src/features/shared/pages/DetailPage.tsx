import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { Card } from '../../../components/ui/Card';
import { LoadingSkeleton } from '../../../components/ui/LoadingSkeleton';
import { resourceService } from '../services/resourceService';

export function DetailPage({ title, endpoint }: { title: string; endpoint: string }) {
  const { id } = useParams();
  const query = useQuery({ queryKey: [endpoint, id], queryFn: () => resourceService.detail(endpoint, id as string), enabled: Boolean(id) });

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold text-slate-950">{title}</h1>
      <Card className="p-5">
        {query.isLoading ? <LoadingSkeleton /> : (
          <dl className="grid gap-4 md:grid-cols-2">
            {Object.entries(query.data ?? {}).map(([key, value]) => (
              <div key={key}>
                <dt className="text-xs font-semibold uppercase text-slate-500">{key}</dt>
                <dd className="mt-1 break-words text-sm text-slate-800">{String(value ?? '-')}</dd>
              </div>
            ))}
          </dl>
        )}
      </Card>
    </div>
  );
}
