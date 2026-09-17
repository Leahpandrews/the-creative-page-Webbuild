import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactSection() {
  const [visible, setVisible] = useState(false);
  const [stamped, setStamped] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef(null);

  const [form, setForm] = useState({
    name: '',
    intent: 'Create',
    brand: '',
    email: '',
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleStamp = () => {
    if (!form.name || !form.brand || !form.email) return;
    setStamped(true);
    setTimeout(() => {
      setSubmitted(true);
    }, 800);
  };

  if (submitted) {
    return (
      <section
        id="contact"
        ref={ref}
        className="relative py-32 md:py-40 px-6 md:px-16 lg:px-24 overflow-hidden flex items-center justify-center"
        style={{ minHeight: '70vh', backgroundColor: '#2C2C2C' }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-lg"
        >
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8"
            style={{ border: '2px solid #D8B46A' }}>
            <span style={{ color: '#D8B46A', fontSize: '2rem' }}>✦</span>
          </div>
          <h3 className="font-heading text-3xl md:text-4xl mb-4" style={{ color: '#F6F2F1' }}>
            Message Received.
          </h3>
          <p className="font-montserrat text-sm leading-relaxed" style={{ color: '#BA928B', lineHeight: '1.8' }}>
            Thank you, {form.name}. The page is no longer blank — it's filled with possibility.
            I'll be in touch soon to begin our creative conversation.
          </p>
          <div className="mt-8 w-12 h-px mx-auto" style={{ backgroundColor: '#D8B46A' }} />
        </motion.div>
      </section>
    );
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-32 md:py-40 px-6 md:px-16 lg:px-24 overflow-hidden"
      style={{ backgroundColor: '#2C2C2C' }}
    >
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: `radial-gradient(ellipse at 80% 20%, rgba(216, 180, 106, 0.06) 0%, transparent 50%),
          radial-gradient(ellipse at 20% 80%, rgba(202, 150, 152, 0.06) 0%, transparent 50%)`,
      }} />

      {/* Section header */}
      <div className="mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={visible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-8"
        >
          <span className="w-8 h-px" style={{ backgroundColor: '#D8B46A', opacity: 0.6 }} />
          <span className="font-montserrat text-xs tracking-[0.4em] uppercase" style={{ color: '#CA9698' }}>
            The Signature
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading text-4xl md:text-6xl leading-tight max-w-xl"
          style={{ color: '#F6F2F1' }}
        >
          Let's Write
          <br />
          <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Something.</span>
        </motion.h2>
      </div>

      {/* Fill-in-the-blank form */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="max-w-3xl"
      >
        <div className="space-y-10">
          {/* Line 1: Name */}
          <div className="flex flex-wrap items-end gap-3">
            <span className="font-heading text-2xl md:text-3xl italic" style={{ color: '#BA928B' }}>
              My name is
            </span>
            <div className="relative flex-1 min-w-48">
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="your name"
                className="w-full bg-transparent border-b-2 pb-1 font-heading text-2xl md:text-3xl italic outline-none transition-colors duration-300"
                style={{
                  borderColor: form.name ? '#D8B46A' : 'rgba(202, 150, 152, 0.4)',
                  color: '#F6F2F1',
                  caretColor: '#D8B46A',
                }}
              />
            </div>
          </div>

          {/* Line 2: Intent */}
          <div className="flex flex-wrap items-end gap-3">
            <span className="font-heading text-2xl md:text-3xl italic" style={{ color: '#BA928B' }}>
              and I want to
            </span>
            <div className="flex gap-3 flex-wrap">
              {['Create', 'Build', 'Refine'].map((option) => (
                <button
                  key={option}
                  onClick={() => setForm({ ...form, intent: option })}
                  className="font-heading text-xl md:text-2xl italic px-4 py-1 rounded-sm transition-all duration-300"
                  style={{
                    backgroundColor: form.intent === option ? '#CA9698' : 'transparent',
                    color: form.intent === option ? '#F6F2F1' : 'rgba(202, 150, 152, 0.6)',
                    border: '1px solid',
                    borderColor: form.intent === option ? '#CA9698' : 'rgba(202, 150, 152, 0.3)',
                  }}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Line 3: Brand */}
          <div className="flex flex-wrap items-end gap-3">
            <span className="font-heading text-2xl md:text-3xl italic" style={{ color: '#BA928B' }}>
              a brand that feels like
            </span>
            <div className="relative flex-1 min-w-48">
              <input
                type="text"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                placeholder="describe the feeling..."
                className="w-full bg-transparent border-b-2 pb-1 font-heading text-2xl md:text-3xl italic outline-none transition-colors duration-300"
                style={{
                  borderColor: form.brand ? '#D8B46A' : 'rgba(202, 150, 152, 0.4)',
                  color: '#F6F2F1',
                  caretColor: '#D8B46A',
                }}
              />
            </div>
          </div>

          {/* Line 4: Email */}
          <div className="flex flex-wrap items-end gap-3">
            <span className="font-heading text-2xl md:text-3xl italic" style={{ color: '#BA928B' }}>
              Reach me at
            </span>
            <div className="relative flex-1 min-w-48">
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
                className="w-full bg-transparent border-b-2 pb-1 font-montserrat text-lg outline-none transition-colors duration-300"
                style={{
                  borderColor: form.email ? '#D8B46A' : 'rgba(202, 150, 152, 0.4)',
                  color: '#F6F2F1',
                  caretColor: '#D8B46A',
                }}
              />
            </div>
          </div>
        </div>

        {/* Stamp submit button */}
        <div className="mt-16 flex items-center gap-8">
          <motion.button
            onClick={handleStamp}
            disabled={!form.name || !form.brand || !form.email}
            className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${stamped ? 'stamp-animate' : ''}`}
            style={{
              backgroundColor: form.name && form.brand && form.email ? '#CA9698' : 'rgba(202, 150, 152, 0.2)',
              border: `2px solid ${form.name && form.brand && form.email ? '#CA9698' : 'rgba(202, 150, 152, 0.3)'}`,
            }}
            whileHover={form.name && form.brand && form.email ? { scale: 1.05 } : {}}
            whileTap={form.name && form.brand && form.email ? { scale: 0.95, rotate: -5 } : {}}
          >
            <div className="text-center">
              <div className="font-display text-xs tracking-widest block" style={{ color: '#F6F2F1' }}>SEND</div>
              <div
                className="w-8 h-px mx-auto my-1"
                style={{ backgroundColor: 'rgba(246,242,241,0.5)' }}
              />
              <div className="font-display text-xs tracking-widest block" style={{ color: '#F6F2F1' }}>TCP</div>
            </div>
          </motion.button>

          <div>
            <p className="font-montserrat text-xs tracking-wider uppercase mb-1" style={{ color: '#CA9698' }}>
              Seal & Send
            </p>
            <p className="font-montserrat text-sm" style={{ color: 'rgba(186, 146, 139, 0.7)' }}>
              I respond to every creative inquiry within 48 hours.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}