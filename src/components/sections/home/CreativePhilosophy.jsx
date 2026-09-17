import { motion } from 'framer-motion';
import Btn from '@/components/Btn';
import useInView from '@/hooks/useInView';

export default function CreativePhilosophy() {
  const [ref, visible] = useInView(0.2);
  return (
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-heading text-3xl md:text-5xl mb-8"
          style={{ color: '#2C2C2C' }}
        >
          You Do Not Need a <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Perfect Brief.</span>
        </motion.h2>
        <div className="w-12 h-px mx-auto mb-8" style={{ backgroundColor: '#D8B46A' }} />
        <motion.p
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-montserrat text-base mb-6"
          style={{ color: '#5E5E5E', lineHeight: '1.8' }}
        >
          Some people arrive with a detailed plan. Others arrive with a voice note, a half-formed idea, or the
          words, "I don't completely know what I want yet." Both are welcome here.
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-montserrat text-base mb-10"
          style={{ color: '#5E5E5E', lineHeight: '1.8' }}
        >
          I listen for what matters, find the story beneath the idea, and shape it into something thoughtful,
          useful and beautifully real.
        </motion.p>
        <Btn label="Tell Me Your Idea" to="/work-with-me" />
      </div>
    </section>
  );
}