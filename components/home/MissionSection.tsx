import { PortableText } from '@portabletext/react';
import type { HomePage } from '@/sanity/types';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LibraryGhost } from '@/components/illustrations/LibraryGhost';

export function MissionSection({
  mission,
  charitiesCount,
}: {
  mission: HomePage['mission'];
  charitiesCount: number;
}) {
  if (!mission) return null;

  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ecto-400/10 blur-3xl" />
      </div>

      <div className="container-prose relative grid items-start gap-12 md:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeader
            eyebrow="Mission Statement"
            title={mission.title}
            subtitle={
              <>
                A fan crew with a franchise license on nothing but our own{' '}
                <span className="text-foreground">commitment to the bit</span>.
              </>
            }
          />

          <div className="mt-8 space-y-4 text-muted">
            <PortableText value={mission.body} />
          </div>
        </div>

        <div className="relative">
          <div className="card grid gap-px bg-border/30 p-px sm:grid-cols-2">
            {[
              {
                label: 'Charity partners',
                value: charitiesCount.toString(),
                hint: 'Local, long-term, verified.',
              },
              {
                label: 'Raised since \u201909',
                value: '$120K+',
                hint: 'All receipts public on request.',
              },
              {
                label: 'Proton packs',
                value: '18',
                hint: 'Hand-built in Central PA garages.',
              },
              {
                label: 'Miles in the Ecto-1',
                value: '42,000+',
                hint: 'And still on the original bench seat.',
              },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-surface p-6 transition-colors hover:bg-elevated"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {s.label}
                </div>
                <div className="mt-3 font-display text-4xl font-black text-foreground">
                  {s.value}
                </div>
                <p className="mt-1 text-xs text-muted">{s.hint}</p>
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute -right-6 -top-12 h-28 w-20 opacity-60 md:h-32 md:w-24">
            <div className="animate-ghost-float" style={{ animationDuration: '8s' }}>
              <LibraryGhost />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
