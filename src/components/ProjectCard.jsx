import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';

export default function ProjectCard({ category, title, summary, image, to, accent = '#CA9698' }) {
  return (
    <Link to={to} className="group block">
      <div className="relative overflow-hidden rounded img-zoom" style={{ aspectRatio: '4/3' }}>
        <Image src={image} alt={title} className="w-full h-full" fittingType="fill" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(44,44,44,0.45), transparent 50%)' }} />
      </div>
      <div className="mt-4">
        <span className="font-montserrat text-xs tracking-[0.3em] uppercase block mb-2" style={{ color: accent }}>
          {category}
        </span>
        <h3 className="font-heading text-xl mb-2" style={{ color: '#2C2C2C' }}>{title}</h3>
        <p className="font-montserrat text-sm mb-3" style={{ color: '#5E5E5E', lineHeight: '1.7' }}>{summary}</p>
        <span className="font-montserrat text-xs tracking-[0.2em] uppercase hover-underline" style={{ color: accent }}>
          View Project →
        </span>
      </div>
    </Link>
  );
}