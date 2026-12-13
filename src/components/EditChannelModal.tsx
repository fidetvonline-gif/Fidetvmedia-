import React, { useState, useEffect } from 'react';
import { parseResponseJson } from '@/lib/api';
import { X, Upload, Check, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';
import { getFriendlyErrorMessage } from '@/lib/friendlyError';

interface EditChannelModalProps {
  channel: any;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedChannel: any) => void;
}

export const EditChannelModal: React.FC<EditChannelModalProps> = ({
  channel,
  isOpen,
  onClose,
  onSave
}) => {
  const [formData, setFormData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (channel) {
      setFormData({
        name: channel.name || '',
        category: channel.category || '',
        url: channel.url || '',
        thumbnail: channel.thumbnail || '',
        description: channel.description || '',
        is_active: channel.is_active ?? true,
        is_featured: channel.is_featured ?? false,
        country: channel.country || '',
        language: channel.language || '',
        stream_type: channel.stream_type || 'HLS',
        epg_id: channel.epg_id || '',
      });
    } else {
      setFormData({
        name: '',
        category: '',
        url: '',
        thumbnail: '',
        description: '',
        is_active: true,
        is_featured: false,
        country: '',
        language: '',
        stream_type: 'HLS',
        epg_id: '',
      });
    }
  }, [channel]);

  if (!isOpen || !formData) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      let result;
      const isNew = !channel || !channel.id || channel.is_default;

      if (!isNew) {
        result = await supabase
          .from('tv_channels')
          .update(formData)
          .eq('id', channel.id)
          .select()
          .single();
      } else {
        result = await supabase
          .from('tv_channels')
          .insert([formData])
          .select()
          .single();
      }

      if (result.error) throw result.error;

      onSave(result.data);
      onClose();
    } catch (err: any) {
      setError(getFriendlyErrorMessage(err, 'channels', 'EditChannelModal'));
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      form.append('bucket', 'event-thumbnails');

      const response = await fetch('/api/storage/upload', {
        method: 'POST',
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
        body: form,
        credentials: 'include'
      });

      const data = await parseResponseJson(response);
      if (!response.ok) throw new Error(data.error || 'Upload failed');

      const publicUrl = data.publicUrl;
      setFormData({ ...formData, thumbnail: publicUrl });
    } catch (err: any) {
      console.error('Upload error:', err);
      setError('Thumbnail upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#0B0E13]/85">
      <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] w-full max-w-xl overflow-hidden shadow-2xl">
        <div className="p-5 sm:p-6 border-b border-[#1E242E] flex justify-between items-center bg-[#171D27]">
          <div>
            <h2 className="text-[18px] font-display font-bold text-[#F5F7FA]">
              {channel ? 'Edit Channel Configuration' : 'Add Channel'}
            </h2>
            <p className="text-[12px] text-[#9AA3AF] mt-0.5">
              {channel ? `Channel: ${channel.name}` : 'Configure live stream parameters'}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="min-h-[44px] min-w-[44px] hover:bg-[#12161D] rounded-[6px] flex items-center justify-center transition-colors text-[#9AA3AF] hover:text-[#F5F7FA]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[70vh] overflow-y-auto custom-scrollbar">
          {error && (
            <div className="p-4 bg-[#171D27] border border-[#E10600] rounded-[6px] flex gap-3 items-center text-[#F5F7FA] text-[14px]">
              <AlertCircle className="w-5 h-5 text-[#E10600] shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <div className="grid gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[14px] font-medium text-[#F5F7FA] block">Channel Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. FideTv Pro"
                  className="w-full min-h-[44px] px-4 py-2.5 bg-[#171D27] border border-[#1E242E] rounded-[6px] text-[14px] text-[#F5F7FA] placeholder:text-[#9AA3AF] focus:outline-none focus:border-[#3B82F6]"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[14px] font-medium text-[#F5F7FA] block">Category</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g. Entertainment"
                  className="w-full min-h-[44px] px-4 py-2.5 bg-[#171D27] border border-[#1E242E] rounded-[6px] text-[14px] text-[#F5F7FA] placeholder:text-[#9AA3AF] focus:outline-none focus:border-[#3B82F6]"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[14px] font-medium text-[#F5F7FA] block">Stream URL</label>
              <input
                type="text"
                value={formData.url}
                onChange={e => setFormData({ ...formData, url: e.target.value })}
                placeholder="HLS (.m3u8) or YouTube URL"
                className="w-full min-h-[44px] px-4 py-2.5 bg-[#171D27] border border-[#1E242E] rounded-[6px] text-[14px] text-[#F5F7FA] placeholder:text-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] font-mono"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[14px] font-medium text-[#F5F7FA] block">Thumbnail Image URL</label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.thumbnail}
                  onChange={e => setFormData({ ...formData, thumbnail: e.target.value })}
                  placeholder="https://..."
                  className="w-full min-h-[44px] pl-4 pr-14 py-2.5 bg-[#171D27] border border-[#1E242E] rounded-[6px] text-[14px] text-[#F5F7FA] placeholder:text-[#9AA3AF] focus:outline-none focus:border-[#3B82F6]"
                />
                <label className="absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer p-2 bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] rounded-[6px]">
                  <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                  <Upload className={cn("w-4 h-4 text-[#9AA3AF]", uploading && "text-[#3B82F6]")} />
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[14px] font-medium text-[#F5F7FA] block">Stream Format</label>
                <select
                  value={formData.stream_type}
                  onChange={e => setFormData({ ...formData, stream_type: e.target.value })}
                  className="w-full min-h-[44px] px-4 py-2.5 bg-[#171D27] border border-[#1E242E] rounded-[6px] text-[14px] text-[#F5F7FA] focus:outline-none focus:border-[#3B82F6]"
                >
                  <option value="HLS">HLS (.m3u8)</option>
                  <option value="MP4">MP4 (.mp4)</option>
                  <option value="YouTube">YouTube</option>
                  <option value="Facebook">Facebook</option>
                  <option value="Vimeo">Vimeo</option>
                  <option value="MPEG-TS">MPEG-TS</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[14px] font-medium text-[#F5F7FA] block">EPG ID</label>
                <input
                  type="text"
                  value={formData.epg_id}
                  onChange={e => setFormData({ ...formData, epg_id: e.target.value })}
                  placeholder="e.g. fide_main"
                  className="w-full min-h-[44px] px-4 py-2.5 bg-[#171D27] border border-[#1E242E] rounded-[6px] text-[14px] text-[#F5F7FA] placeholder:text-[#9AA3AF] focus:outline-none focus:border-[#3B82F6]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[14px] font-medium text-[#F5F7FA] block">Description</label>
              <textarea
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Channel description..."
                rows={3}
                className="w-full p-3.5 bg-[#171D27] border border-[#1E242E] rounded-[6px] text-[14px] text-[#F5F7FA] placeholder:text-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex items-center gap-3 cursor-pointer bg-[#171D27] p-3.5 rounded-[6px] border border-[#1E242E] hover:border-[#3B82F6] min-h-[44px]">
                <div className={cn(
                  "w-5 h-5 rounded-[4px] border flex items-center justify-center",
                  formData.is_active ? "bg-[#3B82F6] border-[#3B82F6]" : "border-[#9AA3AF]"
                )}>
                  {formData.is_active && <Check className="w-3.5 h-3.5 text-white" />}
                </div>
                <input
                  type="checkbox"
                  className="hidden"
                  checked={formData.is_active}
                  onChange={e => setFormData({ ...formData, is_active: e.target.checked })}
                />
                <span className="text-[14px] font-medium text-[#F5F7FA]">Channel Active</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer bg-[#171D27] p-3.5 rounded-[6px] border border-[#1E242E] hover:border-[#3B82F6] min-h-[44px]">
                <div className={cn(
                  "w-5 h-5 rounded-[4px] border flex items-center justify-center text-[11px]",
                  formData.is_featured ? "bg-[#3B82F6] border-[#3B82F6] text-white" : "border-[#9AA3AF] text-transparent"
                )}>
                  ✓
                </div>
                <input
                  type="checkbox"
                  className="hidden"
                  checked={formData.is_featured}
                  onChange={e => setFormData({ ...formData, is_featured: e.target.checked })}
                />
                <span className="text-[14px] font-medium text-[#F5F7FA]">Featured Channel</span>
              </label>
            </div>
          </div>
        </form>

        <div className="p-5 sm:p-6 bg-[#171D27] border-t border-[#1E242E] flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 bg-[#12161D] border border-[#1E242E] text-[#9AA3AF] hover:text-[#F5F7FA] rounded-[6px] text-[14px] font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="min-h-[44px] px-6 bg-[#F5F7FA] text-[#0B0E13] hover:bg-white rounded-[6px] text-[14px] font-semibold transition-colors disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Channel'}
          </button>
        </div>
      </div>
    </div>
  );
};
