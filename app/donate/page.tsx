import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { StatGrid } from '@/components/ui/StatGrid';
import { getCharities, getSiteSettings } from '@/lib/data';
import { Heart, HandHeart, Gift, ArrowRight } from 'lucide-react';
import { VigoFrame } from '@/components/illustrations/VigoFrame';

export const revalidate = 300;

export const metadata = {
  title: 'Donate & support',
  description:
    'Support Central PA Ghostbusters and our charity partners. 100% of donations pass through to our partners.',
};

const tiers = [
  {
    amount: '$25',
    label: 'Ecto-Rookie',
    perks: [
      'Thank-you email from the crew',
      'Annual impact report',
    ],
  },
  {
    amount: '$75',
    label: 'Field Operative',
    highlight: true,
    perks: [
      'Enamel pin patch (mailed)',
      'Sticker pack',
      'Annual impact report',
    ],
  },
  {
    amount: '$150',
    label: 'Containment Lead',
    perks: [
      'Signed crew photo',
      'T-shirt (your size)',
      'Enamel pin patch',
      'Annual impact report',
    ],
  },
  {
    amount: '$500',
    label: 'Commanding Donor',
    perks: [
      'All of the above',
      'Ecto-1 VIP photo op at one event',
      'Credits on the Sponsor wall',
    ],
  },
];

