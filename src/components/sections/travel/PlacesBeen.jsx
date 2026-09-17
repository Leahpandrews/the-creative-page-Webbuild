import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { Camera } from 'lucide-react';

const places = [
  { id: 1, image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/1a42ef4b7_IMG_0047.jpg', name: 'Antigua, Devils Bridge' },
  { id: 2, image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/212ee3436_IMG_6325.JPG', name: 'Bud Light Brewery, St. Louis, MO' },
  { id: 3, image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/fa88d909f_IMG_1522.JPG', name: 'Sea Island, Georgia' },
  { id: 4, image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/04f73f849_IMG_1554.png', name: 'Turks and Caicos' },
  { id: 5, image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/77651b7a6_IMG_5867.JPG', name: 'Paris, France' },
  { id: 6, image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/97e2461a1_IMG_6129.PNG', name: 'Munich, Germany' },
  { id: 7, image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/80551cae3_IMG_7266.JPG', name: 'Waco, Texas — Magnolia Market' },
  { id: 8, image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/4961eb1a9_IMG_8571.JPG', name: 'Cancun, Mexico' },
  { id: 9, image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/ff5d48f8a_IMG_8389.png', name: 'Telluride, Colorado' },
  { id: 10, image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/bc6fefe34_IMG_8239.png', name: 'Disney World' },
  { id: 11, image: '', name: '' },
];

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

      <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-4">
        {places.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="relative rounded-sm overflow-hidden img-zoom w-[calc(50%-0.5rem)] md:w-[calc(25%-0.75rem)]"
            style={{ aspectRatio: '1/1', backgroundColor: '#EAD6D6', border: '1px dashed #CA9698' }}
          >
            {p.image ? (
              <>
                <Image src={p.image} alt={p.name || `Place ${p.id}`} className="w-full h-full" fittingType="fill" />
                <div className="absolute inset-0 flex items-end" style={{ background: 'linear-gradient(to top, rgba(44,44,44,0.6) 0%, transparent 60%)' }}>
                  <span className="font-montserrat text-xs md:text-sm tracking-[0.15em] uppercase px-4 py-3" style={{ color: '#F6F2F1' }}>
                    {p.name}
                  </span>
                </div>
              </>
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