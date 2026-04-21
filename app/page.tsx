import { Hero } from '@/components/home/Hero';
import { StatsBand } from '@/components/home/StatsBand';
import { UpcomingEventsSection } from '@/components/home/UpcomingEventsSection';
import { MissionSection } from '@/components/home/MissionSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { CharityStrip } from '@/components/home/CharityStrip';
import { CTABanner } from '@/components/home/CTABanner';
import { Classic84Band } from '@/components/home/Classic84Band';
import {
  getHomePage,
  getSiteSettings,
  getUpcomingEvents,
  getCharities,
} from '@/lib/data';

export const revalidate = 60;

export default async function HomePage() {
  const [home, settings, events, charities] = await Promise.all([
    getHomePage(),
    getSiteSettings(),
    getUpcomingEvents(),
    getCharities(),
  ]);

  return (
    <>
      <Hero hero={home.hero} />
      <StatsBand stats={settings.stats} />
      <CharityStrip charities={charities} />
      <UpcomingEventsSection events={events.slice(0, 4)} />
      <Classic84Band />
      <MissionSection
        mission={home.mission}
        charitiesCount={charities.length}
      />
      {home.testimonials && (
        <TestimonialsSection testimonials={home.testimonials} />
      )}
      <CTABanner />
    </>
  );
}