export default async function DonatePage() {
  const [charities, settings] = await Promise.all([
    getCharities(),
    getSiteSettings(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Support the mission"
        title="Your dollar does the work of an unlicensed nuclear accelerator."
        subtitle="Every dollar donated directly to Central PA Ghostbusters funds gear upkeep, charity-partner splits, and the Ecto-1 that every kid lines up to see."
        actions={
          <a href="#give" className="btn-primary">
            Give now <ArrowRight size={14} />
          </a>
        }
      />

      <section className="container-prose py-12">
        {settings.stats?.length && <StatGrid stats={settings.stats} />}

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: Heart,
              title: 'To charity partners',
              body: '100% of appearance net-proceeds are split 50/50 with our four 501(c)(3) partners.',
            },
            {
              icon: HandHeart,
              title: 'To gear & operations',
              body: 'Donations help build replacement packs, keep the Ecto-1 on the road, and supply events.',
            },
            {
              icon: Gift,
              title: 'To in-kind drives',
              body: 'We run Toys for Tots, school-supply drives, and gear-collection drives year-round.',
            },
          ].map((c) => (
            <div key={c.title} className="card p-6 transition-colors hover:border-proton-500/40">
              <c.icon className="text-proton-400" size={22} />
              <h3 className="mt-4 font-display text-lg font-bold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tiers */}
      <section id="give" className="container-prose py-16">
        <SectionHeader
          eyebrow="Give"
          title="Pick a tier. Or name your own."
          subtitle="Donations processed via our fiscal sponsor. Tax receipt emailed within 72 hours."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {tiers.map((t) => (
            <div
              key={t.label}
              className={`card relative flex flex-col p-6 ${t.highlight ? 'shadow-proton-glow ring-1 ring-proton-400/40' : ''}`}
            >
              {t.highlight && (
                <span className="absolute right-4 top-4 chip !border-proton-400/40 !text-proton-300">
                  Most fun
                </span>
              )}
              <div className="font-display text-5xl font-black text-foreground">
                {t.amount}
              </div>
              <div className="mt-1 font-mono text-xs uppercase tracking-widest text-proton-400">
                {t.label}
              </div>
              <ul className="mt-5 space-y-2 text-sm">
                {t.perks.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-proton-400" />
                    <span className="text-foreground/90">{p}</span>
                  </li>
                ))}
              </ul>
              <a
                href={`mailto:${settings.contactEmail}?subject=Donation - ${t.label}`}
                className="btn-primary mt-6 w-full !justify-center"
              >
                Give {t.amount}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-dashed border-border bg-surface/40 p-6 text-center">
          <p className="text-sm text-muted">
            Prefer a custom amount or a corporate match?{' '}
            <a
              href={`mailto:${settings.contactEmail}?subject=Custom donation`}
              className="text-proton-300 hover:text-proton-200"
            >
              Email us
            </a>{' '}
            and we&rsquo;ll send a link with tax info.
          </p>
        </div>

        {/* GBII Vigo-the-Carpathian pink-slime easter egg */}
        <div className="mt-16 grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
          <div className="mx-auto h-72 w-56 md:h-80 md:w-64">
            <VigoFrame className="h-full w-full">
              <div className="flex h-full w-full items-center justify-center text-center">
                <div>
                  <div className="font-display text-4xl font-black uppercase tracking-tight" style={{ color: '#FFEAC0', textShadow: '0 2px 12px #8B1060' }}>
                    Positive
                  </div>
                  <div className="mt-1 font-display text-4xl font-black uppercase tracking-tight" style={{ color: '#FFEAC0', textShadow: '0 2px 12px #8B1060' }}>
                    Mood
                  </div>
                  <div className="mt-1 font-display text-4xl font-black uppercase tracking-tight" style={{ color: '#FFEAC0', textShadow: '0 2px 12px #8B1060' }}>
                    Slime
                  </div>
                  <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.3em] text-[#FFCDEA]">
                    Your donation does this
                  </div>
                </div>
              </div>
            </VigoFrame>
          </div>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-pink-400/40 bg-pink-500/10 px-3 py-1 text-xs font-mono uppercase tracking-widest text-pink-300">
              <span className="h-1.5 w-1.5 animate-proton-pulse rounded-full bg-pink-300" />
              Ghostbusters II · 1989
            </span>
            <h3 className="mt-3 font-display text-2xl font-black md:text-4xl">
              Positive energy is a physical force.
            </h3>
            <p className="mt-3 max-w-xl text-muted md:text-lg">
              In <em>Ghostbusters II</em>, they fought back a river of negative
              mood slime with good vibes and a Statue of Liberty joyride. We
              can&rsquo;t promise the Statue, but we can promise every dollar
              you give goes somewhere a kid will smile. That&rsquo;s the whole
              physics of it.
            </p>
          </div>
        </div>
      </section>

      {/* Charity partners list */}
      <section className="container-prose py-16">
        <SectionHeader
          eyebrow="Where it goes"
          title="Your gift splits between our four partners."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {charities.map((c) => (
            <div
              key={c._id}
              className="card flex flex-col gap-2 p-6 transition-colors hover:border-proton-500/40"
            >
              <div className="flex items-start justify-between">
                <h3 className="font-display text-xl font-bold">{c.name}</h3>
                {typeof c.totalRaised === 'number' && (
                  <span className="chip !border-ecto-400/40 !text-ecto-300">
                    ${c.totalRaised.toLocaleString()}+
                  </span>
                )}
              </div>
              {c.description && (
                <p className="text-sm text-muted">{c.description}</p>
              )}
              {c.url && (
                <a
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex w-fit items-center gap-1.5 text-sm text-proton-300 hover:text-proton-200"
                >
                  Visit partner <ArrowRight size={14} />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Non-monetary support */}
      <section className="container-prose py-16">
        <SectionHeader
          eyebrow="Other ways to help"
          title="Not ready to donate? These work too."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              title: 'Volunteer at an event',
              body: 'Help us run donation buckets, kid lines, or Ecto-1 photo ops. No costume required.',
              cta: 'Volunteer',
              href: '/contact?topic=volunteer',
            },
            {
              title: 'Share the crew',
              body: 'Follow us on social, tag us in event photos, forward our newsletter. Reach = donations.',
              cta: 'Follow on Instagram',
              href: settings.social.instagram ?? '#',
              external: true,
            },
            {
              title: 'Corporate sponsor',
              body: 'Get your brand on the Ecto-1 for a parade season. Custom sponsorships built per event.',
              cta: 'Sponsor inquiry',
              href: `mailto:${settings.contactEmail}?subject=Sponsorship inquiry`,
            },
          ].map((c) => (
            <div key={c.title} className="card p-6">
              <h3 className="font-display text-lg font-bold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted">{c.body}</p>
              <Link
                href={c.href}
                target={c.external ? '_blank' : undefined}
                className="mt-4 inline-flex items-center gap-1.5 text-sm text-proton-300 hover:text-proton-200"
              >
                {c.cta} <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
