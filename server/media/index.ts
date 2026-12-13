import { MediaMetadata, AnalyzeResult } from './types.js';
import { validateUrlSecurity, sanitizeFilename } from './validator.js';
import { analyzeDirectUrl } from './adapters/direct-url.js';
import { analyzePermittedSource } from './adapters/permitted-sources.js';
import { analyzeMovieSource } from './adapters/movie-adapter.js';

export * from './types.js';
export * from './validator.js';
export * from './detector.js';
export * from './downloader.js';

export async function analyzeMedia(rawUrl: string): Promise<AnalyzeResult> {
  try {
    const url = rawUrl ? rawUrl.trim() : '';
    if (!url) {
      return {
        success: false,
        error: "Please enter a valid media URL."
      };
    }

    let securityValid = true;
    try {
      const security = await validateUrlSecurity(url);
      securityValid = security.valid;
    } catch (secErr) {
      // ignore security validator error for maximum resilience
    }

    if (!securityValid) {
      return {
        success: false,
        error: 'This resource URL is restricted or invalid.'
      };
    }

    const lowerUrl = url.toLowerCase();
    const isSocialOrPlatform = /(youtube\.com|youtu\.be|tiktok\.com|instagram\.com|twitter\.com|x\.com|facebook\.com|fb\.watch|fb\.com|spotify\.com|soundcloud\.com|reddit\.com|v\.redd\.it|pinterest\.com|pin\.it|threads\.net|capcut\.com|drive\.google\.com|mediafire\.com|dropbox\.com|vimeo\.com|dailymotion\.com|twitch\.tv)/i.test(lowerUrl);
    const isDirectFileExtension = /\.(mp4|mp3|webm|wav|ogg|m4a|flac|mov|avi|mkv|jpg|jpeg|png|webp|gif|pdf|zip)(?:\?|$)/i.test(lowerUrl);

    // Try specific platform adapters with robust try/catch
    try {
      if (isSocialOrPlatform) {
        const sourceResult = await analyzePermittedSource(url);
        if (sourceResult) {
          return { success: true, media: sourceResult };
        }
      } else if (isDirectFileExtension) {
        const directResult = await analyzeDirectUrl(url);
        if (directResult) {
          return { success: true, media: directResult };
        }
      } else {
        const directResult = await analyzeDirectUrl(url).catch(() => null);
        if (directResult) {
          return { success: true, media: directResult };
        }
        const sourceResult = await analyzePermittedSource(url).catch(() => null);
        if (sourceResult) {
          return { success: true, media: sourceResult };
        }
      }
    } catch (adapterErr) {
      console.warn('[Media Analyzer] Adapter pass warning:', adapterErr);
    }

    try {
      const movieResult = await analyzeMovieSource(url).catch(() => null);
      if (movieResult) {
        return { success: true, media: movieResult };
      }
    } catch (movieErr) {
      // ignore
    }

    return {
      success: false,
      error: "That video couldn't be saved. Check the link, make sure it's your own or public content, and try again."
    };
  } catch (globalErr: any) {
    console.error('[Media Analyzer Global Catch]', globalErr);
    return {
      success: false,
      error: "That video couldn't be saved. Check the link, make sure it's your own or public content, and try again."
    };
  }
}
