import { motion } from 'framer-motion';
import { Image } from '@/components/ui/image';

const timeline = [
  {
    step: '01',
    title: 'Started as Whimsy Print Art Co.',
    detail: 'Kept the brand feel but re-named to Spark and Bloom Creations.',
  },
  {
    step: '02',
    title: 'The start of re-branding',
    detail: 'Playing around with names, colors, and logos — Simply Page Creative, and other iterations.',
  },
  {
    step: '03',
    title: "Finally decided on 'The Creative Page.'",
    detail: "I just 'knew' once I had the final look! Flash forward: developing the name into more than just a design company and Etsy shop.",
  },
  {
    step: '04',
    title: 'Today!',
    detail: 'Art & Design · Travel · Happy Hour · Books — a full lifestyle brand.',
  },
];

export default function AboutBrandStory({ visible }) {
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
      {/* Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="relative pl-8"
      >
        <div
          className="absolute left-3 top-2 bottom-2 w-px"
          style={{ backgroundColor: '#CA9698', opacity: 0.3 }}
        />
        {timeline.map((t, i) => (
          <motion.div
            key={t.step}
            initial={{ opacity: 0, x: -15 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="relative mb-8 last:mb-0"
          >
            <div
              className="absolute -left-8 top-1.5 w-3 h-3 rounded-full"
              style={{ backgroundColor: i === timeline.length - 1 ? '#D8B46A' : '#CA9698' }}
            />
            <span className="font-montserrat text-xs tracking-[0.3em] uppercase block mb-1" style={{ color: '#BA928B' }}>
              {t.step}
            </span>
            <h4 className="font-heading text-xl mb-1" style={{ color: '#2C2C2C' }}>{t.title}</h4>
            <p className="font-montserrat text-sm" style={{ color: '#5E5E5E', lineHeight: '1.7' }}>
              {t.detail}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Copy */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={visible ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h3 className="font-heading text-2xl md:text-3xl mb-2 whitespace-nowrap" style={{ color: '#2C2C2C' }}>
          The Name &amp; How the Brand <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Was Born.</span>
        </h3>
        <div className="w-12 h-px mb-8" style={{ backgroundColor: '#D8B46A' }} />

        <p className="font-montserrat text-base mb-5" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
          The Creative Page didn't start with that name. It began as Whimsy Print Art Co.—a little
          creative outlet where I could share my art and designs. After a while, I re-named it Spark and
          Bloom Creations, keeping the same playful, hopeful brand feel but giving it a fresh identity.
        </p>
        <p className="font-montserrat text-base mb-5" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
          But something still didn't feel quite right. I spent time playing with names, colors, and
          logos—Sketching out ideas like Simply Page Creative and plenty of others—searching for the one
          that truly fit. I wanted a name that could hold everything I loved: art, design, storytelling,
          travel, and the everyday creative moments that make life feel full.
        </p>
        <p className="font-montserrat text-base mb-6" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
          Then I landed on The Creative Page—and I just "knew." It felt like home. Today, it's grown into
          a lifestyle brand that goes far beyond a design company and Etsy shop, bringing together art &
          design, travel, happy hour, and books all in one place.
        </p>

        <p className="font-heading text-lg italic" style={{ color: '#CA9698' }}>
          Take a look at the brand progression!
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="col-span-1 lg:col-span-2 w-full mt-4"
      >
        <Image
          src="https://media.base44.com/images/public/6a871fb90dda86953672a969/f53dcf10a_EFF0D965-038B-4852-B0D0-7983E6F62F2E.png"
          alt="The Evolution of The Creative Page — brand progression timeline"
          fittingType="fit"
          className="w-full h-[60vh] md:h-[75vh] lg:h-[85vh]"
        />
      </motion.div>
    </div>
  );
}