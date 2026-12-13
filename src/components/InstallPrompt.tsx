import React, { useState, useEffect, useRef } from 'react';
import { Download, X } from 'lucide-react';
import { safeLocalStorage } from '@/lib/storage';

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isTutorialOpen, setIsTutorialOpen] = useState(false);
  const [isSafari, setIsSafari] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isTutorialOpen && videoRef.current) {
      videoRef.current.play().catch(err => {
        console.warn("Modal video autoplay failed:", err);
      });
    }
  }, [isTutorialOpen]);

  useEffect(() => {
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isSafariBrowser = /safari/.test(userAgent) && !/chrome|crios|crmo|edge|opr|opios|fb_iab|instagram/.test(userAgent);
    setIsSafari(isSafariBrowser);

    const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIOSDevice);

    const isDesktopDevice = !/android|iphone|ipad|ipod/.test(userAgent);
    setIsDesktop(isDesktopDevice);

    const isStandaloneMode = window.matchMedia('(display-mode: standalone)').matches
      || (window.navigator as any).standalone
      || document.referrer.includes('android-app://');

    if (isStandaloneMode) return;

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      if (!safeLocalStorage.getItem('installPromptDismissed')) {
        setTimeout(() => setShowPrompt(true), 500);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    if (isIOSDevice && !safeLocalStorage.getItem('installPromptDismissed')) {
      setTimeout(() => {
        setShowPrompt(true);
      }, 500);
    } else if (!isIOSDevice && !safeLocalStorage.getItem('installPromptDismissed')) {
      setTimeout(() => {
        if (!isStandaloneMode) {
          setShowPrompt(true);
        }
      }, 1000);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowPrompt(false);
      }
      setDeferredPrompt(null);
    } else {
      setIsTutorialOpen(true);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    safeLocalStorage.setItem('installPromptDismissed', 'true');
  };

  return (
    <>
      {showPrompt && (
        <div className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:w-80 z-[9999]">
          <div
            className="bg-[#12161D] p-4 rounded-[8px] border border-[#1E242E] hover:border-[#3B82F6] shadow-2xl flex items-center gap-3 relative cursor-pointer transition-colors duration-150"
            onClick={handleInstall}
          >
            <div className="w-11 h-11 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center flex-shrink-0 text-[#3B82F6]">
              <Download className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0 pr-6">
              <h4 className="text-[#F5F7FA] font-display font-semibold text-[14px] leading-tight">
                Install FideTV App
              </h4>
              <p className="text-[#9AA3AF] text-[12px] leading-snug line-clamp-2 mt-0.5">
                Watch live TV and news from your home screen.
              </p>
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); handleDismiss(); }}
              aria-label="Dismiss install banner"
              className="absolute top-2 right-2 p-1.5 text-[#9AA3AF] hover:text-[#F5F7FA] rounded-[6px] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Guided Tutorial Modal */}
      {isTutorialOpen && (
        <div className="fixed inset-0 z-[10001] flex items-center justify-center px-4 py-6 overflow-y-auto">
          <div
            onClick={() => setIsTutorialOpen(false)}
            className="fixed inset-0 bg-[#0B0E13]/85"
          />

          <div className="relative w-full max-w-xl bg-[#12161D] border border-[#1E242E] rounded-[8px] p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex justify-between items-start gap-4">
              <div className="space-y-1">
                <span className="text-[12px] font-medium text-[#3B82F6]">Guided Setup</span>
                <h3 className="text-[24px] font-display font-bold text-[#F5F7FA]">How to Install FideTV</h3>
                <p className="text-[#9AA3AF] text-[14px]">Follow these steps to add FideTV to your home screen.</p>
              </div>
              <button
                onClick={() => setIsTutorialOpen(false)}
                aria-label="Close setup modal"
                className="min-h-[44px] min-w-[44px] hover:bg-[#171D27] rounded-[6px] flex items-center justify-center text-[#9AA3AF] hover:text-[#F5F7FA] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-[8px] overflow-hidden border border-[#1E242E] bg-[#0B0E13] aspect-video relative">
              <video
                ref={videoRef}
                src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                crossOrigin="anonymous"
                className="w-full h-full object-cover"
              >
                Your browser does not support the video tag.
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4">
                <h4 className="text-[#F5F7FA] font-semibold text-[14px]">PWA Installation Demo</h4>
              </div>
            </div>

            {isSafari || isIOS ? (
              <div className="space-y-3 text-[14px] text-[#9AA3AF]">
                <div className="p-4 bg-[#171D27] border border-[#1E242E] rounded-[8px]">
                  <p className="text-[#F5F7FA] font-semibold mb-1">1. Tap the Share Button</p>
                  <p>Open the Share bar at the bottom of Safari.</p>
                </div>
                <div className="p-4 bg-[#171D27] border border-[#1E242E] rounded-[8px]">
                  <p className="text-[#F5F7FA] font-semibold mb-1">2. Select "Add to Home Screen"</p>
                  <p>Scroll down in the sheet and tap Add to Home Screen.</p>
                </div>
              </div>
            ) : isDesktop ? (
              <div className="space-y-3 text-[14px] text-[#9AA3AF]">
                <div className="p-4 bg-[#171D27] border border-[#1E242E] rounded-[8px]">
                  <p className="text-[#F5F7FA] font-semibold mb-1">1. Locate the Install Icon</p>
                  <p>Look for the install icon in the right side of your browser address bar.</p>
                </div>
                <div className="p-4 bg-[#171D27] border border-[#1E242E] rounded-[8px]">
                  <p className="text-[#F5F7FA] font-semibold mb-1">2. Click "Install"</p>
                  <p>Confirm Install to add FideTV to your desktop.</p>
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-[14px] text-[#9AA3AF]">
                <div className="p-4 bg-[#171D27] border border-[#1E242E] rounded-[8px]">
                  <p className="text-[#F5F7FA] font-semibold mb-1">1. Open Browser Menu</p>
                  <p>Tap the three-dot menu in Chrome.</p>
                </div>
                <div className="p-4 bg-[#171D27] border border-[#1E242E] rounded-[8px]">
                  <p className="text-[#F5F7FA] font-semibold mb-1">2. Tap "Install App"</p>
                  <p>Select Install App or Add to Home Screen.</p>
                </div>
              </div>
            )}

            <button
              onClick={() => setIsTutorialOpen(false)}
              className="w-full min-h-[44px] bg-[#F5F7FA] text-[#0B0E13] font-semibold text-[14px] rounded-[6px] hover:bg-white transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}
