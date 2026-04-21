import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { StatGrid } from '@/components/ui/StatGrid';
import { Accordion } from '@/components/ui/Accordion';
import { getFaqs, getSiteSettings, getCharities } from '@/lib/data';
import { ArrowRight, Heart, Wrench, Users, Truck } from 'lucide-react';
import { TerrorDog } from '@/components/illustrations/TerrorDog';
import { ProtonPack } from '@/components/illustrations/ProtonPack';

export const revalidate = 300;

export const metadata = {
  title: 'About',
  description:
    'The origin story of Central PA Ghostbusters — a garage build, a lot of volunteers, and $120K+ for Central PA charities since 2009.',
};

const timeline = [
  {
    year: '2009',
    title: 'Garage build',
    body: 'Ray Delaney welds together the first pack in his Harrisburg garage with parts from an HVAC supply run.',
  },
  {
    year: '2011',
    title: 'First Merakey benefit',
    body: 'A single appearance at Merakey\u2019s Family Fun Day raises $1,800 and launches the crew\u2019s charity focus for good.',
  },
  {
    year: '2014',
    title: 'Ecto-1 acquired',
    body: 'We rescue a \u201887 Cadillac Fleetwood ambulance from a barn and spend 11 months converting it.',
  },
  {
    year: '2018',
    title: 'Fifth core buster joins',
    body: 'Priya Kapoor completes her ride-alongs and becomes the crew\u2019s first medic. Safety protocols get serious.',
  },
  {
    year: '2022',
    title: '$100K raised milestone',
    body: 'We cross $100,000 raised for charity across 13 years of events. Commemorative patch issued.',
  },
  {
    year: '2026',
    title: 'Full digital rebuild',
    body: 'New website, new CMS, new dispatch system. You\u2019re on it.',
  },
];

