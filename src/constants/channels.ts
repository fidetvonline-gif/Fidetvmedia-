import { MonitorPlay } from 'lucide-react';

export const DEFAULT_CHANNELS = [
  {
    id: 'nta_international',
    name: 'NTA International',
    category: 'NIGERIAN NEWS',
    thumbnail: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&q=80&w=800',
    url: 'https://www.nta.ng/watch/live/ntaintl',
    icon: MonitorPlay,
    description: 'Official NTA International live broadcast player.',
    isLive: true,
    stream_type: 'official_embed',
    order_index: 1
  },
  {
    id: 'nta_news_24',
    name: 'NTA News 24',
    category: 'NIGERIAN NEWS',
    thumbnail: 'https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?auto=format&fit=crop&q=80&w=800',
    url: 'https://www.nta.ng/tv',
    icon: MonitorPlay,
    description: 'Official 24-hour news channel from Nigerian Television Authority.',
    isLive: true,
    stream_type: 'official_embed',
    order_index: 2
  },
  {
    id: 'ng_news_channels_tv',
    name: 'Channels Television',
    category: 'NIGERIAN NEWS',
    thumbnail: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&q=80&w=800',
    url: 'https://www.youtube.com/@ChannelsTelevision',
    icon: MonitorPlay,
    description: 'Official 24-hour Nigerian news and current affairs television station.',
    isLive: true,
    stream_type: 'youtube',
    order_index: 3
  },
  {
    id: 'ng_news_tvc',
    name: 'TVC News Nigeria',
    category: 'NIGERIAN NEWS',
    thumbnail: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800',
    url: 'https://www.youtube.com/@TVCNewsNigeria',
    icon: MonitorPlay,
    description: 'Official 24-hour all-news television channel from Lagos, Nigeria.',
    isLive: true,
    stream_type: 'youtube',
    order_index: 4
  },
  {
    id: 'ng_news_arise',
    name: 'Arise News',
    category: 'NIGERIAN NEWS',
    thumbnail: 'https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&q=80&w=800',
    url: 'https://www.youtube.com/@AriseNews',
    icon: MonitorPlay,
    description: 'Official global news and perspective focusing on Africa and the world.',
    isLive: true,
    stream_type: 'youtube',
    order_index: 5
  },
  {
    id: 'sports_redbull',
    name: 'Red Bull TV',
    category: 'Sports',
    thumbnail: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800',
    url: 'https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8',
    icon: MonitorPlay,
    description: '24/7 Live Action Sports and Lifestyle.',
    isLive: true,
    stream_type: 'hls',
    order_index: 6
  },
  {
    id: 'intl_al_jazeera',
    name: 'Al Jazeera English',
    category: 'International News',
    thumbnail: 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&q=80&w=800',
    url: 'https://www.youtube.com/watch?v=j_Wk8V8Y8pY',
    icon: MonitorPlay,
    description: 'Global news channel broadcasting from Doha, Qatar.',
    isLive: true,
    stream_type: 'youtube',
    order_index: 7
  }
];
