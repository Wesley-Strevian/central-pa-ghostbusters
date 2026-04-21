import Link from 'next/link';
import { PageHeader } from '@/components/ui/PageHeader';
import { BookingForm } from './form';
import { getSiteSettings } from '@/lib/data';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Ticket,
  Truck,
} from 'lucide-react';

export const revalidate = 300;

export const metadata = {
  title: 'Book an appearance',
  description:
    'Book Central PA Ghostbusters for your parade, fundraiser, convention, school visit, or private event. 3–6 month lead time preferred.',
};

const tiers = [
  {
    name: 'Meet & Greet',
    cost: 'From $0 (donation-based)',
    includes: [
      '2 busters in full uniform',
      'Photo ops & kid-friendly interactions',
      '1–2 hours on site',
      'Donation bucket optional',
    ],
    best: 'Small parties, school classrooms, indoor events',
    color: 'border-ecto-400/50 text-ecto-300',
  },
  {
    name: 'Parade / Appearance',
    cost: 'From $300 (split 50/50 with charity)',
    includes: [
      '3–5 busters',
      'Full parade march or walking group',
      'Trap demo on the hour',
      'Social content delivered post-event',
    ],
    best: 'Town parades, street fairs, conventions',
    color: 'border-proton-400/50 text-proton-300',
    popular: true,
  },
  {
    name: 'Ecto-1 Full Unit',
    cost: 'From $750 (split 50/50 with charity)',
    includes: [
      'Ecto-1 on site with lights & siren',
      '5–7 busters + Slimer (stilts optional)',
      'Full-length ghost-trap demo',
      'Drone footage + photography delivered',
    ],
    best: 'Major parades, galas, large charity events',
    color: 'border-gold/50 text-gold',
  },
];

export default async function BookPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHeader
        eyebrow="Dispatch"
        title="Book the Central PA Ghostbusters."
        subtitle="We book 3–6 months out. Non-profits get priority. Every booking splits proceeds with our charity partners."
        actions={
          <a
            href={`mailto:${settings.bookingEmail ?? settings.contactEmail}`}
            className="btn-ghost"
          >
            Email us directly
          </a>
        }
      />

      <section className="container-prose py-12">
        {/* Tiers */}
        <div className="grid gap-5 md:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`card relative overflow-hidden p-6 transition-all hover:-translate-y-1 hover:shadow-card ${t.popular ? 'shadow-proton-glow' : ''}`}
            >
              {t.popular && (
                <span className="absolute right-4 top-4 chip !border-proton-400/40 !text-proton-300">
                  Most popular
                </span>
              )}
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-mono uppercase tracking-widest ${t.color}`}
              >
                Tier
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold">{t.name}</h3>
              <p className="mt-1 font-mono text-xs uppercase tracking-widest text-muted">
                {t.cost}
              </p>
              <ul className="mt-5 space-y-2 text-sm">
                {t.includes.map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2
                      size={14}
                      className="mt-1 shrink-0 text-proton-400"
                    />
                    <span className="text-foreground/90">{i}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-start gap-2 rounded-lg border border-border bg-background/40 p-3 text-xs text-muted">
                <Truck size={14} className="mt-0.5 shrink-0 text-proton-400" />
                <span>
                  <span className="font-semibold text-foreground">Best for:</span>{' '}
                  {t.best}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div id="form" className="mt-20 grid gap-10 md:grid-cols-[1.1fr_1fr]">
          <div>
            <span className="section-eyebrow">
              <span className="h-1.5 w-1.5 animate-proton-pulse rounded-full bg-ecto-400" />
              Booking Form
            </span>
            <h2 className="mt-3 section-title">Tell us about your event.</h2>
            <p className="mt-3 max-w-md text-muted">
              We&rsquo;ll get back to you within 3–5 business days with a custom
              proposal, pricing, and charity split. Any questions? Hit us up
              directly at{' '}
              <a
                className="text-proton-300 hover:text-proton-200"
                href={`mailto:${settings.bookingEmail ?? settings.contactEmail}`}
              >
                {settings.bookingEmail ?? settings.contactEmail}
              </a>
              .
            </p>

            <ul className="mt-8 space-y-4 text-sm text-muted">
              <li className="flex items-start gap-3">
                <Calendar className="mt-0.5 text-proton-400" size={16} />
                <span>
                  <span className="text-foreground">3–6 month</span> lead time
                  strongly preferred for parades and conventions.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 text-proton-400" size={16} />
                <span>
                  Minimum on-site time:{' '}
                  <span className="text-foreground">1 hour</span>. Typical
                  booking: 3–4 hours.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 text-proton-400" size={16} />
                <span>
                  We cover all of <span className="text-foreground">PA + 90 miles</span>.
                  Further travel adds a flat travel fee.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Ticket className="mt-0.5 text-proton-400" size={16} />
                <span>
                  All fees split{' '}
                  <span className="text-foreground">50/50 with our charity partners</span>.
                </span>
              </li>
            </ul>
          </div>

          <div>
            <BookingForm bookingEmail={settings.bookingEmail ?? settings.contactEmail} />
          </div>
        </div>
      </section>

      <section className="container-prose py-16">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/60 p-8 md:p-12">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
          <div className="relative grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-center">
            <div>
              <h3 className="font-display text-2xl font-black md:text-3xl">
                Need us tomorrow? Usually not possible.
              </h3>
              <p className="mt-2 max-w-xl text-muted">
                We&rsquo;ll always try, but last-minute (&lt; 2 weeks) bookings
                are accepted only when the full crew has capacity. If you&rsquo;re
                in a bind, send us a line anyway.
              </p>
            </div>
            <Link href="/contact" className="btn-ghost shrink-0 md:ml-auto">
              Send a last-minute request
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
