import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';

export default function AboutSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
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
        className="flex items-center gap-4 mb-16"
      >
        <span className="w-8 h-px" style={{ backgroundColor: '#D8B46A' }} />
        <span className="font-montserrat text-xs tracking-[0.4em] uppercase" style={{ color: '#CA9698' }}>
          The Story
        </span>
      </motion.div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Image column */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={visible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative"
        >
          <div className="img-zoom relative" style={{ aspectRatio: '3/4', borderRadius: '2px' }}>
            <Image
              src="https://media.base44.com/images/public/6a871fb90dda86953672a969/8e58dce87_generated_ad98012f.png"
              alt="Creative workspace with art supplies and golden afternoon light"
              className="w-full h-full rounded-sm"
              fittingType="fill"
            />
          </div>
          {/* Floating accent card */}
          <div
            className="absolute -bottom-6 -right-6 hidden md:block px-6 py-4 rounded-sm"
            style={{
              backgroundColor: '#EAD6D6',
              border: '1px solid #CA9698',
              boxShadow: '4px 4px 20px rgba(202,150,152,0.15)',
            }}
          >
            <span className="font-heading text-2xl" style={{ color: '#CA9698' }}>Meet Leah</span>
          </div>
          {/* Thin golden border accent */}
          <div
            className="absolute -top-3 -left-3 w-24 h-24 rounded-sm pointer-events-none"
            style={{ border: '1px solid #D8B46A', opacity: 0.5 }}
          />
        </motion.div>

        {/* Text column */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={visible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight" style={{ color: '#2C2C2C' }}>
            Meet the Mind
            <br />
            <span style={{ color: '#CA9698', fontStyle: 'italic' }}>Behind the Page.</span>
          </h2>

          <div className="w-12 h-px mb-8" style={{ backgroundColor: '#D8B46A' }} />

          <p className="font-montserrat text-base leading-relaxed mb-6" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
            Hi, I'm Leah—the creative mind behind The Creative Page by LA. I'm a designer, strategist,
            storyteller, and lifelong creator who believes the best ideas are the ones that make everyday
            life a little more beautiful, meaningful, or memorable.
          </p>

          <p className="font-montserrat text-base leading-relaxed mb-6" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
            What began as a natural love of creating has grown into a multidimensional creative business
            spanning digital art, custom design, branding, websites, books, publishing projects, and
            one-of-a-kind ideas that don't always fit neatly into a box. Whether I'm developing a visual
            identity, designing artwork for someone's home, helping an author bring a book into the world,
            or dreaming up my next digital collection, I bring the same blend of imagination, intention,
            and thoughtful problem-solving to every project.
          </p>

          <p className="font-montserrat text-base leading-relaxed mb-10" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
            The Creative Page is where all those pieces come together—a place to explore ideas, tell
            meaningful stories, and turn the spark of "What if?" into something beautifully real.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
            {[
              { number: '20+', label: 'Years Creating' },
              { number: 'Endless', label: 'Original Designs' },
              { number: '100s', label: 'Happy Customers' },
              { number: '∞', label: 'Stories to Tell' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-heading text-3xl mb-1" style={{ color: '#CA9698' }}>{stat.number}</div>
                <div className="font-montserrat text-xs tracking-widest uppercase" style={{ color: '#BA928B' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {['Digital Design', 'Published Author', 'Travel Writer', 'Content Creator', 'Brand Strategist'].map((tag) => (
              <span
                key={tag}
                className="font-montserrat text-xs tracking-wider px-4 py-2 rounded-full"
                style={{
                  backgroundColor: '#EAD6D6',
                  color: '#688288',
                  border: '1px solid rgba(202, 150, 152, 0.3)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}