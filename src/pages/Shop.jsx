import PageHero from '@/components/PageHero';
import CTASection from '@/components/CTASection';
import Btn from '@/components/Btn';
import { motion } from 'framer-motion';
import useInView from '@/hooks/useInView';

const collections = [
  { title: 'Seasonal Collection', desc: 'Featured seasonal designs and collections.' },
  { title: 'Hobby Collection', desc: 'Creative designs for makers and hobbyists.' },
  { title: 'Art Set', desc: 'Original art prints and digital designs.' },
  { title: 'Bestseller', desc: 'Customer favorites and top-rated designs.' },
  { title: 'New Release', desc: 'Fresh designs just added to the shop.' },
];

export default function Shop() {
  const [ref, visible] = useInView(0.1);
  return (
    <>
      <PageHero
        label="Shop"
        title="Designs for the"
        titleAccent="Things You Love."
        text="Explore original art, digital designs, seamless patterns and creative collections made for decorating, celebrating, gifting and making something uniquely yours."
        buttons={[{ label: 'Shop Digital Designs', href: 'https://thecreativepagebyla.etsy.com' }, { label: 'Shop Physical Products', href: '#', variant: 'secondary' }]}
        bg="#EAD6D6"
      />
      <section ref={ref} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-6xl mx-auto">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>Featured Collections</span>
          <h2 className="font-heading text-3xl md:text-5xl mb-12" style={{ color: '#2C2C2C' }}>
            A Few <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Favorites.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={visible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }} className="p-8 rounded" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(202,150,152,0.06)' }}>
                <h3 className="font-heading text-xl mb-3" style={{ color: '#2C2C2C' }}>{c.title}</h3>
                <p className="font-montserrat text-sm mb-4" style={{ color: '#5E5E5E', lineHeight: '1.7' }}>{c.desc}</p>
                <span className="font-montserrat text-xs italic" style={{ color: '#BA928B' }}>[LEAH TO ADD: Etsy listing URL + image]</span>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Btn label="Shop All on Etsy" href="https://thecreativepagebyla.etsy.com" />
          </div>
        </div>
      </section>
      <CTASection
        label="TCP Off the Page"
        heading="Love the Design but Want"
        headingAccent="the Finished Product?"
        text="Shop selected Creative Page designs on apparel, mugs and gifts through TCP Off the Page — made for taking a little creativity beyond the screen and into everyday life."
        buttons={[{ label: 'Shop TCP Off the Page', href: '#' }]}
        bg="#EAD6D6"
      />
    </>
  );
}