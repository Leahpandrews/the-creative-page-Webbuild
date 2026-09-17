import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { Camera } from 'lucide-react';

// Replace these with real image URLs + names when ready
const places = Array.from({ length: 6 }, (_, i) => ({ id: i + 1, image: '', name: '' }));

export default function PlacesBeen() {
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
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-16 lg:px-24" style={{ backgroundColor: '#F6F2F1' }}>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4 mb-6"
      >
        <span className="w-8 h-px" style={{ backgroundColor: '#D8B46A' }} />
        <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase" style={{ color: '#3A4A40' }}>
          The Travel Journal
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="font-heading text-3xl md:text-5xl mb-12"
        style={{ color: '#2C2C2C' }}
      >
        A Few Places <span className="inline-block whitespace-nowrap" style={{ color: '#688288', fontStyle: 'italic' }}>I've Been.</span>
      </motion.h2>

      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-4">
        {places.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="relative rounded-sm overflow-hidden img-zoom"
            style={{ aspectRatio: '1/1', backgroundColor: '#EAD6D6', border: '1px dashed #CA9698' }}
          >
            {p.image ? (
              <Image src={p.image} alt={p.name || `Place ${p.id}`} className="w-full h-full" fittingType="fill" />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2" style={{ color: '#688288' }}>
                <Camera className="w-8 h-8" style={{ opacity: 0.5 }} />
                <span className="font-montserrat text-[10px] md:text-xs tracking-widest uppercase" style={{ opacity: 0.6 }}>
                  Photo Coming Soon
                </span>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}