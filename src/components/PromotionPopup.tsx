import React, { useState, useEffect } from 'react';
import { X, Megaphone } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { safeLocalStorage } from '@/lib/storage';
import { Link } from 'react-router-dom';

export default function PromotionPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [promoImageUrl, setPromoImageUrl] = useState<string>('');
  const [isEnabled, setIsEnabled] = useState(false);

  useEffect(() => {
    const fetchPromoSettings = async () => {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .in('key', ['advertise_promo_image_url', 'enable_popup_ad']);

      if (!error && data) {
        const settings = data.reduce((acc: any, curr: any) => {
          acc[curr.key] = curr.value;
          return acc;
        }, {});

        if (settings.enable_popup_ad === 'true' && settings.popup_promo_image_url) {
          setIsEnabled(settings.enable_popup_ad === 'true');
          setPromoImageUrl(settings.popup_promo_image_url);

          const lastDismissed = safeLocalStorage.getItem('fidetv_promo_last_dismissed');
          const now = Date.now();
          const oneDay = 24 * 60 * 60 * 1000;

          if (!lastDismissed || (now - parseInt(lastDismissed)) > oneDay) {
            const timer = setTimeout(() => setIsOpen(true), 3000);
            return () => clearTimeout(timer);
          }
        }
      }
    };

    fetchPromoSettings();
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    safeLocalStorage.setItem('fidetv_promo_last_dismissed', Date.now().toString());
  };

  if (!isEnabled || !isOpen) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6">
      <div
        className="absolute inset-0 bg-[#0B0E13]/85"
        onClick={handleClose}
      />

      <div className="relative w-full max-w-lg bg-[#12161D] border border-[#1E242E] rounded-[8px] overflow-hidden shadow-2xl">
        <div className="absolute top-4 left-4 z-20">
          <span className="bg-[#0B0E13]/90 border border-[#1E242E] px-2.5 py-1 rounded-[6px] text-[12px] font-medium text-[#F5F7FA]">
            Sponsored
          </span>
        </div>

        <button
          onClick={handleClose}
          aria-label="Close promotion"
          className="absolute top-4 right-4 z-20 min-h-[44px] min-w-[44px] bg-[#0B0E13]/90 hover:bg-[#171D27] rounded-[6px] text-[#F5F7FA] border border-[#1E242E] flex items-center justify-center transition-colors duration-150"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex flex-col">
          <div className="aspect-[4/5] relative overflow-hidden bg-[#0B0E13]">
            <img
              src={promoImageUrl}
              alt="Promotional Offer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
          </div>

          <div className="p-6 space-y-4 bg-[#12161D]">
            <div className="flex gap-3">
              <Link
                to="/advertise"
                onClick={handleClose}
                className="flex-1 min-h-[44px] px-5 bg-[#F5F7FA] text-[#0B0E13] hover:bg-white text-[14px] font-semibold rounded-[6px] flex items-center justify-center gap-2 transition-colors duration-150"
              >
                <Megaphone className="w-4 h-4" />
                Learn More
              </Link>
              <button
                onClick={handleClose}
                className="min-h-[44px] px-5 bg-[#171D27] text-[#F5F7FA] hover:border-[#3B82F6] rounded-[6px] border border-[#1E242E] text-[14px] font-medium transition-colors duration-150"
              >
                Close
              </button>
            </div>
            <p className="text-center text-[12px] text-[#9AA3AF]">
              FideTV Media Network · Akwa Ibom, Nigeria
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
