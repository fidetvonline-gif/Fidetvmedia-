import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SEO } from '@/components/SEO';

const categories = [
  'Nigerian and international news channels',
  'Nollywood and African movie channels',
  'Sports, music and entertainment channels',
  'Gospel and faith channels',
  'Kids, documentary and education channels',
];

const faqs = [
  ['Where can I watch live TV online in Nigeria?', 'Open FideTV Live, choose a category or search for a channel, and press play in your browser. You can also download the FideTV Android app from the download page.'],
  ['Can I watch Nollywood movies on FideTV?', 'FideTV Live includes Nollywood and African movie channels in its live channel directory. What is showing depends on each channel\u2019s live schedule.'],
  ['Do I need to install anything to watch?', 'No. Live TV plays in your browser on phone or computer. The Android app is optional if you prefer watching from an app.'],
  ['Why is a channel not playing?', 'Live streams can go offline or be restricted in some regions. Try another channel, check your connection, and come back later — availability changes as broadcasters update their streams.'],
];

export default function WatchLiveTvNigeria() {
  return (
    <div className="bg-[#0B0E13] text-[#F5F7FA] pb-16">
      <SEO
        title="Watch Live TV Online in Nigeria — News, Nollywood & Sports"
        description="Watch live TV online in Nigeria on FideTV: Nigerian news, Nollywood movie channels, sports, gospel and music channels playing in your browser."
        url="/watch-live-tv-nigeria"
        schemaType="live"
      />
      <section className="py-12 md:py-[72px] border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-5">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[#9AA3AF]">FideTV Live · Watch TV Online Nigeria</p>
          <h1 className="text-[40px] md:text-[56px] font-display font-bold leading-[1.15] max-w-3xl">Watch live TV online in Nigeria.</h1>
          <p className="text-base text-[#9AA3AF] max-w-2xl leading-[1.55]">
            Looking for a place to watch live TV or a movie channel online? FideTV Live brings Nigerian
            and international channels together in one directory — news, Nollywood movies, sports,
            gospel and music — playable in your browser.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link to="/live" className="min-h-[44px] px-6 inline-flex items-center gap-2 bg-[#E10600] text-[#F5F7FA] text-sm font-semibold rounded-[6px]">Watch live now <ArrowRight className="w-4 h-4" /></Link>
            <Link to="/download" className="min-h-[44px] px-6 inline-flex items-center gap-2 border border-[#1E242E] text-sm font-semibold rounded-[6px]">Download the app</Link>
          </div>
        </div>
      </section>
      <section className="py-12 border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h2 className="text-[28px] font-display font-semibold mb-4">What you can watch</h2>
          <ul className="grid sm:grid-cols-2 gap-3">
            {categories.map((item) => (
              <li key={item} className="flex gap-2 text-sm text-[#9AA3AF]"><CheckCircle2 className="w-4 h-4 text-[#12805C] shrink-0 mt-0.5" />{item}</li>
            ))}
          </ul>
          <p className="text-sm text-[#9AA3AF] mt-6 max-w-3xl leading-[1.55]">
            Channel availability can change when broadcasters move or restrict their streams. If one
            channel is offline, browse the same category on <Link className="text-[#3B82F6]" to="/live">FideTV Live</Link> for
            another option, or read the latest <Link className="text-[#3B82F6]" to="/news">Nigerian news</Link> while you decide.
          </p>
        </div>
      </section>
      <section className="py-12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="text-[28px] font-display font-semibold">Questions about watching live TV</h2>
          {faqs.map(([q, a]) => (
            <div key={q} className="border-t border-[#1E242E] pt-4"><h3 className="font-semibold">{q}</h3><p className="text-sm text-[#9AA3AF] leading-[1.55] mt-1 max-w-3xl">{a}</p></div>
          ))}
          <p className="text-sm text-[#9AA3AF]">Need a website or live streaming for your own event? See <Link className="text-[#3B82F6]" to="/website-design-nigeria">website design in Nigeria</Link> and <Link className="text-[#3B82F6]" to="/services">FideTV services</Link>.</p>
        </div>
      </section>
    </div>
  );
}
