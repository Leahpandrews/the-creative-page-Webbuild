import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import Btn from '@/components/Btn';

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: '100vh', minHeight: '600px' }}>
      <div className="absolute inset-0">
        <Image
          src="https://media.base44.com/images/public/6a871fb90dda86953672a969/9693a4e9a_generated_image.png"
          alt="Editorial collage of creative work"
          className="w-full h-full"
          fittingType="fill"
        />
      </div>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(105deg, rgba(246,242,241,0.92) 0%, rgba(246,242,241,0.78) 32%, rgba(246,242,241,0.35) 52%, rgba(246,242,241,0) 68%)',
        }}
      />
      <div className="absolute inset-0 flex items-center px-6 md:px-12 lg:px-16 z-10">
        <div className="max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="font-heading text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.05] mb-6"
            style={{ color: '#2C2C2C', letterSpacing: '-0.02em' }}
          >
            Where Creativity Meets
            <br />
            <span className="inline-block whitespace-nowrap" style={{ color: '#688288', fontStyle: 'italic' }}>Everyday Life.</span>
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="w-16 h-px mb-8 origin-left"
            style={{ backgroundColor: '#D8B46A' }}
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="font-montserrat text-base md:text-lg max-w-xl mb-12"
            style={{ color: '#3a3a3a', lineHeight: '1.7' }}
          >
            Thoughtful design, meaningful storytelling, and creative solutions for brands, businesses, books,
            homes, and the beautifully unexpected ideas in between.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Btn label="Explore My Work" to="/portfolio" />
            <Btn label="Start a Project" to="/work-with-me" variant="secondary" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}