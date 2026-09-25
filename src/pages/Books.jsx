import PageHero from '@/components/PageHero';
import BookCard from '@/components/BookCard';
import CTASection from '@/components/CTASection';
import { motion } from 'framer-motion';
import useInView from '@/hooks/useInView';

const books = [
  {
    title: 'Color Your Happy',
    description: 'An inspirational coloring book filled with uplifting quotes, original designs and creative moments designed to spark joy and encourage a little time for yourself.',
    whoFor: 'Anyone who needs a creative break and a little everyday joy.',
    format: 'Color Your Happy includes 42 single sided coloring pages, a mix of coloring, inspirational quotes and journal pages. Available now in soft back and as printable pages.',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/04fbc0b29_ChatGPTImageAug26202604_40_13PM2.png',
    links: [{ label: 'Shop the Book', href: 'https://svc.lulu.com/?items=1e94e3f4-0aff-4fd7-b201-06a885f28e2b', variant: 'accent' }, { label: 'Check Out the Inside', to: '/books/color-your-happy', variant: 'outline', accent: '#CA9698' }],
  },
  {
    title: "Let's Travel",
    description: 'A travel plan and journal created to keep the practical details, favorite moments and future inspiration from every adventure together in one place.',
    whoFor: 'Travelers who want to plan, remember and dream in one keepsake.',
    format: "Let's Travel is a hardcover journal and planner with trip planning, budgeting, checklists, bucket lists, journaling and coloring pages — enough room to plan 15 vacations. Available now in hardcover.",
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/a7fc35a28_ChatGPTImageAug26202605_34_53PM1.png',
    links: [{ label: 'Shop the Book', href: 'https://amzn.to/4xCjJIS', variant: 'accent' }, { label: 'Check Out the Inside', to: '/books/lets-travel', variant: 'outline', accent: '#688288' }],
  },
  {
    title: 'The Hobby Journal',
    description: 'A flexible, personality-filled home for the ideas, projects, supplies, experiments and beautiful mess behind making things.',
    whoFor: 'Makers, hobbyists and creative minds who need a place to track it all.',
    format: 'The Hobby Journal is a soft cover journal with project snapshots, expense tracking, creative bucket lists, supply inventories and reflection pages. Available now in soft cover and as printable pages.',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/5915d3284_ChatGPTImageSep16202601_44_14PM.png',
    links: [{ label: 'Shop the Book', href: 'https://svc.lulu.com/?items=977a67a0-b6e1-4d0a-9cb6-63ade09dfa00', variant: 'accent' }, { label: 'Check Out the Inside', to: '/books/the-hobby-journal', variant: 'outline', accent: '#7D8A74' }],
  },
];

export default function Books() {
  const [ref, visible] = useInView(0.1);
  return (
    <>
      <PageHero
        label="Books"
        title="Books Made for"
        titleAccent="Real Life."
        text="Thoughtfully created books designed to inspire creativity, capture meaningful moments, organize the ideas in your head, and make everyday life a little more colorful."
        bg="#EAD6D6"
      />
      <section ref={ref} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-5xl mx-auto space-y-10">
          {books.map((book, i) => (
            <motion.div key={book.title} initial={{ opacity: 0, y: 30 }} animate={visible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }}>
              <BookCard {...book} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Coming Soon */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#EAD6D6' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>Coming Soon</span>
            <h2 className="font-heading text-3xl md:text-5xl" style={{ color: '#2C2C2C' }}>
              New Books Coming to <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>The Creative Page.</span>
            </h2>
          </div>
          <img src="https://media.base44.com/images/public/6a871fb90dda86953672a969/88fbed6c7_ChatGPTImageSep25202612_37_10PM.png" alt="The Creative Home Café — a new coffee recipe book coming soon, with cover, recipe spreads, and interior pages" className="w-full h-auto rounded block mx-auto" style={{ boxShadow: '0 12px 40px rgba(202,150,152,0.15)' }} />
        </div>
      </section>

      <CTASection
        heading="New ideas are always finding their way"
        headingAccent="onto the page."
        text="Join the list or follow along for upcoming books and creative projects."
        buttons={[{ label: 'Follow Along', href: 'https://www.pinterest.com/thecreativepagebyla/', variant: 'secondary' }, { label: 'Join the List', to: '/contact', variant: 'outline', accent: '#CA9698' }]}
        bg="#2C2C2C"
        dark
      />
    </>
  );
}