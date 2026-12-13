export type FriendlyErrorContext =
  | 'channels'
  | 'player'
  | 'news'
  | 'fidesave'
  | 'downloader'
  | 'auth'
  | 'onboarding'
  | 'form'
  | 'profile'
  | 'community'
  | 'services'
  | 'general';

const TECHNICAL_PATTERNS = [
  /supabase/i,
  /database/i,
  /postgres/i,
  /pgrst\d*/i,
  /quota/i,
  /egress/i,
  /exceed_egress/i,
  /\b50[0-4]\b/,
  /\b40[0-9]\b/,
  /internal server/i,
  /stack\s*trace/i,
  /syntaxerror/i,
  /typeerror/i,
  /referenceerror/i,
  /econn/i,
  /enotfound/i,
  /etimedout/i,
  /failed to fetch/i,
  /networkerror/i,
  /unexpected token/i,
  /json/i,
  /sql/i,
  /\bcolumn\b/i,
  /\brelation\b/i,
  /\bschema\b/i,
  /cors/i,
  /manifest/i,
  /frag_?load/i,
  /level_?load/i,
  /watchdog/i,
  /proxy/i,
  /abort(ed)?/i,
  /jwt/i,
  /refresh token/i,
  /violation/i,
  /restricted/i,
  /server error/i,
];

const CONTEXT_FALLBACKS: Record<FriendlyErrorContext, string> = {
  channels: "We couldn't load live channels right now. Tap retry to check again.",
  player: "This channel isn't playing right now. Try reconnecting or pick another station.",
  news: "We couldn't refresh the latest stories right now. Showing saved articles — tap retry in a moment.",
  fidesave: "That video couldn't be saved right now. Check the link and try again.",
  downloader: "We couldn't fetch that link right now. Check your search or try again shortly.",
  auth: "We couldn't sign you in right now. Please check your details and try again.",
  onboarding: "We couldn't save your profile right now. Please try again in a moment.",
  form: "Your message couldn't be sent right now. Please try again in a few moments.",
  profile: "We couldn't save that update right now. Please try again in a moment.",
  community: "This action couldn't be completed right now. Please try again in a moment.",
  services: "We couldn't refresh packages right now. Showing standard services below.",
  general: 'This section is taking a break. Please try again in a few minutes.',
};

function extractRawErrorText(err: unknown): string {
  if (!err) return '';
  if (typeof err === 'string') return err;
  if (err instanceof Error) return err.message || '';
  if (typeof err === 'object') {
    const anyErr = err as Record<string, any>;
    return String(anyErr.message || anyErr.error || anyErr.details || anyErr.statusText || '');
  }
  return String(err);
}

export function containsTechnicalJargon(text: string): boolean {
  if (!text) return false;
  return TECHNICAL_PATTERNS.some((pattern) => pattern.test(text));
}

export function getFriendlyErrorMessage(
  err: unknown,
  context: FriendlyErrorContext = 'general',
  logLabel?: string
): string {
  const raw = extractRawErrorText(err).trim();

  if (err) {
    console.error(`[FriendlyError:${logLabel || context}]`, err);
  }

  const lower = raw.toLowerCase();   if (/restricted|exceed_egress_quota|egress|quota|project owner|upgrade|supabase/.test(lower)) {     console.error('[friendlyError] Technical error hidden from user:', raw);     return context === 'auth'       ? 'Login is temporarily unavailable. Please try again later.'       : 'This service is temporarily unavailable. Please try again later.';   }

  if (context === 'auth') {
    if (lower.includes('invalid login credentials') || lower.includes('invalid credentials')) {
      return "That email or password didn't match our records. Check your details and try again.";
    }
    if (lower.includes('email not confirmed')) {
      return 'Please confirm your email address using the link in your inbox before signing in.';
    }
    if (lower.includes('already registered') || lower.includes('already exists')) {
      return 'An account with that email already exists. Try signing in instead.';
    }
    if (lower.includes('password') && (lower.includes('6') || lower.includes('weak') || lower.includes('short'))) {
      return 'Please choose a password with at least 6 characters.';
    }
    if (lower.includes('rate limit') || lower.includes('too many')) {
      return 'Too many attempts right now. Please wait a minute and try again.';
    }
    return CONTEXT_FALLBACKS.auth;
  }

  if (context === 'onboarding') {
    if (lower.includes('duplicate') || lower.includes('unique') || lower.includes('already taken')) {
      return 'That username is already taken. Try choosing a different one.';
    }
    if (lower.includes('upload') || lower.includes('storage') || lower.includes('file')) {
      return "We couldn't upload that photo right now. Please try another image.";
    }
    return CONTEXT_FALLBACKS.onboarding;
  }

  if (context === 'fidesave' || context === 'downloader') {
    if (lower.includes('valid') && lower.includes('url')) {
      return 'Please paste a valid web link (starting with https://) and try again.';
    }
    if (lower.includes('private') || lower.includes('unavailable') || lower.includes('removed')) {
      return 'That post may be private or removed. Try a public link.';
    }
    if (lower.includes('timeout') || lower.includes('timed out') || lower.includes('too long')) {
      return 'That source took too long to respond. Please try again in a moment.';
    }
    return CONTEXT_FALLBACKS[context];
  }

  if (context === 'player') {
    if (lower.includes('not supported') || lower.includes('format')) {
      return "This channel isn't available on this device right now. Try another station.";
    }
    return CONTEXT_FALLBACKS.player;
  }

  // If no technical jargon is present and the message is short, clear, and polite, keep it;
  // otherwise use the calm contextual fallback.
  if (raw && raw.length <= 140 && !containsTechnicalJargon(raw)) {
    return raw;
  }

  return CONTEXT_FALLBACKS[context];
}
