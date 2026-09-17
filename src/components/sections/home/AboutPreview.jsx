import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import Btn from '@/components/Btn';
import useInView from '@/hooks/useInView';

export default function AboutPreview() {
  const [ref, visible] = useInView(0.15);
  return (
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={visible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>
            Meet the Mind
          </span>
          <h2 className="font-heading text-4xl md:text-5xl mb-6" style={{ color: '#2C2C2C' }}>
            Behind the <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Page.</span>
          </h2>
          <div className="w-12 h-px mb-8" style={{ backgroundColor: '#D8B46A' }} />
          <p className="font-montserrat text-base mb-5" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
            Hi, I'm Leah — the creative mind behind The Creative Page by LA. I'm a designer, strategist,
            storyteller and lifelong creator who believes the best ideas are the ones that make everyday life
            a little more beautiful, meaningful or memorable.
          </p>
          <p className="font-montserrat text-base mb-8" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
            What began as a natural love of creating has grown into a multidimensional creative business
            spanning digital art, custom design, branding, websites, books, publishing projects, products
            and ideas that do not always fit neatly into a box. I bring the same blend of imagination,
            intention and thoughtful problem-solving to every project.
          </p>
          <Btn label="More About Leah" to="/about" variant="secondary" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={visible ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="img-zoom rounded" style={{ aspectRatio: '3/4' }}>
            <Image
              src="https://media.base44.com/images/public/6a871fb90dda86953672a969/877d93a67_ChatGPTImageAug26202604_10_23PM.png"
              alt="Leah at her desk drawing in a sketchbook"
              className="w-full h-full"
              fittingType="fill"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}