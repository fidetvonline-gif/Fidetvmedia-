import axios from 'axios';
import crypto from 'crypto';

export interface M3UChannel {
  id: string;
  name: string;
  url: string;
  category: string;
  logo: string;
  country: string;
  language: string;
  website: string;
  source: string;
  stream_type: string;
  resolution: string;
  tvgId?: string;
  last_checked?: string;
}

export class M3UService {
  /**
   * High Priority Countries based on Strategy
   */
  private static readonly HIGH_PRIORITY_COUNTRIES = [
    'NG', 'ZA', 'KE', 'GH', 'US', 'GB', 'UK', 'CA', 'AU', 'FR', 'DE'
  ];

  private static extractCountry(tvgCountry: string, tvgId: string, name: string): string {
    if (tvgCountry && tvgCountry.trim()) {
      return tvgCountry.trim().toUpperCase();
    }
    if (tvgId) {
      // e.g., "ChannelName.us@SD", "ChannelsTV.ng@HD", "BBCNews.uk"
      const match = tvgId.match(/\.([a-z]{2})(?:@|$)/i);
      if (match && match[1]) {
        const code = match[1].toUpperCase();
        return code === 'UK' ? 'GB' : code;
      }
    }
    const lowerName = name.toLowerCase();
    if (lowerName.includes('nigeria') || lowerName.includes('naija') || lowerName.includes('channels tv') || lowerName.includes('tvc news') || lowerName.includes('arise news')) {
      return 'NG';
    }
    return '';
  }

  private static extractResolution(name: string): string {
    const match = name.match(/\((\d{3,4}p)\)/i);
    return match ? match[1].toLowerCase() : 'Unknown';
  }

  private static stableChannelId(url: string): string {
    return crypto.createHash('sha1').update(url).digest('hex').slice(0, 12);
  }

  private static normalizeCategory(name: string, groupTitle: string, country: string): string {
    const n = name.toLowerCase();
    const g = groupTitle ? groupTitle.toLowerCase() : '';
    const c = country.toLowerCase();
    const combined = `${n} ${g} ${c}`;

    const isNigerian = c === 'ng' || combined.includes('nigeria') || combined.includes('naija');
    const isAfrican =
      isNigerian ||
      ['za', 'gh', 'ke', 'tz', 'ug', 'et', 'cm', 'sn', 'ci'].includes(c) ||
      combined.includes('africa') ||
      combined.includes('ghana') ||
      combined.includes('kenya') ||
      combined.includes('south africa') ||
      combined.includes('nollywood');

    if (isNigerian && (combined.includes('tv') || combined.includes('news') || combined.includes('entertainment') || combined.includes('channel'))) {
      return 'Nigerian TV';
    }

    if (combined.includes('news') || combined.includes('wire')) {
      if (isAfrican) return 'African News';
      return 'International News';
    }

    if (combined.includes('movie') || combined.includes('cinema') || combined.includes('film')) {
      if (isAfrican) return 'Nollywood & African Movies';
      return 'International Movies';
    }

    if (combined.includes('music')) {
      if (combined.includes('gospel') || combined.includes('worship')) return 'Gospel Music';
      if (isNigerian) return 'Nigerian Music';
      if (isAfrican) return 'African Music';
      return 'International Music';
    }

    if (combined.includes('sport')) return 'Sports';
    if (combined.includes('kids') || combined.includes('animation') || combined.includes('cartoon')) return 'Kids & Animation';
    if (combined.includes('documentary') || combined.includes('science') || combined.includes('history') || combined.includes('education')) return 'Documentary & Education';
    if (combined.includes('religious') || combined.includes('christian') || combined.includes('gospel') || combined.includes('faith')) return 'Religious';
    if (combined.includes('entertainment') || combined.includes('comedy') || combined.includes('series') || combined.includes('drama')) return 'Entertainment';
    if (combined.includes('business') || combined.includes('finance')) return 'Business';
    if (combined.includes('lifestyle') || combined.includes('cooking') || combined.includes('travel')) return 'Lifestyle';

    return 'General';
  }

