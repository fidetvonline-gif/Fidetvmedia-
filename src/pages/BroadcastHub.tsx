import React from 'react';
import { ChannelExplorer } from '@/components/ChannelExplorer';
import { Radio, Zap, Shield, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const BroadcastHub: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0B0E13] text-[#F5F7FA]">
      <header className="py-12 md:py-[72px] border-b border-[#1E242E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E10600] text-[#F5F7FA] rounded-full text-[12px] font-semibold">
            LIVE FEED ACTIVE
          </div>

          <h1 className="text-[40px] sm:text-[56px] font-display font-bold leading-[1.1] tracking-tight">
            Universal Channel Feed
          </h1>

          <p className="max-w-2xl text-[#9AA3AF] text-[16px] leading-[1.55]">
            Direct ingestion of global HLS and broadcast feeds. Search, filter, and watch 9,528 channels from one hub.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-[14px] text-[#9AA3AF]">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-[#3B82F6]" />
              <span className="tabular-nums font-medium text-[#F5F7FA]">9,528 Channels</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#3B82F6]" />
              <span>Low Latency</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#008751]" />
              <span>Direct Stream Relay</span>
            </div>
          </div>
        </div>
      </header>

      <main className="py-12 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <ChannelExplorer />
      </main>

      <footer className="py-10 border-t border-[#1E242E] bg-[#12161D]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#171D27] border border-[#1E242E] flex items-center justify-center rounded-[6px]">
              <Globe className="w-5 h-5 text-[#3B82F6]" />
            </div>
            <div>
              <h3 className="text-[14px] font-display font-semibold text-[#F5F7FA]">FideTV Broadcast Network</h3>
              <p className="text-[12px] text-[#9AA3AF]">Akwa Ibom, Nigeria</p>
            </div>
          </div>

          <div className="flex gap-6 text-[13px]">
            <Link to="/live" className="text-[#9AA3AF] hover:text-[#3B82F6] transition-colors">Watch Live</Link>
            <Link to="/health" className="text-[#9AA3AF] hover:text-[#3B82F6] transition-colors">System Health</Link>
            <Link to="/policies" className="text-[#9AA3AF] hover:text-[#3B82F6] transition-colors">Policies</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BroadcastHub;
