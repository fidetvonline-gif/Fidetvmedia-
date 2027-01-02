import React, { useState, useEffect } from 'react';
import { SEO } from '@/components/SEO';
import { DownloadCloud, Info } from 'lucide-react';
import SaveMediaSection from '@/components/media/SaveMediaSection';import FideSaveDownloadResolver from '@/components/FideSaveDownloadResolver';
import { SectionErrorBoundary } from '@/components/SectionErrorBoundary';

export default function Fidesave() {
  const [prefilledUrlForSave, setPrefilledUrlForSave] = useState('');
  const searchParams = new URLSearchParams(window.location.search);
  const initialUrl = searchParams.get('url');

  useEffect(() => {
    if (initialUrl) {
      setPrefilledUrlForSave(decodeURIComponent(initialUrl));
    }
  }, [initialUrl]);

  return (
    <div className="min-h-screen bg-[#0B0E13] py-12 md:py-[72px] px-4 sm:px-6 lg:px-8">
      <SEO
        title="FideSave, Preview and Save Media"
        description="FideSave by FideTV Media. Paste a TikTok, Instagram, Facebook, X, YouTube or Vimeo link, or a direct media file, and save your own, public domain or licensed content."
        url="/fidesave"
      />
      <div className="max-w-[1200px] mx-auto space-y-12">
        <div className="max-w-2xl space-y-4">
          <span className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#9AA3AF] block">
            Media Utility
          </span>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-[6px] bg-[#12161D] border border-[#1E242E] flex items-center justify-center text-[#3B82F6] shrink-0">
              <DownloadCloud className="w-5 h-5" />
            </div>
            <h1 className="text-[40px] sm:text-[56px] font-display font-bold text-[#F5F7FA] leading-[1.1] tracking-tight">
              FideSave Media
            </h1>
          </div>
          <p className="text-[16px] text-[#9AA3AF] leading-[1.55]">
            Paste a social media link or direct media file, preview it here, and save content you own or are licensed to save.
          </p>
        </div>

        <SectionErrorBoundary sectionName="FideSave Media">
          <FideSaveDownloadResolver /><SaveMediaSection initialUrl={prefilledUrlForSave} />
        </SectionErrorBoundary>

        {/* Access & Features */}
        <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center text-[#3B82F6]">
              <Info className="w-5 h-5" />
            </div>
            <h2 className="text-[20px] font-display font-semibold text-[#F5F7FA]">Access & Features</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 p-5 bg-[#171D27] border border-[#1E242E] rounded-[8px]">
              <h3 className="text-[16px] font-display font-semibold text-[#F5F7FA]">Preview, Play & Save</h3>
              <p className="text-[14px] text-[#9AA3AF] leading-[1.55]">
                TikTok, Instagram, Facebook, X, YouTube and Vimeo links are supported for public posts you own or are licensed to save. Direct MP4, WebM and MP3 files download straight to your device.
              </p>
            </div>
            <div className="space-y-2 p-5 bg-[#171D27] border border-[#1E242E] rounded-[8px]">
              <h3 className="text-[16px] font-display font-semibold text-[#F5F7FA]">Direct Quality Preservation</h3>
              <p className="text-[14px] text-[#9AA3AF] leading-[1.55]">
                Private, login only, DRM and paywalled content cannot be saved. Public posts only, with your rights confirmation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
