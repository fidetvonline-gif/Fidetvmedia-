import React, { useState } from 'react';
import { ChevronDown, Zap, Award, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FAQItem {
  question: string;
  answer: string;
  category: 'services' | 'partnerships';
}

const FAQ_ITEMS: FAQItem[] = [
  {
    category: 'services',
    question: 'What kinds of web and application development do you deliver?',
    answer: 'We build custom web platforms, APIs, and cross-platform mobile applications engineered for responsive playback, database reliability, and scalable cloud hosting.'
  },
  {
    category: 'services',
    question: 'What is the typical project timeline from brief to launch?',
    answer: 'Standard websites and brand platforms typically launch within 4 to 8 weeks, while full broadcast or platform builds run 8 to 12 weeks. Live event and video production workflows deploy within 2 to 4 weeks.'
  },
  {
    category: 'services',
    question: 'Do you provide ongoing post-launch technical support?',
    answer: 'Yes. Every digital deployment includes 30 days of direct post-launch support, with optional ongoing retainers for monitoring, security updates, and content operations.'
  },
  {
    category: 'partnerships',
    question: 'How does the FideTV partnership program work for broadcasters?',
    answer: 'Approved partners can syndicate live feeds across FideTV channels, feature programming on our network, and collaborate with our Akwa Ibom, Nigeria production crew.'
  },
  {
    category: 'partnerships',
    question: 'What are the criteria for becoming an approved FideTV partner?',
    answer: 'We partner with broadcasters, creators, and organizations with consistent production schedules and clear editorial focus. Applications are reviewed by our programming team.'
  },
  {
    category: 'partnerships',
    question: 'How does sponsorship and advertising integration work?',
    answer: 'Campaign options include display units, sponsored live broadcasts, and cross-channel placements managed transparently through our advertising team.'
  }
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'services' | 'partnerships'>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filteredItems = FAQ_ITEMS.filter(
    item => activeCategory === 'all' || item.category === activeCategory
  );

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq-section" className="py-12 md:py-[72px] border-t border-[#1E242E]">
      <div className="space-y-10 max-w-[1200px] mx-auto">
        <div className="max-w-2xl space-y-3">
          <span className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#9AA3AF] block">
            Knowledge Base
          </span>
          <h2 className="text-[28px] sm:text-[40px] font-display font-bold text-[#F5F7FA] leading-[1.15] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-[16px] text-[#9AA3AF] leading-[1.55]">
            Answers covering our production services, digital engineering workflows, and broadcaster partnerships.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-3">
          {[
            { id: 'all', name: 'All Questions', icon: MessageSquare },
            { id: 'services', name: 'Services & Engineering', icon: Zap },
            { id: 'partnerships', name: 'Partnerships', icon: Award }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveCategory(tab.id as any);
                  setOpenIndex(null);
                }}
                className={cn(
                  "min-h-[44px] px-4 rounded-[6px] text-[14px] font-semibold transition-colors duration-150 flex items-center gap-2 border cursor-pointer",
                  isActive
                    ? "bg-[#F5F7FA] border-[#F5F7FA] text-[#0B0E13]"
                    : "bg-[#12161D] border-[#1E242E] text-[#9AA3AF] hover:text-[#F5F7FA] hover:border-[#3B82F6]"
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Accordion Grid */}
        <div className="space-y-3 max-w-4xl">
          {filteredItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className={cn(
                  "bg-[#12161D] rounded-[8px] border transition-colors duration-150",
                  isOpen ? "border-[#3B82F6]" : "border-[#1E242E] hover:border-[#3B82F6]"
                )}
              >
                <button
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-6 py-4 min-h-[56px] flex justify-between items-center gap-4 cursor-pointer"
                >
                  <span className="text-[16px] font-display font-semibold text-[#F5F7FA] leading-[1.35]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 text-[#9AA3AF] shrink-0 transition-transform duration-150",
                      isOpen && "rotate-180 text-[#3B82F6]"
                    )}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-2 border-t border-[#1E242E] space-y-2">
                    <p className="text-[14px] sm:text-[16px] text-[#9AA3AF] leading-[1.55]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
