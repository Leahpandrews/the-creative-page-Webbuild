import Hero from '@/components/sections/home/Hero';
import AboutPreview from '@/components/sections/home/AboutPreview';
import VisitorPaths from '@/components/sections/home/VisitorPaths';
import PortfolioPreview from '@/components/sections/home/PortfolioPreview';
import CreativePhilosophy from '@/components/sections/home/CreativePhilosophy';
import KindWords from '@/components/sections/home/KindWords';
import FinalCTA from '@/components/sections/home/FinalCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <VisitorPaths />
      <PortfolioPreview />
      <CreativePhilosophy />
      <KindWords />
      <FinalCTA />
    </>
  );
}