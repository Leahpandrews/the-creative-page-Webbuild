import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { useNavigate } from 'react-router-dom';

const works = [
  {
    id: 1,
    title: 'Brand Strategy and Publishing',
    category: 'Strategy',
    description: 'From brand identity systems to published books, cohesive and meaningful stories brought to life across every page and platform.',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/b375a88bc_PagesfromJoanbrandcollage.png',
    accent: '#CA9698',
  },
  {
    id: 2,
    title: 'Logos, Custom Art and Product Design',
    category: 'Design',
    description: 'Original logos, custom artwork, and thoughtfully designed products — from faith-inspired prints to seasonal collections and everything in between.',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/9d4621e40_ChatGPTImageSep16202601_44_26PM.png',
    accent: '#688288',
  },
  {
    id: 3,
    title: 'Idea and Product Development + AI Workflows',
    category: 'Innovation',
    description: 'Turning scattered ideas into settled systems — product development, creative journals, and AI-powered workflows that help makers and brands move forward.',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/4af5e2737_ChatGPTImageSep16202601_44_14PM.png',
    accent: '#D8B46A',
  },
];

export default function PortfolioSection() {
  const [visible, setVisible] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="portfolio"
      ref={ref}
      className="relative py-32 md:py-40 px-6 md:px-16 lg:px-24 overflow-hidden"
      style={{ backgroundColor: '#F6F2F1' }}
    >
      {/* Section header */}
      <div className="mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={visible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-8"
        >
          <span className="w-8 h-px" style={{ backgroundColor: '#D8B46A' }} />
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase" style={{ color: '#3A4A40' }}>
            The Gallery Wall
          </span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-4xl md:text-6xl leading-tight"
            style={{ color: '#2C2C2C' }}
          >
            Selected
            <br />
            <span className="inline-block whitespace-nowrap" style={{ color: '#688288', fontStyle: 'italic' }}>Works.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={visible ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-montserrat text-sm max-w-xs"
            style={{ color: '#BA928B', lineHeight: '1.8' }}
          >
            A curated glimpse into the breadth of creative work — from brand design to lifestyle storytelling.
          </motion.p>
        </div>
      </div>

      {/* 3-card grid */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {works.map((work, i) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 40 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="relative group img-zoom overflow-hidden rounded-sm"
              style={{ height: '440px' }}
              onMouseEnter={() => setHoveredId(work.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <Image
                src={work.image}
                alt={work.title}
                className="w-full h-full"
                fittingType="fill"
              />
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(to top, rgba(44,44,44,0.75) 0%, transparent 55%)',
                  opacity: hoveredId === work.id ? 1 : 0.7,
                }}
              />
              <div
                className="absolute bottom-0 left-0 right-0 p-7 transform transition-transform duration-500"
                style={{ transform: hoveredId === work.id ? 'translateY(0)' : 'translateY(8px)' }}
              >
                <span
                  className="font-montserrat text-xs tracking-[0.3em] uppercase mb-2 block"
                  style={{ color: work.accent }}
                >
                  {work.category}
                </span>
                <h3 className="font-heading text-xl md:text-2xl leading-snug" style={{ color: '#F6F2F1' }}>
                  {work.title}
                </h3>
                {hoveredId === work.id && (
                  <p className="font-montserrat text-sm mt-3" style={{ color: 'rgba(246,242,241,0.85)', lineHeight: '1.7' }}>
                    {work.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-center mt-16"
      >
        <button
          onClick={() => navigate('/portfolio')}
          className="font-montserrat text-xs tracking-[0.3em] uppercase border-b pb-1 transition-all duration-300 hover:opacity-60"
          style={{ color: '#CA9698', borderColor: '#D8B46A' }}
        >
          Explore the Full Portfolio →
        </button>
      </motion.div>
    </section>
  );
}