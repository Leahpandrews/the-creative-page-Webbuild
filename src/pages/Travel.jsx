import PageHero from '@/components/PageHero';
import CTASection from '@/components/CTASection';
import PlacesBeen from '@/components/sections/travel/PlacesBeen';
import TravelStory from '@/components/sections/travel/TravelStory';
import BookTravel from '@/components/sections/travel/BookTravel';
import { motion } from 'framer-motion';
import useInView from '@/hooks/useInView';
import { Image } from '@/components/ui/image';

const waysToHelp = [
  'Destination and accommodation research',
  'Custom itineraries',
  'Group-trip organization',
  'Activity, restaurant and excursion recommendations',
  'Trip documents and shared planning resources',
  'Booking support, if formally offered',
];
const processSteps = [
  { num: '01', title: 'Tell Me About the Trip', desc: 'Share the travelers, destination ideas, dates, budget and priorities.' },
  { num: '02', title: 'Research and Recommendations', desc: 'Receive thoughtful options based on the experience you want.' },
  { num: '03', title: 'Build the Itinerary', desc: 'Bring lodging, transportation, activities and practical details into one organized plan.' },
  { num: '04', title: 'Travel With Everything in One Place', desc: 'Use a polished itinerary and shared resources throughout the trip.' },
];

export default function Travel() {
  const [helpRef, helpVisible] = useInView(0.1);
  const [processRef, processVisible] = useInView(0.1);
  const [caseRef, caseVisible] = useInView(0.1);

  return (
    <>
      <PageHero
        label="Travel"
        title="Thoughtful Trips"
        titleAccent="Personally Planned."
        text="Travel should feel exciting, not like a second job. I create thoughtful travel plans and organized resources that bring the details together so you can spend more time looking forward to the experience."
        buttons={[{ label: 'Tell Me About Your Trip', to: '/contact' }, { label: "Explore Let's Travel", to: '/books', variant: 'secondary' }]}
        image="https://media.base44.com/images/public/6a871fb90dda86953672a969/5a6a6a3ad_ChatGPTImageSep2202609_16_40PM.png"
      />

      <PlacesBeen />
      <TravelStory />

      <section ref={helpRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#EAD6D6' }}>
        <div className="max-w-4xl mx-auto">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>Ways I Can Help</span>
          <h2 className="font-heading text-3xl md:text-5xl mb-12" style={{ color: '#2C2C2C' }}>
            Let's plan your <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>next adventure.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {waysToHelp.map((way, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -15 }} animate={helpVisible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4, delay: i * 0.08 }} className="flex items-center gap-3">
                <span className="w-6 h-px" style={{ backgroundColor: '#D8B46A' }} />
                <span className="font-montserrat text-sm" style={{ color: '#2C2C2C' }}>{way}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section ref={processRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-5xl mx-auto">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>The Process</span>
          <h2 className="font-heading text-3xl md:text-5xl mb-12" style={{ color: '#2C2C2C' }}>
            How it <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>works.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <motion.div key={step.num} initial={{ opacity: 0, y: 30 }} animate={processVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }} className="p-6 rounded" style={{ backgroundColor: '#EAD6D6' }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-montserrat text-xs font-medium mb-4" style={{ backgroundColor: '#CA9698', color: '#F6F2F1' }}>{step.num}</div>
                <h3 className="font-heading text-lg mb-2" style={{ color: '#2C2C2C' }}>{step.title}</h3>
                <p className="font-montserrat text-sm" style={{ color: '#5E5E5E', lineHeight: '1.7' }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section ref={caseRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#EAD6D6' }}>
        <div className="max-w-4xl mx-auto">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>Travel Case Study</span>
          <h2 className="font-heading text-3xl md:text-5xl mb-8" style={{ color: '#2C2C2C' }}>
            A Remote Caribbean <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Getaway.</span>
          </h2>
          <motion.p initial={{ opacity: 0 }} animate={caseVisible ? { opacity: 1 } : {}} transition={{ duration: 0.6 }} className="font-montserrat text-base mb-6" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
            A custom group itinerary bringing cruise details, pre-trip accommodations, flights, excursions, recommendations and important documents together in one clear, shareable resource.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={caseVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="w-full mt-4">
            <Image
              src="https://media.base44.com/images/public/6a871fb90dda86953672a969/660377715_AboutLeahCollage.png"
              alt="Windstar sailing cruise ship in the Caribbean"
              fittingType="fit"
              className="w-full h-[40vh] md:h-[55vh] lg:h-[60vh]"
            />
          </motion.div>
        </div>
      </section>

      <CTASection
        heading="Prefer to Plan"
        headingAccent="It Yourself?"
        text="Let's Travel is a guided travel plan and journal designed to keep your plans, inspiration and memories together before, during and after the trip."
        buttons={[{ label: "Shop Let's Travel", to: '/books' }]}
        bg="#F6F2F1"
      />

      <BookTravel />
    </>
  );
}