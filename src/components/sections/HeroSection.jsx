import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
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
      {/* Background image with subtle parallax */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.2}px)`, willChange: 'transform' }}
      >
        <Image
          src="https://media.base44.com/images/public/6a871fb90dda86953672a969/9693a4e9a_generated_image.png"
          alt="Editorial collage of creative work — art prints, design tablet, books, and coffee"
          className="w-full h-full"
          fittingType="fill"
        />
      </div>

      {/* Localized gradient behind the text only (left-center), preserving the photograph */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(105deg, rgba(246,242,241,0.92) 0%, rgba(246,242,241,0.78) 32%, rgba(246,242,241,0.35) 52%, rgba(246,242,241,0) 68%)',
        }}
      />

      {/* Top navigation bar */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 py-7 md:px-16 z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img
            src="https://media.base44.com/images/public/6a871fb90dda86953672a969/9a1f3dd3f_TCPPrimaryLogo.png"
            alt="The Creative Page logo"
            className="h-14 w-14 md:h-16 md:w-16 rounded-full object-cover"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hidden md:flex items-center gap-10"
        >
          {['About', 'Services', 'Portfolio', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => document.querySelector(`#${item.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' })}
              className="font-montserrat text-sm tracking-[0.15em] uppercase hover-underline transition-opacity hover:opacity-70"
              style={{ color: '#2C2C2C', fontWeight: 500 }}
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
        className="absolute top-0 left-0 right-0 h-px origin-left z-10"
        style={{ backgroundColor: '#D8B46A', opacity: 0.7 }}
      />

      {/* Hero content — left aligned for confident hierarchy */}
      <div className="absolute inset-0 flex items-center px-8 md:px-16 lg:px-24 z-10">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-montserrat text-xs md:text-sm tracking-[0.35em] uppercase mb-6"
            style={{ color: '#CA9698', fontWeight: 500 }}
          >
            The Creative Page by LA
          </motion.p>

          {/* Main headline — one serif, one italic accent */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="font-heading text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.05] mb-6"
            style={{ color: '#2C2C2C', letterSpacing: '-0.02em' }}
          >
            Where Creativity
            <br />
            Meets <span style={{ color: '#688288', fontStyle: 'italic' }}>Everyday Life.</span>
          </motion.h1>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="w-16 h-px mb-8 origin-left"
            style={{ backgroundColor: '#D8B46A' }}
          />

          {/* Supporting copy */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="font-montserrat text-base md:text-lg max-w-xl mb-12"
            style={{ color: '#3a3a3a', fontWeight: 400, lineHeight: '1.7' }}
          >
            Thoughtful design, meaningful storytelling, and creative solutions for brands,
            businesses, books, homes, and the beautifully unexpected ideas in between.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' })}
              className="font-montserrat text-xs md:text-sm tracking-[0.25em] uppercase px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg"
              style={{ backgroundColor: '#2C2C2C', color: '#F6F2F1', fontWeight: 500 }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#688288')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#2C2C2C')}
            >
              Explore My Work
            </button>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="font-montserrat text-xs md:text-sm tracking-[0.25em] uppercase px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg"
              style={{
                backgroundColor: 'transparent',
                color: '#2C2C2C',
                border: '1.5px solid #2C2C2C',
                fontWeight: 500,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#CA9698';
                e.currentTarget.style.color = '#F6F2F1';
                e.currentTarget.style.borderColor = '#CA9698';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#2C2C2C';
                e.currentTarget.style.borderColor = '#2C2C2C';
              }}
            >
              Start a Project
            </button>
          </motion.div>
        </div>
      </div>

      {/* Subtle downward arrow indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={22} strokeWidth={1.5} style={{ color: '#688288', opacity: 0.7 }} />
        </motion.div>
      </motion.button>
    </section>
  );
}