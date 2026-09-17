import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const paragraphs = [
  "I used to think travel was a luxury—something you did when you had the time, the money, or the perfect reason. But the more I've lived, the more I've realized... it's not a luxury or an indulgence at all. It's a necessity, an investment - in your happiness, your relationships and in your perspectives.",
  "Travel has saved me in ways I didn't even recognize at the time. It has pulled me out of burnout when life felt like an endless loop of responsibilities. Travel has this quiet, powerful way of resetting your mind, lowering stress, and helping you breathe again in a way you didn't realize you needed—giving you space to think clearly, feel deeply, and reconnect with yourself. It isn't just about getting away, it's about coming back better.",
  "It has improved my marriage and can improve any relationship that matters. Because when you travel with someone, you reconnect. You laugh more, you talk more, you experience things for the first time together again. You remember why you chose each other. You're teammates, adventurers, choosing each other again in a new place. You're not just managing life side by side—you're creating it together. Those shared moments have a way of bringing you closer in ways everyday routines sometimes can't.",
  "It can save and strengthen friendships. There's something about being in a new city, on a beach, or even just on a long drive that opens people up. Conversations go deeper. You create memories that don't just live on your camera roll—they become part of your story, the kind you revisit for years to come. And those moments are the ones that stick. Travel has a way of strengthening bonds and reminding you who and what is important.",
  "And maybe most importantly... it has saved my soul and it can save yours too.",
  "Because travel forces you to be present. It reminds you how big the world really is—how much beauty exists beyond your own bubble, and how much more there is to experience. It sparks creativity, curiosity, and a sense of wonder that can get lost in everyday life. It grounds you, stretches you, and brings you back to what actually matters. New experiences can help build confidence, and reconnect with parts of yourself you didn't even realize had gone quiet.",
  "At the end of the day, travel isn't just about where you go. It's about what it gives back to you.",
];

const gifts = ['Your energy.', 'Your relationships.', 'Your perspective.', 'Yourself.'];

export default function TravelStory() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 md:px-16 lg:px-24" style={{ backgroundColor: '#EAD6D6' }}>
      <div className="max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="font-heading text-2xl md:text-4xl mb-10 leading-snug"
          style={{ color: '#2C2C2C' }}
        >
          Why traveling is important and can actually save your life, relationships and your{' '}
          <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>soul.</span>
        </motion.h2>

        <div className="space-y-5">
          {paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0 }}
              animate={visible ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.05 }}
              className="font-montserrat text-base"
              style={{ color: '#2C2C2C', lineHeight: '1.8' }}
            >
              {p}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 space-y-2"
        >
          {gifts.map((g) => (
            <p key={g} className="font-heading text-xl italic" style={{ color: '#CA9698' }}>{g}</p>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={visible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="font-heading text-xl italic mt-8"
          style={{ color: '#2C2C2C' }}
        >
          And honestly... that might just be everything. ✈️
        </motion.p>
      </div>
    </section>
  );
}