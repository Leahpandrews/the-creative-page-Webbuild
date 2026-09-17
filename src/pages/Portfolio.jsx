import { useState } from 'react';
import PageHero from '@/components/PageHero';
import CaseStudy from '@/components/CaseStudy';
import Btn from '@/components/Btn';
import { Palette, BookOpen, Cpu, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import useInView from '@/hooks/useInView';

const capabilities = [
  { title: 'Brand and Creative Direction', desc: 'Brand strategy, visual identity, storytelling, campaign concepts and cohesive creative systems.', Icon: Palette },
  { title: 'Product and Publishing', desc: 'Book concepts, content development, interior design, publishing materials, digital products and physical-product development.', Icon: BookOpen },
  { title: 'Digital and AI Innovation', desc: 'AI-enabled products, workflow design, user experience, automation concepts and practical technology adoption.', Icon: Cpu },
  { title: 'Strategy and Growth', desc: 'Research, opportunity identification, process improvement, product positioning, e-commerce growth and scalable workflows.', Icon: TrendingUp },
];
const filters = ['All Work', 'Brand + Creative', 'Products + Publishing', 'Digital + AI', 'Strategy + Growth'];
const caseStudies = [
  { title: 'Pages from Joan', subtitle: 'Building an Author Brand From the Story Outward', categories: ['Brand + Creative', 'Products + Publishing'], accent: '#CA9698', image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/ce066ca74_PagesfromJoaneditorialidentitycollage.png', beginning: 'Pages from Joan began with an author, a deeply personal voice and a manuscript centered on noticing God\u2019s presence in everyday life. The opportunity was larger than designing a book cover. The project needed a visual identity and platform that could hold the book, the author and the stories still to come.', opportunity: 'I saw the potential to create a complete author world: warm, literary, faith-centered and recognizable across the book, website, social content and future projects.', role: 'I led the creative direction and coordinated the work across brand identity, manuscript presentation, publishing preparation, website content, visual assets and launch materials.', created: ['Pages from Joan visual identity and supporting marks', 'Color, typography and imagery direction', 'Notice Him cover and interior formatting', 'Author website structure, content and visual design', 'Promotional graphics and publishing support materials', 'A cohesive foundation for future books and content'], result: 'Website and book launched in Fall 2026. The finished identity carries through the cover, interior pages, and website, giving the project a consistent, personal feel. Explore the site and published books at pagesfromjoan.com.', skills: ['Brand Strategy', 'Creative Direction', 'Book Design', 'Publishing', 'Website Strategy', 'Storytelling', 'Project Coordination'] },
  { title: 'Garland and Grace', subtitle: 'Translating Faith, Simplicity and Farmhouse Style Into Meaningful Art', categories: ['Brand + Creative'], accent: '#BA928B', image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/c99934813_GARLANDGRACEbrandidentity.png', beginning: 'Leah began working with the owner of Garland and Grace after they connected via an online freelancing platform, Upwork. Garland and Grace is a hand-crafted framed art company inspired by warm southern farmhouse style, featuring scripture-based prints. The project involved creating updated logo designs, curated sets of artwork, website mockup designs and overall strategy design for the brand.', opportunity: 'The collaboration offered an opportunity to translate broad themes and spoken ideas into simple, meaningful artwork that felt cohesive across a growing product collection.', role: 'I led updated logo designs, curated sets of scripture-based artwork, website mockup designs and overall brand strategy, serving as an ongoing creative partner to translate the owner\u2019s vision into a cohesive collection.', created: ['Updated logo designs', 'Curated sets of scripture-based artwork', 'Website mockup designs', 'Overall brand strategy and direction'], thinking: 'The creative direction balances farmhouse warmth, Christian meaning and visual simplicity. Each piece needs to feel distinctive enough to stand alone while still belonging within the larger Garland and Grace collection.', result: 'This is an ongoing partnership. You can view progress and products at garlandandgrace.com.', skills: ['Client Collaboration', 'Custom Art', 'Product Design', 'Typography', 'Creative Interpretation', 'Collection Development'] },
  { title: 'ATARA', subtitle: 'From Scattered Thoughts to a Clear Personal Capture Experience', categories: ['Digital + AI'], accent: '#688288', image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/62cee9074_ideas-brought-to-life-atara-card-800x800.png', beginning: 'ATARA began with a familiar problem: important thoughts, ideas, reminders and commitments arrive throughout the day, but they rarely arrive in an organized way. Existing tools often require too much structure at the exact moment someone needs the least friction.', opportunity: 'I imagined a personal capture experience that would let people speak, type or share naturally, then use AI to organize what they captured into something clear and useful. The central promise became simple: from scattered to settled.', role: 'I developed the product concept, brand direction, feature logic, user flows, content, testing materials and practical AI behaviors behind the experience.', created: ['Product concept and positioning', 'ATARA name, identity and visual system', 'Capture, confirmation, organization and search flows', 'AI-assisted categorization and retrieval concepts', 'Beta-testing guide and supporting product documentation', 'Roadmap ideas for voice, sharing and cross-thought intelligence'], result: 'Currently in beta testing with 20+ testers, with optimization for Apple and Android devices. Estimated launch date is October 2026.', skills: ['Product Strategy', 'AI Experience Design', 'UX Thinking', 'Brand Identity', 'Research', 'Prototyping', 'Usability Testing'] },
  { title: 'The Hobby Journal', subtitle: 'A Place to Dream, Try, Make, Mess Up, Learn and Keep Track of It All', categories: ['Products + Publishing'], accent: '#D8B46A', image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/fad0d7c1c_TheHobbyJournaleditorialshowcase.png', beginning: 'The Hobby Journal grew from a very real creative problem: people who love making things often have ideas, supplies, half-finished projects, receipts, inspiration and lessons scattered everywhere.', opportunity: 'Rather than creating another rigid productivity planner, I developed a flexible, personality-filled journal that respects the joyful mess behind learning and making.', role: 'I created the product concept, audience positioning, voice, interior architecture, page designs, cover direction, production specifications and publishing plan.', created: ['Product positioning and brand voice', 'Project Snapshot and expense tracking pages', 'Creative bucket lists, skills and supply inventories', 'Annual project and habit-tracking tools', 'Reflection, inspiration and resource pages', 'Print-ready interior and full cover system'], result: 'Soft cover hobby journal published September 2026, with a printable version also available. Purchase links coming soon.', skills: ['Product Development', 'Content Architecture', 'Editorial Design', 'Publishing', 'Audience Insight', 'Brand Voice', 'Commercialization'] },
  { title: 'Building The Creative Page', subtitle: 'Turning Creative Curiosity Into an E-Commerce Product Portfolio', categories: ['Strategy + Growth'], accent: '#7D989C', image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/b60fa63ec_ChatGPTImageSep17202603_25_57PM.png', beginning: 'The Creative Page began as a place to sell original digital designs and grew into a testing ground for product ideas, visual trends, customer behavior and repeatable creative systems.', opportunity: 'I recognized that the shop could be more than a collection of listings. It could become a structured product-development engine built around cohesive collections, strong presentation and faster workflows.', role: 'I lead every part of the business: trend research, concept development, design, product selection, mockups, listing content, customer service, analytics and workflow improvement.', created: ['A catalog of more than 200 original designs across multiple product categories', 'Cohesive seasonal, hobby and lifestyle collections', 'Repeatable listing-image and copy workflows', 'A visual merchandising system for Etsy and Pinterest', 'A second physical-product brand, TCP Off the Page', 'AI-assisted systems for faster research, design development and content creation'], result: 'The shop has generated more than 250 sales and a strong record of five-star customer feedback while continuing to expand into new products, collections and channels.', skills: ['Entrepreneurship', 'E-Commerce', 'Product Strategy', 'Trend Research', 'Visual Merchandising', 'Content Operations', 'AI Workflow Design'] },
  { title: 'Transforming Recruiter Workflows With AI', subtitle: 'Designing a Practical Sourcing and Outreach Assistant for Everyday Adoption', categories: ['Digital + AI', 'Strategy + Growth'], accent: '#688288', image: 'https://media.base44.com/images/public/6a871fb90dda86953672a969/67f0d9696_ChatGPTImageSep17202604_30_51PM.png', transparentBg: true, beginning: 'Recruiters were spending significant time repeating sourcing, candidate-comparison and outreach tasks across multiple searches and specialties. The opportunity was to reduce repetitive work while preserving recruiter judgment and personalization.', opportunity: 'I developed an AI-assisted workflow that could support research, candidate ranking, cross-referencing and outreach preparation in one repeatable process.', role: 'I identified the workflow gaps, designed and iterated the assistant, tested practical use cases, documented how it should be used and helped expand adoption beyond my own work.', created: ['An end-to-end sourcing and outreach assistant', 'Candidate research and comparison workflows', 'Duplicate-outreach and cross-reference support', 'Personalized outreach preparation', 'Training, demonstrations and adoption guidance', 'A scalable foundation for use across recruiters and specialties'], result: 'The assistant improved sourcing efficiency, reduced duplicate effort, supported stronger outreach and enabled more work to happen in parallel. It was expanded for use across recruiters and specialties.', skills: ['AI Strategy', 'Workflow Design', 'Process Improvement', 'Change Adoption', 'Training', 'Healthcare Recruitment', 'Scalable Operations'] },
];
const beyondItems = ['Healthcare and provider-recruitment expertise', 'Enterprise ATS and CRM implementation experience', 'AI workflow development and organizational adoption', 'Strategic operations and process transformation', 'Product development and entrepreneurship', 'Kelley Direct MBA student and Forte Fellow'];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All Work');
  const [capRef, capVisible] = useInView(0.1);
  const [beyondRef, beyondVisible] = useInView(0.1);
  const [credRef, credVisible] = useInView(0.1);
  const filtered = activeFilter === 'All Work' ? caseStudies : caseStudies.filter(cs => cs.categories.includes(activeFilter));

  return (
    <>
      <PageHero
        label="Selected Work and Creative Strategy"
        title="Ideas Thoughtfully"
        titleAccent="Brought to Life."
        text="My work often begins with a question, an unfinished thought, or an idea that has not quite found its shape yet. I combine creative direction, strategic thinking, storytelling and hands-on execution to turn those beginnings into brands, products, systems and experiences that feel both meaningful and useful."
        buttons={[{ label: 'Explore the Work', onClick: () => document.querySelector('#case-studies')?.scrollIntoView({ behavior: 'smooth' }) }, { label: 'View My Resume', href: 'https://media.base44.com/files/public/6a871fb90dda86953672a969/3030ef08a_LPA_FinalResume.docx', variant: 'secondary' }]}
        bg="#EAD6D6"
      />
      <section ref={capRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-6xl mx-auto">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>Capabilities</span>
          <h2 className="font-heading text-3xl md:text-5xl mb-12" style={{ color: '#2C2C2C' }}>
            What I <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Do.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={capVisible ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: i * 0.1 }} className="p-6 rounded" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(202,150,152,0.06)' }}>
                <cap.Icon className="w-7 h-7 mb-4" style={{ color: '#CA9698' }} />
                <h3 className="font-heading text-lg mb-3" style={{ color: '#2C2C2C' }}>{cap.title}</h3>
                <p className="font-montserrat text-sm" style={{ color: '#5E5E5E', lineHeight: '1.7' }}>{cap.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <section id="case-studies" className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#EAD6D6' }}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {filters.map(f => (
              <button key={f} onClick={() => setActiveFilter(f)} className="font-montserrat text-xs tracking-[0.2em] uppercase px-5 py-2.5 rounded transition-all duration-300" style={activeFilter === f ? { backgroundColor: '#2C2C2C', color: '#F6F2F1', fontWeight: 500 } : { backgroundColor: 'transparent', color: '#2C2C2C', border: '1.5px solid #CA9698', fontWeight: 500 }}>{f}</button>
            ))}
          </div>
          {filtered.map((cs, i) => <CaseStudy key={cs.title} data={cs} index={i} />)}
        </div>
      </section>
      <section ref={beyondRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#F6F2F1' }}>
        <div className="max-w-4xl mx-auto">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>Beyond the Portfolio</span>
          <h2 className="font-heading text-3xl md:text-5xl mb-8" style={{ color: '#2C2C2C' }}>
            Professional <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Experience.</span>
          </h2>
          <p className="font-montserrat text-base mb-8" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
            My work is also shaped by more than twelve years of experience across healthcare, provider recruitment, enterprise technology, operations and change. I have led and supported complex system implementations, developed scalable workflows, introduced practical AI solutions, and worked closely with leaders, users, clients and candidates across high-stakes environments.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-10">
            {beyondItems.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -15 }} animate={beyondVisible ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4, delay: i * 0.08 }} className="flex items-center gap-3">
                <span className="w-6 h-px" style={{ backgroundColor: '#D8B46A' }} />
                <span className="font-montserrat text-sm" style={{ color: '#2C2C2C' }}>{item}</span>
              </motion.div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Btn label="View My Resume" href="https://media.base44.com/files/public/6a871fb90dda86953672a969/3030ef08a_LPA_FinalResume.docx" variant="secondary" />
            <Btn label="Connect on LinkedIn" href="https://www.linkedin.com/in/leahpandrews" variant="outline" accent="#688288" />
          </div>
        </div>
      </section>
      <section ref={credRef} className="py-24 md:py-32 px-6 md:px-12 lg:px-16" style={{ backgroundColor: '#EAD6D6' }}>
        <div className="max-w-4xl mx-auto">
          <span className="font-montserrat text-[16px] tracking-[0.4em] uppercase block mb-4" style={{ color: '#3A4A40' }}>Credentials</span>
          <h2 className="font-heading text-3xl md:text-5xl mb-8" style={{ color: '#2C2C2C' }}>
            Learning and <span className="inline-block whitespace-nowrap" style={{ color: '#CA9698', fontStyle: 'italic' }}>Proof.</span>
          </h2>
          <div className="p-8 rounded" style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 24px rgba(202,150,152,0.06)' }}>
            <p className="font-montserrat text-sm mb-6" style={{ color: '#5E5E5E', lineHeight: '1.8' }}>
              [LEAH TO ADD: Add credential name, issuer, year, and a View Credential link for each credential. Include a downloadable resume and LinkedIn link.]
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Btn label="View My Resume" href="https://media.base44.com/files/public/6a871fb90dda86953672a969/3030ef08a_LPA_FinalResume.docx" variant="secondary" />
              <Btn label="Connect on LinkedIn" href="https://www.linkedin.com/in/leahpandrews" variant="outline" accent="#688288" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}