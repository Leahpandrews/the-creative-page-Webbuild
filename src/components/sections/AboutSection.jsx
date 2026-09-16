import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import AboutIntro from '@/components/sections/about/AboutIntro';
import AboutBackground from '@/components/sections/about/AboutBackground';
import AboutBrandStory from '@/components/sections/about/AboutBrandStory';
import AboutFunFacts from '@/components/sections/about/AboutFunFacts';

export default function AboutSection() {
  const [visible, setVisible] = useState(false);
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
      id="about"
      ref={ref}
      className="relative py-32 md:py-40 px-6 md:px-16 lg:px-24 overflow-hidden"
      style={{ backgroundColor: '#F6F2F1' }}
    >
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, #EAD6D6 0%, transparent 70%)',
          transform: 'translate(30%, -30%)',
        }}
      />

      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4 mb-20"
      >
        <span className="w-8 h-px" style={{ backgroundColor: '#D8B46A' }} />
        <span className="font-montserrat text-[13px] tracking-[0.4em] uppercase" style={{ color: '#3A4A40' }}>
          The Story
        </span>
      </motion.div>

      <div className="space-y-28 md:space-y-36">
        <AboutIntro visible={visible} />
        <AboutBackground visible={visible} />
        <AboutBrandStory visible={visible} />
        <AboutFunFacts visible={visible} />
      </div>
    </section>
  );
}