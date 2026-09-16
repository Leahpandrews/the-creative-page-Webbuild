import { Image } from '@/components/ui/image';

export default function TestimonialCard({ quote, author, role, image }) {
  if (image) {
    return (
      <div className="rounded overflow-hidden w-full aspect-[4/5]" style={{ boxShadow: '0 4px 24px rgba(202,150,152,0.06)' }}>
        <Image src={image} alt={author || 'Customer review'} className="w-full h-full" fittingType="fill" />
      </div>
    );
  }
  return (
    <div className="p-8 rounded h-full flex flex-col" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(202,150,152,0.06)' }}>
      <div className="text-4xl font-heading mb-4" style={{ color: '#D8B46A', lineHeight: 1 }}>"</div>
      <p className="font-heading text-lg italic mb-6 flex-1" style={{ color: '#2C2C2C', lineHeight: '1.7' }}>{quote}</p>
      <div>
        <p className="font-montserrat text-sm font-medium" style={{ color: '#CA9698' }}>{author}</p>
        {role && <p className="font-montserrat text-xs" style={{ color: '#BA928B' }}>{role}</p>}
      </div>
    </div>
  );
}