import { useEffect, useState } from 'react';
import { Bell, BellRing, Download } from 'lucide-react';

/** PWA install + push opt-in scaffold. Honest states only:
 *  - Install button appears only when the browser offers beforeinstallprompt.
 *  - Push subscribes only when VITE_VAPID_PUBLIC_KEY is configured; otherwise
 *    permission is recorded locally and copy says alerts are coming.
 *  Subscriptions POST to /api/push-subscribe (stored in D1 when bound). */
export default function PushOptIn() {
  const [installEvent, setInstallEvent] = useState<any>(null);
  const [state, setState] = useState<'idle' | 'granted' | 'denied' | 'unsupported'>('idle');
  const [note, setNote] = useState('');

  useEffect(() => {
    const onPrompt = (e: Event) => { e.preventDefault(); setInstallEvent(e); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    if (!('Notification' in window)) setState('unsupported');
    else if (Notification.permission === 'granted') setState('granted');
    else if (Notification.permission === 'denied') setState('denied');
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  const install = async () => {
    if (!installEvent) return;
    installEvent.prompt();
    await installEvent.userChoice.catch(() => {});
    setInstallEvent(null);
  };

  const enablePush = async () => {
    if (!('Notification' in window) || !('serviceWorker' in navigator)) { setState('unsupported'); return; }
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') { setState('denied'); return; }
    setState('granted');
    const vapid = (import.meta as any).env?.VITE_VAPID_PUBLIC_KEY as string | undefined;
    if (!vapid) {
      try { localStorage.setItem('fidetv-push-interest', '1'); } catch { /* ignore */ }
      setNote('You’re on the list — movie alerts switch on as soon as push sending is connected.');
      return;
    }
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(vapid),
      });
      await fetch('/api/push-subscribe', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify(sub),
      });
      setNote('Movie alerts on — we’ll ping you when a new full movie drops.');
    } catch {
      setNote('Permission granted, but subscription could not finish on this device yet.');
    }
  };

  if (state === 'unsupported' && !installEvent) return null;
  return (
    <div className="border border-[#1E242E] rounded-[8px] bg-[#10141B] p-5 flex flex-col sm:flex-row sm:items-center gap-4">
      <div className="flex-1 space-y-1">
        <h2 className="font-display font-semibold flex items-center gap-2">
          {state === 'granted' ? <BellRing className="w-5 h-5 text-[#F5C518]" /> : <Bell className="w-5 h-5 text-[#F5C518]" />}
          New movie alerts coming soon
        </h2>
        <p className="text-sm text-[#9AA3AF]">
          {note || (state === 'granted'
            ? 'Alerts are allowed on this device.'
            : state === 'denied'
              ? 'Notifications are blocked in your browser settings — allow them for fidetv.online to get movie alerts.'
              : 'Get an alert when a new Nollywood full movie drops on FideTV.')}
        </p>
      </div>
      <div className="flex gap-2">
        {installEvent && (
          <button type="button" onClick={install} className="min-h-[44px] px-4 border border-[#1E242E] rounded-[6px] text-sm font-semibold inline-flex items-center gap-1.5">
            <Download className="w-4 h-4" /> Install app
          </button>
        )}
        {state !== 'granted' && state !== 'unsupported' && (
          <button type="button" onClick={enablePush} className="min-h-[44px] px-4 bg-[#E10600] text-white rounded-[6px] text-sm font-semibold">
            Notify me when alerts launch
          </button>
        )}
      </div>
    </div>
  );
}

function urlBase64ToUint8Array(base64: string): Uint8Array {
  const padding = '='.repeat((4 - (base64.length % 4)) % 4);
  const raw = atob((base64 + padding).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from([...raw].map((c) => c.charCodeAt(0)));
}
