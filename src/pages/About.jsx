import PageHero from '@/components/PageHero';
import CTASection from '@/components/CTASection';
import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';
import useInView from '@/hooks/useInView';
import AboutBackground from '@/components/sections/about/AboutBackground';
import AboutBrandStory from '@/components/sections/about/AboutBrandStory';

const funFacts = [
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
const whatIBring = [
  { title: 'Creative Vision', description: 'I can see possibilities inside an unfinished idea and help give it shape, personality and direction.' },
  { title: 'Thoughtful Strategy', description: 'I consider the audience, purpose and practical use of the work so that the result is not only attractive, but meaningful and effective.' },
  { title: 'Real World Execution', description: 'I enjoy the making as much as the imagining. I move ideas into usable designs, products, systems and experiences rather than leaving them at the concept stage.' },
];
const manyPages = [
  'Designer and lifelong creator', 'Author and publisher', 'Strategist and problem-solver',
  'Entrepreneur and shop owner', 'AI and workflow enthusiast', 'Travel planner and memory-maker',
  'Wife, mom, dog person and collector of new ideas',
];

export default function About() {
  const [storyRef, storyVisible] = useInView(0.1);
  const [bgRef, bgVisible] = useInView(0.1);
  const [brandRef, brandVisible] = useInView(0.1);
  const [bringRef, bringVisible] = useInView(0.1);
  const [pagesRef, pagesVisible] = useInView(0.1);
  const [proRef, proVisible] = useInView(0.1);
  const [factsRef, factsVisible] = useInView(0.1);

  return (
    <>
      <PageHero
        label="About Leah"
        title="A Creative Life"
        titleAccent="By Design."
        text="I'm Leah Andrews — a designer, strategist, author, entrepreneur and lifelong collector of ideas. Creativity has never been one separate part of my life. It is how I solve problems, tell stories, build products, celebrate people and make everyday experiences feel more intentional. The Creative Page is where those pieces come together — a home for the books, brands, artwork, digital products, websites, systems and wonderfully unexpected ideas I bring to life."
        bg="#EAD6D6"
      />

      <section ref={storyRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={storyVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="img-zoom relative" style={{ aspectRatio: '4/5', borderRadius: '2px' }}>
              <Image
                src="https://media.base44.com/images/public/6a871fb90dda86953672a969/877d93a67_ChatGPTImageAug26202604_10_23PM.png"
                alt="Leah at her desk drawing in a sketchbook"
                className="w-full h-full rounded-sm"
                fittingType="fill"
              />
            </div>
          </motion.div>
          <div>
            <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>My Story</span>
            <h2 className="font-heading text-3xl md:text-5xl mb-8" style={{ color: '#2C2C2C' }}>
              How it all <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>came together.</span>
            </h2>
            <div className="space-y-5">
              <motion.p initial={{ opacity: 0 }} animate={storyVisible ? { opacity: 1 } : {}} transition={{ duration: 0.6 }} className="font-montserrat text-base" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
                I have been creating in one form or another for more than twenty years. Over time, that instinct grew from a personal outlet into a business — and from making individual designs into helping people shape entire ideas.
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={storyVisible ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.1 }} className="font-montserrat text-base" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
                My professional background taught me to listen carefully, understand complicated needs, improve processes and carry projects across the finish line. My creative work taught me to trust curiosity, see possibilities and make room for ideas that do not fit neatly into a predefined category. Together, those experiences shaped the way I work today: imaginative, strategic, highly resourceful and deeply invested in the finished result.
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={storyVisible ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="font-montserrat text-base" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
                Sometimes that result is a brand identity. Sometimes it is a book, a website, an art collection, a travel plan, an AI-enabled product or a project no one has quite named yet. What connects the work is the belief that a good idea deserves both creativity and follow-through.
              </motion.p>
              <motion.p initial={{ opacity: 0 }} animate={storyVisible ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.3 }} className="font-montserrat text-base" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
                What started as a hobby and a therapeutic pastime has become something I not only love to do but have quickly realized I love sharing with others. From a marketing internship during college to my first marketing job post-college, taking some classes on Photoshop and then learning Canva, designing has been something I've loved for a while. The brand started as a simple art and graphic design business, doing projects for friends, family and with the Etsy shop. Over time it has evolved into so much more, blending art, travel, storytelling, inspiration and all things creative into everyday life.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      <section ref={bgRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#EAD6D6' }}>
        <AboutBackground visible={bgVisible} />
      </section>

      <section ref={brandRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <AboutBrandStory visible={brandVisible} />
      </section>

      <section ref={factsRef} className="py-20 md:py-24 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#CA9698' }}>
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={factsVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl mb-2" style={{ color: '#F6F2F1' }}>Fun <span className="inline-block whitespace-nowrap" style={{ fontStyle: 'italic' }}>Facts.</span></h2>
            <div className="w-12 h-px mx-auto" style={{ backgroundColor: '#D8B46A' }} />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
            {funFacts.map((fact, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={factsVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: i * 0.05 }} className="flex items-start gap-3">
                <span className="mt-2 w-1.5 h-1.5 flex-shrink-0" style={{ backgroundColor: '#D8B46A' }} />
                <span className="font-montserrat text-sm" style={{ color: '#F6F2F1', lineHeight: '1.7' }}>{fact}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section ref={bringRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-5xl mx-auto">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>What I Bring</span>
          <h2 className="font-heading text-3xl md:text-5xl mb-12" style={{ color: '#2C2C2C' }}>
            To a <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Project.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whatIBring.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={bringVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }} className="p-8 rounded" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(202,150,152,0.06)' }}>
                <h3 className="font-heading text-xl mb-4" style={{ color: '#2C2C2C' }}>{item.title}</h3>
                <p className="font-montserrat text-sm" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section ref={pagesRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#EAD6D6' }}>
        <div className="max-w-4xl mx-auto">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>The Many Pages</span>
          <h2 className="font-heading text-3xl md:text-5xl mb-8" style={{ color: '#2C2C2C' }}>
            of <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Leah.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
            {manyPages.map((page, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -15 }} animate={pagesVisible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4, delay: i * 0.08 }} className="flex items-center gap-3">
                <span className="w-6 h-px" style={{ backgroundColor: '#D8B46A' }} />
                <span className="font-montserrat text-sm" style={{ color: '#2C2C2C' }}>{page}</span>
              </motion.div>
            ))}
          </div>
          <p className="font-montserrat text-base" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
            I am naturally curious, comfortable in a little bit of chaos, and usually working on more than one idea at a time. I love projects that combine creativity with real-world usefulness, especially when someone arrives with a spark and needs help turning it into something tangible.
          </p>
        </div>
      </section>

      <section ref={proRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-4xl mx-auto">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>Professional Perspective</span>
          <h2 className="font-heading text-3xl md:text-5xl mb-8" style={{ color: '#2C2C2C' }}>
            Beyond the <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>creative work.</span>
          </h2>
          <div className="space-y-5">
            <motion.p initial={{ opacity: 0 }} animate={proVisible ? { opacity: 1 } : {}} transition={{ duration: 0.6 }} className="font-montserrat text-base" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
              Alongside my creative work, I bring more than twelve years of healthcare, recruitment, operations and technology experience. That background has shaped how I approach clients, systems, users and change. It also means I understand how to move between big-picture strategy and the details required to make an idea work in practice.
            </motion.p>
            <motion.p initial={{ opacity: 0 }} animate={proVisible ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.1 }} className="font-montserrat text-base" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
              I am currently pursuing my MBA through Indiana University's Kelley School of Business as a Forte Fellow, continuing to build the strategic, financial and leadership skills behind the work I create.
            </motion.p>
          </div>
        </div>
      </section>

      <CTASection
        heading="Let's Make Something"
        headingAccent="Meaningful."
        text="If you have an idea you cannot stop thinking about, I would love to hear it."
        buttons={[{ label: 'Work With Me', to: '/work-with-me' }, { label: 'Explore the Portfolio', to: '/portfolio', variant: 'secondary' }]}
        bg="#2C2C2C"
        dark
      />
    </>
  );
}