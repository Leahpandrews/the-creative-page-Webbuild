import CTASection from '@/components/CTASection';

export default function FinalCTA() {
  return (
    <CTASection
      heading="Have an Idea Waiting to Be"
      headingAccent="Created."
      text="Whether you have a full vision or only the beginning of one, I'd love to hear what you're imagining."
      buttons={[
        { label: 'Start a Project', to: '/work-with-me' },
        { label: 'Explore My Work', to: '/portfolio', variant: 'secondary' },
      ]}
      bg="#2C2C2C"
      dark
    />
  );
}