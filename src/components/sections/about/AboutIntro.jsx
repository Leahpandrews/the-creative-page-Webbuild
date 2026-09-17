import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';

export default function AboutIntro({ visible }) {
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={visible ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="lg:col-span-2 flex justify-center"
      >
        <div className="relative">
          <div
            className="absolute inset-0 rounded-full"
            style={{ border: '1px solid #D8B46A', opacity: 0.4, transform: 'scale(1.12)' }}
          />
          <div
            className="absolute inset-0 rounded-full"
            style={{ border: '1px solid #CA9698', opacity: 0.25, transform: 'scale(1.22)' }}
          />
          <Image
            src="https://media.base44.com/images/public/6a871fb90dda86953672a969/9a1f3dd3f_TCPPrimaryLogo.png"
            alt="The Creative Page by Leah A logo"
            className="w-56 h-56 md:w-72 md:h-72 rounded-full"
            fittingType="fill"
          />
        </div>
      </motion.div>

      {/* Bio */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="lg:col-span-3"
      >
        <h2 className="font-heading text-4xl md:text-5xl mb-2" style={{ color: '#2C2C2C' }}>
          About <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Me.</span>
        </h2>
        <div className="w-12 h-px mb-8" style={{ backgroundColor: '#D8B46A' }} />

        <p className="font-montserrat text-base mb-5" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
          I'm a marketing and business professional with a creative heart and an entrepreneurial spirit.
        </p>
        <p className="font-montserrat text-base mb-5" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
          With over 15 years of experience across healthcare recruitment and consulting, operations,
          digital marketing, and brand development, I've always been drawn to the space where strategy
          meets creativity. I love turning ideas into something tangible—whether that's a brand, a design,
          a message, or an experience that truly connects.
        </p>
        <p className="font-montserrat text-base mb-5" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
          <em style={{ color: '#CA9698', fontStyle: 'italic' }}>The Creative Page</em> was born from that
          passion. It's a lifestyle brand and creative outlet where I bring ideas to life through branding,
          graphic design, digital content, books and storytelling, travel planning and more.
        </p>
        <p className="font-montserrat text-base mb-5" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
          The Creative Page also reflects the things I love most—Design, working with people, traveling,
          and blending creativity with intention and strategy with heart.
        </p>
        <p className="font-montserrat text-base" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
          At my core, I believe great ideas deserve to be brought to life beautifully and with purpose—
          and I'm passionate about being part of that process in every form it takes.
        </p>
      </motion.div>
    </div>
  );
}