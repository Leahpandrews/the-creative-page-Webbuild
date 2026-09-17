import { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';

const services = [
  {
    step: '01',
    phase: 'Read',
    title: 'Books to Inspire',
    description: 'Explore colorful, meaningful books created to encourage creativity, capture memories, and bring a little more joy to everyday life.',
    cta: 'Shop My Books',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/4aecc165c_ChatGPTImageSep2202609_16_16PM.png',
    accent: '#CA9698',
  },
  {
    step: '02',
    phase: 'Shop',
    title: 'Designs to Love',
    description: 'Browse printable art, digital designs, patterns, and creative collections made for celebrating, decorating, gifting, and creating.',
    cta: 'Visit the Etsy Shop',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/77661f251_designs-to-love-card-800x800.png',
    accent: '#688288',
  },
  {
    step: '03',
    phase: 'Create',
    title: 'Ideas Brought to Life',
    description: 'From branding and websites to books, custom artwork, and wonderfully unexpected ideas, let\u2019s create something uniquely yours.',
    cta: 'Start a Project',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/9c11fccca_ChatGPTImageAug26202605_34_53PM1.png',
    accent: '#D8B46A',
  },
  {
    step: '04',
    phase: 'Travel',
    title: 'Adventures Made Personal',
    description: 'Discover thoughtfully planned getaways, travel inspiration, and resources designed to make your next adventure feel effortless and memorable.',
    cta: 'Explore Travel',
    link: '/travel',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/5a6a6a3ad_ChatGPTImageSep2202609_16_40PM.png',
    accent: '#BA928B',
  },
];

export default function ServicesSection() {
  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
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
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase" style={{ color: '#3A4A40' }}>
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
            <span className="inline-block whitespace-nowrap" style={{ color: '#688288', fontStyle: 'italic' }}>Pages.</span>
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

                {/* CTA */}
                <div className="mt-2">
                  <button
                    onClick={() => service.link ? navigate(service.link) : document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="font-montserrat text-xs tracking-[0.25em] uppercase px-6 py-3 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: 'transparent',
                      color: service.accent,
                      border: `1.5px solid ${service.accent}`,
                      fontWeight: 500,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = service.accent;
                      e.currentTarget.style.color = '#F6F2F1';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = service.accent;
                    }}
                  >
                    {service.cta}
                  </button>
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