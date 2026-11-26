import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Work With Me', path: '/work-with-me' },
  { label: 'Books', path: '/books' },
  { label: 'Shop', path: '/shop' },
  { label: 'The Complimentary Collection', path: '/complimentary-collection' },
  { label: 'Travel', path: '/travel' },
  { label: 'Contact', path: '/contact' },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location.pathname]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(246,242,241,0.96)' : 'rgba(246,242,241,0.85)',
        backdropFilter: 'blur(10px)',
        borderBottom: scrolled ? '1px solid rgba(202,150,152,0.2)' : '1px solid transparent',
      }}
    >
      <div className="flex items-center justify-between px-6 md:px-12 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="https://media.base44.com/images/public/6a871fb90dda86953672a969/9a1f3dd3f_TCPPrimaryLogo.png"
            alt="The Creative Page by LA"
            className="h-12 w-12 md:h-14 md:w-14 rounded-full object-cover"
          />
        </Link>
        <nav className="hidden xl:flex items-center gap-4 2xl:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="font-montserrat text-xs tracking-[0.15em] uppercase hover-underline transition-opacity hover:opacity-70"
              style={{ color: '#2C2C2C', fontWeight: 500 }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/work-with-me')}
            className="hidden md:inline-flex font-montserrat text-xs tracking-[0.2em] uppercase px-5 py-2.5 rounded transition-all duration-300 hover:shadow-md"
            style={{ backgroundColor: '#2C2C2C', color: '#F6F2F1', fontWeight: 500 }}
          >
            Start a Project
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="xl:hidden" style={{ color: '#2C2C2C' }}>
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="xl:hidden px-6 pb-6" style={{ backgroundColor: 'rgba(246,242,241,0.98)' }}>
          <div className="flex flex-col gap-4 pt-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="font-montserrat text-sm tracking-[0.15em] uppercase"
                style={{ color: '#2C2C2C', fontWeight: 500 }}
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => navigate('/work-with-me')}
              className="font-montserrat text-xs tracking-[0.2em] uppercase px-5 py-3 rounded mt-2 self-start"
              style={{ backgroundColor: '#2C2C2C', color: '#F6F2F1', fontWeight: 500 }}
            >
              Start a Project
            </button>
          </div>
        </div>
      )}
    </header>
  );
}