export default function TestimonialCard({ quote, author, role }) {
  return (
    <div className="p-8 rounded h-full" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(202,150,152,0.06)' }}>
      <div className="text-4xl font-heading mb-4" style={{ color: '#D8B46A', lineHeight: 1 }}>"</div>
      <p className="font-heading text-lg italic mb-6" style={{ color: '#2C2C2C', lineHeight: '1.7' }}>{quote}</p>
      <div>
        <p className="font-montserrat text-sm font-medium" style={{ color: '#CA9698' }}>{author}</p>
        {role && <p className="font-montserrat text-xs" style={{ color: '#BA928B' }}>{role}</p>}
      </div>
    </div>
  );
}