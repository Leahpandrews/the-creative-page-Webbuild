import PageHero from '@/components/PageHero';

const sections = [
  {
    heading: 'Acceptance of Terms',
    body: 'By accessing and using this website, you accept and agree to be bound by these Terms and Conditions. If you do not agree, please do not use the site.',
  },
  {
    heading: 'Services',
    body: 'The Creative Page by LA offers creative services including brand and identity design, book and publishing support, websites and digital experiences, custom art, product development, and travel planning. Project scope, timeline, and pricing are agreed upon individually before work begins.',
  },
  {
    heading: 'Intellectual Property',
    body: 'All content on this website — including text, graphics, logos, images, and designs — is the property of The Creative Page by LA unless otherwise noted and is protected by copyright. You may not reproduce, distribute, or use any content without written permission.',
  },
  {
    heading: 'Client Work',
    body: 'Final deliverables and usage rights for commissioned work are defined in the agreement for each project. Unless otherwise stated in writing, Leah Andrews retains the right to display completed work in portfolios and marketing materials.',
  },
  {
    heading: 'Shop and Purchases',
    body: 'Digital designs, books, and physical products are sold through third-party platforms such as Etsy, Lulu, and Amazon. Each platform governs its own checkout, returns, and refund policies. Please review the applicable platform’s terms at the time of purchase.',
  },
  {
    heading: 'Travel Planning',
    body: 'Travel planning services are advisory in nature. We are not responsible for third-party bookings, supplier performance, weather, or other events outside our control. Travel insurance is recommended for all trips.',
  },
  {
    heading: 'Limitation of Liability',
    body: 'This website and its services are provided "as is" without warranties of any kind. To the fullest extent permitted by law, The Creative Page by LA and Leah Andrews shall not be liable for any damages arising from the use of this website or its services.',
  },
  {
    heading: 'External Links',
    body: 'This website may contain links to external sites. We are not responsible for the content, policies, or practices of any third-party websites.',
  },
  {
    heading: 'Changes to These Terms',
    body: 'We may update these Terms and Conditions from time to time. Changes will be posted on this page with an updated effective date.',
  },
  {
    heading: 'Contact',
    body: 'If you have questions about these Terms and Conditions, please reach out through the Contact page.',
  },
];

export default function TermsConditions() {
  return (
    <>
      <PageHero
        label="Legal"
        title="Terms and"
        titleAccent="Conditions."
        text="The terms below outline the use of this website and the services offered by The Creative Page by LA."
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