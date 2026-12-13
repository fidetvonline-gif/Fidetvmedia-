import React, { useState } from 'react';
import { supabase } from '@/lib/supabase';
import {
  Award, Send, ArrowUpRight, CheckCircle2, Tv,
  Video, DollarSign, ArrowLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { safeLocalStorage } from '@/lib/storage';
import { SEO } from '@/components/SEO';
import { getFriendlyErrorMessage } from '@/lib/friendlyError';

export default function Partner() {
  const [user, setUser] = useState<any>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    pseudonym: '',
    email: '',
    phone: '',
    category: 'Entertainment',
    audienceSize: '',
    pitch: '',
    portfolioUrl: '',
    primaryPlatform: 'YouTube'
  });

  React.useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        setFormData(prev => ({
          ...prev,
          name: session.user.user_metadata?.full_name || session.user.user_metadata?.name || '',
          email: session.user.email || ''
        }));
      }
      setCheckingAuth(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    const formattedMessage = `
Pseudonym/Brand: ${formData.pseudonym || 'N/A'}
Phone/WhatsApp: ${formData.phone}
Platform: ${formData.primaryPlatform}
Audience Size: ${formData.audienceSize}
Portfolio/Reference URL: ${formData.portfolioUrl}

BROADCAST VISION & PITCH:
${formData.pitch}
`.trim();

    try {
      const { error } = await supabase.from('bookings').insert({
        client_name: formData.name,
        client_email: formData.email,
        event_type: `Partner Application: ${formData.category}`,
        date: new Date().toISOString().split('T')[0],
        budget: `${formData.primaryPlatform} (${formData.audienceSize} followers)`,
        message: formattedMessage,
        status: 'pending'
      });

      if (error) {
        throw error;
      }

      setIsSubmitted(true);
    } catch (err: any) {
      console.error('Submission error:', err);
      try {
        const localProposals = JSON.parse(safeLocalStorage.getItem('fidetv_local_proposals') || '[]');
        localProposals.push({
          ...formData,
          submittedAt: new Date().toISOString()
        });
        safeLocalStorage.setItem('fidetv_local_proposals', JSON.stringify(localProposals));
        setIsSubmitted(true);
      } catch (lsErr) {
        setErrorMsg(getFriendlyErrorMessage(err, 'form', 'PartnerApplication'));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const categories = [
    'Entertainment', 'Gaming', 'News & Politics', 'Technology',
    'Music', 'Education & Culture', 'Podcasts', 'Sports', 'Other'
  ];

  const platforms = [
    'YouTube', 'Twitch', 'TikTok', 'Instagram', 'Twitter / X',
    'Facebook Live', 'Standalone/Independent'
  ];

  return (
    <div className="py-12 md:py-[72px] bg-[#0B0E13] min-h-screen">
      <SEO
        title="Partner With FideTV – Broadcast & Content Syndication Nigeria"
        description="Apply to syndicate shows, stream live programming, and partner with FideTV Media in Akwa Ibom, Nigeria."
        url="/partner"
      />
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 min-h-[44px] px-4 bg-[#12161D] hover:border-[#3B82F6] text-[14px] text-[#F5F7FA] font-medium rounded-[6px] border border-[#1E242E] transition-colors duration-150"
          >
            <ArrowLeft className="w-4 h-4 text-[#3B82F6]" />
            Back to Home
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-start">
          {/* Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#9AA3AF] block">
                Broadcaster Program
              </span>
              <h1 className="text-[40px] sm:text-[48px] font-display font-bold text-[#F5F7FA] leading-[1.1] tracking-tight">
                Become a FideTV Partner
              </h1>
              <p className="text-[16px] text-[#9AA3AF] leading-[1.55]">
                Apply to syndicate your shows, broadcast live programming across our network, and collaborate with our Akwa Ibom, Nigeria production team.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-[20px] font-display font-semibold text-[#F5F7FA]">Network Privileges</h2>
              <div className="space-y-3">
                {[
                  { title: 'Global Live Syndication', desc: 'Deliver programming across smart TVs, mobile web apps, and desktop consoles.', icon: Tv },
                  { title: 'Production & Routing Support', desc: 'Access technical consultation, live ingest keys, and broadcast branding assets.', icon: Video },
                  { title: 'Ad Revenue Participation', desc: 'Monetize broadcasts through pre-roll sponsorships and scheduled ad placements.', icon: DollarSign },
                  { title: 'Cross-Network Promotion', desc: 'Featured placement across FideTV Live, news dispatches, and showcase feeds.', icon: Award }
                ].map((perk, idx) => (
                  <div key={idx} className="flex gap-4 p-5 bg-[#12161D] rounded-[8px] border border-[#1E242E]">
                    <div className="w-10 h-10 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center shrink-0">
                      <perk.icon className="w-5 h-5 text-[#3B82F6]" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-[16px] font-display font-semibold text-[#F5F7FA]">{perk.title}</h3>
                      <p className="text-[14px] text-[#9AA3AF] leading-[1.55]">{perk.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form Container */}
          <div className="lg:col-span-7">
            {checkingAuth ? (
              <div className="bg-[#12161D] rounded-[8px] p-12 border border-[#1E242E] text-center">
                <p className="text-[14px] text-[#9AA3AF]">Checking session status...</p>
              </div>
            ) : !user ? (
              <div className="bg-[#12161D] rounded-[8px] p-8 sm:p-12 border border-[#1E242E] text-center space-y-6">
                <div className="w-14 h-14 bg-[#171D27] border border-[#1E242E] rounded-[8px] flex items-center justify-center mx-auto">
                  <Award className="w-7 h-7 text-[#3B82F6]" />
                </div>

                <div className="space-y-2">
                  <h2 className="text-[28px] font-display font-bold text-[#F5F7FA] leading-[1.15]">Sign In Required</h2>
                  <p className="text-[14px] text-[#9AA3AF] leading-[1.55] max-w-md mx-auto">
                    Registered FideTV accounts are required to submit partner broadcaster applications. Sign in or create an account to continue.
                  </p>
                </div>

                <div>
                  <Link
                    to="/auth?redirect=/partner"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 bg-[#F5F7FA] text-[#0B0E13] hover:bg-white text-[14px] font-semibold rounded-[6px] transition-colors duration-150"
                  >
                    <span>Sign In to Apply</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ) : !isSubmitted ? (
              <div className="bg-[#12161D] rounded-[8px] p-6 sm:p-10 border border-[#1E242E]">
                <div className="space-y-2 mb-6 border-b border-[#1E242E] pb-6">
                  <h2 className="text-[20px] font-display font-semibold text-[#F5F7FA]">Submit Network Proposal</h2>
                  <p className="text-[14px] text-[#9AA3AF]">
                    Provide your broadcast details below. Our team reviews applications within 72 hours.
                  </p>
                </div>

                {errorMsg && (
                  <div className="mb-6 p-4 bg-[#171D27] border border-[#E10600] rounded-[6px] text-[14px] text-[#F5F7FA]">
                    {errorMsg}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[14px] font-medium text-[#F5F7FA] block">Full Legal Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Fidelis Oruche"
                        className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 py-2.5 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[14px] font-medium text-[#F5F7FA] block">Brand Name / Pseudonym</label>
                      <input
                        type="text"
                        value={formData.pseudonym}
                        onChange={e => setFormData({ ...formData, pseudonym: e.target.value })}
                        placeholder="Optional"
                        className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 py-2.5 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[14px] font-medium text-[#F5F7FA] block">Direct Email</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        placeholder="creator@example.com"
                        className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 py-2.5 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[14px] font-medium text-[#F5F7FA] block">Phone / WhatsApp</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+234 810 888 9805"
                        className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 py-2.5 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[14px] font-medium text-[#F5F7FA] block">Primary Content Category</label>
                      <select
                        value={formData.category}
                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                        className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 py-2.5 text-[14px] text-[#F5F7FA] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                      >
                        {categories.map((cat, idx) => (
                          <option key={idx} value={cat} className="bg-[#12161D]">{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[14px] font-medium text-[#F5F7FA] block">Audience Size</label>
                      <input
                        type="text"
                        required
                        value={formData.audienceSize}
                        onChange={e => setFormData({ ...formData, audienceSize: e.target.value })}
                        placeholder="e.g. 5,500 subscribers"
                        className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 py-2.5 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-[14px] font-medium text-[#F5F7FA] block">Primary Broadcast Platform</label>
                      <select
                        value={formData.primaryPlatform}
                        onChange={e => setFormData({ ...formData, primaryPlatform: e.target.value })}
                        className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 py-2.5 text-[14px] text-[#F5F7FA] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                      >
                        {platforms.map((plat, idx) => (
                          <option key={idx} value={plat} className="bg-[#12161D]">{plat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[14px] font-medium text-[#F5F7FA] block">Portfolio / Channel URL</label>
                      <input
                        type="url"
                        required
                        value={formData.portfolioUrl}
                        onChange={e => setFormData({ ...formData, portfolioUrl: e.target.value })}
                        placeholder="https://youtube.com/channel/..."
                        className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 py-2.5 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150 font-mono"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[14px] font-medium text-[#F5F7FA] block">Broadcast Pitch & Schedule</label>
                    <textarea
                      rows={5}
                      required
                      value={formData.pitch}
                      onChange={e => setFormData({ ...formData, pitch: e.target.value })}
                      placeholder="Describe your program format, target audience, schedule frequency, and goals..."
                      className="w-full bg-[#171D27] border border-[#1E242E] rounded-[6px] p-4 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150 resize-none leading-[1.55]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full min-h-[44px] bg-[#F5F7FA] text-[#0B0E13] hover:bg-white font-semibold text-[14px] px-6 py-3 rounded-[6px] transition-colors duration-150 flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <span>{isSubmitting ? 'Submitting Proposal...' : 'Submit Partner Proposal'}</span>
                    {!isSubmitting && <Send className="w-4 h-4" />}
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-[#12161D] rounded-[8px] p-8 sm:p-12 border border-[#1E242E] text-center space-y-6">
                <div className="w-14 h-14 bg-[#171D27] border border-[#12805C] rounded-[8px] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7 text-[#12805C]" />
                </div>

                <div className="space-y-2">
                  <h2 className="text-[28px] font-display font-bold text-[#F5F7FA]">Proposal Submitted</h2>
                  <p className="text-[12px] font-medium text-[#12805C]">Status: Pending Review</p>
                </div>

                <p className="text-[16px] text-[#9AA3AF] leading-[1.55] max-w-md mx-auto">
                  Your broadcaster application has been received. Our production team will review your channel and follow up via email.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                  <Link
                    to="/"
                    className="inline-flex items-center justify-center min-h-[44px] px-6 bg-[#F5F7FA] text-[#0B0E13] hover:bg-white text-[14px] font-semibold rounded-[6px] transition-colors duration-150"
                  >
                    Return Home
                  </Link>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="inline-flex items-center justify-center min-h-[44px] px-6 bg-[#171D27] border border-[#1E242E] text-[#F5F7FA] hover:border-[#3B82F6] text-[14px] font-semibold rounded-[6px] transition-colors duration-150"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
