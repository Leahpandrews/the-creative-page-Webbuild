import { Image } from '@/components/ui/image';
import Btn from './Btn';

export default function PageHero({ label, title, titleAccent, text, buttons, image, bg = '#F6F2F1' }) {
  const hasImage = !!image;
  return (
    <section
      className={`relative overflow-hidden ${hasImage ? 'min-h-[60vh] flex items-center justify-center' : 'pt-32 pb-16 md:pt-40 md:pb-20'} px-6 md:px-12 lg:px-16`}
      style={hasImage ? {} : { backgroundColor: bg }}
    >
      {hasImage && (
        <>
          <div className="absolute inset-0">
            <Image src={image} alt="" className="w-full h-full" fittingType="fill" />
          </div>
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(44,44,44,0.65), rgba(44,44,44,0.45))' }} />
        </>
      )}
      <div className={`relative z-10 max-w-3xl mx-auto text-center ${hasImage ? 'py-20' : ''}`}>
        {label && (
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-6" style={{ color: hasImage ? '#D8B46A' : '#3A4A40' }}>
            {label}
          </span>
        )}
        <h1 className="font-heading text-4xl md:text-6xl mb-6" style={{ color: hasImage ? '#F6F2F1' : '#2C2C2C' }}>
          {title} {titleAccent && <span className="inline-block whitespace-nowrap" style={{ color: hasImage ? '#D8B46A' : '#CA9698', fontStyle: 'italic' }}>{titleAccent}</span>}
        </h1>
        {text && (
          <p className="font-montserrat text-base md:text-lg max-w-xl mx-auto mb-10" style={{ color: hasImage ? 'rgba(246,242,241,0.85)' : '#5E5E5E', lineHeight: '1.8' }}>
            {text}
          </p>
        )}
        {buttons && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {buttons.map((btn, i) => <Btn key={i} {...btn} dark={hasImage} />)}
          </div>
        )}
      </div>
    </section>
  );
}