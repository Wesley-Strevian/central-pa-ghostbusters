'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryImage } from '@/sanity/types';

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const next = () =>
    setOpenIdx((i) => (i === null ? null : (i + 1) % images.length));
  const prev = () =>
    setOpenIdx((i) =>
      i === null ? null : (i - 1 + images.length) % images.length
    );

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {images.map((img, i) => (
          <button
            key={img._id}
            onClick={() => setOpenIdx(i)}
            className="group relative aspect-square overflow-hidden rounded-2xl border border-border bg-surface/60 focus:outline-none focus:ring-2 focus:ring-proton-400"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-proton-500/15 via-surface to-ecto-500/10" />
            <div className="absolute inset-0 grid-bg opacity-40" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(240,138,0,0.18),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="absolute inset-0 grid place-items-center">
              <span className="font-display text-5xl font-black text-foreground/10 transition-colors duration-300 group-hover:text-foreground/25">
                #{String(i + 1).padStart(2, '0')}
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-3 text-left opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div>
                {img.title && (
                  <div className="font-display text-xs font-bold">
                    {img.title}
                  </div>
                )}
                {img.caption && (
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted line-clamp-1">
                    {img.caption}
                  </div>
                )}
              </div>
            </div>

            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-proton-400 to-transparent animate-scanline" />
            </div>
          </button>
        ))}
      </div>

      {openIdx !== null && (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-background/90 p-4 backdrop-blur-xl animate-fade-up"
          onClick={() => setOpenIdx(null)}
        >
          <button
            onClick={() => setOpenIdx(null)}
            className="absolute right-4 top-4 rounded-md border border-border bg-surface p-2 text-foreground hover:border-proton-400"
            aria-label="Close"
          >
            <X size={18} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-border bg-surface p-3 hover:border-proton-400"
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-border bg-surface p-3 hover:border-proton-400"
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </button>

          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-surface"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-proton-500/20 via-surface to-ecto-500/15">
              <div className="absolute inset-0 grid-bg opacity-40" />
              <div className="absolute inset-0 grid place-items-center">
                <span className="font-display text-9xl font-black text-foreground/10">
                  #{String(openIdx + 1).padStart(2, '0')}
                </span>
              </div>
            </div>
            <div className="p-5">
              <div className="font-display text-lg font-bold">
                {images[openIdx].title}
              </div>
              {images[openIdx].caption && (
                <p className="mt-1 text-sm text-muted">
                  {images[openIdx].caption}
                </p>
              )}
              <div className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted">
                <span>
                  {openIdx + 1} / {images.length}
                </span>
                {!!images[openIdx].tags?.length && (
                  <div className="flex gap-1.5">
                    {images[openIdx].tags!.map((t) => (
                      <span key={t} className="chip !text-[10px]">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
