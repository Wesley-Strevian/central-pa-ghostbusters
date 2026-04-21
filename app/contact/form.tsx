'use client';

import { useState } from 'react';
import { Send, Loader2, CheckCircle2 } from 'lucide-react';

const topics = [
  'General question',
  'Booking',
  'Press / media',
  'Join the crew',
  'Volunteer',
  'Donation',
  'Something else',
];

export function ContactForm({
  contactEmail,
  initialTopic,
}: {
  contactEmail: string;
  initialTopic?: string;
}) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  return (
    <form
      className="card flex flex-col gap-4 p-6 md:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setStatus('sending');
        const fd = new FormData(e.currentTarget);
        const subject = encodeURIComponent(
          `[${fd.get('topic') ?? 'Contact'}] ${fd.get('name') ?? 'New message'}`
        );
        const body = encodeURIComponent(
          [
            `From: ${fd.get('name')} <${fd.get('email')}>`,
            `Topic: ${fd.get('topic')}`,
            '',
            String(fd.get('message') ?? ''),
          ].join('\n')
        );
        setTimeout(() => {
          window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
          setStatus('sent');
        }, 400);
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="font-mono text-[10px] uppercase tracking-widest text-muted">
            Your name *
          </label>
          <input
            required
            name="name"
            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-proton-400"
          />
        </div>
        <div>
          <label className="font-mono text-[10px] uppercase tracking-widest text-muted">
            Your email *
          </label>
          <input
            required
            type="email"
            name="email"
            className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-proton-400"
          />
        </div>
      </div>

      <div>
        <label className="font-mono text-[10px] uppercase tracking-widest text-muted">
          Topic
        </label>
        <select
          name="topic"
          defaultValue={initialTopic ?? 'General question'}
          className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-proton-400"
        >
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="font-mono text-[10px] uppercase tracking-widest text-muted">
          Message *
        </label>
        <textarea
          required
          rows={6}
          name="message"
          placeholder="Tell us what's up."
          className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-proton-400"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-primary w-full !justify-center disabled:opacity-70"
      >
        {status === 'idle' && (
          <>
            <Send size={14} /> Send message
          </>
        )}
        {status === 'sending' && (
          <>
            <Loader2 size={14} className="animate-spin" /> Opening email…
          </>
        )}
        {status === 'sent' && (
          <>
            <CheckCircle2 size={14} /> Ready to send
          </>
        )}
      </button>

      <p className="text-center font-mono text-[10px] uppercase tracking-widest text-muted">
        Your email client will open with the message pre-filled. No tracking.
      </p>
    </form>
  );
}
