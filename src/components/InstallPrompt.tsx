import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, X } from 'lucide-react';

/** The ONE install prompt for fidetv.online.
 * Root cause of duplication (Jan 2027): index.html had an inline
 * beforeinstallprompt bar AND this React component, with different
 * dismissal keys, so visitors saw two overlays. The inline script is
 * removed; PushOptIn no longer offers install. Do not add another. */
const KEY = 'fidetv-install-dismissed';
const LEGACY_KEY = 'installPromptDismissed';
const COOLDOWN_MS = 14 * 24 * 60 * 60 * 1000;

function dismissedRecently(): boolean {
  try {
    const t = Number(localStorage.getItem(KEY));
    if (t && Date.now() - t < COOLDOWN_MS) return true;
    if (localStorage.getItem(LEGACY_KEY)) return true;
  } catch { /* ignore */ }
  return false;
}

export default function InstallPrompt() {
  const [deferred, setDeferred] = useState<any>(null);
  const [show, setShow] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)').matches
      || (window.navigator as any).standalone
      || document.referrer.includes('android-app://');
    if (standalone || dismissedRecently()) return;
    if (window.location.pathname.startsWith('/download')) return;

    const ios = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    setIsIOS(ios);
    let timer: number | undefined;
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e);
      timer = window.setTimeout(() => setShow(true), 4000);
    };
    const onInstalled = () => setShow(false);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    if (ios) timer = window.setTimeout(() => setShow(true), 6000);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  const dismiss = () => {
    setShow(false);
    try {
      localStorage.setItem(KEY, String(Date.now()));
      localStorage.removeItem(LEGACY_KEY);
    } catch { /* ignore */ }
  };

  const install = async () => {
    if (!deferred) return;
    deferred.prompt();
    const { outcome } = await deferred.userChoice.catch(() => ({ outcome: 'dismissed' }));
    setDeferred(null);
    if (outcome === 'accepted') setShow(false);
    else dismiss();
  };

  if (!show) return null;
  return (
    <div className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:w-80 z-[9999]" role="dialog" aria-label="Install FideTV app">
      <div className="bg-[#12161D] p-4 rounded-[8px] border border-[#1E242E]">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-[6px] bg-[#171D27] border border-[#1E242E] flex items-center justify-center shrink-0 text-[#3B82F6]">
            <Download className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-[#F5F7FA] font-display font-semibold text-[14px]">Install FideTV</h4>
            <p className="text-[#9AA3AF] text-[12px] leading-snug mt-0.5">
              {isIOS && !deferred
                ? 'Tap Share, then Add to Home Screen.'
                : 'Live TV, scores and news from your home screen.'}
            </p>
          </div>
          <button onClick={dismiss} aria-label="Dismiss install prompt" className="min-h-[36px] min-w-[36px] -mt-1 -mr-1 flex items-center justify-center text-[#9AA3AF] hover:text-[#F5F7FA] rounded-[6px]">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex gap-2 mt-3">
          {deferred && (
            <button onClick={install} className="flex-1 min-h-[44px] bg-[#F5F7FA] text-[#0B0E13] text-[13px] font-semibold rounded-[6px]">Install app</button>
          )}
          <Link to="/download" onClick={dismiss} className="flex-1 min-h-[44px] inline-flex items-center justify-center border border-[#1E242E] text-[#F5F7FA] text-[13px] font-semibold rounded-[6px]">Android APK</Link>
          <button onClick={dismiss} className="min-h-[44px] px-3 text-[#9AA3AF] text-[13px] font-medium rounded-[6px]">Not now</button>
        </div>
      </div>
    </div>
  );
}
