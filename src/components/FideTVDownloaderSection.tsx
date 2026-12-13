import React, { useState } from 'react';
import { Search, Download, Globe, Shield, FileText, Youtube, Tv, Instagram, MessageCircle, Zap, LayoutGrid, CheckCircle } from 'lucide-react';
import { useDownloaderSearch } from '@/hooks/useDownloaderSearch';
import { useDownloader } from '@/hooks/useDownloader';

interface QualityModalProps {
  videoId: string;
  onClose: () => void;
  onDownload: (videoId: string, quality: string) => void;
}

const QualityModal = ({ videoId, onClose, onDownload }: QualityModalProps) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0E13]/85">
    <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] p-6 max-w-sm w-full shadow-2xl space-y-5">
      <h3 className="text-[20px] font-display font-bold text-[#F5F7FA]">Select Quality</h3>
      <div className="space-y-2.5">
        {['360p', '720p', '1080p'].map(q => (
          <button
            key={q}
            onClick={() => onDownload(videoId, q)}
            className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] hover:border-[#3B82F6] rounded-[6px] font-semibold text-[14px] text-[#F5F7FA] flex items-center justify-between px-4 transition-colors"
          >
            <span>{q}</span>
            <Download size={16} className="text-[#3B82F6]" />
          </button>
        ))}
      </div>
      <button
        onClick={onClose}
        className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] hover:border-[#3B82F6] rounded-[6px] text-[14px] font-medium text-[#9AA3AF] hover:text-[#F5F7FA]"
      >
        Cancel
      </button>
    </div>
  </div>
);

export default function FideTVDownloaderSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [modalVideo, setModalVideo] = useState<string | null>(null);
  const { search, results, loading } = useDownloaderSearch();
  const { getDownloadLink } = useDownloader();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) await search(searchQuery);
  };

  const handleDownload = async (videoId: string, quality: string = '720p') => {
    setModalVideo(null);
    const result = await getDownloadLink(videoId, quality);
    if (result?.downloadUrl) window.open(result.downloadUrl, '_blank');
  };

  return (
    <section className="py-12 md:py-[72px] px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto space-y-12">
      {/* Header */}
      <div className="max-w-2xl space-y-4">
        <span className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#9AA3AF] block">
          Media Utility
        </span>
        <h1 className="text-[40px] sm:text-[56px] font-display font-bold text-[#F5F7FA] leading-[1.1] tracking-tight">
          FideTV Downloader
        </h1>
        <p className="text-[16px] text-[#9AA3AF] leading-[1.55]">
          Browser-based search and media downloads across supported platforms.
        </p>

        <div className="flex gap-2.5 flex-wrap pt-2">
          {[
            { name: 'YouTube', icon: Youtube },
            { name: 'TikTok', icon: MessageCircle },
            { name: 'Instagram', icon: Instagram },
            { name: 'Twitch', icon: Tv }
          ].map(p => (
            <a
              key={p.name}
              href={`/${p.name.toLowerCase()}`}
              className="inline-flex items-center gap-2 min-h-[36px] px-3.5 bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] rounded-[6px] font-medium text-[13px] text-[#F5F7FA] transition-colors"
            >
              <p.icon size={15} className="text-[#3B82F6]" /> {p.name}
            </a>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="max-w-3xl">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Enter video link or search query..."
            className="flex-1 min-h-[44px] px-4 py-2.5 rounded-[6px] bg-[#12161D] border border-[#1E242E] text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6]"
          />
          <button
            type="submit"
            disabled={loading}
            className="min-h-[44px] px-6 bg-[#F5F7FA] hover:bg-white text-[#0B0E13] font-semibold text-[14px] rounded-[6px] flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            <Search size={16} />
            <span>{loading ? 'Searching...' : 'Search'}</span>
          </button>
        </form>
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {results.map((video) => (
            <div key={video.id} className="bg-[#12161D] border border-[#1E242E] p-4 rounded-[8px] hover:border-[#3B82F6] transition-colors flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="aspect-video rounded-[6px] overflow-hidden bg-[#171D27] border border-[#1E242E]">
                  <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-display font-semibold text-[16px] text-[#F5F7FA] line-clamp-2 leading-[1.35]">
                  {video.title}
                </h4>
              </div>
              <button
                onClick={() => setModalVideo(video.id)}
                className="w-full min-h-[44px] bg-[#F5F7FA] hover:bg-white text-[#0B0E13] rounded-[6px] font-semibold text-[14px] transition-colors"
              >
                Choose Quality
              </button>
            </div>
          ))}
        </div>
      )}

      {modalVideo && (
        <QualityModal
          videoId={modalVideo}
          onClose={() => setModalVideo(null)}
          onDownload={handleDownload}
        />
      )}

      {/* Features */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { icon: Zap, title: "No Installation Needed" },
          { icon: LayoutGrid, title: "Batch Support" },
          { icon: CheckCircle, title: "Playlist Support" },
          { icon: FileText, title: "Subtitle Extraction" },
          { icon: Shield, title: "Secure & Private" },
          { icon: Download, title: "HD & 4K Output" }
        ].map(f => (
          <div key={f.title} className="p-5 bg-[#12161D] border border-[#1E242E] rounded-[8px] flex items-center gap-3.5">
            <div className="w-10 h-10 bg-[#171D27] border border-[#1E242E] rounded-[6px] flex items-center justify-center text-[#3B82F6] shrink-0">
              <f.icon size={18} />
            </div>
            <p className="font-display font-semibold text-[15px] text-[#F5F7FA]">{f.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
