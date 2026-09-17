import { useState } from 'react';
import Btn from './Btn';

const inputStyle = {
  backgroundColor: '#F6F2F1', border: '1px solid #EAD6D6', borderRadius: '6px',
  padding: '12px 16px', fontFamily: 'Montserrat, sans-serif', fontSize: '14px', width: '100%', color: '#2C2C2C',
};
const labelStyle = {
  fontFamily: 'Montserrat, sans-serif', fontSize: '12px', letterSpacing: '0.15em',
  textTransform: 'uppercase', color: '#BA928B', fontWeight: 500, marginBottom: '6px', display: 'block',
};
const services = ['Brand Strategy and Identity', 'Books and Publishing', 'Websites and Digital Experiences', 'Custom Art and Creative Projects', 'Product and Collection Development', 'Not sure yet'];
const stages = ['Just an idea', 'Some details figured out', 'Ready to start', 'Already in progress'];
const timelines = ['ASAP', '1-3 months', '3-6 months', '6+ months', 'Flexible'];
const budgets = ['Under $500', '$500–$1,500', '$1,500–$5,000', '$5,000+', "Let's discuss"];

export default function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({});
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  if (submitted) {
    return (
      <div className="p-10 rounded text-center" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(202,150,152,0.08)' }}>
        <h3 className="font-heading text-2xl mb-4" style={{ color: '#2C2C2C' }}>Thank you!</h3>
        <p className="font-montserrat text-sm" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
          Your project inquiry has been received. I'll be in touch soon to start the conversation.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-8 md:p-10 rounded space-y-5" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(202,150,152,0.08)' }}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div><label style={labelStyle}>Name *</label><input name="name" required onChange={handleChange} style={inputStyle} /></div>
        <div><label style={labelStyle}>Email *</label><input name="email" type="email" required onChange={handleChange} style={inputStyle} /></div>
      </div>
      <div><label style={labelStyle}>Business or organization, if applicable</label><input name="business" onChange={handleChange} style={inputStyle} /></div>
      <div><label style={labelStyle}>What would you like to create? *</label><textarea name="project" required rows={3} onChange={handleChange} style={inputStyle} /></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label style={labelStyle}>Which service feels closest?</label>
          <select name="service" onChange={handleChange} style={inputStyle}>
            <option value="">Select a service</option>
            {services.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label style={labelStyle}>Where are you in the process?</label>
          <select name="stage" onChange={handleChange} style={inputStyle}>
            <option value="">Select a stage</option>
            {stages.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label style={labelStyle}>Desired timeline</label>
          <select name="timeline" onChange={handleChange} style={inputStyle}>
            <option value="">Select a timeline</option>
            {timelines.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label style={labelStyle}>Approximate budget range</label>
          <select name="budget" onChange={handleChange} style={inputStyle}>
            <option value="">Select a range</option>
            {budgets.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
      </div>
      <div><label style={labelStyle}>How did you find me?</label><input name="referral" onChange={handleChange} style={inputStyle} /></div>
      <div className="pt-2"><Btn label="Tell Me About Your Project" type="submit" /></div>
    </form>
  );
}