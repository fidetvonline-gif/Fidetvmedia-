import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { supabase } from '@/lib/supabase';
import { Calendar, Banknote, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import { SEO } from '@/components/SEO';
import { getFriendlyErrorMessage } from '@/lib/friendlyError';

const bookingSchema = z.object({
  client_name: z.string().min(2, 'Name is required'),
  client_email: z.string().email('Invalid email address'),
  event_type: z.string().min(1, 'Please select an event type'),
  date: z.string().min(1, 'Please select a date'),
  budget: z.string().optional(),
  message: z.string().min(10, 'Please tell us more about your event'),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export default function Booking() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingFormData) => {
    setLoading(true);
    setError(null);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const { error } = await supabase.from('bookings').insert({
        ...data,
        user_id: session?.user?.id || null,
        status: 'pending',
      });
      if (error) throw error;
      setSuccess(true);
      reset();
    } catch (err: any) {
      setError(getFriendlyErrorMessage(err, 'form', 'Booking'));
    } finally {
      setLoading(false);
    }
  };

  const eventTypes = [
    'Wedding / Private Event',
    'Corporate Conference',
    'Live Concert / Music',
    'Commercial / Brand Shoot',
    'Interview / Media Content',
    'Other'
  ];

  return (
    <div className="py-12 md:py-[72px] max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
      <SEO
        title="Book Video Production & Live Streaming in Akwa Ibom, Nigeria"
        description="Schedule multi-camera video production, commercial shoots, or live event streaming coverage in Uyo, Akwa Ibom and across Nigeria with FideTV Media."
        url="/booking"
        schemaType="services"
      />
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
        {/* Info Column */}
        <div className="lg:w-[38%] space-y-8">
          <div className="space-y-4">
            <span className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#9AA3AF] block">
              Production Booking
            </span>
            <h1 className="text-[40px] sm:text-[48px] font-display font-bold text-[#F5F7FA] leading-[1.1] tracking-tight">
              Book your coverage
            </h1>
            <p className="text-[16px] text-[#9AA3AF] leading-[1.55]">
              Tell us about your upcoming project or event. Our production team in Uyo, Akwa Ibom, Nigeria will review your brief and respond within 24 hours with a proposal.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4 p-5 bg-[#12161D] border border-[#1E242E] rounded-[8px]">
              <div className="w-10 h-10 bg-[#171D27] border border-[#1E242E] rounded-[6px] flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 text-[#3B82F6]" />
              </div>
              <div>
                <h2 className="text-[16px] font-display font-semibold text-[#F5F7FA] mb-1">Flexible Scheduling</h2>
                <p className="text-[14px] text-[#9AA3AF] leading-[1.55]">Available for Akwa Ibom, regional, and travel assignments.</p>
              </div>
            </div>
            <div className="flex gap-4 p-5 bg-[#12161D] border border-[#1E242E] rounded-[8px]">
              <div className="w-10 h-10 bg-[#171D27] border border-[#1E242E] rounded-[6px] flex items-center justify-center flex-shrink-0">
                <Banknote className="w-5 h-5 text-[#3B82F6]" />
              </div>
              <div>
                <h2 className="text-[16px] font-display font-semibold text-[#F5F7FA] mb-1">Transparent Pricing</h2>
                <p className="text-[14px] text-[#9AA3AF] leading-[1.55]">Packages scoped to your timeline, crew size, and deliverables.</p>
              </div>
            </div>
            <div className="flex gap-4 p-5 bg-[#12161D] border border-[#1E242E] rounded-[8px]">
              <div className="w-10 h-10 bg-[#171D27] border border-[#1E242E] rounded-[6px] flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-5 h-5 text-[#008751]" />
              </div>
              <div>
                <h2 className="text-[16px] font-display font-semibold text-[#F5F7FA] mb-1">Broadcast Standards</h2>
                <p className="text-[14px] text-[#9AA3AF] leading-[1.55]">Multi-camera capture, clean audio routing, and reliable encoding.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="flex-1">
          <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] p-6 sm:p-10">
            {success ? (
              <div className="text-center space-y-6 py-10">
                <div className="w-16 h-16 bg-[#171D27] border border-[#12805C] rounded-[8px] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-[#12805C]" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-[28px] font-display font-bold text-[#F5F7FA] leading-[1.15]">Booking Received</h2>
                  <p className="text-[16px] text-[#9AA3AF] max-w-md mx-auto leading-[1.55]">
                    Thank you for reaching out to FideTV. We have logged your request and will reply shortly with next steps.
                  </p>
                </div>
                <button
                  onClick={() => setSuccess(false)}
                  className="inline-flex items-center justify-center min-h-[44px] px-6 bg-[#F5F7FA] text-[#0B0E13] hover:bg-white font-semibold text-[14px] rounded-[6px] transition-colors duration-150"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {error && (
                  <div className="bg-[#171D27] border border-[#E10600] rounded-[8px] p-4 flex items-center gap-3 text-[#F5F7FA] text-[14px]">
                    <AlertCircle className="w-5 h-5 text-[#E10600] flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[14px] font-medium text-[#F5F7FA] block">Full Name</label>
                    <input
                      {...register('client_name')}
                      placeholder="Jane Doe"
                      className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 py-2.5 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                    />
                    {errors.client_name && <p className="text-[#E10600] text-[12px]">{errors.client_name.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[14px] font-medium text-[#F5F7FA] block">Email Address</label>
                    <input
                      {...register('client_email')}
                      placeholder="jane@example.com"
                      className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 py-2.5 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                    />
                    {errors.client_email && <p className="text-[#E10600] text-[12px]">{errors.client_email.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[14px] font-medium text-[#F5F7FA] block">Event Type</label>
                    <select
                      {...register('event_type')}
                      className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 py-2.5 text-[14px] text-[#F5F7FA] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                    >
                      <option value="">Select an option</option>
                      {eventTypes.map(t => <option key={t} value={t} className="bg-[#12161D]">{t}</option>)}
                    </select>
                    {errors.event_type && <p className="text-[#E10600] text-[12px]">{errors.event_type.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[14px] font-medium text-[#F5F7FA] block">Event Date</label>
                    <input
                      type="date"
                      {...register('date')}
                      className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 py-2.5 text-[14px] text-[#F5F7FA] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                    />
                    {errors.date && <p className="text-[#E10600] text-[12px]">{errors.date.message}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[14px] font-medium text-[#F5F7FA] block">Estimated Budget (Optional)</label>
                  <input
                    {...register('budget')}
                    placeholder="e.g. NGN 500,000 - NGN 2,000,000"
                    className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] px-4 py-2.5 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[14px] font-medium text-[#F5F7FA] block">Project Details</label>
                  <textarea
                    {...register('message')}
                    placeholder="Describe your event, venue, schedule, and specific production needs..."
                    className="w-full bg-[#171D27] border border-[#1E242E] rounded-[6px] p-4 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150 min-h-[140px] resize-none"
                  />
                  {errors.message && <p className="text-[#E10600] text-[12px]">{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full min-h-[44px] bg-[#F5F7FA] text-[#0B0E13] hover:bg-white font-semibold text-[14px] px-6 py-3 rounded-[6px] transition-colors duration-150 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  <span>{loading ? 'Submitting...' : 'Confirm Request'}</span>
                  {!loading && <ArrowRight className="w-4 h-4" />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
