import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export default function FloatingNav() {
  const [expanded, setExpanded] = useState(false);
  const [visible, setVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );
    navItems.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setExpanded(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
        >
          <div className="relative">
            {/* Brand mark - always visible */}
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-2 px-5 py-3 rounded-full shadow-lg transition-all duration-300"
              style={{
                backgroundColor: '#F6F2F1',
                border: '1px solid #EAD6D6',
                boxShadow: '0 8px 32px rgba(202, 150, 152, 0.2)',
              }}
            >
              <span className="font-display text-xs tracking-[0.2em] uppercase" style={{ color: '#688288' }}>
                TCP
              </span>
              <span className="w-px h-3 opacity-30" style={{ backgroundColor: '#CA9698' }} />
              <span className="font-montserrat text-xs tracking-widest uppercase" style={{ color: '#BA928B' }}>
                {expanded ? 'Close' : 'Menu'}
              </span>
            </button>

            {/* Expanded nav items */}
            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 rounded-2xl overflow-hidden shadow-xl"
                  style={{
                    backgroundColor: '#F6F2F1',
                    border: '1px solid #EAD6D6',
                    minWidth: '180px',
                    boxShadow: '0 20px 60px rgba(202, 150, 152, 0.25)',
                  }}
                >
                  <div className="py-2">
                    {navItems.map((item, i) => (
                      <motion.button
                        key={item.href}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        onClick={() => scrollTo(item.href)}
                        className="w-full text-left px-5 py-3 flex items-center gap-3 transition-all duration-200 group"
                        style={{
                          backgroundColor: activeSection === item.href.slice(1) ? '#EAD6D6' : 'transparent',
                        }}
                      >
                        <span
                          className="w-1 h-1 rounded-full transition-all duration-200"
                          style={{
                            backgroundColor: activeSection === item.href.slice(1) ? '#CA9698' : '#BA928B',
                          }}
                        />
                        <span
                          className="font-montserrat text-xs tracking-widest uppercase"
                          style={{ color: '#688288' }}
                        >
                          {item.label}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                  {/* Thin golden accent line */}
                  <div className="h-0.5 w-full" style={{ backgroundColor: '#D8B46A', opacity: 0.4 }} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}