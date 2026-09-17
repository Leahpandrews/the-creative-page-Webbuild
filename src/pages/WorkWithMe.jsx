import PageHero from '@/components/PageHero';
import InquiryForm from '@/components/InquiryForm';
import { motion } from 'framer-motion';
import useInView from '@/hooks/useInView';

const services = [
  {
    title: 'Brand Strategy and Identity',
    intro: 'For new ideas, evolving businesses and personal brands that need a visual world as thoughtful as the work behind them.',
    items: ['Brand positioning and creative direction', 'Logo and visual identity systems', 'Color and typography direction', 'Brand boards and supporting marks', 'Social, marketing and brand-application assets'],
    examples: 'Featured examples: Pages from Joan and ATARA.',
  },
  {
    title: 'Books and Publishing',
    intro: 'For authors and creators who need help turning a manuscript, journal or book idea into a cohesive finished product.',
    items: ['Book and journal concept development', 'Cover direction and design', 'Interior structure, design and formatting', 'Author branding and websites', 'Promotional and launch materials', 'Publishing-project organization and support'],
    examples: 'Featured examples: Pages from Joan, The Hobby Journal, Color Your Happy and Let\u2019s Travel.',
  },
  {
    title: 'Websites and Digital Experiences',
    intro: 'For people with a strong idea who need help shaping the content, structure and visual experience around it.',
    items: ['Website strategy and page architecture', 'Content direction and user journeys', 'Visual design and creative systems', 'App and digital-product concepts', 'AI-enabled workflow and experience design'],
    examples: 'Featured examples: ATARA and the Pages from Joan website.',
  },
  {
    title: 'Custom Art and Creative Projects',
    intro: 'For the ideas that do not fit neatly into another category — custom art, meaningful gifts, event materials, product concepts and one-of-a-kind creative requests.',
    items: ['Custom artwork and sign designs', 'Personalized and giftable creative work', 'Event and travel materials', 'Product and collection concepts', 'Creative problem-solving for unusual requests'],
    examples: 'Featured examples: Garland and Grace and selected commissions.',
  },
  {
    title: 'Product and Collection Development',
    intro: 'For creators or businesses that need help developing a cohesive product concept, collection or path to market.',
    items: ['Product and collection strategy', 'Trend and audience research', 'Design-system development', 'Product imagery and presentation', 'E-commerce content and scalable workflows'],
    examples: 'Featured examples: The Creative Page and TCP Off the Page.',
  },
];
const steps = [
  { num: '01', title: 'Tell Me the Idea', desc: 'Share what you are imagining, what you know so far and where you feel stuck.' },
  { num: '02', title: 'Define the Direction', desc: 'We clarify the purpose, audience, scope, timeline and visual direction.' },
  { num: '03', title: 'Create and Refine', desc: 'I develop the work, share progress and refine it through an agreed feedback process.' },
  { num: '04', title: 'Bring It to Life', desc: 'You receive the finished assets, product, platform or next-step support needed to use the work confidently.' },
];

export default function WorkWithMe() {
  const [servicesRef, servicesVisible] = useInView(0.1);
  const [stepsRef, stepsVisible] = useInView(0.1);
  return (
    <>
      <PageHero
        label="Work With Me"
        title="Your Idea Does Not Have to Be"
        titleAccent="Fully Formed."
        text="Some of my favorite projects begin with a conversation, a rough sketch, a collection of inspiration, or a simple 'What if?' I help translate those early ideas into thoughtful creative work with a clear story, purpose and visual direction."
        buttons={[{ label: 'Tell Me About Your Project', onClick: () => document.querySelector('#inquiry')?.scrollIntoView({ behavior: 'smooth' }) }]}
        bg="#EAD6D6"
      />
      <section ref={servicesRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-5xl mx-auto">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>Services</span>
          <h2 className="font-heading text-3xl md:text-5xl mb-12" style={{ color: '#2C2C2C' }}>
            What I Can <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Help With.</span>
          </h2>
          <div className="space-y-8">
            {services.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={servicesVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.05 }} className="p-8 rounded" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(202,150,152,0.06)' }}>
                <h3 className="font-heading text-2xl mb-3" style={{ color: '#2C2C2C' }}>{s.title}</h3>
                <p className="font-montserrat text-sm mb-5" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>{s.intro}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 mb-4">
                  {s.items.map((item, j) => (
                    <div key={j} className="flex items-start gap-2">
                      <span style={{ color: '#CA9698' }}>•</span>
                      <span className="font-montserrat text-sm" style={{ color: '#5E5E5E' }}>{item}</span>
                    </div>
                  ))}
                </div>
                <p className="font-montserrat text-xs italic" style={{ color: '#BA928B' }}>{s.examples}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section ref={stepsRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#EAD6D6' }}>
        <div className="max-w-5xl mx-auto">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>How It Works</span>
          <h2 className="font-heading text-3xl md:text-5xl mb-12" style={{ color: '#2C2C2C' }}>
            The <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Process.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div key={step.num} initial={{ opacity: 0, y: 30 }} animate={stepsVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }} className="p-6 rounded" style={{ backgroundColor: '#F6F2F1' }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-montserrat text-xs font-medium mb-4" style={{ backgroundColor: '#CA9698', color: '#F6F2F1' }}>{step.num}</div>
                <h3 className="font-heading text-lg mb-2" style={{ color: '#2C2C2C' }}>{step.title}</h3>
                <p className="font-montserrat text-sm" style={{ color: '#5E5E5E', lineHeight: '1.7' }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section id="inquiry" className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-3xl mx-auto">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4 text-center" style={{ color: '#3A4A40' }}>Project Inquiry</span>
          <h2 className="font-heading text-3xl md:text-5xl mb-4 text-center" style={{ color: '#2C2C2C' }}>
            Tell Me About Your <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Project.</span>
          </h2>
          <p className="font-montserrat text-sm text-center mb-10 max-w-xl mx-auto" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
            Share what you're imagining, what you know so far, and where you feel stuck. We'll figure out the next page together.
          </p>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}