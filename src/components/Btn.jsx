import { Link } from 'react-router-dom';

export default function Btn({ label, to, href, variant = 'primary', dark = false, accent: accentColor = '#CA9698', onClick, type }) {
  let style;
  if (variant === 'accent') {
    style = { backgroundColor: accentColor, color: '#F6F2F1', fontWeight: 500 };
  } else if (variant === 'outline') {
    style = { backgroundColor: 'transparent', color: accentColor, border: `1.5px solid ${accentColor}`, fontWeight: 500 };
  } else if (variant === 'primary') {
    style = { backgroundColor: dark ? '#F6F2F1' : '#2C2C2C', color: dark ? '#2C2C2C' : '#F6F2F1', fontWeight: 500 };
  } else {
    style = { backgroundColor: 'transparent', color: dark ? '#F6F2F1' : '#2C2C2C', border: `1.5px solid ${dark ? '#F6F2F1' : '#2C2C2C'}`, fontWeight: 500 };
  }
  const className = 'font-montserrat text-xs tracking-[0.25em] uppercase px-8 py-4 rounded transition-all duration-300 hover:shadow-lg inline-block cursor-pointer';
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={className} style={style}>{label}</a>;
  if (to) return <Link to={to} className={className} style={style}>{label}</Link>;
  return <button type={type || 'button'} onClick={onClick} className={className} style={style}>{label}</button>;
}