import { Quote } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import type { HomePage } from '@/sanity/types';

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: NonNullable<HomePage['testimonials']>;
}) {
  if (!testimonials.length) return null;
  return (
    <section className="container-prose py-20 md:py-28">
      <SectionHeader
        eyebrow="Field Reports"
        title="What people say after the parade ends"
        subtitle="We keep the packs. They keep the memories."
      />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <figure
            key={`${t.author}-${i}`}
            className="card flex h-full flex-col p-6 md:p-7"
          >
            <Quote
              size={22}
              className="text-proton-400"
              strokeWidth={2.5}
            />
            <blockquote className="mt-4 text-pretty text-foreground/90">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6 flex flex-col">
              <span className="font-display text-sm font-semibold text-foreground">
                {t.author}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                {[t.role, t.organization].filter(Boolean).join(' · ')}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
