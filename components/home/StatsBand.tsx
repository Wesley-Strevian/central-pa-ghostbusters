import { StatGrid } from '@/components/ui/StatGrid';
import type { SiteSettings } from '@/sanity/types';

export function StatsBand({ stats }: { stats: SiteSettings['stats'] }) {
  if (!stats?.length) return null;
  return (
    <section className="container-prose pt-4">
      <StatGrid stats={stats} />
    </section>
  );
}
