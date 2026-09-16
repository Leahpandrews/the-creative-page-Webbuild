import Hero from '@/components/sections/home/Hero';
import AboutPreview from '@/components/sections/home/AboutPreview';
import VisitorPaths from '@/components/sections/home/VisitorPaths';
import PortfolioSection from '@/components/sections/PortfolioSection';
import CreativePhilosophy from '@/components/sections/home/CreativePhilosophy';
import KindWords from '@/components/sections/home/KindWords';
import FinalCTA from '@/components/sections/home/FinalCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <VisitorPaths />
      <PortfolioSection />
      <CreativePhilosophy />
      <KindWords />
      <FinalCTA />
    </>
  );
}