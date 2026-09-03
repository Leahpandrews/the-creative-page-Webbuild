import { useNavigate } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import PlacesBeen from '@/components/sections/travel/PlacesBeen';
import TravelStory from '@/components/sections/travel/TravelStory';
import BookTravel from '@/components/sections/travel/BookTravel';
import FooterSection from '@/components/sections/FooterSection';

export default function Travel() {
  const navigate = useNavigate();

  return (
    <div style={{ backgroundColor: '#F6F2F1' }}>
      {/* Header */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src="https://media.base44.com/images/public/6a871fb90dda86953672a969/5a6a6a3ad_ChatGPTImageSep2202609_16_40PM.png"
            alt="Travel adventures"
            className="w-full h-full"
            fittingType="fill"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(44,44,44,0.55), rgba(44,44,44,0.35))' }}
        />
        <div className="relative z-10 text-center px-6">
          <button
            onClick={() => navigate('/')}
            className="font-montserrat text-xs tracking-[0.3em] uppercase mb-6 block mx-auto hover-underline transition-opacity hover:opacity-70"
            style={{ color: '#F6F2F1' }}
          >
            ← Back to Home
          </button>
          <h1 className="font-heading text-4xl md:text-6xl mb-3" style={{ color: '#F6F2F1' }}>
            Adventures Made <span style={{ fontStyle: 'italic' }}>Personal.</span>
          </h1>
          <div className="w-16 h-px mx-auto" style={{ backgroundColor: '#D8B46A' }} />
        </div>
      </section>

      <PlacesBeen />
      <TravelStory />
      <BookTravel />
      <FooterSection />
    </div>
  );
}