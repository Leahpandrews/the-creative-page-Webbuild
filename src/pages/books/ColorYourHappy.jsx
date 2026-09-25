import { Image } from '@/components/ui/image';
import PageHero from '@/components/PageHero';
import Btn from '@/components/Btn';
import { motion } from 'framer-motion';
import useInView from '@/hooks/useInView';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const SHOP_URL = 'https://svc.lulu.com/?items=1e94e3f4-0aff-4fd7-b201-06a885f28e2b';

const VIDEO_URL = 'https://media.base44.com/videos/public/6a871fb90dda86953672a969/a20838b68_ColorYourHappyNEWUSLetter.mp4';
const SCENE_IMAGE = 'https://media.base44.com/images/public/6a871fb90dda86953672a969/5cd7fc5f2_ColorYourHappy_CozyFloralColoringScene1.png';
const COLLAGE_IMAGE = 'https://media.base44.com/images/public/6a871fb90dda86953672a969/79c091d8e_ColorYourHappyColoringBookCollage1.png';
const COVER_IMAGE = 'https://media.base44.com/images/public/6a871fb90dda86953672a969/04fbc0b29_ChatGPTImageAug26202604_40_13PM2.png';

export default function ColorYourHappy() {
  const [ref, visible] = useInView(0.15);
  return (
    <>
      <PageHero
        label="Inside the Book"
        title="Color Your"
        titleAccent="Happy."
        text="An inspirational coloring book filled with uplifting quotes, original designs and creative moments designed to spark joy and encourage a little time for yourself."
        bg="#EAD6D6"
      />

      {/* Overview: cover + details + shop */}
      <section className="py-24 md:py-28 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-start">
          <div className="flex-shrink-0 mx-auto md:mx-0">
            <div className="img-zoom rounded overflow-hidden" style={{ width: '240px', aspectRatio: '2/3' }}>
              <Image src={COVER_IMAGE} alt="Color Your Happy cover" className="w-full h-full" fittingType="fill" />
            </div>
          </div>
          <div className="flex-1">
            <h2 className="font-heading text-3xl md:text-4xl mb-5" style={{ color: '#2C2C2C' }}>A little creative joy, whenever you need it.</h2>
            <p className="font-montserrat text-sm mb-5" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
              Color Your Happy is an inspirational coloring book filled with uplifting quotes, original designs and creative moments designed to spark joy and encourage a little time for yourself.
            </p>
            <p className="font-montserrat text-xs mb-3" style={{ color: '#BA928B' }}>
              <span style={{ fontWeight: 600 }}>Who it's for:</span> Anyone who needs a creative break and a little everyday joy.
            </p>
            <p className="font-montserrat text-xs mb-7" style={{ color: '#BA928B' }}>
              <span style={{ fontWeight: 600 }}>Format:</span> Color Your Happy includes 42 single sided coloring pages, a mix of coloring, inspirational quotes and journal pages. Available now in soft back and as printable pages.
            </p>
            <Btn label="Shop the Book" href={SHOP_URL} variant="accent" />
          </div>
        </div>
      </section>

      {/* Flip-through video */}
      <section ref={ref} className="py-24 md:py-28 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#EAD6D6' }}>
        <div className="max-w-4xl mx-auto text-center">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>Take a Look</span>
          <h2 className="font-heading text-3xl md:text-4xl mb-10" style={{ color: '#2C2C2C' }}>
            Flip Through <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>the Pages.</span>
          </h2>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="rounded overflow-hidden mx-auto"
            style={{ boxShadow: '0 12px 40px rgba(202,150,152,0.18)' }}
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
              Cheerful Designs and <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Uplifting Quotes.</span>
            </h2>
          </div>
          <div className="space-y-10">
            <Image src={SCENE_IMAGE} alt="Color Your Happy interior coloring pages on a wooden surface with colored pencils" className="w-full rounded" fittingType="fit" />
            <Image src={COLLAGE_IMAGE} alt="Color Your Happy cover, interior spreads, spine, and back cover collage" className="w-full rounded" fittingType="fit" />
          </div>
        </div>
      </section>

      {/* Shop + back */}
      <section className="py-24 md:py-28 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#2C2C2C' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl mb-5" style={{ color: '#F6F2F1' }}>
            Ready to <span className="inline-block whitespace-nowrap" style={{ color: '#D8B46A', fontStyle: 'italic' }}>color?</span>
          </h2>
          <p className="font-montserrat text-sm mb-8 max-w-xl mx-auto" style={{ color: 'rgba(246,242,241,0.8)', lineHeight: '1.8' }}>
            Grab your copy in soft back or as printable pages, and find a little happy whenever you need it.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Btn label="Shop the Book" href={SHOP_URL} variant="accent" />
            <Link to="/books" className="font-montserrat text-xs tracking-[0.25em] uppercase px-8 py-4 rounded inline-flex items-center justify-center gap-2 hover-underline" style={{ color: '#F6F2F1', border: '1.5px solid #F6F2F1' }}>
              <ArrowLeft className="w-4 h-4" /> Back to Books
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}