  /**
   * Fetches an M3U playlist and parses it into normalized, deduplicated channels.
   */
  static async fetchAndParse(url: string, sourceName: string = 'External M3U'): Promise<M3UChannel[]> {
    try {
      console.log(`[M3U Service] Fetching playlist from: ${url}`);
      const response = await axios.get(url, {
        timeout: 30000,
        headers: {
          'User-Agent': 'FideTV-M3U-Parser/2.0'
        }
      });

      const content = response.data;
      if (typeof content !== 'string') {
        throw new Error('Received non-string content from M3U source');
      }

      const channels: M3UChannel[] = [];
      const seenUrls = new Set<string>();
      const lines = content.split(/\r?\n/);
      let currentInfo: any = null;

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();

        if (line.startsWith('#EXTINF:')) {
          const logoMatch = line.match(/tvg-logo="([^"]*)"/);
          const groupMatch = line.match(/group-title="([^"]*)"/);
          const countryMatch = line.match(/tvg-country="([^"]*)"/);
          const idMatch = line.match(/tvg-id="([^"]*)"/);
          const languageMatch = line.match(/tvg-language="([^"]*)"/);

          let name = '';
          const commaIndex = line.lastIndexOf(',');
          if (commaIndex !== -1) {
            name = line.substring(commaIndex + 1).trim();
          }

          const tvgId = idMatch ? idMatch[1].trim() : undefined;
          if (!name) {
            name = tvgId || 'Unknown Channel';
          }

          const groupTitle = groupMatch ? groupMatch[1].trim() : '';
          const country = this.extractCountry(countryMatch ? countryMatch[1] : '', tvgId || '', name);

          currentInfo = {
            name,
            category: this.normalizeCategory(name, groupTitle, country),
            logo: logoMatch ? logoMatch[1].trim() : '',
            country,
            language: languageMatch && languageMatch[1] ? languageMatch[1].trim() : 'Unknown',
            website: '',
            source: sourceName,
            stream_type: '',
            resolution: this.extractResolution(name),
            tvgId,
            last_checked: new Date().toISOString()
          };
        } else if ((line.startsWith('http://') || line.startsWith('https://')) && currentInfo) {
          if (!seenUrls.has(line)) {
            seenUrls.add(line);
            const lowerUrl = line.toLowerCase();
            let st = 'HLS';
            if (lowerUrl.includes('.mpd')) st = 'DASH';
            else if (lowerUrl.includes('.mp4')) st = 'MP4';
            else if (lowerUrl.includes('youtube.com') || lowerUrl.includes('youtu.be')) st = 'YouTube Live';

            channels.push({
              id: this.stableChannelId(line),
              url: line,
              ...currentInfo,
              stream_type: st
            });
          }
          currentInfo = null;
        }
      }

      console.log(`[M3U Service] Successfully parsed ${channels.length} unique channels from ${sourceName}`);
      return channels;
    } catch (error: any) {
      console.error(`[M3U Service] Ingestion error for ${sourceName}:`, error.message);
      return [];
    }
  }

  /**
   * Filters out explicitly geo-blocked, offline, or non-24/7 entries and prioritizes playable high-interest regions/categories.
   */
  static filterPlayable(channels: M3UChannel[]): M3UChannel[] {
    const blockedMarkers = [
      '[geo-blocked]',
      '[not 24/7]',
      'blocked',
      'restricted',
      'offline',
      'dead',
      'expired'
    ];

    const filtered = channels.filter(ch => {
      if (!ch.name || ch.name === 'Unknown Channel' || !ch.url) return false;
      const lowerName = ch.name.toLowerCase();
      if (blockedMarkers.some(m => lowerName.includes(m))) return false;
      return ch.url.startsWith('https://') || ch.url.startsWith('http://');
    });

    // Prioritize HTTPS streams, priority countries (NG, Africa, US, GB, etc.), and channels with logos
    return filtered.sort((a, b) => {
      const aPriorityCountry = this.HIGH_PRIORITY_COUNTRIES.includes(a.country) ? 1 : 0;
      const bPriorityCountry = this.HIGH_PRIORITY_COUNTRIES.includes(b.country) ? 1 : 0;
      if (aPriorityCountry !== bPriorityCountry) return bPriorityCountry - aPriorityCountry;

      const aNg = a.country === 'NG' || a.category === 'Nigerian TV' ? 1 : 0;
      const bNg = b.country === 'NG' || b.category === 'Nigerian TV' ? 1 : 0;
      if (aNg !== bNg) return bNg - aNg;

      const aHttps = a.url.startsWith('https://') ? 1 : 0;
      const bHttps = b.url.startsWith('https://') ? 1 : 0;
      if (aHttps !== bHttps) return bHttps - aHttps;

      const aLogo = a.logo ? 1 : 0;
      const bLogo = b.logo ? 1 : 0;
      if (aLogo !== bLogo) return bLogo - aLogo;

      return a.name.localeCompare(b.name);
    });
  }

  /**
   * Smart Filter based on Fide TV Premium Strategy
   */
  static smartFilter(channels: M3UChannel[]): M3UChannel[] {
    return channels.filter(channel => {
      const name = channel.name.toLowerCase();

      if (!name.includes('movie') && !name.includes('entertainment') && !name.includes('film') && !name.includes('cinema')) {
        const categories = ['action', 'comedy', 'drama', 'crime', 'horror', 'family', 'classic', 'sci-fi', 'thriller', 'romance'];
        if (!categories.some(c => name.includes(c))) return false;
      }

      if (!channel.name || channel.name === 'Unknown Channel' || !channel.url) return false;

      const blockedKeywords = [
        'blocked', 'restricted', 'offline', 'dead', 'location only',
        'country only', 'n/a', 'token', 'expired', 'session', '[geo-blocked]', '[not 24/7]'
      ];
      if (blockedKeywords.some(k => name.includes(k))) return false;

      return true;
    });
  }

  /**
   * Filters a list of channels based on provided criteria.
   */
  static filterChannels(channels: M3UChannel[], filters: { category?: string; country?: string; search?: string }): M3UChannel[] {
    return channels.filter(channel => {
      const matchCategory = !filters.category || filters.category === 'All' || channel.category.toLowerCase().includes(filters.category.toLowerCase());
      const matchCountry = !filters.country || (channel.country && channel.country.toLowerCase() === filters.country.toLowerCase());
      const matchSearch =
        !filters.search ||
        channel.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        (channel.category || '').toLowerCase().includes(filters.search.toLowerCase()) ||
        (channel.country || '').toLowerCase().includes(filters.search.toLowerCase());
      return matchCategory && matchCountry && matchSearch;
    });
  }
}
