import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import Btn from '@/components/Btn';
import useInView from '@/hooks/useInView';

const paths = [
  {
    step: '01',
    phase: 'Strategy',
    title: 'Brand Strategy and Publishing',
    description: 'From brand identity systems to published books, I help bring cohesive, meaningful stories to life across every page and platform.',
    cta: 'Start a Project',
    to: '/work-with-me',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/b375a88bc_PagesfromJoanbrandcollage.png',
    accent: '#CA9698',
  },
  {
    step: '02',
    phase: 'Design',
    title: 'Logos, Custom Art and Product Design',
    description: 'Original logos, custom artwork, and thoughtfully designed products — from faith-inspired prints to seasonal collections and everything in between.',
    cta: 'Start a Project',
    to: '/work-with-me',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/9d4621e40_ChatGPTImageSep16202601_44_26PM.png',
    accent: '#688288',
  },
  {
    step: '03',
    phase: 'Innovation',
    title: 'Idea and Product Development + AI Workflows',
    description: 'Turning scattered ideas into settled systems — product development, creative journals, and AI-powered workflows that help makers and brands move forward.',
    cta: 'Start a Project',
    to: '/work-with-me',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/4af5e2737_ChatGPTImageSep16202601_44_14PM.png',
    accent: '#D8B46A',
  },
];

export default function VisitorPaths() {
  const [ref, visible] = useInView(0.1);
  return (
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#EAD6D6' }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <span className="font-montserrat text-xs tracking-[0.4em] uppercase block mb-4" style={{ color: '#CA9698' }}>
            Explore The Creative Page
          </span>
          <h2 className="font-heading text-4xl md:text-6xl mb-6" style={{ color: '#2C2C2C' }}>
            There's More Than One Way to{' '}
            <span style={{ color: '#688288', fontStyle: 'italic' }}>Turn the Page.</span>
          </h2>
          <p className="font-montserrat text-base max-w-2xl" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
            Whether you're here to find your next favorite book, shop an original design, bring an idea to life,
            or plan a memorable adventure, there's a page waiting for you.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {paths.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, y: 40 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group relative overflow-hidden rounded"
              style={{ backgroundColor: '#F6F2F1', boxShadow: '0 4px 24px rgba(202,150,152,0.08)' }}
            >
              <div className="h-56 overflow-hidden relative">
                <Image src={p.image} alt={p.title} className="w-full h-full" fittingType="fill" />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(246,242,241,0.95) 100%)' }}
                />
                <span className="absolute top-4 left-4 font-heading text-4xl font-bold opacity-70" style={{ color: p.accent }}>
                  {p.step}
                </span>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-montserrat text-xs tracking-[0.3em] uppercase" style={{ color: p.accent }}>
                    {p.phase}
                  </span>
                  <span className="flex-1 h-px" style={{ backgroundColor: p.accent, opacity: 0.3 }} />
                </div>
                <h3 className="font-heading text-2xl mb-4" style={{ color: '#2C2C2C' }}>{p.title}</h3>
                <p className="font-montserrat text-sm mb-6" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
                  {p.description}
                </p>
                <Btn label={p.cta} to={p.to} variant="outline" accent={p.accent} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}