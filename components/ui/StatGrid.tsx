interface Stat {
  label: string;
  value: string;
}

export function StatGrid({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {stats.map((s, i) => (
        <div
          key={`${s.label}-${i}`}
          className="relative overflow-hidden rounded-xl border border-border bg-surface/70 p-5 transition-colors hover:border-proton-500/40"
        >
          <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-proton-500/10 blur-2xl" />
          <dt className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
            {s.label}
          </dt>
          <dd className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground">
            {s.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