export default async function AboutPage() {
  const [faqs, settings, charities] = await Promise.all([
    getFaqs(),
    getSiteSettings(),
    getCharities(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A garage build that turned into a fifteen-year charity mission."
        subtitle="Central PA Ghostbusters is a volunteer crew of superfans with day jobs, school pickups, and a shared inability to turn down a parade invite."
      />

      {/* Intro paragraph */}
      <section className="container-prose py-12">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
          <div className="prose prose-invert prose-lg max-w-none">
            <p>
              We started as four friends in a garage with one half-wired Proton
              Pack and a lot of opinions about foam density. Fifteen years later,
              we&rsquo;re a 14-person crew with a fleet of hand-built gear, a
              fully-restored Ecto-1, and a charity ledger we&rsquo;re genuinely
              proud of.
            </p>
            <p>
              Every appearance fee and donation passes through to our partners.
              Every pack on every shoulder was built in Central PA. And every
              single one of us is a volunteer &mdash; this is not our day job, it&rsquo;s
              our night job, weekend job, and occasionally our 3 AM job when
              there&rsquo;s a last-minute parade ask.
            </p>
          </div>
          <div className="relative grid grid-cols-2 gap-px rounded-2xl border border-border bg-border/40 p-px">
            <div className="pointer-events-none absolute -right-10 -top-16 hidden h-40 opacity-60 md:block lg:h-48">
              <ProtonPack />
            </div>
            {[
              { icon: Heart, label: 'Non-profit minded', desc: 'All proceeds passed through to partners.' },
              { icon: Wrench, label: 'Hand-built gear', desc: 'Packs, traps, and Ecto-1 welded in-house.' },
              { icon: Users, label: 'Volunteer crew', desc: '14 busters, zero salaries, all heart.' },
              { icon: Truck, label: 'Mobile unit ready', desc: 'Ecto-1 ready for any parade route.' },
            ].map((f) => (
              <div key={f.label} className="bg-surface p-5">
                <f.icon size={20} className="text-proton-400" />
                <div className="mt-3 font-display text-sm font-bold uppercase tracking-wide">
                  {f.label}
                </div>
                <p className="mt-1 text-xs text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {settings.stats?.length && (
          <div className="mt-12">
            <StatGrid stats={settings.stats} />
          </div>
        )}
      </section>

      {/* Timeline */}
      <section className="container-prose relative py-16">
        <SectionHeader
          eyebrow="Operational Log"
          title="Fifteen years, logged."
        />
        {/* Terror dog easter egg guarding the timeline — Gozer's good boy */}
        <div className="pointer-events-none absolute right-[2%] top-8 hidden h-28 opacity-70 md:block md:h-36 lg:right-[6%]">
          <TerrorDog />
        </div>
        <ol className="relative mt-12 space-y-10 border-l border-border/60 pl-8">
          {timeline.map((t, i) => (
            <li key={t.year} className="relative">
              <span className="absolute -left-[41px] top-1 grid h-5 w-5 place-items-center rounded-full bg-background">
                <span className="h-3 w-3 rounded-full bg-proton-500 shadow-proton-glow" />
              </span>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-display text-2xl font-black text-proton-400">
                  {t.year}
                </span>
                <h3 className="font-display text-xl font-bold text-foreground">
                  {t.title}
                </h3>
              </div>
              <p className="mt-2 max-w-2xl text-muted">{t.body}</p>
              {i === timeline.length - 1 && (
                <span className="chip mt-3 !border-ecto-400/40 !text-ecto-300">
                  We are here
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* Charity partners */}
      <section id="charities" className="container-prose py-16">
        <SectionHeader
          eyebrow="Where the money goes"
          title="Our charity partners."
          subtitle="Every partner is a real, locally-operating 501(c)(3). We keep receipts."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {charities.map((c) => (
            <div
              key={c._id}
              className="card flex flex-col p-6 transition-colors hover:border-proton-500/40"
            >
              <div className="flex items-start justify-between">
                <h3 className="font-display text-xl font-bold text-foreground">
                  {c.name}
                </h3>
                {typeof c.totalRaised === 'number' && (
                  <span className="chip !border-ecto-400/40 !text-ecto-300">
                    ${c.totalRaised.toLocaleString()}+ raised
                  </span>
                )}
              </div>
              {c.description && (
                <p className="mt-3 text-sm text-muted">{c.description}</p>
              )}
              {c.url && (
                <a
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm text-proton-300 hover:text-proton-200"
                >
                  Visit partner site <ArrowRight size={14} />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Join */}
      <section id="join" className="container-prose py-16">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-elevated/60 p-8 md:p-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(0,245,129,0.18),transparent_60%)]" />
          <div className="relative grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <span className="section-eyebrow">
                <span className="h-1.5 w-1.5 animate-proton-pulse rounded-full bg-ecto-400" />
                Rookie class 2026
              </span>
              <h3 className="mt-3 font-display text-3xl font-black md:text-4xl">
                Trained. Certified. Strapped in.
              </h3>
              <p className="mt-2 max-w-xl text-muted">
                Applications open every January. Three ride-alongs, a gear
                familiarization, and a public-speaking pass with kids. The
                honorary patch is custom. The responsibility is real.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact?topic=join" className="btn-primary">
                  Apply to join
                </Link>
                <Link href="/team" className="btn-ghost">
                  Meet the crew
                </Link>
              </div>
            </div>
            <ul className="space-y-3 rounded-2xl border border-border bg-background/50 p-6 text-sm text-muted">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-proton-400" />
                Must be 18+
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-proton-400" />
                Must live within 90 minutes of Harrisburg
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-proton-400" />
                6+ event commitment per year
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-proton-400" />
                Comfortable with kids, crowds, and carrying 40lbs of pack
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-proton-400" />
                No prior building experience required
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-prose py-16">
        <SectionHeader
          eyebrow="Frequently Asked"
          title="Quick answers before you ask."
        />
        <div className="mt-10">
          <Accordion items={faqs} />
        </div>
      </section>
    </>
  );
}
