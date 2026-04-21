'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PortableText } from '@portabletext/react';
import type { PortableTextBlock } from '@portabletext/react';

interface Item {
  _id: string;
  question: string;
  answer: PortableTextBlock[];
  category?: string;
}

export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?._id ?? null);

  return (
    <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface/60">
      {items.map((item) => {
        const isOpen = open === item._id;
        return (
          <li key={item._id}>
            <button
              onClick={() => setOpen(isOpen ? null : item._id)}
              className={cn(
                'flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors',
                isOpen ? 'bg-white/[0.02]' : 'hover:bg-white/[0.02]'
              )}
            >
              <div className="flex flex-col">
                {item.category && (
                  <span className="font-mono text-[10px] uppercase tracking-widest text-proton-400">
                    {item.category}
                  </span>
                )}
                <span className="font-display text-base font-semibold text-foreground">
                  {item.question}
                </span>
              </div>
              <span
                className={cn(
                  'grid h-8 w-8 place-items-center rounded-full border border-border transition-colors',
                  isOpen && 'border-proton-400 bg-proton-500/10 text-proton-400'
                )}
              >
                {isOpen ? <Minus size={14} /> : <Plus size={14} />}
              </span>
            </button>
            <div
              className={cn(
                'grid transition-[grid-template-rows] duration-300',
                isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              )}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5 prose prose-invert prose-sm max-w-none text-muted">
                  <PortableText value={item.answer} />
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
