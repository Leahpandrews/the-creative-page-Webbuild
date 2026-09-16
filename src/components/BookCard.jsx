import { Image } from '@/components/ui/image';
import Btn from './Btn';

export default function BookCard({ title, description, whoFor, format, image, links = [] }) {
  return (
    <div className="flex flex-col md:flex-row gap-8 p-6 md:p-8 rounded" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(202,150,152,0.08)' }}>
      <div className="flex-shrink-0 mx-auto md:mx-0">
        <div className="img-zoom rounded overflow-hidden" style={{ width: '200px', aspectRatio: '2/3' }}>
          <Image src={image} alt={title} className="w-full h-full" fittingType="fill" />
        </div>
      </div>
      <div className="flex-1">
        <h3 className="font-heading text-2xl mb-3" style={{ color: '#2C2C2C' }}>{title}</h3>
        <p className="font-montserrat text-sm mb-4" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>{description}</p>
        {whoFor && (
          <p className="font-montserrat text-xs mb-2" style={{ color: '#BA928B' }}>
            <span style={{ fontWeight: 600 }}>Who it's for:</span> {whoFor}
          </p>
        )}
        {format && (
          <p className="font-montserrat text-xs mb-5" style={{ color: '#BA928B' }}>
            <span style={{ fontWeight: 600 }}>Format:</span> {format}
          </p>
        )}
        {links.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {links.map((link, i) => <Btn key={i} {...link} />)}
          </div>
        )}
      </div>
    </div>
  );
}