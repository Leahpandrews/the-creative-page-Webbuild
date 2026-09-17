import PageHero from '@/components/PageHero';
import CTASection from '@/components/CTASection';

export default function Shop() {
  return (
    <>
      <PageHero
        label="Shop"
        title="Designs for the"
        titleAccent="Things You Love."
        text="Explore original art, digital designs, seamless patterns and creative collections made for decorating, celebrating, gifting and making something uniquely yours."
        buttons={[{ label: 'Shop Digital Designs', href: 'https://thecreativepagebyla.etsy.com' }, { label: 'Shop Physical Products', href: '#', variant: 'secondary' }]}
        bg="#EAD6D6"
      />
      <CTASection
        label="TCP Off the Page"
        heading="Love the Design but Want"
        headingAccent="the Finished Product?"
        text="Shop selected Creative Page designs on apparel, mugs and gifts through TCP Off the Page — made for taking a little creativity beyond the screen and into everyday life."
        buttons={[{ label: 'Shop TCP Off the Page', href: '#' }]}
        bg="#EAD6D6"
      />
    </>
  );
}