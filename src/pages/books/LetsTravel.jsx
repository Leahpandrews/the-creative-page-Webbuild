import { Image } from '@/components/ui/image';
import PageHero from '@/components/PageHero';
import Btn from '@/components/Btn';
import { motion } from 'framer-motion';
import useInView from '@/hooks/useInView';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const SHOP_URL = 'https://amzn.to/4xCjJIS';
const ACCENT = '#688288';

const VIDEO_URL = 'https://media.base44.com/videos/public/6a871fb90dda86953672a969/6e276b97a_TravelJournal.mp4';
const COVER_IMAGE = 'https://media.base44.com/images/public/6a871fb90dda86953672a969/a7fc35a28_ChatGPTImageAug26202605_34_53PM1.png';
const COASTAL_IMAGE = 'https://media.base44.com/images/public/6a871fb90dda86953672a969/2285b52d5_LetsTravelCoastalPlanner.png';
const JOURNAL_IMAGE = 'https://media.base44.com/images/public/6a871fb90dda86953672a969/46ec8949b_Coloryourtravelsjournal.png';
const SPREAD_IMAGE = 'https://media.base44.com/images/public/6a871fb90dda86953672a969/b8168a43b_lets-travel-portfolio-card-1200x480.jpg';

export default function LetsTravel() {
  const [ref, visible] = useInView(0.15);
  return (
    <>
      <PageHero
        label="Inside the Book"
        title="Let's"
        titleAccent="Travel."
        text="A travel plan and journal created to keep the practical details, favorite moments and future inspiration from every adventure together in one place."
        bg="#EAD6D6"
      />

      {/* Overview: cover + details + shop */}
      <section className="py-24 md:py-28 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-start">
          <div className="flex-shrink-0 mx-auto md:mx-0">
            <div className="img-zoom rounded overflow-hidden" style={{ width: '240px', aspectRatio: '2/3' }}>
              <Image src={COVER_IMAGE} alt="Let's Travel cover" className="w-full h-full" fittingType="fill" />
            </div>
          </div>
          <div className="flex-1">
            <h2 className="font-heading text-3xl md:text-4xl mb-5" style={{ color: '#2C2C2C' }}>Plan it. Live it. Remember it.</h2>
            <p className="font-montserrat text-sm mb-5" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
              A travel plan and journal created to keep the practical details, favorite moments and future inspiration from every adventure together in one place.
            </p>
            <p className="font-montserrat text-xs mb-3" style={{ color: '#BA928B' }}>
              <span style={{ fontWeight: 600 }}>Who it's for:</span> Travelers who want to plan, remember and dream in one keepsake.
            </p>
            <p className="font-montserrat text-xs mb-7" style={{ color: '#BA928B' }}>
              <span style={{ fontWeight: 600 }}>Format:</span> Let's Travel is a hardcover journal and planner with trip planning, budgeting, checklists, bucket lists, journaling and coloring pages — enough room to plan 15 vacations. Available now in hardcover.
            </p>
            <Btn label="Shop the Book" href={SHOP_URL} variant="accent" accent={ACCENT} />
          </div>
        </div>
      </section>

      {/* Flip-through video */}
      <section ref={ref} className="py-24 md:py-28 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#EAD6D6' }}>
        <div className="max-w-4xl mx-auto text-center">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>Take a Look</span>
          <h2 className="font-heading text-3xl md:text-4xl mb-10" style={{ color: '#2C2C2C' }}>
            Flip Through <span className="inline-block whitespace-nowrap" style={{ color: ACCENT, fontStyle: 'italic' }}>the Pages.</span>
          </h2>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="rounded overflow-hidden mx-auto"
            style={{ boxShadow: '0 12px 40px rgba(104,130,136,0.18)' }}
          >
            <video src={VIDEO_URL} controls className="w-full h-auto block" />
          </motion.div>
        </div>
      </section>

      {/* Interior spreads */}
      <section className="py-24 md:py-28 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>Inside the Pages</span>
            <h2 className="font-heading text-3xl md:text-4xl" style={{ color: '#2C2C2C' }}>
              Plan, Remember and <span className="inline-block whitespace-nowrap" style={{ color: ACCENT, fontStyle: 'italic' }}>Dream.</span>
            </h2>
          </div>
          <div className="space-y-10">
            <img src={COASTAL_IMAGE} alt="Let's Travel cover on a beach with sunglasses and a straw hat" className="w-full h-auto rounded block" />
            <img src={SPREAD_IMAGE} alt="Let's Travel interior spread with trip plans and color your travels map pages" className="w-full h-auto rounded block" />
            <img src={JOURNAL_IMAGE} alt="Let's Travel color your travels journal page with a map of the Americas" className="w-full h-auto rounded block" />
          </div>
        </div>
      </section>

      {/* Shop + back */}
      <section className="py-24 md:py-28 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#2C2C2C' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl mb-5" style={{ color: '#F6F2F1' }}>
            Ready to <span className="inline-block whitespace-nowrap" style={{ color: '#D8B46A', fontStyle: 'italic' }}>travel?</span>
          </h2>
          <p className="font-montserrat text-sm mb-8 max-w-xl mx-auto" style={{ color: 'rgba(246,242,241,0.8)', lineHeight: '1.8' }}>
            Grab your hardcover copy and start planning, remembering and dreaming your next 15 adventures.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Btn label="Shop the Book" href={SHOP_URL} variant="accent" accent={ACCENT} />
            <Link to="/books" className="font-montserrat text-xs tracking-[0.25em] uppercase px-8 py-4 rounded inline-flex items-center justify-center gap-2 hover-underline" style={{ color: '#F6F2F1', border: '1.5px solid #F6F2F1' }}>
              <ArrowLeft className="w-4 h-4" /> Back to Books
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}