import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { MemberCard } from '@/components/ui/MemberCard';
import { getTeam } from '@/lib/data';
import { ArrowRight } from 'lucide-react';
import { ProtonPack } from '@/components/illustrations/ProtonPack';
import { PkeMeter } from '@/components/illustrations/PkeMeter';
import { GhostbustersCast } from '@/components/illustrations/GhostbustersCast';

export const revalidate = 300;

export const metadata = {
  title: 'Meet the crew',
  description: 'The Central PA Ghostbusters roster. Full crew bios, call signs, loadouts, favorite ghosts.',
};

export default async function TeamPage() {
  const team = await getTeam();
  const founders = team.filter((m) => m.isFounder);
  const active = team.filter((m) => !m.isFounder && m.isActive !== false);

  return (
    <>
      <PageHeader
        eyebrow="The Crew"
        title="Meet the Central PA Ghostbusters."
        subtitle="Fourteen active busters. Every one of them would rebuild a Proton Pack in your garage if you asked nicely."
        actions={
          <Link href="/about#join" className="btn-primary">
            Join the crew <ArrowRight size={14} />
          </Link>
        }
      />

      {/* Homage banner — the original four who inspired the crew */}
      <section className="container-prose relative pt-16">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-[radial-gradient(ellipse_at_top,rgba(240,138,0,0.18),transparent_60%),radial-gradient(ellipse_at_bottom,rgba(0,245,129,0.12),transparent_60%)]">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-proton-500/60 to-transparent" />

          <div className="relative grid gap-8 p-6 md:grid-cols-[1.3fr_1fr] md:items-center md:gap-10 md:p-10 lg:p-14">
            <div>
              <span className="section-eyebrow">
                <span className="h-1.5 w-1.5 animate-proton-pulse rounded-full bg-ecto-400" />
                Homage Patch · Est. 1984
              </span>
              <h2 className="mt-4 font-display text-3xl font-black tracking-tight text-foreground md:text-5xl">
                Standing on the shoulders of four guys with nuclear accelerators.
              </h2>
              <p className="mt-4 max-w-xl text-muted md:text-lg">
                Every one of our fourteen busters suited up because four fictional
                New Yorkers made it look like the coolest job on earth. This is
                our permanent tip of the hat — we got in the business because they
                got in the business first.
              </p>
              <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                <span className="chip !border-proton-400/40 !text-proton-300">Venkman</span>
                <span className="chip !border-ecto-400/40 !text-ecto-300">Stantz</span>
                <span className="chip !border-gold/40 !text-gold">Spengler</span>
                <span className="chip">Zeddemore</span>
              </div>
            </div>
            <div className="relative mx-auto h-72 w-full max-w-md md:h-80 lg:h-96">
              <div className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(240,138,0,0.18),transparent_65%)]" />
              <GhostbustersCast className="relative drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)]" />
            </div>
          </div>
        </div>
      </section>

      <section className="container-prose relative py-16">
        <div className="pointer-events-none absolute -right-10 top-4 hidden h-48 opacity-50 md:block lg:right-0 lg:h-60">
          <ProtonPack />
        </div>
        <div className="pointer-events-none absolute -left-6 top-[42%] hidden h-24 opacity-40 lg:block lg:h-32">
          <PkeMeter />
        </div>
        {founders.length > 0 && (
          <>
            <h2 className="mb-5 font-display text-sm font-bold uppercase tracking-widest text-proton-400">
              Command
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {founders.map((m) => (
                <MemberCard key={m._id} member={m} />
              ))}
            </div>
          </>
        )}

        <h2 className="mb-5 mt-14 font-display text-sm font-bold uppercase tracking-widest text-proton-400">
          Active roster
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {active.map((m) => (
            <MemberCard key={m._id} member={m} />
          ))}
        </div>

        <div className="mt-20 rounded-3xl border border-border bg-elevated/50 p-8 md:p-12">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <span className="section-eyebrow">
                <span className="h-1.5 w-1.5 animate-proton-pulse rounded-full bg-ecto-400" />
                Onboarding
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold md:text-3xl">
                Want to strap on a pack?
              </h3>
              <p className="mt-2 max-w-xl text-muted">
                We onboard one rookie class a year. No prior experience needed —
                just a good attitude, a love for the franchise, and a willingness
                to commit to 6+ appearances per year.
              </p>
            </div>
            <Link href="/contact?topic=join" className="btn-primary shrink-0">
              Apply to join
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
