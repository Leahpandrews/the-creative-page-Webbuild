import PageHero from '@/components/PageHero';
import CTASection from '@/components/CTASection';
import { Image } from '@/components/ui/image';

export default function Shop() {
  return (
    <>
      <PageHero
        label="Shop"
        title="Designs for the"
        titleAccent="Things You Love."
        text="Explore original art, digital designs, seamless patterns and creative collections made for decorating, celebrating, gifting and making something uniquely yours."
        buttons={[{ label: 'Shop Digital Designs', href: 'https://thecreativepagebyla.etsy.com' }]}
        bg="#EAD6D6"
      />
      <div className="w-full">
        <Image
          src="https://media.base44.com/images/public/6a871fb90dda86953672a969/b291fee05_Yourparagraphtext1.png"
          alt="Digital printable designs for crafting and all occasions"
          className="w-full h-[42vh] md:h-[52vh]"
          fittingType="fill"
        />
      </div>
      <CTASection
        label="TCP Off the Page"
        heading="Love the Design but Want"
        headingAccent="the Finished Product?"
        text="Shop selected Creative Page designs on apparel, mugs and gifts through TCP Off the Page — made for taking a little creativity beyond the screen and into everyday life."
        buttons={[{ label: 'Shop TCP Off the Page', href: '#' }]}
        footnote="Coming Soon"
        image="https://media.base44.com/images/public/6a871fb90dda86953672a969/eed046732_Untitled2000x800px.png"
        bg="#EAD6D6"
      />
    </>
  );
}