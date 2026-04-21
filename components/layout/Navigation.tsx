'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { cn } from '@/lib/utils';

const links = [
  { href: '/', label: 'HQ' },
  { href: '/events', label: 'Events' },
  { href: '/past-events', label: 'Archives' },
  { href: '/team', label: 'Crew' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/news', label: 'News' },
  { href: '/about', label: 'About' },
  { href: '/donate', label: 'Donate' },
];

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-border/60 bg-background/85 backdrop-blur-xl'
          : 'bg-transparent'
      )}
    >
      <div className="container-prose flex h-16 items-center justify-between md:h-20">
        <Link href="/" aria-label="Central PA Ghostbusters home">
          <Logo />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => {
            const active =
              l.href === '/' ? pathname === '/' : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'relative rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'text-proton-400'
                    : 'text-muted hover:text-foreground'
                )}
              >
                {l.label}
                {active && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-proton-400 to-transparent" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/book"
            className="btn-primary hidden md:inline-flex !px-4 !py-2 text-xs"
          >
            <Phone size={14} /> Book Us
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="lg:hidden rounded-md border border-border p-2 text-foreground"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          'lg:hidden overflow-hidden border-b border-border/60 bg-background/95 backdrop-blur-xl transition-[max-height,opacity] duration-300',
          open ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <nav className="container-prose flex flex-col gap-1 py-4">
          {links.map((l) => {
            const active =
              l.href === '/' ? pathname === '/' : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  'flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium',
                  active
                    ? 'bg-white/5 text-proton-400'
                    : 'text-foreground hover:bg-white/5'
                )}
              >
                <span>{l.label}</span>
                <span className="font-mono text-xs text-muted">{l.href}</span>
              </Link>
            );
          })}
          <Link href="/book" className="btn-primary mt-2 w-full !justify-center">
            Book an appearance
          </Link>
        </nav>
      </div>
    </header>
  );
}
