import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';

const portfolioItems = [
  {
    id: 1,
    title: 'Pages from Joan',
    category: 'Art & Design',
    description: 'Complete visual identity packages for lifestyle and creative brands.',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/bc56d8de6_ChatGPTImageAug26202604_40_12PM1.png',
    size: 'large',
    accent: '#CA9698',
  },
  {
    id: 2,
    title: 'Color Your Happy',
    category: 'Published Work',
    description: 'A published title celebrating creative living and joyful expression.',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/8041634f1_ChatGPTImageAug26202604_40_13PM2.png',
    size: 'small',
    accent: '#688288',
  },
  {
    id: 3,
    title: 'Curated Travel Guides',
    category: 'Let\'s Travel',
    description: 'Thoughtful itineraries and destination stories from around the world.',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/f779a5632_generated_974ba9f8.png',
    size: 'small',
    accent: '#D8B46A',
  },
  {
    id: 4,
    title: 'Digital Art Collection',
    category: 'Etsy Shop',
    description: 'Premium digital prints, templates, and custom creative works.',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/8e1a32cfb_generated_84b90bda.png',
    size: 'large',
    accent: '#BA928B',
  },
  {
    id: 5,
    title: 'Happy Hour Haul',
    category: 'Lifestyle',
    description: 'Curated product recommendations and lifestyle moments worth sharing.',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/10fc89cc6_generated_1af4db44.png',
    size: 'medium',
    accent: '#7D989C',
  },
];

