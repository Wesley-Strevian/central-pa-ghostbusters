import { PageHeader } from '@/components/ui/PageHeader';
import { ContactForm } from './form';
import { getSiteSettings } from '@/lib/data';
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  Clock,
} from 'lucide-react';

export const revalidate = 300;

export const metadata = {
  title: 'Contact',
  description:
    'Get in touch with the Central PA Ghostbusters crew — bookings, questions, fan mail, press.',
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const params = await searchParams;
  const settings = await getSiteSettings();

  const initialTopic =
    params.topic === 'join'
      ? 'Join the crew'
      : params.topic === 'volunteer'
        ? 'Volunteer'
        : undefined;

  return (
    <>
      <PageHeader
        eyebrow="Dispatch line"
        title="We're ready when you are."
        subtitle="Bookings, questions, fan mail, press. We read every message. Some faster than others."
      />

      <section className="container-prose py-12">
        <div className="grid gap-12 md:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-6">
            <InfoBlock
              icon={<Mail className="text-proton-400" size={18} />}
              label="Email"
              value={
                <a
                  className="hover:text-foreground"
                  href={`mailto:${settings.contactEmail}`}
                >
                  {settings.contactEmail}
                </a>
              }
            />
            {settings.contactPhone && (
              <InfoBlock
                icon={<Phone className="text-proton-400" size={18} />}
                label="Phone"
                value={
                  <a className="hover:text-foreground" href={`tel:${settings.contactPhone}`}>
                    {settings.contactPhone}
                  </a>
                }
              />
            )}
            <InfoBlock
              icon={<MapPin className="text-proton-400" size={18} />}
              label="Base of operations"
              value={settings.location}
            />
            <InfoBlock
              icon={<Clock className="text-proton-400" size={18} />}
              label="Response time"
              value="3–5 business days (volunteer crew — thanks for your patience)"
            />

            <div className="mt-4">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                Find us online
              </span>
              <div className="mt-3 flex gap-2">
                {settings.social.facebook && (
                  <a
                    href={settings.social.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-border p-3 text-muted hover:text-foreground hover:border-proton-400"
                    aria-label="Facebook"
                  >
                    <Facebook size={16} />
                  </a>
                )}
                {settings.social.instagram && (
                  <a
                    href={settings.social.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-border p-3 text-muted hover:text-foreground hover:border-proton-400"
                    aria-label="Instagram"
                  >
                    <Instagram size={16} />
                  </a>
                )}
                {settings.social.youtube && (
                  <a
                    href={settings.social.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-border p-3 text-muted hover:text-foreground hover:border-proton-400"
                    aria-label="YouTube"
                  >
                    <Youtube size={16} />
                  </a>
                )}
              </div>
            </div>
          </div>

          <ContactForm
            contactEmail={settings.contactEmail}
            initialTopic={initialTopic}
          />
        </div>
      </section>
    </>
  );
}

function InfoBlock({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-border bg-surface/60 p-4">
      <span className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-background/60">
        {icon}
      </span>
      <div>
        <div className="font-mono text-[10px] uppercase tracking-widest text-muted">
          {label}
        </div>
        <div className="mt-0.5 text-foreground">{value}</div>
      </div>
    </div>
  );
}
