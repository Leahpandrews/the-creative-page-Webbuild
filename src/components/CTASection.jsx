import Btn from './Btn';
import useInView from '@/hooks/useInView';
import { Image } from '@/components/ui/image';

export default function CTASection({ label, heading, headingAccent, text, buttons, footnote, image, bg = '#EAD6D6', dark = false }) {
  const [ref, visible] = useInView(0.2);
  return (
    <section ref={ref} className="py-24 md:py-32" style={{ backgroundColor: bg }}>
      <div className="max-w-3xl mx-auto text-center px-6 md:px-12 lg:px-16">
        {label && (
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-6" style={{ color: dark ? '#D8B46A' : '#3A4A40' }}>
            {label}
          </span>
        )}
        <h2 className="font-heading text-3xl md:text-5xl mb-6" style={{ color: dark ? '#F6F2F1' : '#2C2C2C' }}>
          {heading} {headingAccent && <span className="inline-block whitespace-nowrap" style={{ color: dark ? '#D8B46A' : '#CA9698', fontStyle: 'italic' }}>{headingAccent}</span>}
        </h2>
        {text && (
          <p className="font-montserrat text-base mb-10 max-w-xl mx-auto" style={{ color: dark ? 'rgba(246,242,241,0.8)' : '#5E5E5E', lineHeight: '1.8' }}>
            {text}
          </p>
        )}
        {buttons && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {buttons.map((btn, i) => <Btn key={i} {...btn} dark={dark} />)}
          </div>
        )}
        {footnote && (
          <p className="font-montserrat text-sm tracking-[0.3em] uppercase mt-6" style={{ color: dark ? '#D8B46A' : '#688288' }}>
            {footnote}
          </p>
        )}
      </div>
      {image && (
        <div className="w-full mt-16">
          <Image src={image} alt="" className="w-full h-[42vh] md:h-[52vh]" fittingType="fill" />
        </div>
      )}
    </section>
  );
}