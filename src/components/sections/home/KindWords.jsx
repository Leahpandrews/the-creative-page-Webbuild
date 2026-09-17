import { motion } from 'framer-motion';
import TestimonialCard from '@/components/TestimonialCard';
import useInView from '@/hooks/useInView';

const joanTestimonial = {
  quote: 'Several months ago, I received an offer that I could not refuse. Seeing me working hard to complete this heart project, our daughter Leah Page Andrews jumped in with this question: \u201CMom, can I be your agent?\u201D I could not say \u201CNo\u201D to this provision from above. For one thing, she is one of the most creative individuals that I know. I definitely needed help, and Leah has always been first in line when her Mama needed support. \u201CLeah, you are so very loved, cherished, and valued. You, and your family mean the world to me. Thank You, Leah, from the bottom of my heart. Your personal touches on this project are everywhere. Mom\u201D',
  author: 'Joan Walker Page',
  role: 'Author and Founder, Pages from Joan',
};

const imageReviews = [
  {
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/e3f2c75e8_happy-customer-review-1-neutral-800x1000.png',
    author: 'carly mccomas',
  },
  {
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/926ee3f17_happy-customer-review-2-neutral-800x1000.png',
    author: 'Priscilla',
  },
  {
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/c84fb2e06_happy-customer-review-3-neutral-800x1000.png',
    author: 'Rita Brabham',
  },
];

export default function KindWords() {
  const [ref, visible] = useInView(0.1);
  return (
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#EAD6D6' }}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>
            Kind Words
          </span>
          <h2 className="font-heading text-4xl md:text-5xl" style={{ color: '#2C2C2C' }}>
            and Happy <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Customers.</span>
          </h2>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto max-w-3xl mb-8"
        >
          <TestimonialCard {...joanTestimonial} />
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {imageReviews.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <TestimonialCard {...t} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}