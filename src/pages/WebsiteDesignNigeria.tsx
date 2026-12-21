import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEO } from '@/components/SEO';

const included = [
  'Responsive business, school, church and media websites',
  'Custom web applications and customer portals',
  'Fast pages designed for Nigerian mobile networks',
  'Search-ready page titles, descriptions and sitemap setup',
  'Contact, booking and enquiry forms that reach your team',
  'Training and handover so you can update your content',
];

const steps = [
  ['1. Tell us the goal', 'Share what the website must do: sell, book, teach, publish or serve customers.'],
  ['2. Agree the scope', 'Pages, features, content and timeline are written down before building starts.'],
  ['3. Build and review', 'You review a working preview and give feedback before launch.'],
  ['4. Launch and support', 'We connect your domain, check the live pages and hand over with guidance.'],
];

const faqs = [
  ['Where can I build a website in Nigeria?', 'FideTV Media designs and builds websites for businesses and organisations in Akwa Ibom and across Nigeria. Start from the contact or booking page and describe the site you need.'],
  ['Can you redesign my existing website?', 'Yes. We can review your current site, keep what works, and rebuild the pages, speed and structure that are holding it back.'],
  ['Will my website work on phones?', 'Yes. Every site is designed mobile-first and tested at phone, tablet and desktop sizes.'],
  ['Can you help people find my website on Google?', 'We set up clear page titles, descriptions, a sitemap and structured data, and structure content around what your customers search for. No honest agency can guarantee a specific Google position.'],
];

export default function WebsiteDesignNigeria() {
  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-16">
      <SEO
        title="Website Design & Development in Nigeria"
        description="Build a fast, mobile-friendly website in Nigeria with FideTV Media — business websites, web apps and redesigns from Akwa Ibom, serving clients nationwide."
        url="/website-design-nigeria"
        schemaType="services"
      />
      <section className="py-12 md:py-[72px] border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-5">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#9AA3AF]">FideTV Media · Web Design Nigeria</p>
          <h1 className="text-[40px] md:text-[56px] font-display font-bold leading-[1.15] max-w-3xl">Website design and development in Nigeria.</h1>
          <p className="text-base text-[#9AA3AF] max-w-2xl leading-[1.55]">
            Looking for where to build a website for your business, school, church or media brand?
            FideTV Media builds fast, mobile-friendly websites and web applications from Akwa Ibom for
            clients across Nigeria — designed around your customers, not just how it looks.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link to="/booking" className="min-h-[44px] px-6 inline-flex items-center gap-2 bg-[#F5F7FA] text-[#0B0E13] text-sm font-semibold rounded-[6px]">Start a website project <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/services" className="min-h-[44px] px-6 inline-flex items-center gap-2 border border-[#1E242E] text-sm font-semibold rounded-[6px]">See all services</Link>
          </div>
        </div>
      </section>
      <section className="py-12 border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-[28px] font-display font-semibold mb-4">What your website can include</h2>
            <ul className="space-y-3">
              {included.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-[#9AA3AF]"><CheckCircle2 className="w-4 h-4 text-[#12805C] shrink-0 mt-0.5" />{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[28px] font-display font-semibold mb-4">How it works</h2>
            <div className="space-y-4">
              {steps.map(([title, body]) => (
                <div key={title}><h3 className="font-semibold">{title}</h3><p className="text-sm text-[#9AA3AF] leading-[1.55]">{body}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="text-[28px] font-display font-semibold">Questions about building a website</h2>
          {faqs.map(([q, a]) => (
            <div key={q} className="border-t border-[#1E242E] pt-4"><h3 className="font-semibold">{q}</h3><p className="text-sm text-[#9AA3AF] leading-[1.55] mt-1 max-w-3xl">{a}</p></div>
          ))}
          <p className="text-sm text-[#9AA3AF]">Also see <Link className="text-[#3B82F6]" to="/live">watch live TV online</Link>, <Link className="text-[#3B82F6]" to="/news">Nigerian news</Link> and <Link className="text-[#3B82F6]" to="/contact">contact FideTV Media</Link>.</p>
        </div>
      </section>
    </div>
  );
}
