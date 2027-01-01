import { Helmet } from 'react-helmet-async';
import { SEO } from '@/components/SEO';
import { BOOK_URL, WhatsAppInvite } from '@/components/BookWhatsApp';

const learn = [
  'Pick one AI skill people in Nigeria will pay for, instead of chasing every new tool.',
  'Package simple services for students, freelancers and small businesses, with clear pricing.',
  'Find first clients with honest outreach, samples and follow up.',
  'Deliver work well, keep records, and grow without promising guaranteed income.',
];

export default function Book() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: 'How to Earn with AI in 2027',
    author: { '@type': 'Person', name: 'Fidelis Emmanuel Sibe' },
    numberOfPages: 225,
    inLanguage: 'en',
    offers: { '@type': 'Offer', price: 5000, priceCurrency: 'NGN', url: BOOK_URL, availability: 'https://schema.org/InStock' },
  };
  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA]">
      <SEO title="How to Earn with AI in 2027, Book by Fidelis Emmanuel Sibe" description="A practical 225 page playbook for students, freelancers and small businesses in Nigeria. AI will not pay you. A skill will. Buy on Selar for ₦5,000." url="/book" image="https://fidetv.online/book-cover.jpg" />
      <Helmet><script type="application/ld+json">{JSON.stringify(schema)}</script></Helmet>
      <section className="border-b border-[#1E242E] py-12 md:py-[72px]">
        <div className="mx-auto grid max-w-[1100px] gap-10 px-4 sm:px-6 md:grid-cols-[300px_1fr] md:items-start">
          <img src="/book-cover.jpg" alt="How to Earn with AI in 2027 book cover" width={600} height={800} className="mx-auto block h-auto w-full max-w-[300px] border border-[#1E242E]" />
          <div>
            <div className="h-[3px] w-10 bg-[#E10600]" aria-hidden="true" />
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.1] md:text-5xl">How to Earn with AI in 2027</h1>
            <p className="mt-3 text-lg text-[#9AA3AF]">A Practical Playbook for Students, Freelancers and Small Businesses in Nigeria.</p>
            <p className="mt-5 leading-relaxed text-[#C9D1DB]">AI will not pay you. A skill will. This book shows how to turn AI tools into real services people need, price your work, find clients, and deliver with confidence.</p>
            <p className="mt-4 text-sm text-[#9AA3AF]">By Fidelis Emmanuel Sibe. 225 pages. Honest guidance, no guaranteed income.</p>
            <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-[48px] items-center rounded-[6px] bg-[#E10600] px-6 font-semibold text-white">Buy on Selar, ₦5,000</a>
            <h2 className="mt-10 font-display text-2xl font-bold">What you will learn</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-[#C9D1DB]">
              {learn.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <h2 className="mt-10 font-display text-2xl font-bold">Who it is for</h2>
            <p className="mt-3 leading-relaxed text-[#C9D1DB]">Students who want a useful skill, freelancers who want better offers, and small business owners who want AI to save time and bring customers.</p>
          </div>
        </div>
      </section>
      <WhatsAppInvite />
    </div>
  );
}
