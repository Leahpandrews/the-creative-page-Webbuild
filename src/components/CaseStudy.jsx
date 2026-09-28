import { Image } from '@/components/ui/image';
import useInView from '@/hooks/useInView';
import { motion } from 'framer-motion';

function Section({ label, children }) {
  return (
    <div>
      <h4 className="font-montserrat text-xs tracking-[0.3em] uppercase mb-2" style={{ color: '#3A4A40' }}>{label}</h4>
      {children}
    </div>
  );
}

export default function CaseStudy({ data, index }) {
  const [ref, visible] = useInView(0.1);
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={visible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7 }} className="mb-20 md:mb-28">
      <div className="mb-6">
        <span className="font-montserrat text-xs tracking-[0.3em] uppercase block mb-2" style={{ color: data.accent }}>
          Case Study {String(index + 1).padStart(2, '0')}
        </span>
        <h3 className="font-heading text-3xl md:text-4xl mb-2" style={{ color: '#2C2C2C' }}>{data.title}</h3>
        <p className="font-heading text-lg italic" style={{ color: data.accent }}>{data.subtitle}</p>
      </div>
      <div className="max-w-4xl space-y-6">
        <Section label="The Beginning"><p className="font-montserrat text-sm" style={{ color: '#3D3D3D', lineHeight: '1.8' }}>{data.beginning}</p></Section>
        <Section label="The Opportunity"><p className="font-montserrat text-sm" style={{ color: '#3D3D3D', lineHeight: '1.8' }}>{data.opportunity}</p></Section>
        <Section label="My Role"><p className="font-montserrat text-sm" style={{ color: '#3D3D3D', lineHeight: '1.8' }}>{data.role}</p></Section>
        <Section label="What I Created">
          <ul className="space-y-1.5">
            {data.created.map((c, i) => (
              <li key={i} className="font-montserrat text-sm flex gap-2" style={{ color: '#3D3D3D' }}>
                <span style={{ color: data.accent }}>•</span> {c}
              </li>
            ))}
          </ul>
        </Section>
        {data.thinking && (
          <Section label="The Thinking Behind It"><p className="font-montserrat text-sm" style={{ color: '#3D3D3D', lineHeight: '1.8' }}>{data.thinking}</p></Section>
        )}
        <Section label="The Result">
          <p className="font-montserrat text-sm" style={{ color: '#3D3D3D', lineHeight: '1.8' }}>{data.result}</p>
          {data.resultLink && (
            <p className="font-montserrat text-sm mt-3" style={{ color: '#3D3D3D', lineHeight: '1.8' }}>
              {data.resultLink.label}: <a href={data.resultLink.url} target="_blank" rel="noopener noreferrer" className="hover-underline" style={{ color: data.accent }}>{data.resultLink.url.replace(/^https?:\/\//, '')}</a>
            </p>
          )}
        </Section>
      </div>
      <div className="flex flex-wrap gap-2 mt-8">
        {data.skills.map((s, i) => (
          <span key={i} className="px-3 py-1.5 rounded text-xs font-montserrat" style={{ backgroundColor: '#EAD6D6', color: '#688288' }}>{s}</span>
        ))}
      </div>
      {data.image && (
        <div className="mt-10 rounded overflow-hidden img-zoom" style={{ aspectRatio: '16/9', maxWidth: '320px' }}>
          <Image src={data.image} alt={data.title} className="w-full h-full" fittingType="fit" style={data.transparentBg ? { mixBlendMode: 'multiply' } : undefined} />
        </div>
      )}
    </motion.div>
  );
}