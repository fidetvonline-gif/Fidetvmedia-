import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useNavigate } from 'react-router-dom';
import { User, Camera, Info, ArrowRight, Check } from 'lucide-react';
import { getFriendlyErrorMessage } from '@/lib/friendlyError';

export default function Onboarding() {
  const [loading, setLoading] = useState(false);
  const [checkingUsername, setCheckingUsername] = useState(false);
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [fullName, setFullName] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null);
  const [user, setUser] = useState<any>(null);

  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        navigate('/auth');
        return;
      }
      setUser(user);
      checkExistingProfile(user.id);
    });
  }, [navigate]);

  const checkExistingProfile = async (userId: string) => {
    const { data } = await supabase
      .from('profiles')
      .select('username')
      .eq('id', userId)
      .single();

    if (data?.username) {
      navigate('/profile');
    }
  };

  const checkUsername = async (val: string) => {
    if (val.length < 3) {
      setUsernameAvailable(null);
      return;
    }
    setCheckingUsername(true);
    const { data } = await supabase
      .from('profiles')
      .select('username')
      .eq('username', val.toLowerCase())
      .single();

    setUsernameAvailable(!data);
    setCheckingUsername(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (username) checkUsername(username);
    }, 500);
    return () => clearTimeout(timer);
  }, [username]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameAvailable) return;

    setLoading(true);
    setError(null);

    try {
      const { safeSessionStorage } = await import('@/lib/storage');
      const referredBy = safeSessionStorage.getItem('fidetv_referral') || undefined;

      const { error: profileError } = await supabase.from('profiles').upsert({
        id: user.id,
        username: username.toLowerCase(),
        full_name: fullName,
        bio: bio,
        avatar_url: avatarUrl,
        referred_by: referredBy,
      });

      if (profileError) throw profileError;

      navigate('/profile');
    } catch (err: any) {
      setError(getFriendlyErrorMessage(err, 'onboarding', 'Onboarding'));
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    try {
      setLoading(true);
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}-${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      setAvatarUrl(publicUrl);
    } catch (err: any) {
      setError(getFriendlyErrorMessage(err, 'onboarding', 'OnboardingAvatar'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[560px]">
        <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] p-6 sm:p-10 space-y-8">
          <div className="space-y-2">
            <span className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#9AA3AF] block">
              Profile Setup
            </span>
            <h1 className="text-[28px] sm:text-[32px] font-display font-bold text-[#F5F7FA] leading-[1.15] tracking-tight">
              Complete your profile
            </h1>
            <p className="text-[14px] text-[#9AA3AF] leading-[1.55]">
              Pick a unique username and add your details.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Avatar Upload */}
            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="w-20 h-20 rounded-full bg-[#171D27] border border-[#1E242E] flex items-center justify-center overflow-hidden">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Avatar Preview" className="w-full h-full object-cover" />
                  ) : (
                    <Camera className="w-6 h-6 text-[#9AA3AF]" />
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  aria-label="Upload profile photo"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>
              <div className="space-y-1">
                <p className="text-[14px] font-medium text-[#F5F7FA]">Profile photo</p>
                <p className="text-[12px] text-[#9AA3AF]">Click the circle to upload an image.</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Username Input */}
              <div className="space-y-1.5">
                <label className="text-[14px] font-medium text-[#F5F7FA] block">Username</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9AA3AF]" />
                  <input
                    type="text"
                    required
                    placeholder="creator_name"
                    value={username}
                    onChange={(e) => setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
                    className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] pl-10 pr-16 py-2.5 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                  />
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[12px]">
                    {checkingUsername ? (
                      <span className="text-[#9AA3AF]">Checking...</span>
                    ) : usernameAvailable === true ? (
                      <Check className="w-4 h-4 text-[#12805C]" />
                    ) : usernameAvailable === false ? (
                      <span className="text-[#E10600] font-medium">Taken</span>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Full Name Input */}
              <div className="space-y-1.5">
                <label className="text-[14px] font-medium text-[#F5F7FA] block">Display Name (Optional)</label>
                <div className="relative">
                  <Info className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9AA3AF]" />
                  <input
                    type="text"
                    placeholder="Jane Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] pl-10 pr-4 py-2.5 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150"
                  />
                </div>
              </div>

              {/* Bio Input */}
              <div className="space-y-1.5">
                <label className="text-[14px] font-medium text-[#F5F7FA] block">Bio (Optional)</label>
                <textarea
                  placeholder="Tell us about yourself..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={3}
                  className="w-full bg-[#171D27] border border-[#1E242E] rounded-[6px] p-3.5 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none focus:border-[#3B82F6] transition-colors duration-150 resize-none"
                />
              </div>
            </div>

            {error && (
              <div className="bg-[#171D27] border border-[#E10600] rounded-[6px] p-4 text-[#F5F7FA] text-[14px]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !usernameAvailable}
              className="w-full min-h-[44px] bg-[#F5F7FA] text-[#0B0E13] hover:bg-white font-semibold text-[14px] px-6 py-3 rounded-[6px] transition-colors duration-150 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <span>{loading ? 'Creating Profile...' : 'Finish Setup'}</span>
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
