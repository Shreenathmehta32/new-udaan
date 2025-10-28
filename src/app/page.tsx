import HeroSection from '@/components/sections/hero-section';
import ProjectsSection from '@/components/sections/projects-section';
import EventsSection from '@/components/sections/events-section';
import AchievementsSection from '@/components/sections/achievements-section';
import TeamSection from '@/components/sections/team-section';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <ProjectsSection />
      <EventsSection />
      <AchievementsSection />
      <TeamSection />
    </div>
  );
}
