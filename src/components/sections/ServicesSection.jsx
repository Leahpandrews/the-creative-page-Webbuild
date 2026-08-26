import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';

const services = [
  {
    step: '01',
    phase: 'Concept',
    title: 'Art & Design',
    description: 'From digital art prints and custom templates to full brand identity systems. Every pixel is placed with purpose — creating visual stories that stop the scroll and start the conversation.',
    offerings: ['Brand Identity', 'Digital Art Prints', 'Custom Templates', 'Creative Direction', 'DIY Projects', 'Graphic Design'],
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/5d6090a9a_ChatGPTImageAug26202605_40_59PM1.png',
    accent: '#CA9698',
  },
  {
    step: '02',
    phase: 'Curation',
    title: 'Books & Stories',
    description: 'As a published author and avid reader, I share handpicked literary gems, honest book reviews, exclusive deals, and the joy of getting completely lost in a story.',
    offerings: ['Book Recommendations', 'Book Cover Design', 'Publishing Guidance', 'Published Works'],
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/8041634f1_ChatGPTImageAug26202604_40_13PM2.png',
    accent: '#688288',
  },
  {
    step: '03',
    phase: 'Creation',
    title: 'Let\'s Travel',
    description: 'Curated travel itineraries, honest destination stories, and practical guides that transform wanderlust into a well-planned, unforgettable adventure. Every journey, beautifully documented.',
    offerings: ['Travel Itineraries', 'Curated Creative Adventures', 'Travel Stories', 'Planning Resources', 'Published Travel Planner'],
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/9c11fccca_ChatGPTImageAug26202605_34_53PM1.png',
    accent: '#D8B46A',
  },
  {
    step: '04',
    phase: 'Connection',
    title: 'Happy Hour Haul',
    description: 'Playful product recommendations, fun lifestyle finds, and those relatable wine-fueled shopping moments that make life a little more joyful. Shopping as a creative sport.',
    offerings: ['Product Reviews', 'Lifestyle Finds', 'Curated Hauls', 'Shopping Guides'],
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/10fc89cc6_generated_1af4db44.png',
    accent: '#BA928B',
  },
];

export default function ServicesSection() {
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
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
      id="services"
      ref={ref}
      className="relative py-32 md:py-40 overflow-hidden"
      style={{ backgroundColor: '#EAD6D6' }}
    >
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `radial-gradient(ellipse at 70% 20%, rgba(216, 180, 106, 0.1) 0%, transparent 50%),
          radial-gradient(ellipse at 10% 80%, rgba(202, 150, 152, 0.1) 0%, transparent 50%)`,
      }} />

      {/* Section header */}
      <div className="px-6 md:px-16 lg:px-24 mb-16">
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
            className="font-heading text-4xl md:text-6xl leading-tight max-w-2xl"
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

      {/* Services grid */}
      <div className="px-6 md:px-16 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, i) => (
            <motion.div
              key={service.step}
              initial={{ opacity: 0, y: 40 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group relative overflow-hidden rounded-sm img-zoom"
              style={{
                backgroundColor: '#F6F2F1',
                boxShadow: '0 4px 24px rgba(202, 150, 152, 0.08)',
                cursor: 'default',
              }}
              onMouseEnter={() => setActiveIndex(i)}
            >
              {/* Image */}
              <div className="h-56 overflow-hidden relative">
                <Image
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full"
                  fittingType="fill"
                />
                <div className="absolute inset-0" style={{
                  background: `linear-gradient(to bottom, transparent 40%, rgba(246,242,241,0.95) 100%)`,
                }} />
                {/* Step number overlay */}
                <div className="absolute top-4 left-4">
                  <span
                    className="font-heading text-4xl font-bold opacity-70"
                    style={{ color: service.accent }}
                  >
                    {service.step}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="font-montserrat text-xs tracking-[0.3em] uppercase"
                    style={{ color: service.accent }}
                  >
                    {service.phase}
                  </span>
                  <span className="flex-1 h-px" style={{ backgroundColor: service.accent, opacity: 0.3 }} />
                </div>

                <h3 className="font-heading text-2xl mb-4" style={{ color: '#2C2C2C' }}>
                  {service.title}
                </h3>

                <p className="font-montserrat text-sm leading-relaxed mb-6" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
                  {service.description}
                </p>

                {/* Offerings */}
                <div className="flex flex-wrap gap-2">
                  {service.offerings.map((item) => (
                    <span
                      key={item}
                      className="font-montserrat text-xs tracking-wide px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: '#EAD6D6',
                        color: '#688288',
                        border: `1px solid ${service.accent}33`,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 h-0.5 transition-all duration-500 group-hover:w-full"
                style={{ backgroundColor: service.accent, width: activeIndex === i ? '100%' : '0%' }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Process flow */}
      <div className="mt-20 px-6 md:px-16 lg:px-24">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0">
          {services.map((s, i) => (
            <div key={s.step} className="flex items-center gap-4">
              <div className="flex flex-col items-center">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-montserrat text-xs font-medium"
                  style={{ backgroundColor: s.accent, color: '#F6F2F1' }}
                >
                  {s.step}
                </div>
                <span className="font-montserrat text-xs tracking-wider uppercase mt-2" style={{ color: '#688288' }}>
                  {s.phase}
                </span>
              </div>
              {i < services.length - 1 && (
                <div className="hidden md:block w-16 h-px mx-2" style={{ backgroundColor: '#CA9698', opacity: 0.4 }} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}