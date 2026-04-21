'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useTransition } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  { value: 'all', label: 'All' },
  { value: 'parade', label: 'Parades' },
  { value: 'charity', label: 'Charity' },
  { value: 'convention', label: 'Conventions' },
  { value: 'appearance', label: 'Appearances' },
  { value: 'community', label: 'Community' },
];

export function EventsFilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [, startTransition] = useTransition();

  const current = params.get('category') ?? 'all';
  const q = params.get('q') ?? '';

  function update(next: Record<string, string | null>) {
    const sp = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      if (v === null || v === '' || v === 'all') sp.delete(k);
      else sp.set(k, v);
    }
    startTransition(() => router.replace(`${pathname}?${sp.toString()}`, { scroll: false }));
  }

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => {
          const active = c.value === current;
          return (
            <button
              key={c.value}
              onClick={() => update({ category: c.value })}
              className={cn(
                'rounded-full border px-4 py-2 text-xs font-mono uppercase tracking-widest transition-all',
                active
                  ? 'border-proton-400 bg-proton-500/10 text-proton-300'
                  : 'border-border text-muted hover:border-white/30 hover:text-foreground'
              )}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <div className="relative w-full md:w-72">
        <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          defaultValue={q}
          onChange={(e) => update({ q: e.target.value })}
          placeholder="Search events"
          className="w-full rounded-full border border-border bg-surface px-10 py-2.5 text-sm outline-none transition focus:border-proton-400 focus:bg-elevated"
        />
        {q && (
          <button
            onClick={() => update({ q: null })}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
