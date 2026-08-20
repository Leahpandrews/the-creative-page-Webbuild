import { motion } from 'framer-motion';

export default function FooterSection() {
  const year = new Date().getFullYear();

  const links = [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Pinterest', href: 'https://pinterest.com' },
    { label: 'Etsy Shop', href: 'https://etsy.com' },
    { label: 'Books', href: '#portfolio' },
  ];

  return (
    <footer
      className="relative py-16 px-6 md:px-16 lg:px-24"
      style={{ backgroundColor: '#2C2C2C', borderTop: '1px solid rgba(216, 180, 106, 0.2)' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-3xl mb-2" style={{ color: '#F6F2F1' }}>
              The Creative
            </h3>
            <h3 className="font-heading text-3xl italic mb-4" style={{ color: '#CA9698' }}>
              Page.
            </h3>
            <p className="font-montserrat text-xs leading-relaxed" style={{ color: '#BA928B', lineHeight: '1.8' }}>
              A lifestyle creative brand at the intersection of design, storytelling, and intentional living.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-montserrat text-xs tracking-[0.3em] uppercase mb-6" style={{ color: '#D8B46A' }}>
              Navigate
            </p>
            <div className="space-y-3">
              {['About', 'Services', 'Portfolio', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => document.querySelector(`#${item.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' })}
                  className="block font-montserrat text-sm hover-underline transition-opacity hover:opacity-70"
                  style={{ color: '#BA928B' }}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <p className="font-montserrat text-xs tracking-[0.3em] uppercase mb-6" style={{ color: '#D8B46A' }}>
              Connect
            </p>
            <div className="space-y-3">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-montserrat text-sm hover-underline transition-opacity hover:opacity-70"
                  style={{ color: '#BA928B' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(202, 150, 152, 0.15)' }}
        >
          <p className="font-montserrat text-xs tracking-wider" style={{ color: 'rgba(186, 146, 139, 0.5)' }}>
            © {year} The Creative Page. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1 h-1 rounded-full" style={{ backgroundColor: '#D8B46A' }} />
            <p className="font-montserrat text-xs tracking-[0.2em] uppercase" style={{ color: 'rgba(186, 146, 139, 0.5)' }}>
              Designed with intention
            </p>
            <span className="w-1 h-1 rounded-full" style={{ backgroundColor: '#D8B46A' }} />
          </div>
          <div className="flex gap-4">
            <a href="#" className="font-montserrat text-xs hover:opacity-70 transition-opacity" style={{ color: 'rgba(186, 146, 139, 0.5)' }}>
              Privacy
            </a>
            <a href="#" className="font-montserrat text-xs hover:opacity-70 transition-opacity" style={{ color: 'rgba(186, 146, 139, 0.5)' }}>
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}