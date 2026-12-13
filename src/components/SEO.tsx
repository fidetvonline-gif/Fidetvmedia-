import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'video.movie' | 'video.tv_show';
  schemaType?: 'home' | 'live' | 'services' | 'advertise' | 'about' | 'contact' | 'news' | 'article' | 'default';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
  tags?: string[];
}

function normalizeCanonicalUrl(rawUrl?: string): string {
  const base = 'https://fidetv.online';
  if (!rawUrl) {
    if (typeof window !== 'undefined') {
      const cleanPath = window.location.pathname || '/';
      return `${base}${cleanPath === '/' ? '/' : cleanPath}`;
    }
    return `${base}/`;
  }
  if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
    try {
      const parsed = new URL(rawUrl);
      const cleanPath = parsed.pathname || '/';
      return `${base}${cleanPath === '/' ? '/' : cleanPath}`;
    } catch {
      return `${base}/`;
    }
  }
  const cleanPath = rawUrl.split('?')[0].split('#')[0];
  const withLeading = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  return `${base}${withLeading}`;
}

export const SEO = ({
  title,
  description,
  image = 'https://fidetv.online/og-share.jpg',
  url,
  type = 'website',
  schemaType = 'default',
  publishedTime,
  modifiedTime,
  author,
  tags = [],
}: SEOProps) => {
  const siteName = 'FideTV Media';
  const canonicalUrl = normalizeCanonicalUrl(url);
  const absoluteImage = image.startsWith('http')
    ? image
    : `https://fidetv.online${image.startsWith('/') ? '' : '/'}${image}`;

  const fullTitle = title
    ? title.includes('FideTV')
      ? title
      : `${title} | FideTV Media`
    : 'FideTV Media – Live TV Channels Nigeria, News & Studio Services';
  const ogTitle = type === 'article' && title ? title : fullTitle;
  const metaDesc = description
    ? description.substring(0, 160).trim()
    : 'Watch 9,528 live TV channels in Nigeria, breaking news, video production, live streaming services in Akwa Ibom, and web design by FideTV Media.';

  const orgNode = {
    '@type': ['NewsMediaOrganization', 'LocalBusiness'],
    '@id': 'https://fidetv.online/#organization',
    name: 'FideTV Media',
    url: 'https://fidetv.online/',
    image: 'https://fidetv.online/og-share.jpg',
    logo: {
      '@type': 'ImageObject',
      url: 'https://fidetv.online/icon.svg',
    },
    email: 'fidetvonline@gmail.com',
    telephone: '+2348124323608',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Uyo',
      addressRegion: 'Akwa Ibom',
      addressCountry: 'NG',
    },
    areaServed: ['Akwa Ibom', 'Nigeria', 'Worldwide'],
    sameAs: ['https://twitter.com/fidetv', 'https://youtube.com/@fidetvmedia'],
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': 'https://fidetv.online/#website',
    url: 'https://fidetv.online/',
    name: siteName,
    description: metaDesc,
    publisher: { '@id': 'https://fidetv.online/#organization' },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://fidetv.online/news?search={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };

  let structuredData: any;

  if (type === 'article' || schemaType === 'article') {
    structuredData = {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': canonicalUrl,
      },
      headline: title ? title.substring(0, 110) : siteName,
      description: metaDesc,
      image: [absoluteImage],
      datePublished: publishedTime || new Date().toISOString(),
      dateModified: modifiedTime || publishedTime || new Date().toISOString(),
      inLanguage: 'en',
      keywords: tags.length > 0 ? tags.join(', ') : 'Nigerian news, live TV channels Nigeria, FideTV Media',
      author: {
        '@type': 'Organization',
        name: author || 'FideTV News Desk',
        url: 'https://fidetv.online/',
      },
      publisher: {
        '@type': 'NewsMediaOrganization',
        name: 'FideTV Media',
        url: 'https://fidetv.online/',
        logo: {
          '@type': 'ImageObject',
          url: 'https://fidetv.online/og-share.jpg',
        },
      },
    };
  } else if (schemaType === 'live') {
    structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        orgNode,
        websiteNode,
        {
          '@type': 'BroadcastService',
          '@id': 'https://fidetv.online/live#broadcast',
          name: 'FideTV Live Broadcast Network',
          broadcastDisplayName: 'FideTV Live TV',
          description:
            'Watch 9,528 live Nigerian and international TV channels online across news, Nollywood, sports, music, and gospel.',
          broadcastTimezone: 'Africa/Lagos',
          inLanguage: 'en',
          areaServed: ['NG', 'Worldwide'],
          broadcaster: { '@id': 'https://fidetv.online/#organization' },
          hasBroadcastChannel: {
            '@type': 'TelevisionChannel',
            name: 'FideTV Live TV Directory',
            serviceUrl: 'https://fidetv.online/live',
          },
        },
      ],
    };
  } else if (schemaType === 'services') {
    structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        orgNode,
        websiteNode,
        {
          '@type': 'ProfessionalService',
          '@id': 'https://fidetv.online/services#service',
          name: 'FideTV Media Agency & Broadcast Production',
          url: 'https://fidetv.online/services',
          description:
            'Live streaming services in Akwa Ibom, commercial video production in Nigeria, and responsive web design for organizations.',
          provider: { '@id': 'https://fidetv.online/#organization' },
          areaServed: ['Akwa Ibom', 'Nigeria', 'Worldwide'],
          serviceType: [
            'Video Production Nigeria',
            'Live Streaming Services Akwa Ibom',
            'Web Design Nigeria',
            'Brand Advertising',
          ],
        },
      ],
    };
  } else {
    structuredData = {
      '@context': 'https://schema.org',
      '@graph': [orgNode, websiteNode],
    };
  }

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      <link rel="canonical" href={canonicalUrl} />

      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:locale" content="en_NG" />
      <meta property="og:title" content={ogTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:site_name" content={siteName} />
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      {tags.map((tag, idx) => (
        <meta key={idx} property="article:tag" content={tag} />
      ))}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@fidetv" />
      <meta name="twitter:title" content={ogTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={absoluteImage} />

      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
    </Helmet>
  );
};
