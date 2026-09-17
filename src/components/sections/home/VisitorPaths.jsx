import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import Btn from '@/components/Btn';
import useInView from '@/hooks/useInView';

const paths = [
  {
    step: '01',
    phase: 'Read',
    title: 'Books to Inspire',
    description: 'Explore colorful, meaningful books created to encourage creativity, capture memories, and bring a little more joy to everyday life.',
    cta: 'Shop My Books',
    to: '/books',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/4aecc165c_ChatGPTImageSep2202609_16_16PM.png',
    accent: '#CA9698',
  },
  {
    step: '02',
    phase: 'Shop',
    title: 'Designs to Love',
    description: 'Browse printable art, digital designs, patterns, and creative collections made for celebrating, decorating, gifting, and creating.',
    cta: 'Visit the Shop',
    to: '/shop',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/77661f251_designs-to-love-card-800x800.png',
    accent: '#688288',
  },
  {
    step: '03',
    phase: 'Create',
    title: 'Ideas Brought to Life',
    description: 'From branding and websites to books, custom artwork, and wonderfully unexpected ideas, let\u2019s create something uniquely yours.',
    cta: 'Start a Project',
    to: '/work-with-me',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/63155007b_ChatGPTImageSep2202610_18_14PM.png',
    accent: '#D8B46A',
  },
  {
    step: '04',
    phase: 'Travel',
    title: 'Adventures Made Personal',
    description: 'Discover thoughtfully planned getaways, travel inspiration, and resources designed to make your next adventure feel effortless and memorable.',
    cta: 'Explore Travel',
    to: '/travel',
    image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/5a6a6a3ad_ChatGPTImageSep2202609_16_40PM.png',
    accent: '#BA928B',
  },
];

export default function VisitorPaths() {
  const [ref, visible] = useInView(0.1);
  return (
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#EAD6D6' }}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>
            Explore The Creative Page
          </span>
          <h2 className="font-heading text-4xl md:text-6xl mb-6" style={{ color: '#2C2C2C' }}>
            There's More Than One Way to
            <br />
            <span className="inline-block whitespace-nowrap" style={{ color: '#688288', fontStyle: 'italic' }}>Turn the Page.</span>
          </h2>
          <p className="font-montserrat text-base max-w-2xl" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
            Whether you're here to find your next favorite book, shop an original design, bring an idea to life,
            or plan a memorable adventure, there's a page waiting for you.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {paths.map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, y: 40 }}
              animate={visible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group relative overflow-hidden rounded"
              style={{ backgroundColor: '#F6F2F1', boxShadow: '0 4px 24px rgba(202,150,152,0.08)' }}
            >
              <div className="h-56 overflow-hidden relative">
                <Image src={p.image} alt={p.title} className="w-full h-full" fittingType="fill" />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(246,242,241,0.95) 100%)' }}
                />
                <span className="absolute top-4 left-4 font-heading text-4xl font-bold opacity-70" style={{ color: p.accent }}>
                  {p.step}
                </span>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-montserrat text-xs tracking-[0.3em] uppercase" style={{ color: p.accent }}>
                    {p.phase}
                  </span>
                  <span className="flex-1 h-px" style={{ backgroundColor: p.accent, opacity: 0.3 }} />
                </div>
                <h3 className="font-heading text-2xl mb-4" style={{ color: '#2C2C2C' }}>{p.title}</h3>
                <p className="font-montserrat text-sm mb-6" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
                  {p.description}
                </p>
                <Btn label={p.cta} to={p.to} variant="outline" accent={p.accent} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}