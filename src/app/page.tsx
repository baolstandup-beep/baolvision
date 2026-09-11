import HeroSection from '@/components/sections/HeroSection';
import Marquee from '@/components/sections/Marquee';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import ProcessSection from '@/components/sections/ProcessSection';
import WhyUsAndStats from '@/components/sections/WhyUsAndStats';
import FormationSection from '@/components/sections/FormationSection';
import TestimonialsAndClients from '@/components/sections/TestimonialsAndClients';
import BlogHomeSection from '@/components/sections/BlogHomeSection';
import FinalCTA from '@/components/sections/FinalCTA';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <Marquee />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <ProcessSection />
      <WhyUsAndStats />
      <FormationSection />
      <TestimonialsAndClients />
      <BlogHomeSection />
      <FinalCTA />
    </main>
  );
}
