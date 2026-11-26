import PageHero from '@/components/PageHero';
import DownloadCard from '@/components/complimentary/DownloadCard';

const downloads = [
  {
    title: 'Thanksgiving Kids Printable Set',
    description:
      'Twenty letter-size coloring and activity pages made for the kids\u2019 table. Corn mazes, fall word hunts, turkeys to color, thankfulness prompts, tic-tac-toe, a cut-and-glue plate activity and printable placemats, all drawn in simple black line art so they print cleanly at home and hand over easily with a few crayons.',
    details: ['20 pages', '8.5 \u00d7 11 letter size', 'Print at home', 'For personal use'],
    images: [
      'https://base44.app/api/apps/6a871fb90dda86953672a969/files/mp/public/6a871fb90dda86953672a969/e97d33be54202763a7f10f2134459a65_thanksgiving-printable-mockup-1.png',
      'https://base44.app/api/apps/6a871fb90dda86953672a969/files/mp/public/6a871fb90dda86953672a969/6ac37afdd3b19b2ae59acc2910bc90c5_thanksgiving-printable-mockup-2.png',
      'https://base44.app/api/apps/6a871fb90dda86953672a969/files/mp/public/6a871fb90dda86953672a969/370c73e5eb0d13e131cabe9ecd965e23_thanksgiving-printable-mockup-3.png',
      'https://base44.app/api/apps/6a871fb90dda86953672a969/files/mp/public/6a871fb90dda86953672a969/b6087fae4d1f6c04df8fdbc768452292_thanksgiving-printable-mockup-4.png',
      'https://base44.app/api/apps/6a871fb90dda86953672a969/files/mp/public/6a871fb90dda86953672a969/c324ae711559b5195af11daf076b1094_thanksgiving-printable-mockup-5.png',
    ],
    downloadLabel: 'Click here to download the Thanksgiving printables',
    downloadUrl: 'https://drive.google.com/drive/folders/1z8PoUWpY7hgahLdgmusCsyET9A8bbN87',
    note: 'Opens the Google Drive folder in a new tab. No email address required.',
  },
];

export default function ComplimentaryCollection() {
  return (
    <>
      <PageHero
        label="Complimentary Downloads"
        title="The Complimentary"
        titleAccent="Collection."
        text="Free printables and digital designs from my studio to you."
        bg="#EAD6D6"
      />
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-6xl mx-auto flex flex-col gap-16 md:gap-24">
          {downloads.map((download) => (
            <DownloadCard key={download.title} data={download} />
          ))}
        </div>
      </section>
    </>
  );
}