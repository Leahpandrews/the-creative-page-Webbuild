import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';

export default function AboutBackground({ visible }) {
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      {/* Text */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h3 className="font-heading text-3xl md:text-4xl mb-2" style={{ color: '#2C2C2C' }}>
          A Little <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Background.</span>
        </h3>
        <div className="w-12 h-px mb-8" style={{ backgroundColor: '#D8B46A' }} />

        <p className="font-montserrat text-base mb-5" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
          What started as a creative hobby during a marketing internship slowly grew into something
          much bigger. I began making wooden signs as gifts for family and friends, playing with design
          software, and sharing little projects online—never imagining it would one day become a full
          graphic design business and lifestyle brand.
        </p>
        <p className="font-montserrat text-base mb-6" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
          Over time, those small creative experiments turned into a real passion for design, storytelling,
          and bringing ideas to life. What began as a side project became the foundation for everything
          The Creative Page is today.
        </p>

        <p className="font-heading text-lg md:text-xl italic" style={{ color: '#CA9698', lineHeight: '1.6' }}>
          Take a trip down memory lane with me and check out some of my original projects I did before I
          even thought about opening my shop!
        </p>
      </motion.div>

      {/* Image */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative"
      >
        <div className="img-zoom relative" style={{ aspectRatio: '4/3', borderRadius: '2px' }}>
          <Image
            src="https://media.base44.com/images/public/6a871fb90dda86953672a969/b85f7b270_ChatGPTImageSep16202602_15_20PM.png"
            alt="The first wooden signs Leah made as gifts"
            className="w-full h-full rounded-sm"
            fittingType="fit"
          />
        </div>
        <div
          className="absolute -bottom-5 -left-5 px-5 py-3 rounded-sm hidden md:block"
          style={{ backgroundColor: '#EAD6D6', border: '1px solid #CA9698' }}
        >
          <span className="font-heading text-lg italic" style={{ color: '#2C2C2C' }}>
            The first wooden signs I made as gifts
          </span>
        </div>
      </motion.div>
    </div>
  );
}