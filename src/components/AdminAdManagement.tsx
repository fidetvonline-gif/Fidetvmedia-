import React, { useState, useEffect } from 'react';
import { parseResponseJson } from '@/lib/api';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Megaphone, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Eye, 
  EyeOff, 
  Camera, 
  Link as LinkIcon,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
  Upload,
  Globe,
  Smartphone
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';

interface AdUnit {
  id: string;
  name: string;
  platform: string;
  ad_type: string;
  ad_unit_id: string;
  image_url: string | null;
  target_url: string | null;
  is_active: boolean;
  created_at: string;
}

export default function AdminAdManagement() {
  const [ads, setAds] = useState<AdUnit[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingAd, setEditingAd] = useState<Partial<AdUnit> | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);

  useEffect(() => {
    fetchAds();
  }, []);

  const fetchAds = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('ad_units')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setAds(data || []);
    } catch (err) {
      console.error('Error fetching ads:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (ad: AdUnit) => {
    try {
      const { error } = await supabase
        .from('ad_units')
        .update({ is_active: !ad.is_active })
        .eq('id', ad.id);

      if (error) throw error;
      setAds(ads.map(a => a.id === ad.id ? { ...a, is_active: !a.is_active } : a));
    } catch (err) {
      console.error('Error toggling ad status:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this advertisement?')) return;
    try {
      const { error } = await supabase.from('ad_units').delete().eq('id', id);
      if (error) throw error;
      setAds(ads.filter(a => a.id !== id));
    } catch (err) {
      console.error('Error deleting ad:', err);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAd) return;
    setSaveLoading(true);

    try {
      const payload = {
        name: editingAd.name,
        platform: editingAd.platform,
        ad_unit_id: editingAd.ad_unit_id,
        ad_type: editingAd.ad_type || 'native',
        image_url: editingAd.image_url,
        target_url: editingAd.target_url,
        is_active: editingAd.is_active ?? true
      };

      if (editingAd.id) {
        const { error } = await supabase
          .from('ad_units')
          .update(payload)
          .eq('id', editingAd.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('ad_units')
          .insert([payload]);
        if (error) throw error;
      }
      setIsEditorOpen(false);
      fetchAds();
    } catch (err) {
      console.error('Error saving ad:', err);
    } finally {
      setSaveLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('bucket', 'event-thumbnails');

      const response = await fetch('/api/storage/upload', {
        method: 'POST',
        headers: {
          'X-Requested-With': 'XMLHttpRequest'
        },
        body: formData,
        credentials: 'include'
      });

      const data = await parseResponseJson(response);
      if (!response.ok) {
        throw new Error(data.error || `Server error: ${response.status}`);
      }

      const { publicUrl } = data;
      setEditingAd(prev => ({ ...prev, image_url: publicUrl }));
    } catch (err: any) {
      console.error('Error uploading file:', err);
      alert('Upload could not be completed. Please check your image file and try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const filteredAds = ads.filter(ad => 
    ad.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-[24px] font-display font-bold text-[#F5F7FA]">Advertisement Management</h2>
          <p className="text-[#9AA3AF] text-[14px]">Control site-wide banners and sponsored content.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative flex-grow md:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9AA3AF]" />
            <input 
              type="text" 
              placeholder="Search ads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full min-h-[44px] bg-[#0B0E13] border border-[#1E242E] rounded-[6px] pl-10 pr-4 text-[14px] text-[#F5F7FA] placeholder:text-[#9AA3AF]/60 focus:outline-none focus:border-[#3B82F6] transition-colors"
            />
          </div>
          <button 
            onClick={() => {
              setEditingAd({ is_active: true, platform: 'web', ad_type: 'native' });
              setIsEditorOpen(true);
            }}
            className="min-h-[44px] px-5 bg-[#F5F7FA] text-[#0B0E13] rounded-[6px] font-semibold text-[14px] flex items-center gap-2 hover:bg-white transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Ad
          </button>
        </div>
      </div>

      {loading ? (
        <div className="h-64 flex flex-col items-center justify-center gap-4 border border-[#1E242E] bg-[#12161D] rounded-[8px]">
          <Loader2 className="w-7 h-7 text-[#3B82F6] animate-spin" />
          <p className="text-[13px] font-medium text-[#9AA3AF]">Loading campaigns...</p>
        </div>
      ) : ads.length === 0 ? (
        <div className="h-64 flex flex-col items-center justify-center gap-4 border border-[#1E242E] bg-[#12161D] rounded-[8px] text-center p-8">
          <Megaphone className="w-10 h-10 text-[#9AA3AF]/40" />
          <div className="space-y-1">
            <p className="text-[15px] font-semibold text-[#F5F7FA]">No advertisements found</p>
            <p className="text-[13px] text-[#9AA3AF]">Start by creating your first sponsored campaign.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredAds.map((ad) => (
              <motion.div
                key={ad.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.16 }}
                className="bg-[#12161D] border border-[#1E242E] rounded-[8px] overflow-hidden group hover:border-[#3B82F6] transition-colors flex flex-col"
              >
                {/* Preview */}
                <div className="aspect-[16/6] relative bg-[#0B0E13] overflow-hidden border-b border-[#1E242E]">
                  {ad.image_url ? (
                    <img src={ad.image_url} alt={ad.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#9AA3AF]/30">
                      <Megaphone className="w-8 h-8" />
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <button 
                      onClick={() => handleToggleStatus(ad)}
                      className={cn(
                        "px-2.5 py-1 rounded-[6px] text-[11px] font-semibold flex items-center gap-1.5 border transition-colors",
                        ad.is_active 
                          ? "bg-[#12161D] border-[#12805C] text-[#12805C]" 
                          : "bg-[#12161D] border-[#1E242E] text-[#9AA3AF]"
                      )}
                    >
                      <div className={cn("w-1.5 h-1.5 rounded-full", ad.is_active ? "bg-[#12805C]" : "bg-[#9AA3AF]")} />
                      {ad.is_active ? 'Active' : 'Inactive'}
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 space-y-4 flex-grow">
                  <div className="flex justify-between items-start gap-3">
                    <div className="space-y-1 min-w-0">
                      <h4 className="text-[16px] font-semibold text-[#F5F7FA] truncate">{ad.name}</h4>
                      <div className="flex items-center gap-2 text-[12px] text-[#9AA3AF]">
                        {ad.platform === 'web' ? <Globe className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
                        <span className="capitalize">
                          {ad.platform} · {ad.ad_type}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => {
                          setEditingAd(ad);
                          setIsEditorOpen(true);
                        }}
                        className="p-2 hover:bg-[#171D27] rounded-[6px] text-[#9AA3AF] hover:text-[#3B82F6] transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(ad.id)}
                        className="p-2 hover:bg-[#171D27] rounded-[6px] text-[#9AA3AF] hover:text-[#E10600] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {ad.target_url && (
                    <div className="flex items-center gap-2.5 p-2.5 bg-[#0B0E13] rounded-[6px] border border-[#1E242E]">
                      <LinkIcon className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
                      <span className="text-[12px] font-mono text-[#9AA3AF] truncate">{ad.target_url}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Editor Modal */}
      <AnimatePresence>
        {isEditorOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="absolute inset-0 bg-[#0B0E13]/85"
              onClick={() => !saveLoading && setIsEditorOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.18 }}
              className="relative w-full max-w-2xl bg-[#12161D] border border-[#1E242E] rounded-[8px] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#171D27] border border-[#1E242E] rounded-[6px] flex items-center justify-center text-[#3B82F6]">
                      <Megaphone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-[20px] font-display font-bold text-[#F5F7FA]">
                        {editingAd?.id ? 'Edit Advertisement' : 'New Campaign'}
                      </h3>
                      <p className="text-[#9AA3AF] text-[13px]">Define your sponsored content details.</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsEditorOpen(false)}
                    className="p-2 hover:bg-[#171D27] rounded-[6px] text-[#9AA3AF] hover:text-[#F5F7FA] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSave} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                       <label className="text-[13px] font-medium text-[#F5F7FA] block">Campaign Name</label>
                       <input 
                         required
                         value={editingAd?.name || ''} 
                         onChange={e => setEditingAd(prev => ({ ...prev, name: e.target.value }))}
                         placeholder="e.g., Summer Campaign Banner"
                         className="w-full min-h-[44px] bg-[#0B0E13] border border-[#1E242E] rounded-[6px] px-3.5 text-[14px] text-[#F5F7FA] focus:outline-none focus:border-[#3B82F6] transition-colors"
                       />
                    </div>

                    <div className="space-y-1.5">
                       <label className="text-[13px] font-medium text-[#F5F7FA] block">Environment</label>
                       <select 
                         value={editingAd?.platform || 'web'} 
                         onChange={e => setEditingAd(prev => ({ ...prev, platform: e.target.value }))}
                         className="w-full min-h-[44px] bg-[#0B0E13] border border-[#1E242E] rounded-[6px] px-3.5 text-[14px] text-[#F5F7FA] focus:outline-none focus:border-[#3B82F6] transition-colors"
                       >
                         <option value="web">Web Browser</option>
                         <option value="android">Android App</option>
                         <option value="ios">iOS App</option>
                       </select>
                    </div>

                    <div className="md:col-span-2 space-y-1.5">
                       <label className="text-[13px] font-medium text-[#F5F7FA] block">Ad Unit ID / Placement Reference</label>
                       <input 
                         value={editingAd?.ad_unit_id || ''} 
                         onChange={e => setEditingAd(prev => ({ ...prev, ad_unit_id: e.target.value }))}
                         placeholder="e.g., ca-pub-XXXXXX / banner_home_sidebar"
                         className="w-full min-h-[44px] bg-[#0B0E13] border border-[#1E242E] rounded-[6px] px-3.5 text-[#F5F7FA] focus:outline-none focus:border-[#3B82F6] transition-colors font-mono text-[13px]"
                       />
                    </div>

                    <div className="md:col-span-2 space-y-3">
                       <label className="text-[13px] font-medium text-[#F5F7FA] block">Creative Asset</label>
                       <div 
                         className="relative aspect-[16/5] rounded-[8px] border border-dashed border-[#1E242E] flex flex-col items-center justify-center gap-2 group cursor-pointer hover:border-[#3B82F6] transition-colors bg-[#0B0E13] overflow-hidden"
                         onClick={() => document.getElementById('ad-upload-input')?.click()}
                       >
                         {isUploading ? (
                           <Loader2 className="w-7 h-7 text-[#3B82F6] animate-spin" />
                         ) : editingAd?.image_url ? (
                           <>
                             <img src={editingAd.image_url} className="w-full h-full object-cover" />
                             <div className="absolute inset-0 bg-[#0B0E13]/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Camera className="w-7 h-7 text-[#F5F7FA]" />
                             </div>
                           </>
                         ) : (
                           <>
                             <Upload className="w-6 h-6 text-[#9AA3AF]" />
                             <span className="text-[13px] font-medium text-[#9AA3AF]">Upload Image</span>
                           </>
                         )}
                         <input id="ad-upload-input" type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                       </div>
                       <input 
                         value={editingAd?.image_url || ''} 
                         onChange={e => setEditingAd(prev => ({ ...prev, image_url: e.target.value }))}
                         placeholder="Or paste external image URL..."
                         className="w-full min-h-[44px] bg-[#0B0E13] border border-[#1E242E] rounded-[6px] px-3.5 text-[13px] text-[#F5F7FA] focus:outline-none focus:border-[#3B82F6]"
                       />
                    </div>

                    <div className="md:col-span-2 space-y-1.5">
                       <label className="text-[13px] font-medium text-[#F5F7FA] block">Redirect Link</label>
                       <input 
                         value={editingAd?.target_url || ''} 
                         onChange={e => setEditingAd(prev => ({ ...prev, target_url: e.target.value }))}
                         placeholder="https://yourlink.com"
                         className="w-full min-h-[44px] bg-[#0B0E13] border border-[#1E242E] rounded-[6px] px-3.5 text-[14px] text-[#F5F7FA] focus:outline-none focus:border-[#3B82F6] transition-colors"
                       />
                    </div>
                  </div>

                  <div className="pt-2 flex gap-3">
                    <button 
                      type="button" 
                      onClick={() => setIsEditorOpen(false)}
                      className="flex-1 min-h-[44px] rounded-[6px] font-semibold text-[14px] text-[#9AA3AF] hover:text-[#F5F7FA] hover:border-[#3B82F6] transition-colors border border-[#1E242E] bg-[#171D27]"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      disabled={saveLoading}
                      className="flex-[2] min-h-[44px] bg-[#F5F7FA] text-[#0B0E13] rounded-[6px] font-semibold text-[14px] flex items-center justify-center gap-2 hover:bg-white transition-colors disabled:opacity-50"
                    >
                      {saveLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                      {editingAd?.id ? 'Update Campaign' : 'Launch Campaign'}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
