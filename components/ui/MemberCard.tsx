import { Instagram, Mail, Twitter } from 'lucide-react';
import type { Member } from '@/sanity/types';

function initials(name: string) {
  return name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function MemberCard({ member }: { member: Member }) {
  return (
    <div className="card group relative flex flex-col overflow-hidden">
      <div className="relative aspect-[4/5] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-proton-500/10 via-surface to-ecto-500/10" />
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(240,138,0,0.25),transparent_60%)]" />

        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-7xl font-black text-foreground/10 tracking-tight group-hover:text-foreground/20 transition-colors">
            {initials(member.name)}
          </span>
        </div>

        {/* Crew meta overlay */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
          <div>
            {member.callSign && (
              <span className="chip !border-ecto-400/40 !text-ecto-300">
                {member.callSign}
              </span>
            )}
          </div>
          {member.isFounder && (
            <span className="chip !border-gold/40 !text-gold">Founder</span>
          )}
        </div>

        {/* Scanline sweep */}
        <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-proton-400 to-transparent animate-scanline" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              {member.name}
            </h3>
            <p className="text-xs font-mono uppercase tracking-wider text-proton-400">
              {member.role}
            </p>
          </div>
          {member.joinedYear && (
            <span className="text-[10px] font-mono uppercase tracking-widest text-muted">
              Class of {member.joinedYear}
            </span>
          )}
        </div>

        {member.bio && (
          <p className="mt-3 text-sm text-muted line-clamp-3">{member.bio}</p>
        )}

        {!!member.gear?.length && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {member.gear.slice(0, 4).map((g) => (
              <span key={g} className="chip !text-[10px]">
                {g}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center gap-2 pt-4">
          {member.socials?.instagram && (
            <a
              href={member.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-border p-1.5 text-muted hover:text-foreground hover:border-proton-400"
              aria-label={`Instagram of ${member.name}`}
            >
              <Instagram size={14} />
            </a>
          )}
          {member.socials?.twitter && (
            <a
              href={member.socials.twitter}
              target="_blank"
              rel="noreferrer"
              className="rounded-md border border-border p-1.5 text-muted hover:text-foreground hover:border-proton-400"
              aria-label={`Twitter of ${member.name}`}
            >
              <Twitter size={14} />
            </a>
          )}
          {member.socials?.email && (
            <a
              href={`mailto:${member.socials.email}`}
              className="rounded-md border border-border p-1.5 text-muted hover:text-foreground hover:border-proton-400"
              aria-label={`Email ${member.name}`}
            >
              <Mail size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
