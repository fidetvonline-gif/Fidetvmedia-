import React, { useState, useEffect } from 'react';
import { X, Play, Tv, ArrowRight } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { safeLocalStorage } from '@/lib/storage';
import { useNavigate } from 'react-router-dom';

export default function FeaturedChannelPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [channel, setChannel] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLatestChannel = async () => {
      try {
        const { data, error } = await supabase
          .from('tv_channels')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false })
          .limit(1)
          .single();

        if (!error && data) {
          setChannel(data);

          const seenKey = `fidetv_featured_seen_${data.id}`;
          const hasSeen = safeLocalStorage.getItem(seenKey);

          if (!hasSeen) {
            const timer = setTimeout(() => setIsOpen(true), 1500);
            return () => clearTimeout(timer);
          }
        }
      } catch (err) {
        console.error('Error fetching featured channel for popup:', err);
      }
    };

    fetchLatestChannel();
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    if (channel) {
      safeLocalStorage.setItem(`fidetv_featured_seen_${channel.id}`, 'true');
    }
  };

  const handleWatch = () => {
    if (channel) {
      handleClose();
      navigate(`/live?channel=${channel.id}`);
    }
  };

  if (!channel || !isOpen) return null;

  return (
    <div className="fixed inset-0 z-[10001] flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-[#0B0E13]/85"
        onClick={handleClose}
      />

      <div className="relative w-full max-w-lg bg-[#12161D] border border-[#1E242E] rounded-[8px] overflow-hidden shadow-2xl">
        <div className="absolute top-4 left-4 z-20">
          <span className="inline-flex items-center gap-1.5 bg-[#E10600] px-3 py-1 rounded-full text-[12px] font-semibold text-[#F5F7FA]">
            LIVE
          </span>
        </div>

        <button
          onClick={handleClose}
          aria-label="Close channel spotlight"
          className="absolute top-4 right-4 z-20 min-h-[44px] min-w-[44px] bg-[#0B0E13]/90 hover:bg-[#171D27] rounded-[6px] text-[#F5F7FA] border border-[#1E242E] flex items-center justify-center transition-colors duration-150"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-col">
          <div className="aspect-video relative overflow-hidden bg-[#0B0E13]">
            {channel.thumbnail ? (
              <img
                src={channel.thumbnail}
                alt={channel.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-[#171D27] text-[#9AA3AF]">
                <Tv className="w-10 h-10" />
                <span className="text-[12px]">Live Stream Ready</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
          </div>

          <div className="p-6 space-y-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[12px] text-[#9AA3AF]">
                <Tv className="w-4 h-4 text-[#3B82F6]" />
                <span>Featured Live Channel</span>
              </div>
              <h2 className="text-[24px] font-display font-bold text-[#F5F7FA] leading-[1.15]">
                {channel.name}
              </h2>
              <p className="text-[14px] text-[#9AA3AF] leading-[1.55] line-clamp-3">
                {channel.description || `Watch ${channel.name} streaming live on FideTV.`}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleWatch}
                className="flex-1 min-h-[44px] px-5 bg-[#E10600] hover:bg-[#c50500] text-[#F5F7FA] text-[14px] font-semibold rounded-[6px] flex items-center justify-center gap-2 transition-colors duration-150"
              >
                <Play className="w-4 h-4 fill-current" />
                Watch Live
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={handleClose}
                className="min-h-[44px] px-6 bg-[#171D27] text-[#F5F7FA] hover:border-[#3B82F6] rounded-[6px] border border-[#1E242E] transition-colors duration-150 text-[14px] font-medium"
              >
                Maybe Later
              </button>
            </div>

            <div className="flex items-center justify-center gap-3 text-[#9AA3AF] text-[12px] pt-3 border-t border-[#1E242E]">
              <span>Instant Playback</span>
              <span>·</span>
              <span>Free to Watch</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
