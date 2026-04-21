'use client';

import { useEffect, useState } from 'react';
import { Zap } from 'lucide-react';

export function AlertTicker({ messages }: { messages: string[] }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (messages.length <= 1) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % messages.length), 4800);
    return () => clearInterval(id);
  }, [messages.length]);

  if (!messages.length) return null;

  return (
    <div className="flex items-center gap-3 overflow-hidden rounded-full border border-danger-500/40 bg-danger-500/5 px-4 py-2 backdrop-blur">
      <span className="inline-flex shrink-0 items-center gap-2 text-[10px] font-mono uppercase tracking-[0.22em] text-danger-500">
        <Zap size={12} className="animate-proton-pulse" />
        Live PKE
      </span>
      <span className="h-4 w-px bg-border" />
      <div className="relative h-5 flex-1 overflow-hidden">
        {messages.map((m, i) => (
          <p
            key={i}
            className="absolute inset-0 truncate text-sm text-foreground/90 transition-all duration-500"
            style={{
              transform: `translateY(${(i - idx) * 20}px)`,
              opacity: i === idx ? 1 : 0,
            }}
          >
            {m}
          </p>
        ))}
      </div>
    </div>
  );
}
