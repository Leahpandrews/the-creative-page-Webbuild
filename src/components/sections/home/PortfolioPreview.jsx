import { motion } from 'framer-motion';
import ProjectCard from '@/components/ProjectCard';
import Btn from '@/components/Btn';
import useInView from '@/hooks/useInView';

const projects = [
  {
    category: 'Brand + Creative',
    title: 'Pages from Joan',
    summary: 'Building an author brand from the story outward.',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/1ca88827c_ChatGPTImageAug26202605_40_59PM1.png',
    to: '/portfolio',
    accent: '#CA9698',
  },
  {
    category: 'Digital + AI',
    title: 'ATARA',
    summary: 'From scattered thoughts to a clear personal capture experience.',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/9c11fccca_ChatGPTImageAug26202605_34_53PM1.png',
    to: '/portfolio',
    accent: '#688288',
  },
  {
    category: 'Products + Publishing',
    title: 'The Hobby Journal',
    summary: 'A place to dream, try, make, mess up, learn and keep track of it all.',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/04fbc0b29_ChatGPTImageAug26202604_40_13PM2.png',
    to: '/portfolio',
    accent: '#D8B46A',
  },
  {
    category: 'Strategy + Growth',
    title: 'Building The Creative Page',
    summary: 'Turning creative curiosity into an e-commerce product portfolio.',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/dcb5122fe_ChatGPTImageAug23202610_14_26AM3.png',
    to: '/portfolio',
    accent: '#BA928B',
  },
];

export default function PortfolioPreview() {
  const [ref, visible] = useInView(0.1);
  return (
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>
            The Creative Portfolio
          </span>
          <h2 className="font-heading text-4xl md:text-6xl mb-6" style={{ color: '#2C2C2C' }}>
            A Few Favorite <span className="inline-block whitespace-nowrap" style={{ color: '#688288', fontStyle: 'italic' }}>Pages.</span>
          </h2>
          <p className="font-montserrat text-base max-w-2xl" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
            A closer look at the ideas, stories and strategies behind selected brands, products and experiences.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <ProjectCard {...p} />
            </motion.div>
          ))}
        </div>
        <div className="text-center">
          <Btn label="Explore the Full Portfolio" to="/portfolio" />
        </div>
      </div>
    </section>
  );
}