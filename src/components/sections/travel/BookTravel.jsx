import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plane } from 'lucide-react';

const FORA_LINK = 'https://www.foratravel.com/advisor/leah-andrews';

export default function BookTravel() {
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
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-16 lg:px-24" style={{ backgroundColor: '#2C2C2C' }}>
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="font-montserrat text-xs tracking-[0.4em] uppercase block mb-6" style={{ color: '#CA9698' }}>
            Let's Go Somewhere
          </span>
          <h2 className="font-heading text-3xl md:text-5xl mb-6" style={{ color: '#F6F2F1' }}>
            Book <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Travel.</span>
          </h2>
          <div className="w-12 h-px mx-auto mb-8" style={{ backgroundColor: '#D8B46A' }} />
          <p className="font-montserrat text-base mb-10 max-w-xl mx-auto" style={{ color: '#BA928B', lineHeight: '1.8' }}>
            Ready to plan your next adventure? As a Fora Travel advisor, I help turn your travel dreams into
            thoughtfully planned, unforgettable trips. Let's create your next getaway together.
          </p>
          <a
            href={FORA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 font-montserrat text-xs md:text-sm tracking-[0.25em] uppercase px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg"
            style={{ backgroundColor: '#CA9698', color: '#F6F2F1', fontWeight: 500 }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#D8B46A'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#CA9698'; }}
          >
            <Plane className="w-4 h-4" /> Book Your Trip
          </a>
        </motion.div>
      </div>
    </section>
  );
}