import PageHero from '@/components/PageHero';

const sections = [
  {
    heading: 'Information We Collect',
    body: 'We may collect information you provide directly — such as your name, email address, and project details when you submit an inquiry or contact form. We may also collect limited analytics data about how visitors use this website, such as pages visited and general location.',
  },
  {
    heading: 'How We Use Your Information',
    body: 'We use the information we collect to respond to inquiries, provide services you request, send updates you have opted into, improve the website and its content, and comply with applicable legal obligations. We do not sell your personal information to third parties.',
  },
  {
    heading: 'Cookies and Analytics',
    body: 'This website may use cookies and similar technologies to understand how visitors interact with the site and to improve performance. You can control cookies through your browser settings.',
  },
  {
    heading: 'Third-Party Links',
    body: 'This site may link to third-party shops, publishers, and services (such as Etsy, Lulu, and Amazon). We are not responsible for the privacy practices or content of those external sites. Please review their policies directly.',
  },
  {
    heading: 'Data Retention',
    body: 'We retain inquiry and contact information only as long as needed to respond to your request and provide follow-up. You may request that we delete your information at any time.',
  },
  {
    heading: 'Your Rights',
    body: 'You may request access to, correction of, or deletion of the personal information we hold about you. To make such a request, or to opt out of future communications, contact us through the Contact page.',
  },
  {
    heading: 'Changes to This Policy',
    body: 'We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date.',
  },
  {
    heading: 'Contact',
    body: 'If you have questions about this Privacy Policy, please reach out through the Contact page.',
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero
        label="Legal"
        title="Privacy"
        titleAccent="Policy."
        text="Your privacy matters. This policy explains what information we collect, how we use it, and the choices you have."
        bg="#EAD6D6"
      />
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-3xl mx-auto">
          <p className="font-montserrat text-sm mb-12" style={{ color: '#BA928B' }}>
            Last updated: September 2026
          </p>
          <div className="space-y-12">
            {sections.map((s) => (
              <div key={s.heading}>
                <h2 className="font-heading text-2xl mb-3" style={{ color: '#2C2C2C' }}>{s.heading}</h2>
                <p className="font-montserrat text-base" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}