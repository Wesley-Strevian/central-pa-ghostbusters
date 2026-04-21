import { getUpcomingEvents } from '@/lib/data';

export const revalidate = 300;

function ics(dt: string) {
  return new Date(dt).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

export async function GET() {
  const events = await getUpcomingEvents();
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Central PA Ghostbusters//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Central PA Ghostbusters',
  ];

  for (const e of events) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${e._id}@centralpaghostbusters.com`,
      `DTSTAMP:${ics(new Date().toISOString())}`,
      `DTSTART:${ics(e.startsAt)}`,
      `DTEND:${ics(e.endsAt ?? e.startsAt)}`,
      `SUMMARY:${escape(e.title)}`,
      `LOCATION:${escape(
        [e.location, e.address, e.city, e.state].filter(Boolean).join(', ')
      )}`,
      `DESCRIPTION:${escape(e.summary ?? '')}`,
      `URL:https://centralpaghostbusters.com/events/${e.slug.current}`,
      'END:VEVENT'
    );
  }

  lines.push('END:VCALENDAR');

  return new Response(lines.join('\r\n'), {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Cache-Control': 's-maxage=300, stale-while-revalidate=60',
    },
  });
}

function escape(s: string) {
  return s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}
