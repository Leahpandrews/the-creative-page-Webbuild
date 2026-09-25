import { Image } from '@/components/ui/image';
import PageHero from '@/components/PageHero';
import Btn from '@/components/Btn';
import { motion } from 'framer-motion';
import useInView from '@/hooks/useInView';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const SHOP_URL = 'https://svc.lulu.com/?items=977a67a0-b6e1-4d0a-9cb6-63ade09dfa00';
const ACCENT = '#7D8A74';

const VIDEO_URL = 'https://media.base44.com/videos/public/6a871fb90dda86953672a969/332143308_HobbyJournal.mp4';
const COVER_IMAGE = 'https://media.base44.com/images/public/6a871fb90dda86953672a969/5915d3284_ChatGPTImageSep16202601_44_14PM.png';
const SHOWCASE_IMAGE = 'https://media.base44.com/images/public/6a871fb90dda86953672a969/9548efdf9_TheHobbyJournaleditorialshowcase.png';
const CREATIVE_LIFE_IMAGE = 'https://media.base44.com/images/public/6a871fb90dda86953672a969/78855d7a8_TheHobbyJournal_ACreativeLife.png';
const SPEC_IMAGE = 'https://media.base44.com/images/public/6a871fb90dda86953672a969/9e3a06edd_batch-769e6056-c64f-4a39-8bd2-71ffa2eb4efb-41-invideo-gpt_image_2.jpeg';

export default function HobbyJournal() {
  const [ref, visible] = useInView(0.15);
  return (
    <>
      <PageHero
        label="Inside the Book"
        title="The Hobby"
        titleAccent="Journal."
        text="A flexible, personality-filled home for the ideas, projects, supplies, experiments and beautiful mess behind making things."
        bg="#EAD6D6"
      />

      {/* Overview: cover + details + shop */}
      <section className="py-24 md:py-28 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-start">
          <div className="flex-shrink-0 mx-auto md:mx-0">
            <div className="img-zoom rounded overflow-hidden" style={{ width: '240px', aspectRatio: '2/3' }}>
              <Image src={COVER_IMAGE} alt="The Hobby Journal cover" className="w-full h-full" fittingType="fill" />
            </div>
          </div>
          <div className="flex-1">
            <h2 className="font-heading text-3xl md:text-4xl mb-5" style={{ color: '#2C2C2C' }}>Make stuff. Try things. Figure it out.</h2>
            <p className="font-montserrat text-sm mb-5" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
              A flexible, personality-filled home for the ideas, projects, supplies, experiments and beautiful mess behind making things.
            </p>
            <p className="font-montserrat text-xs mb-3" style={{ color: '#BA928B' }}>
              <span style={{ fontWeight: 600 }}>Who it's for:</span> Makers, hobbyists and creative minds who need a place to track it all.
            </p>
            <p className="font-montserrat text-xs mb-7" style={{ color: '#BA928B' }}>
              <span style={{ fontWeight: 600 }}>Format:</span> The Hobby Journal is a soft cover journal with project snapshots, expense tracking, creative bucket lists, supply inventories and reflection pages. Available now in soft cover and as printable pages.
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
            style={{ boxShadow: '0 12px 40px rgba(125,138,116,0.18)' }}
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
              A Home for All the Things <span className="inline-block whitespace-nowrap" style={{ color: ACCENT, fontStyle: 'italic' }}>You're Making.</span>
            </h2>
          </div>
          <div className="space-y-10">
            <img src={SHOWCASE_IMAGE} alt="The Hobby Journal interior pages including project plans, annual tracker and skills tracker" className="w-full h-auto rounded block" />
            <img src={CREATIVE_LIFE_IMAGE} alt="The Hobby Journal cover with creative life benefits and interior page samples" className="w-full h-auto rounded block" />
            <img src={SPEC_IMAGE} alt="The Hobby Journal product reference and production spec sheet with cover views and interior spreads" className="w-full h-auto rounded block" />
          </div>
        </div>
      </section>

      {/* Shop + back */}
      <section className="py-24 md:py-28 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#2C2C2C' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl mb-5" style={{ color: '#F6F2F1' }}>
            Ready to <span className="inline-block whitespace-nowrap" style={{ color: '#D8B46A', fontStyle: 'italic' }}>make?</span>
          </h2>
          <p className="font-montserrat text-sm mb-8 max-w-xl mx-auto" style={{ color: 'rgba(246,242,241,0.8)', lineHeight: '1.8' }}>
            Grab your copy in soft cover or as printable pages, and keep track of every project, supply and beautiful mess.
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