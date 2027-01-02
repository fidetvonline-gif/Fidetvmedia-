import React, { useEffect, useState } from 'react';
import { CheckCircle2, Download, Smartphone } from 'lucide-react';
import { SEO } from '@/components/SEO';

// FideTV Android app v1.2.0, tested and approved by Fidelis on 2 Jan 2027.
// VITE_ANDROID_APK_URL can override this for a future release.
const ANDROID_APK_URL: string =
  ((import.meta as any).env?.VITE_ANDROID_APK_URL as string | undefined)?.trim() ||
  'https://expo.dev/artifacts/eas/hmJEC5DU-F09M8QpoNMUxTJBhfQiOeiz8X2_LBaaMuc.apk';
const ANDROID_INSTALL_PAGE =
  'https://expo.dev/accounts/fidetvonline/projects/fidetv/builds/a3ac16d8-6617-47ac-b61a-d7de5f951261';
const ANDROID_APP_VERSION = '1.2.0';

export default function DownloadApp() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent || '';
    setIsIOS(/iPhone|iPad|iPod/i.test(ua));
    const onPrompt = (event: any) => {
      event.preventDefault();
      setDeferredPrompt(event);
    };
    const onInstalled = () => setInstalled(true);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const installWebApp = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    try {
      await deferredPrompt.userChoice;
    } catch {
      // User dismissed the prompt; nothing else to do.
    }
    setDeferredPrompt(null);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] px-4 py-16 text-white sm:px-6 lg:px-8">
      <SEO
        title="Download FideTV App for Android and iPhone"
        description="Download the FideTV app for Android, or add FideTV to your iPhone home screen. Watch live TV channels, news and more."
        url="https://fidetv.online/download"
      />
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <Smartphone className="mx-auto h-14 w-14 text-blue-500" />
          <h1 className="mt-6 text-4xl font-bold sm:text-5xl">Download the FideTV App</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-400">
            Watch live TV channels, breaking news and FideTV originals on your phone.
          </p>
        </div>

        <section className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <h2 className="text-2xl font-semibold">Android</h2>
          <p className="mt-2 text-sm text-gray-400">Version {ANDROID_APP_VERSION}. Same FideTV you know on the web, in an app.</p>
          {ANDROID_APK_URL ? (
            <a
              href={ANDROID_APK_URL}
              download
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-lg font-semibold text-white transition hover:bg-blue-500"
            >
              <Download className="h-5 w-5" /> Download App v{ANDROID_APP_VERSION} (APK)
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-white/10 px-6 py-4 text-lg font-semibold text-gray-300"
            >
              <Download className="h-5 w-5" /> Android APK - Coming Soon
            </button>
          )}
          {!ANDROID_APK_URL && (
            <p className="mt-3 text-sm text-gray-400">
              The Android app is being prepared. Until it is ready, install the FideTV web app below
              or watch live TV in your browser.
            </p>
          )}
          <p className="mt-3 text-sm text-gray-400">
            Prefer the install page?{' '}
            <a href={ANDROID_INSTALL_PAGE} target="_blank" rel="noreferrer" className="font-semibold text-blue-300 underline">
              Open the FideTV app install page
            </a>
          </p>
          <h3 className="mt-8 font-semibold">How to install on Android</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-gray-300">
            <li>Tap the Download App button above to download the FideTV APK file.</li>
            <li>Open the downloaded file from your notifications or Downloads folder.</li>
            <li>If Android asks, allow installs from your browser (Settings, then Install unknown apps, then Allow).</li>
            <li>Tap Install, then Open to start watching.</li>
          </ol>
        </section>

        <section className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <h2 className="text-2xl font-semibold">iPhone and iPad (iOS)</h2>
          <p className="mt-3 text-gray-300">
            Android APK files cannot be installed on iPhone or iPad. The iOS app will be announced
            when it is available on the App Store. For now, add FideTV to your home screen:
          </p>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-gray-300">
            <li>Open fidetv.online in Safari.</li>
            <li>Tap the Share button.</li>
            <li>Choose Add to Home Screen, then tap Add.</li>
          </ol>
          {isIOS && <p className="mt-3 text-sm text-blue-300">You appear to be on an iOS device, so the home-screen option above is the one for you.</p>}
        </section>

        <section className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6 text-center sm:p-8">
          <h2 className="text-xl font-semibold">Install the FideTV web app</h2>
          <p className="mt-2 text-gray-400">No download needed. Add FideTV to your home screen and open it like an app.</p>
          {installed ? (
            <p className="mt-5 inline-flex items-center gap-2 font-semibold text-green-400">
              <CheckCircle2 className="h-5 w-5" /> FideTV is installed on this device.
            </p>
          ) : deferredPrompt ? (
            <button
              type="button"
              onClick={installWebApp}
              className="mt-5 rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200"
            >
              Install Web App
            </button>
          ) : (
            <a
              href="/live"
              className="mt-5 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200"
            >
              Watch Live TV Now
            </a>
          )}
        </section>
      </div>
    </div>
  );
}
