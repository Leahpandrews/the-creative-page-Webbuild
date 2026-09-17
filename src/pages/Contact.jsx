import PageHero from '@/components/PageHero';
import Btn from '@/components/Btn';
import ContactSection from '@/components/sections/ContactSection';

export default function Contact() {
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
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>Project Inquiry</span>
          <h2 className="font-heading text-3xl md:text-4xl mb-6" style={{ color: '#2C2C2C' }}>
            Have a full project in <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>mind?</span>
          </h2>
          <p className="font-montserrat text-base mb-8" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
            For branding, books, websites, products, custom art and unusual creative ideas, use the full project form on the Work With Me page.
          </p>
          <Btn label="Start a Project" to="/work-with-me" />
        </div>
      </section>

      <ContactSection />
    </>
  );
}