export default function PortfolioSection() {
  const [visible, setVisible] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const ref = useRef(null);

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
          <span className="font-montserrat text-xs tracking-[0.4em] uppercase" style={{ color: '#CA9698' }}>
            The Creative Portfolio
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
            A few favorite
            <br />
            <span style={{ color: '#688288', fontStyle: 'italic' }}>Pages.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={visible ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-montserrat text-sm max-w-xs"
            style={{ color: '#BA928B', lineHeight: '1.8' }}
          >
            From thoughtful brand identities and author platforms to books, digital art, and beautifully unexpected projects—each piece begins with an idea and becomes something meaningful.
          </motion.p>
        </div>
      </div>

      {/* Mosaic Grid */}
      <div className="max-w-6xl mx-auto">
        {/* Row 1: large + small */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {/* Large item */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-2 relative group img-zoom overflow-hidden rounded-sm"
            style={{ height: '480px' }}
            onMouseEnter={() => setHoveredId(1)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <Image
              src={portfolioItems[0].image}
              alt={portfolioItems[0].title}
              className="w-full h-full"
              fittingType="fill"
            />
            <div
              className="absolute inset-0 transition-opacity duration-500"
              style={{
                background: 'linear-gradient(to top, rgba(44,44,44,0.7) 0%, transparent 50%)',
                opacity: hoveredId === 1 ? 1 : 0.6,
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 transform transition-transform duration-500"
              style={{ transform: hoveredId === 1 ? 'translateY(0)' : 'translateY(8px)' }}>
              <span className="font-montserrat text-xs tracking-[0.3em] uppercase mb-2 block"
                style={{ color: portfolioItems[0].accent }}>
                {portfolioItems[0].category}
              </span>
              <h3 className="font-heading text-2xl md:text-3xl" style={{ color: '#F6F2F1' }}>
                {portfolioItems[0].title}
              </h3>
              {hoveredId === 1 && (
                <p className="font-montserrat text-sm mt-2" style={{ color: 'rgba(246,242,241,0.8)' }}>
                  {portfolioItems[0].description}
                </p>
              )}
            </div>
          </motion.div>

          {/* Small item */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative group img-zoom overflow-hidden rounded-sm"
            style={{ height: '480px' }}
            onMouseEnter={() => setHoveredId(2)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <Image
              src={portfolioItems[1].image}
              alt={portfolioItems[1].title}
              className="w-full h-full"
              fittingType="fill"
            />
            <div
              className="absolute inset-0 transition-opacity duration-500"
              style={{
                background: 'linear-gradient(to top, rgba(44,44,44,0.7) 0%, transparent 50%)',
                opacity: hoveredId === 2 ? 1 : 0.6,
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 transform transition-transform duration-500"
              style={{ transform: hoveredId === 2 ? 'translateY(0)' : 'translateY(8px)' }}>
              <span className="font-montserrat text-xs tracking-[0.3em] uppercase mb-2 block"
                style={{ color: portfolioItems[1].accent }}>
                {portfolioItems[1].category}
              </span>
              <h3 className="font-heading text-xl" style={{ color: '#F6F2F1' }}>
                {portfolioItems[1].title}
              </h3>
            </div>
          </motion.div>
        </div>

        {/* Row 2: small + small + large */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Small item */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative group img-zoom overflow-hidden rounded-sm"
            style={{ height: '360px' }}
            onMouseEnter={() => setHoveredId(3)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <Image
              src={portfolioItems[2].image}
              alt={portfolioItems[2].title}
              className="w-full h-full"
              fittingType="fill"
            />
            <div
              className="absolute inset-0 transition-opacity duration-500"
              style={{
                background: 'linear-gradient(to top, rgba(44,44,44,0.7) 0%, transparent 50%)',
                opacity: hoveredId === 3 ? 1 : 0.6,
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <span className="font-montserrat text-xs tracking-[0.3em] uppercase mb-2 block"
                style={{ color: portfolioItems[2].accent }}>
                {portfolioItems[2].category}
              </span>
              <h3 className="font-heading text-xl" style={{ color: '#F6F2F1' }}>
                {portfolioItems[2].title}
              </h3>
            </div>
          </motion.div>

          {/* Medium item */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="relative group img-zoom overflow-hidden rounded-sm"
            style={{ height: '360px' }}
            onMouseEnter={() => setHoveredId(5)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <Image
              src={portfolioItems[4].image}
              alt={portfolioItems[4].title}
              className="w-full h-full"
              fittingType="fill"
            />
            <div
              className="absolute inset-0 transition-opacity duration-500"
              style={{
                background: 'linear-gradient(to top, rgba(44,44,44,0.7) 0%, transparent 50%)',
                opacity: hoveredId === 5 ? 1 : 0.6,
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <span className="font-montserrat text-xs tracking-[0.3em] uppercase mb-2 block"
                style={{ color: portfolioItems[4].accent }}>
                {portfolioItems[4].category}
              </span>
              <h3 className="font-heading text-xl" style={{ color: '#F6F2F1' }}>
                {portfolioItems[4].title}
              </h3>
            </div>
          </motion.div>

          {/* Large item */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="relative group img-zoom overflow-hidden rounded-sm"
            style={{ height: '360px' }}
            onMouseEnter={() => setHoveredId(4)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <Image
              src={portfolioItems[3].image}
              alt={portfolioItems[3].title}
              className="w-full h-full"
              fittingType="fill"
            />
            <div
              className="absolute inset-0 transition-opacity duration-500"
              style={{
                background: 'linear-gradient(to top, rgba(44,44,44,0.7) 0%, transparent 50%)',
                opacity: hoveredId === 4 ? 1 : 0.6,
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <span className="font-montserrat text-xs tracking-[0.3em] uppercase mb-2 block"
                style={{ color: portfolioItems[3].accent }}>
                {portfolioItems[3].category}
              </span>
              <h3 className="font-heading text-xl" style={{ color: '#F6F2F1' }}>
                {portfolioItems[3].title}
              </h3>
            </div>
          </motion.div>
        </div>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="text-center mt-16"
      >
        <button
          onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="font-montserrat text-xs tracking-[0.3em] uppercase border-b pb-1 transition-all duration-300 hover:opacity-60"
          style={{ color: '#CA9698', borderColor: '#D8B46A' }}
        >
          Start a Project Together →
        </button>
      </motion.div>
    </section>
  );
}