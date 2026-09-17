import { motion } from 'framer-motion';

const facts = [
  'I was on the cover of the March/April 1998 issue of the American Girl Magazine',
  'Travel enthusiast turned accidental travel agent',
  'High DI and Enneagram 8',
  'Author of a couple books',
  'Etsy shop owner',
  'Obsessive dog lover',
  'Boy mom & Chaos Coordinator',
  'Big wine lover',
  'Always amazed by the beauty of a sunset and truly enjoy catching one',
  'I recently got my first electric car, and I love it!',
  'The lake is my favorite place to be — that and on a boat on the lake',
  'Grew up a Georgia fan — now a die-heart Auburn fan',
  'I enjoy singing, was in chorus growing up, played the guitar for many years, and even wrote a few songs',
  'Always listening to music and curating the perfect playlist',
  "In college I wrote a speech comparing myself to 'Dory, the fish in Finding Nemo' and got an A+. My friend, now my husband, suggested the idea — so we named our first dog together, Dory.",
  'I enjoy DIY projects — painting, re-finishing furniture, wood-work, projects with my silhouette, and more',
];

export default function AboutFunFacts({ visible }) {
  return (
    <div
      className="py-20 md:py-24 px-6 md:px-16 lg:px-24 rounded-sm"
      style={{ backgroundColor: '#CA9698' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h3 className="font-heading text-3xl md:text-4xl mb-2" style={{ color: '#F6F2F1' }}>
          Fun <span className="inline-block whitespace-nowrap" style={{ fontStyle: 'italic' }}>Facts.</span>
        </h3>
        <div className="w-12 h-px mx-auto" style={{ backgroundColor: '#D8B46A' }} />
      </motion.div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
        {facts.map((fact, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="flex items-start gap-3"
          >
            <span
              className="mt-2 w-1.5 h-1.5 flex-shrink-0"
              style={{ backgroundColor: '#D8B46A' }}
            />
            <span className="font-montserrat text-sm" style={{ color: '#F6F2F1', lineHeight: '1.7' }}>
              {fact}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}