import { Link } from 'react-router-dom';

const legalLinks = [
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms & Conditions', path: '/terms-conditions' },
];

const footerNav = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Work With Me', path: '/work-with-me' },
  { label: 'Books', path: '/books' },
  { label: 'Shop Digital Designs', path: '/shop' },
  { label: 'The Complimentary Collection', path: '/complimentary-collection' },
  { label: 'Travel', path: '/travel' },
  { label: 'Contact', path: '/contact' },
];

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leahpandrews' },
  { label: 'GitHub', href: 'https://github.com/Leahpandrews' },
  { label: 'Pinterest', href: 'https://www.pinterest.com/thecreativepagebyla/' },
  { label: 'Instagram', href: 'https://www.instagram.com/thecreativepagebyla/' },
  { label: 'Etsy', href: 'https://thecreativepagebyla.etsy.com' },
];

export default function SiteFooter() {
  return (
    <footer className="px-6 md:px-12 lg:px-16 pt-20 pb-10" style={{ backgroundColor: '#2C2C2C' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div>
            <h3 className="font-heading text-2xl mb-4" style={{ color: '#F6F2F1' }}>
              The Creative Page <span style={{ color: '#CA9698', fontStyle: 'italic' }}>by LA</span>
            </h3>
            <p className="font-montserrat text-sm" style={{ color: '#BA928B', lineHeight: '1.8' }}>
              A creative studio and shop bringing thoughtful ideas to life through design, storytelling,
              books, products and beautifully unexpected projects.
            </p>
          </div>
          <div>
            <h4 className="font-montserrat text-xs tracking-[0.3em] uppercase mb-4" style={{ color: '#CA9698' }}>
              Explore
            </h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              {footerNav.map((link) => (
                <Link key={link.label} to={link.path} className="font-montserrat text-sm hover-underline" style={{ color: '#F6F2F1' }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-montserrat text-xs tracking-[0.3em] uppercase mb-4" style={{ color: '#CA9698' }}>
              Connect
            </h4>
            <div className="flex flex-col gap-2">
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="font-montserrat text-sm hover-underline" style={{ color: '#F6F2F1' }}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="pt-8 border-t" style={{ borderColor: 'rgba(202,150,152,0.2)' }}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-montserrat text-xs" style={{ color: '#BA928B' }}>
              © 2026 The Creative Page by LA. All rights reserved.
            </p>
            <div className="flex gap-6">
              {legalLinks.map((link) => (
                <Link key={link.path} to={link.path} className="font-montserrat text-xs hover-underline" style={{ color: '#BA928B' }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}