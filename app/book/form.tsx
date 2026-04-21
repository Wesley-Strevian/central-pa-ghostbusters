'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';

export function BookingForm({ bookingEmail }: { bookingEmail: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  return (
    <form
      className="card flex flex-col gap-4 p-6 md:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        setStatus('sending');
        const data = new FormData(e.currentTarget);
        const subject = encodeURIComponent(
          `Booking request: ${data.get('event_name') ?? 'Event'}`
        );
        const body = encodeURIComponent(
          Array.from(data.entries())
            .map(([k, v]) => `${k}: ${v}`)
            .join('\n')
        );
        setTimeout(() => {
          window.location.href = `mailto:${bookingEmail}?subject=${subject}&body=${body}`;
          setStatus('sent');
        }, 500);
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field name="contact_name" label="Your name" required />
        <Field name="contact_email" label="Your email" type="email" required />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field name="organization" label="Organization" />
        <Field name="phone" label="Phone" type="tel" />
      </div>
      <Field name="event_name" label="Event name" required />
      <div className="grid gap-4 md:grid-cols-2">
        <Field name="event_date" label="Event date" type="date" required />
        <Field name="event_city" label="City / Venue" required />
      </div>
      <div>
        <label className="font-mono text-[10px] uppercase tracking-widest text-muted">
          Package
        </label>
        <select
          name="tier"
          defaultValue="Parade / Appearance"
          className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none transition focus:border-proton-400"
        >
          <option>Meet &amp; Greet</option>
          <option>Parade / Appearance</option>
          <option>Ecto-1 Full Unit</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div>
        <label className="font-mono text-[10px] uppercase tracking-widest text-muted">
          Tell us about the event
        </label>
        <textarea
          name="details"
          rows={5}
          required
          placeholder="Type, attendance estimate, expectations, charity if applicable…"
          className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none transition focus:border-proton-400"
        />
      </div>

      <label className="flex items-center gap-2 text-xs text-muted">
        <input
          type="checkbox"
          required
          className="h-4 w-4 rounded border-border bg-background accent-proton-500"
        />
        I understand Central PA Ghostbusters is a volunteer crew and responses may take 3–5 business days.
      </label>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-primary mt-2 w-full !justify-center disabled:opacity-70"
      >
        {status === 'idle' && 'Send booking request'}
        {status === 'sending' && (
          <>
            <Loader2 size={14} className="animate-spin" />
            Opening email&hellip;
          </>
        )}
        {status === 'sent' && (
          <>
            <CheckCircle2 size={14} /> Request ready to send
          </>
        )}
      </button>
      <p className="text-center font-mono text-[10px] uppercase tracking-widest text-muted">
        Sends via your email client — no tracking, no CRM.
      </p>
    </form>
  );
}

function Field({
  name,
  label,
  type = 'text',
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-widest text-muted">
        {label} {required && <span className="text-danger-500">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm outline-none transition focus:border-proton-400"
      />
    </div>
  );
}
