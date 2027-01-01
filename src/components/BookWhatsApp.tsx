import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const BOOK_URL = 'https://selar.com/734xi88432';
export const WHATSAPP_INVITE_URL = 'https://wa.me/2348108889805?text=' + encodeURIComponent('Hi FideTV, I want updates. My name is ');

export function BookSection() {
  return (
    <section className="border-b border-[#1E242E] py-12 md:py-[72px]">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-4 sm:px-6 md:grid-cols-[240px_1fr] md:items-center">
        <Link to="/book" aria-label="How to Earn with AI in 2027 book page">
          <img src="/book-cover.jpg" alt="How to Earn with AI in 2027 book cover" width={480} height={640} loading="lazy" className="mx-auto block h-auto w-full max-w-[240px] border border-[#1E242E]" />
        </Link>
        <div>
          <div className="h-[3px] w-10 bg-[#E10600]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-[28px] font-semibold leading-[1.15] text-[#F5F7FA] md:text-[40px]">How to Earn with AI in 2027</h2>
          <p className="mt-3 max-w-[640px] text-base leading-relaxed text-[#9AA3AF]">A practical playbook for students, freelancers and small businesses in Nigeria. AI will not pay you. A skill will.</p>
          <p className="mt-3 text-sm text-[#9AA3AF]">225 pages. No guaranteed income, just clear skills, services, pricing and steps you can start with.</p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] bg-[#E10600] px-5 text-sm font-semibold text-white">Buy on Selar, ₦5,000 <ArrowRight className="h-4 w-4" /></a>
            <Link to="/book" className="text-sm font-semibold text-[#F5F7FA] underline">See what is inside</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhatsAppInvite() {
  return (
    <section className="border-b border-[#1E242E] py-12 md:py-[72px]">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="h-[3px] w-10 bg-[#008751]" aria-hidden="true" />
        <h2 className="mt-4 font-display text-[28px] font-semibold leading-[1.15] text-[#F5F7FA] md:text-[40px]">Get FideTV updates on WhatsApp</h2>
        <p className="mt-3 max-w-[640px] text-base leading-relaxed text-[#9AA3AF]">Message us first on WhatsApp and tell us your name. We reply to people who message us. No spam, and we will not add you without your message.</p>
        <a href={WHATSAPP_INVITE_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-[6px] bg-[#008751] px-5 text-sm font-semibold text-white">Message FideTV on WhatsApp <ArrowRight className="h-4 w-4" /></a>
        <p className="mt-3 text-sm text-[#9AA3AF]">WhatsApp updates number: 08108889805</p>
      </div>
    </section>
  );
}
