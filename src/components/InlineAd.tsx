import { useEffect, useRef } from 'react';

/**
 * InlineAd — in-flow, responsive ad slot for FideTV.
 *
 * Why this exists (2026-12-28): ads were covering the site menu. That
 * behaviour comes from fixed/overlay placements (AdSense Auto Ads
 * "anchor" and "vignette" formats, or a hand-rolled `position: fixed`
 * slot) — never from an in-flow unit. This component is the replacement:
 *
 *  - IN FLOW ONLY. It renders in normal document flow (`position: static`
 *    wrapper, no fixed/sticky/absolute, no negative margins). It takes up
 *    space where it is placed and scrolls away with the page, so it can
 *    never cover the header or menu.
 *  - BELOW THE HEADER, ALWAYS. The wrapper creates its own stacking
 *    context (`isolation: isolate`, `z-index: 0`); the header/menu CSS in
 *    `src/styles/ads-menu-zindex.css` sits at z-index 1000+. Even a tall
 *    creative stays under the menu.
 *  - RESPONSIVE. `data-ad-format="auto"` + `data-full-width-responsive`
 *    lets Google size the unit to the column; `max-width: 100%` and
 *    `overflow: hidden` stop any creative forcing horizontal scroll.
 *  - NO LAYOUT SHIFT. A `min-height` is reserved up front, so article
 *    text does not jump when (or if) an ad fills.
 *  - OFF BY DEFAULT. AdSense for FideTV is not approved and is on hold,
 *    so this renders NOTHING unless explicitly enabled. Do not enable it
 *    (and do not add the AdSense script) until Fidelis lifts the hold and
 *    the account is approved. Enabling = pass `enabled` or set
 *    `VITE_ADS_ENABLED=true`, plus a real client + slot ID.
 *
 * IMPORTANT — this component alone does not remove an overlay that is
 * already live. If ads are covering the menu today, they are almost
 * certainly AdSense Auto Ads anchor/vignette formats served by the
 * AdSense script in the page <head>. Those must be switched OFF in the
 * AdSense console (Ads → By site → fidetv.online → Auto ads settings:
 * turn off Anchor ads and Vignette ads; Side rail too if enabled).
 * Do NOT try to hide Google's anchor iframe with CSS — manipulating ad
 * rendering that way risks a policy strike. Manual in-flow units like
 * this one are the compliant replacement.
 *
 * Usage (news article — see NEWS-ARTICLE-INLINE-PLACEMENT.md):
 *   <InlineAd slot="1234567890" variant="in-article" />
 *   <InlineAd slot="0987654321" />               // responsive display
 *   <InlineAd slot="x" preview />                // layout placeholder, no ad call
 */

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export type InlineAdProps = {
  /** AdSense ad-unit slot ID (data-ad-slot). Required when enabled. */
  slot: string;
  /**
   * AdSense publisher client ID, e.g. "ca-pub-XXXXXXXXXXXXXXXX".
   * Defaults to VITE_ADSENSE_CLIENT. No ID is hard-coded here on purpose —
   * never invent one.
   */
  client?: string;
  /** "in-article" = fluid in-article unit (best inside news text);
   *  "display" = responsive display unit (between sections / cards). */
  variant?: 'in-article' | 'display';
  /** Master switch. Defaults to VITE_ADS_ENABLED === 'true'. Default: off. */
  enabled?: boolean;
  /** Render a labelled placeholder box instead of calling AdSense.
   *  For checking placement/spacing before ads are approved/enabled. */
  preview?: boolean;
  /** Extra classes for spacing in the host layout (margins only —
   *  never fixed/absolute/sticky positioning). */
  className?: string;
  /** Reserved height (px) before fill, to prevent layout shift. */
  minHeight?: number;
};

function envFlag(name: string): string | undefined {
  try {
    return (import.meta as { env?: Record<string, string | undefined> }).env?.[name];
  } catch {
    return undefined;
  }
}

export default function InlineAd({
  slot,
  client,
  variant = 'display',
  enabled,
  preview = false,
  className = '',
  minHeight = 250,
}: InlineAdProps) {
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);

  const resolvedClient = client ?? envFlag('VITE_ADSENSE_CLIENT');
  const isEnabled = enabled ?? envFlag('VITE_ADS_ENABLED') === 'true';
  const canServe = isEnabled && Boolean(resolvedClient) && Boolean(slot);

  useEffect(() => {
    if (!canServe || preview || pushedRef.current) return;
    const ins = insRef.current;
    // Google marks a filled/processed unit; never push the same <ins> twice
    // (React StrictMode double-effects, route remounts).
    if (!ins || ins.getAttribute('data-adsbygoogle-status')) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      /* AdSense script absent/blocked: reserved space simply stays empty.
         Never surface a technical error to visitors. */
    }
  }, [canServe, preview]);

  // Held / not configured: render nothing at all — no empty gap in the article.
  if (!preview && !canServe) return null;

  return (
    <aside
      aria-label="Advertisement"
      className={`inline-ad ${className}`.trim()}
      style={{
        // In-flow contract: static position, own stacking context, under header.
        position: 'static',
        isolation: 'isolate',
        zIndex: 0,
        width: '100%',
        maxWidth: '100%',
        margin: '1.5rem auto',
        overflow: 'hidden',
        textAlign: 'center',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          display: 'block',
          fontSize: '0.65rem',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          opacity: 0.55,
          marginBottom: '0.35rem',
        }}
      >
        Advertisement
      </span>

      {preview ? (
        <div
          data-inline-ad-preview={variant}
          style={{
            minHeight,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px dashed rgba(127,127,127,0.5)',
            borderRadius: 12,
            opacity: 0.7,
            fontSize: '0.85rem',
            padding: '1rem',
          }}
        >
          Ad space ({variant}) — in-flow, scrolls with the page
        </div>
      ) : (
        <ins
          ref={insRef}
          className="adsbygoogle"
          style={{ display: 'block', width: '100%', maxWidth: '100%', minHeight }}
          data-ad-client={resolvedClient}
          data-ad-slot={slot}
          {...(variant === 'in-article'
            ? { 'data-ad-layout': 'in-article', 'data-ad-format': 'fluid' }
            : { 'data-ad-format': 'auto', 'data-full-width-responsive': 'true' })}
        />
      )}
    </aside>
  );
}
