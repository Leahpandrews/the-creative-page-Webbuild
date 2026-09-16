import { useState } from 'react';
import PageHero from '@/components/PageHero';
import Btn from '@/components/Btn';
import { motion } from 'framer-motion';
import useInView from '@/hooks/useInView';

const inputStyle = {
  backgroundColor: '#F6F2F1', border: '1px solid #EAD6D6', borderRadius: '6px',
  padding: '12px 16px', fontFamily: 'Montserrat, sans-serif', fontSize: '14px', width: '100%', color: '#2C2C2C',
};
const labelStyle = {
  fontFamily: 'Montserrat, sans-serif', fontSize: '12px', letterSpacing: '0.15em',
  textTransform: 'uppercase', color: '#BA928B', fontWeight: 500, marginBottom: '6px', display: 'block',
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({});
  const [ref, visible] = useInView(0.1);
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <>
      <PageHero
        label="Contact"
        title="Let's Start With"
        titleAccent="the Idea."
        text="You do not need a perfect brief or all the answers. Tell me what you're thinking, what you're trying to create, and where you feel stuck. We'll figure out the next page together."
        bg="#EAD6D6"
      />

      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-3xl mx-auto text-center">
          <span className="font-montserrat text-xs tracking-[0.4em] uppercase block mb-4" style={{ color: '#CA9698' }}>Project Inquiry</span>
          <h2 className="font-heading text-3xl md:text-4xl mb-6" style={{ color: '#2C2C2C' }}>
            Have a full project in <span style={{ color: '#CA9698', fontStyle: 'italic' }}>mind?</span>
          </h2>
          <p className="font-montserrat text-base mb-8" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
            For branding, books, websites, products, custom art and unusual creative ideas, use the full project form on the Work With Me page.
          </p>
          <Btn label="Start a Project" to="/work-with-me" />
        </div>
      </section>

      <section ref={ref} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#EAD6D6' }}>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <span className="font-montserrat text-xs tracking-[0.4em] uppercase block mb-4" style={{ color: '#CA9698' }}>General Message</span>
            <h2 className="font-heading text-3xl md:text-4xl" style={{ color: '#2C2C2C' }}>
              Send a <span style={{ color: '#CA9698', fontStyle: 'italic' }}>note.</span>
            </h2>
            <p className="font-montserrat text-sm mt-4" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
              Have a question, collaboration idea or something else in mind? Send a note below.
            </p>
          </div>
          {submitted ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="p-10 rounded text-center" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(202,150,152,0.08)' }}>
              <h3 className="font-heading text-2xl mb-4" style={{ color: '#2C2C2C' }}>Thank you!</h3>
              <p className="font-montserrat text-sm" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
                Your message has been received. I'll be in touch soon.
              </p>
            </motion.div>
          ) : (
            <motion.form initial={{ opacity: 0, y: 20 }} animate={visible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} onSubmit={handleSubmit} className="p-8 md:p-10 rounded space-y-5" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(202,150,152,0.08)' }}>
              <div><label style={labelStyle}>Name *</label><input name="name" required onChange={handleChange} style={inputStyle} /></div>
              <div><label style={labelStyle}>Email *</label><input name="email" type="email" required onChange={handleChange} style={inputStyle} /></div>
              <div><label style={labelStyle}>Subject</label><input name="subject" onChange={handleChange} style={inputStyle} /></div>
              <div><label style={labelStyle}>Message *</label><textarea name="message" required rows={5} onChange={handleChange} style={inputStyle} /></div>
              <div className="pt-2"><Btn label="Send My Message" type="submit" /></div>
            </motion.form>
          )}
        </div>
      </section>
    </>
  );
}