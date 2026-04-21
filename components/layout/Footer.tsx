import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import { Facebook, Instagram, Youtube, Mail, MapPin } from 'lucide-react';
import { getSiteSettings } from '@/lib/data';

export async function Footer() {
  const settings = await getSiteSettings();

  return (
    <footer className="relative mt-32 border-t border-border/60">
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-proton-500/50 to-transparent" />
      <div className="container-prose grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-md text-sm text-muted">{settings.description}</p>

          <div className="mt-6 flex gap-2">
            {settings.social.facebook && (
              <a
                href={settings.social.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="rounded-md border border-border p-2 text-muted hover:text-foreground hover:border-proton-400 transition"
              >
                <Facebook size={16} />
              </a>
            )}
            {settings.social.instagram && (
              <a
                href={settings.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="rounded-md border border-border p-2 text-muted hover:text-foreground hover:border-proton-400 transition"
              >
                <Instagram size={16} />
              </a>
            )}
            {settings.social.youtube && (
              <a
                href={settings.social.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="rounded-md border border-border p-2 text-muted hover:text-foreground hover:border-proton-400 transition"
              >
                <Youtube size={16} />
              </a>
            )}
            {settings.social.email && (
              <a
                href={`mailto:${settings.social.email}`}
                aria-label="Email"
                className="rounded-md border border-border p-2 text-muted hover:text-foreground hover:border-proton-400 transition"
              >
                <Mail size={16} />
              </a>
            )}
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-foreground">
            Explore
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <Link href="/events" className="hover:text-foreground">
                Upcoming events
              </Link>
            </li>
            <li>
              <Link href="/past-events" className="hover:text-foreground">
                Past events archive
              </Link>
            </li>
            <li>
              <Link href="/team" className="hover:text-foreground">
                Meet the crew
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-foreground">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/news" className="hover:text-foreground">
                News & dispatches
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-widest text-foreground">
            Get involved
          </h4>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            <li>
              <Link href="/book" className="hover:text-foreground">
                Book us for an event
              </Link>
            </li>
            <li>
              <Link href="/donate" className="hover:text-foreground">
                Donate
              </Link>
            </li>
            <li>
              <Link href="/about#join" className="hover:text-foreground">
                Join the crew
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-foreground">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/studio" className="hover:text-foreground">
                Content studio
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="container-prose flex flex-col gap-2 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <MapPin size={14} /> {settings.location} • {settings.contactEmail}
          </div>
          <div className="font-mono text-[11px] uppercase tracking-widest">
            © {new Date().getFullYear()} Central PA Ghostbusters — Not
            affiliated with Sony Pictures or Columbia Pictures.
          </div>
        </div>
      </div>
    </footer>
  );
}
