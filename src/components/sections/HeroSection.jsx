import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleMouse = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('mousemove', handleMouse);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', minHeight: '600px' }}
    >
      {/* Background image with parallax */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.3}px)`, willChange: 'transform' }}
      >
        <Image
          src="https://media.base44.com/images/public/6a871fb90dda86953672a969/a434e2a41_generated_1e60e586.png"
          alt="Minimalist creative studio at golden hour"
          className="w-full h-full"
          fittingType="fill"
        />
        {/* Warm parchment overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(246,242,241,0.3) 0%, rgba(246,242,241,0.55) 50%, rgba(246,242,241,0.85) 100%)',
          }}
        />
      </div>

      {/* Marble noise texture overlay */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `radial-gradient(ellipse at 20% 30%, rgba(202, 150, 152, 0.12) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 70%, rgba(216, 180, 106, 0.08) 0%, transparent 50%)`,
      }} />

      {/* Peripheral meta-data — vertical text left */}
      <div
        className="absolute left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-2"
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        <span className="font-montserrat text-xs tracking-[0.3em] uppercase" style={{ color: '#CA9698', opacity: 0.6 }}>
          Est. 2020
        </span>
        <span className="w-px h-12" style={{ backgroundColor: '#CA9698', opacity: 0.3 }} />
        <span className="font-montserrat text-xs tracking-[0.25em]" style={{ color: '#BA928B', opacity: 0.5 }}>
          40°42′N 74°00′W
        </span>
      </div>

      {/* Peripheral meta-data — vertical text right */}
      <div
        className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-2"
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        <span className="font-montserrat text-xs tracking-[0.3em] uppercase" style={{ color: '#688288', opacity: 0.5 }}>
          Creative Strategy
        </span>
        <span className="w-px h-12" style={{ backgroundColor: '#688288', opacity: 0.25 }} />
        <span className="font-montserrat text-xs tracking-[0.25em] uppercase" style={{ color: '#688288', opacity: 0.5 }}>
          Digital Design
        </span>
      </div>

      {/* Top navigation bar */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 py-6 md:px-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="font-display text-sm tracking-[0.3em] uppercase" style={{ color: '#688288' }}>
            The Creative Page
          </span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden md:flex items-center gap-8"
        >
          {['About', 'Services', 'Portfolio', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => document.querySelector(`#${item.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' })}
              className="font-montserrat text-xs tracking-[0.2em] uppercase hover-underline transition-opacity hover:opacity-70"
              style={{ color: '#688288' }}
            >
              {item}
            </button>
          ))}
        </motion.div>
      </div>

      {/* Thin top golden line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: 'easeInOut' }}
        className="absolute top-0 left-0 right-0 h-px origin-left"
        style={{ backgroundColor: '#D8B46A', opacity: 0.6 }}
      />

      {/* Center headline */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        style={{
          transform: `translate(${mousePos.x * 8}px, ${mousePos.y * 6}px)`,
          transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
      >
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-montserrat text-xs tracking-[0.4em] uppercase mb-6"
          style={{ color: '#CA9698' }}
        >
          Lifestyle Creative Brand
        </motion.p>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl leading-tight mb-4"
          style={{
            color: '#2C2C2C',
            letterSpacing: '-0.02em',
            lineHeight: '1.1',
          }}
        >
          The Page Is
          <br />
          <span style={{ color: '#CA9698', fontStyle: 'italic' }}>Blank.</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="font-heading text-3xl md:text-5xl lg:text-6xl italic mb-10"
          style={{ color: '#688288', letterSpacing: '-0.01em' }}
        >
          Until We Write It.
        </motion.h2>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="w-16 h-px mb-8 origin-center"
          style={{ backgroundColor: '#D8B46A' }}
        />

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="font-montserrat text-sm md:text-base max-w-md leading-relaxed mb-10"
          style={{ color: '#BA928B', fontWeight: 300, letterSpacing: '0.05em' }}
        >
          Creative strategy, digital design, and curated lifestyle — crafted with intention.
        </motion.p>

        {/* CTA button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          onClick={() => document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' })}
          className="font-montserrat text-xs tracking-[0.3em] uppercase px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg"
          style={{
            backgroundColor: '#CA9698',
            color: '#F6F2F1',
            letterSpacing: '0.2em',
          }}
          whileHover={{ scale: 1.02, backgroundColor: '#688288' }}
        >
          Explore the Work
        </motion.button>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        onClick={scrollToAbout}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-montserrat text-xs tracking-[0.3em] uppercase" style={{ color: '#CA9698', opacity: 0.7 }}>
          Scroll to Enter
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8"
          style={{ backgroundColor: '#CA9698', opacity: 0.5 }}
        />
      </motion.button>
    </section>
  );
}