import React, { useState, useEffect } from 'react';
import { parseResponseJson } from '@/lib/api';
import { supabase } from '@/lib/supabase';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  User, Settings, Grid, Heart, MessageSquare, LogOut, Camera, 
  Edit3, AlertTriangle, Twitter, Instagram, Linkedin, X, Check, 
  ShieldCheck, ShieldAlert, Award, FileText, Calendar, Star, Send, CheckCircle2,
  Users, Plus, Image as ImageIcon, Video, Copy
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import PostCard from '@/components/PostCard';
import FollowButton from '@/components/FollowButton';
import { Post, Profile as ProfileType, Booking } from '@/types';
import { format } from 'date-fns';
import { getFriendlyErrorMessage } from '@/lib/friendlyError';

export default function Profile() {
  const { username: urlUsername } = useParams();
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'posts' | 'liked' | 'bookings'>('posts');
  const [loading, setLoading] = useState(true);
  const [followerCount, setFollowerCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);
  const [referralCount, setReferralCount] = useState(0);
  const [isOwnProfile, setIsOwnProfile] = useState(false);
  const [submittingFeedback, setSubmittingFeedback] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [rating, setRating] = useState(0);
  const [resending, setResending] = useState(false);
  
  const [isEditing, setIsEditing] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationDetails, setVerificationDetails] = useState('');
  const [sendingRequest, setSendingRequest] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editForm, setEditForm] = useState({
    bio: '',
    social_x: '',
    social_instagram: '',
    social_linkedin: ''
  });

  const [uploading, setUploading] = useState(false);
  const [copied, setCopied] = useState(false);

  const [isCreatingPost, setIsCreatingPost] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');
  const [postMediaFile, setPostMediaFile] = useState<File | null>(null);
  const [postMediaPreview, setPostMediaPreview] = useState<string | null>(null);
  const [postUploading, setPostUploading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      const currentUser = session?.user || null;
      setUser(currentUser);

      if (urlUsername) {
        await fetchUserProfileByUsername(urlUsername, currentUser);
      } else if (currentUser) {
        await fetchProfile(currentUser);
        setIsOwnProfile(true);
      } else {
        navigate('/auth');
        return;
      }
      setLoading(false);
    };

    checkUser();
  }, [navigate, urlUsername]);

  const fetchUserProfileByUsername = async (username: string, currentUser: any) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('username', username)
      .single();

    if (data) {
      setProfile(data);
      setIsOwnProfile(currentUser?.id === data.id);
      
      await Promise.all([
        fetchUserPosts(data.id),
        fetchFollowerCounts(data.id),
        fetchReferralCount(data.username)
      ]);
    } else {
      setLoading(false);
    }
  };

  const fetchFollowerCounts = async (profileId: string) => {
    try {
      const [followers, following] = await Promise.all([
        supabase.from('followers').select('*', { count: 'exact', head: true }).eq('following_id', profileId),
        supabase.from('followers').select('*', { count: 'exact', head: true }).eq('follower_id', profileId)
      ]);
      setFollowerCount(followers.count || 0);
      setFollowingCount(following.count || 0);
    } catch (e) {
      console.warn("Followers count error", e);
    }
  };

  const fetchReferralCount = async (username: string) => {
    try {
      const { count, error } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .eq('referred_by', username);
      
      if (!error) {
        setReferralCount(count || 0);
      }
    } catch (e) {
      console.warn("Referral count error", e);
    }
  };

  const fetchUserBookings = async (userId: string) => {
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (data) setBookings(data);
  };

  const submitFeedback = async (bookingId: string) => {
    if (!feedbackText.trim() || rating === 0) {
      alert('Please provide both a rating and feedback text.');
      return;
    }
    setSubmittingFeedback(bookingId);
    const { error } = await supabase
      .from('bookings')
      .update({ 
        feedback: feedbackText,
        rating: rating 
      })
      .eq('id', bookingId);
    
    if (!error) {
      setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, feedback: feedbackText, rating: rating } : b));
      setSubmittingFeedback(null);
      setFeedbackText('');
      setRating(0);
      alert('Thank you for your feedback!');
    }
  };

  const requestVerification = async () => {
    if (!user || !verificationDetails) return;
    setSendingRequest(true);
    const { error } = await supabase
      .from('profiles')
      .update({ 
        verification_requested: true, 
        verification_details: verificationDetails 
      })
      .eq('id', user.id);
    
    if (!error) {
      setProfile(prev => prev ? { ...prev, verification_requested: true, verification_details: verificationDetails } : null);
      setIsVerifying(false);
      alert('Verification request sent!');
    }
    setSendingRequest(false);
  };

  const uploadAvatar = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true);
      if (!event.target.files || event.target.files.length === 0) {
        throw new Error('You must select an image to upload.');
      }

      const file = event.target.files[0];
      const formData = new FormData();
      formData.append('file', file);
      formData.append('bucket', 'avatars');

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

      const { error: updateError } = await supabase
        .from('profiles')
        .update({ avatar_url: publicUrl })
        .eq('id', user.id);

      if (updateError) {
        throw updateError;
      }

      setProfile(prev => prev ? { ...prev, avatar_url: publicUrl } : null);
      alert('Avatar updated successfully!');
    } catch (error: any) {
      alert(getFriendlyErrorMessage(error, 'profile', 'UploadAvatar'));
    } finally {
      setUploading(false);
    }
  };

  const resendVerification = async () => {
    if (!user?.email) return;
    setResending(true);
    try {
      await supabase.auth.resend({
        type: 'signup',
        email: user.email,
      });
      alert('Verification email resent!');
    } catch (err) {
      console.error(err);
    } finally {
      setResending(false);
    }
  };

  const fetchProfile = async (currentUser: any) => {
    let { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', currentUser.id)
      .single();
    
    if (error && error.code === 'PGRST116') {
      const { safeSessionStorage } = await import('@/lib/storage');
      const referredBy = safeSessionStorage.getItem('fidetv_referral') || undefined;

      // Profile doesn't exist, create it
      const { data: newData, error: createError } = await supabase
        .from('profiles')
        .insert({
          id: currentUser.id,
          username: currentUser.email?.split('@')[0] || `user_${currentUser.id.slice(0, 5)}`,
          full_name: currentUser.user_metadata?.full_name || '',
          avatar_url: currentUser.user_metadata?.avatar_url || '',
          referred_by: referredBy,
        })
        .select()
        .single();
      
      if (!createError) {
        data = newData;
      }
    }
    
    if (data) {
      setProfile(data);
      setEditForm({
        bio: data.bio || '',
        social_x: data.social_x || '',
        social_instagram: data.social_instagram || '',
        social_linkedin: data.social_linkedin || ''
      });
      await Promise.all([
        fetchUserPosts(data.id),
        fetchUserBookings(data.id),
        fetchFollowerCounts(data.id),
        fetchReferralCount(data.username)
      ]);
    }
  };

  const fetchUserPosts = async (userId: string) => {
    const { data, error } = await supabase
      .from('posts')
      .select('*, profiles(username, avatar_url)')
      .eq('author_id', userId)
      .order('created_at', { ascending: false });

    if (data) setPosts(data as any);
  };

  const handlePostFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPostMediaFile(file);
      const url = URL.createObjectURL(file);
      setPostMediaPreview(url);
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim() || !user) return;

    setPostUploading(true);
    let media_url = '';
    let type: 'text' | 'image' | 'video' = 'text';

    if (postMediaFile) {
      const fileExt = postMediaFile.name.split('.').pop();
      const fileName = `${user.id}-${Math.random()}.${fileExt}`;
      const filePath = `post-media/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('event-thumbnails')
        .upload(filePath, postMediaFile);
          
      if (!uploadError) {
        media_url = supabase.storage.from('event-thumbnails').getPublicUrl(filePath).data.publicUrl;
        type = postMediaFile.type.startsWith('image') ? 'image' : 'video';
      }
    }

    const { error } = await supabase.from('posts').insert({
      author_id: user.id,
      content: newPostContent,
      media_url: media_url || undefined,
      type
    });

    if (!error) {
      setNewPostContent('');
      setPostMediaFile(null);
      setPostMediaPreview(null);
      setIsCreatingPost(false);
      // Refresh posts
      await fetchUserPosts(profile?.id || user.id);
    } else {
      alert(getFriendlyErrorMessage(error, 'profile', 'CreatePost'));
    }
    setPostUploading(false);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  const toggleEdit = () => {
    if (isEditing) {
      setIsEditing(false);
      if (profile) {
        setEditForm({
          bio: profile.bio || '',
          social_x: profile.social_x || '',
          social_instagram: profile.social_instagram || '',
          social_linkedin: profile.social_linkedin || ''
        });
      }
    } else {
      setIsEditing(true);
    }
  };

  const saveProfile = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const { data, error } = await supabase
        .from('profiles')
        .update({
          bio: editForm.bio,
          social_x: editForm.social_x,
          social_instagram: editForm.social_instagram,
          social_linkedin: editForm.social_linkedin,
        })
        .eq('id', user.id)
        .select()
        .single();
        
      if (error) throw error;
      if (data) setProfile(data);
      setIsEditing(false);
    } catch (err: any) {
      alert(getFriendlyErrorMessage(err, 'profile', 'SaveProfile'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B0E13] text-[#9AA3AF] text-[14px]">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 bg-[#0B0E13] text-[#F5F7FA]">
      <div className="h-48 sm:h-60 bg-[#12161D] relative border-b border-[#1E242E]">
        <div className="absolute bottom-0 left-0 right-0 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 translate-y-1/2">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 sm:gap-8">
            <div className="relative group">
              <div className="w-28 h-28 sm:w-36 sm:h-36 bg-[#171D27] rounded-full border-4 border-[#0B0E13] overflow-hidden relative z-10">
                {profile?.avatar_url ? (
                  <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#9AA3AF]">
                    <User className="w-14 h-14" />
                  </div>
                )}
                <label className={cn(
                  "absolute inset-0 bg-[#0B0E13]/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer",
                  uploading && "opacity-100 cursor-wait"
                )}>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={uploadAvatar}
                    disabled={uploading}
                  />
                  <Camera className="w-6 h-6 text-[#F5F7FA]" />
                </label>
              </div>
            </div>

            <div className="flex-grow pb-2 sm:pb-6 space-y-1 text-center sm:text-left">
              <h1 className="text-[24px] sm:text-[32px] font-display font-bold text-[#F5F7FA] tracking-tight flex items-center justify-center sm:justify-start gap-2.5">
                @{profile?.username || 'user'}
                {profile?.is_verified && <Award className="w-5 h-5 text-[#008751]" />}
              </h1>
              <div className="flex items-center justify-center sm:justify-start gap-6 text-[14px]">
                <div className="flex items-center gap-1.5">
                  <span className="text-[#F5F7FA] font-semibold tabular-nums">{followerCount}</span>
                  <span className="text-[#9AA3AF]">Followers</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[#F5F7FA] font-semibold tabular-nums">{followingCount}</span>
                  <span className="text-[#9AA3AF]">Following</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2.5 pb-2 sm:pb-6">
              {isOwnProfile ? (
                <>
                  <button
                    onClick={toggleEdit}
                    className="min-h-[44px] px-4 bg-[#171D27] border border-[#1E242E] hover:border-[#3B82F6] rounded-[6px] text-[#F5F7FA] text-[14px] font-medium flex items-center gap-2 transition-colors"
                  >
                    {isEditing ? <X className="w-4 h-4 text-[#9AA3AF]" /> : <Edit3 className="w-4 h-4 text-[#3B82F6]" />}
                    <span>{isEditing ? 'Cancel' : 'Edit'}</span>
                  </button>
                  <button
                    onClick={handleSignOut}
                    aria-label="Sign out"
                    className="min-h-[44px] min-w-[44px] bg-[#171D27] border border-[#1E242E] hover:border-[#E10600] rounded-[6px] text-[#9AA3AF] hover:text-[#E10600] flex items-center justify-center transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <FollowButton
                  targetUserId={profile?.id || ''}
                  className="min-h-[44px] px-6 rounded-[6px]"
                  onFollowChange={(active) => setFollowerCount(prev => active ? prev + 1 : prev - 1)}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-28 sm:mt-32 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-80 space-y-6">
            <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] p-6 space-y-5">
              <h3 className="font-display font-semibold text-[#F5F7FA] text-[18px]">About</h3>
                {isEditing ? (
                  <div className="space-y-4">
                    <textarea 
                      value={editForm.bio}
                      onChange={e => setEditForm({ ...editForm, bio: e.target.value })}
                      placeholder="Write a little about yourself..."
                      className="w-full bg-background border border-border-custom rounded-xl p-3 text-sm text-foreground focus:outline-none focus:border-primary/50 resize-none h-24 shadow-inner placeholder:text-text-muted"
                    />
                    <div className="space-y-3">
                      <div className="relative">
                        <Twitter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input 
                          type="text"
                          value={editForm.social_x}
                          onChange={e => setEditForm(prev => ({ ...prev, social_x: e.target.value }))}
                          placeholder="X (Twitter) Username/Link"
                          className="w-full bg-background border border-border-custom rounded-xl py-2 pl-10 pr-3 text-sm text-foreground focus:outline-none focus:border-primary/50 shadow-inner placeholder:text-text-muted"
                        />
                      </div>
                      <div className="relative">
                        <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input 
                          type="text"
                          value={editForm.social_instagram}
                          onChange={e => setEditForm(prev => ({ ...prev, social_instagram: e.target.value }))}
                          placeholder="Instagram Username/Link"
                          className="w-full bg-background border border-border-custom rounded-xl py-2 pl-10 pr-3 text-sm text-foreground focus:outline-none focus:border-primary/50 shadow-inner placeholder:text-text-muted"
                        />
                      </div>
                      <div className="relative">
                        <Linkedin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input 
                          type="text"
                          value={editForm.social_linkedin}
                          onChange={e => setEditForm(prev => ({ ...prev, social_linkedin: e.target.value }))}
                          placeholder="LinkedIn URL"
                          className="w-full bg-background border border-border-custom rounded-xl py-2 pl-10 pr-3 text-sm text-foreground focus:outline-none focus:border-primary/50 shadow-inner placeholder:text-text-muted"
                        />
                      </div>
                    </div>
                    <button 
                      onClick={saveProfile}
                      disabled={saving}
                      className="w-full bg-primary hover:bg-primary-light text-white text-xs font-bold uppercase tracking-widest py-3 rounded-xl transition-colors flex items-center justify-center space-x-2 disabled:opacity-50 shadow-lg shadow-primary/20"
                    >
                      {saving ? (
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Save Profile</span>
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="text-sm text-foreground/60 leading-relaxed font-light italic">
                      {profile?.bio || "No bio yet. Tell the community about your creative journey!"}
                    </p>
                    {(profile?.social_x || profile?.social_instagram || profile?.social_linkedin) && (
                      <div className="flex gap-4 pt-4 border-t border-border-custom">
                        {profile.social_x && (
                          <a href={profile.social_x.startsWith('http') ? profile.social_x : `https://x.com/${profile.social_x.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="text-foreground/40 hover:text-primary transition-colors">
                            <Twitter className="w-5 h-5" />
                          </a>
                        )}
                        {profile.social_instagram && (
                          <a href={profile.social_instagram.startsWith('http') ? profile.social_instagram : `https://instagram.com/${profile.social_instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer" className="text-foreground/40 hover:text-primary transition-colors">
                            <Instagram className="w-5 h-5" />
                          </a>
                        )}
                        {profile.social_linkedin && (
                          <a href={profile.social_linkedin.startsWith('http') ? profile.social_linkedin : `https://linkedin.com/in/${profile.social_linkedin}`} target="_blank" rel="noopener noreferrer" className="text-foreground/40 hover:text-primary transition-colors">
                            <Linkedin className="w-5 h-5" />
                          </a>
                        )}
                      </div>
                    )}
                  </>
                )}
                
                {!isEditing && (
                  <div className="pt-6 border-t border-border-custom space-y-4">
                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                      <span className="text-foreground/40">Joined</span>
                      <span className="text-foreground font-black">May 2026</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
                      <span className="text-foreground/40">Posts</span>
                      <span className="text-foreground font-black">{posts.length}</span>
                    </div>
                  </div>
                )}
             </div>

            <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] p-6 space-y-5">
              <h3 className="font-display font-semibold text-[#F5F7FA] text-[18px] flex items-center gap-2.5">
                <Users className="w-5 h-5 text-[#3B82F6]" />
                Referrals
              </h3>
              <div className="space-y-4">
                <div className="p-4 bg-[#171D27] border border-[#1E242E] rounded-[8px] space-y-1">
                  <p className="text-[12px] text-[#9AA3AF]">Invited Friends</p>
                  <p className="text-[28px] font-display font-bold text-[#F5F7FA] tabular-nums">{referralCount}</p>
                </div>

                {isOwnProfile && (
                  <div className="space-y-2.5">
                    <p className="text-[12px] text-[#9AA3AF]">Share your invite link</p>
                    <div className="relative">
                      <input
                        type="text"
                        readOnly
                        value={`${window.location.origin}/download?ref=${profile?.username || user?.id}`}
                        className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] py-2 pl-3 pr-11 text-[12px] text-[#9AA3AF] font-mono focus:outline-none"
                      />
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(`${window.location.origin}/download?ref=${profile?.username || user?.id}`);
                          setCopied(true);
                          setTimeout(() => setCopied(false), 2000);
                        }}
                        aria-label="Copy referral link"
                        className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 text-[#3B82F6] hover:bg-[#12161D] rounded-[6px] transition-colors"
                      >
                        {copied ? <CheckCircle2 className="w-4 h-4 text-[#12805C]" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] p-6 space-y-5">
              <h3 className="font-display font-semibold text-[#F5F7FA] text-[18px] flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#008751]" />
                Verification
              </h3>
              {profile?.is_verified ? (
                <div className="p-4 bg-[#171D27] border border-[#008751] rounded-[8px] space-y-2">
                  <div className="flex items-center gap-2 text-[#008751]">
                    <Award className="w-5 h-5" />
                    <span className="text-[13px] font-semibold">Verified Account</span>
                  </div>
                  <p className="text-[12px] text-[#9AA3AF] leading-[1.5]">Your account carries a verified FideTV badge.</p>
                </div>
              ) : profile?.verification_requested ? (
                <div className="p-4 bg-[#171D27] border border-[#1E242E] rounded-[8px] space-y-2">
                  <div className="flex items-center gap-2 text-[#3B82F6]">
                    <ShieldAlert className="w-5 h-5" />
                    <span className="text-[13px] font-semibold">Pending Review</span>
                  </div>
                  <p className="text-[12px] text-[#9AA3AF] leading-[1.5]">Your verification request is under review.</p>
                </div>
              ) : isOwnProfile ? (
                <div className="space-y-3">
                  <p className="text-[14px] text-[#9AA3AF] leading-[1.5]">Request account verification for creator and partner profiles.</p>
                  <button
                    onClick={() => setIsVerifying(true)}
                    className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] hover:border-[#3B82F6] rounded-[6px] text-[14px] font-semibold text-[#F5F7FA] transition-colors"
                  >
                    Request Verification
                  </button>
                </div>
              ) : (
                <div className="p-4 bg-[#171D27] border border-[#1E242E] rounded-[8px] text-center">
                  <p className="text-[12px] text-[#9AA3AF]">Standard Profile</p>
                </div>
              )}
            </div>
          </div>

          {/* User Feed */}
          <div className="flex-grow space-y-8">
              <div className="flex items-center space-x-8 border-b border-border-custom pb-4">
                <button 
                  onClick={() => setActiveTab('posts')}
                  className={cn(
                    "flex items-center space-x-2 pb-4 font-bold text-sm uppercase tracking-widest leading-none transition-all",
                    activeTab === 'posts' ? "text-primary border-b-2 border-primary" : "text-foreground/40 hover:text-foreground"
                  )}
                >
                  <Grid className="w-4 h-4" />
                  <span>Posts</span>
                </button>
                {isOwnProfile && (
                  <button 
                    onClick={() => setActiveTab('bookings')}
                    className={cn(
                      "flex items-center space-x-2 pb-4 font-semibold text-[14px] leading-none transition-colors",
                      activeTab === 'bookings' ? "text-[#F5F7FA] border-b-2 border-[#3B82F6]" : "text-[#9AA3AF] hover:text-[#F5F7FA]"
                    )}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>My Bookings</span>
                  </button>
                )}
                <button 
                  onClick={() => setActiveTab('liked')}
                  className={cn(
                    "flex items-center space-x-2 pb-4 font-semibold text-[14px] leading-none transition-colors",
                    activeTab === 'liked' ? "text-[#F5F7FA] border-b-2 border-[#3B82F6]" : "text-[#9AA3AF] hover:text-[#F5F7FA]"
                  )}
                >
                  <Heart className="w-4 h-4" />
                  <span>Liked</span>
                </button>
             </div>

             <div className="grid grid-cols-1 gap-6">
                {activeTab === 'posts' ? (
                  <>
                    {isOwnProfile && (
                      <div className="bg-[#12161D] rounded-[8px] p-6 mb-4 border border-[#1E242E] hover:border-[#3B82F6] transition-colors">
                        {!isCreatingPost ? (
                          <div>
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 rounded-full bg-[#171D27] border border-[#1E242E] overflow-hidden flex-shrink-0 flex items-center justify-center">
                                {profile?.avatar_url ? (
                                  <img src={profile.avatar_url} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                  <div className="w-full h-full bg-[#171D27] flex items-center justify-center text-[#F5F7FA] font-semibold text-[13px]">
                                    {profile?.username?.slice(0, 2).toUpperCase() || 'ME'}
                                  </div>
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => setIsCreatingPost(true)}
                                className="flex-grow min-h-[44px] bg-[#0B0E13] hover:border-[#3B82F6] transition-colors rounded-[6px] py-2.5 px-4 text-left text-[14px] text-[#9AA3AF] border border-[#1E242E] font-normal cursor-pointer"
                              >
                                What's on your mind, {profile?.username || 'friend'}? Share with your followers...
                              </button>
                            </div>
                            <div className="flex justify-between items-center pt-4 mt-4 border-t border-[#1E242E] font-medium text-[13px] text-[#9AA3AF]">
                              <button onClick={() => setIsCreatingPost(true)} className="flex items-center space-x-2 hover:text-[#F5F7FA] transition-colors py-2 px-3 hover:bg-[#171D27] rounded-[6px]">
                                <ImageIcon className="w-4 h-4 text-[#12805C]" />
                                <span>Photo</span>
                              </button>
                              <button onClick={() => setIsCreatingPost(true)} className="flex items-center space-x-2 hover:text-[#F5F7FA] transition-colors py-2 px-3 hover:bg-[#171D27] rounded-[6px]">
                                <Video className="w-4 h-4 text-[#E10600]" />
                                <span>Video</span>
                              </button>
                              <button onClick={() => setIsCreatingPost(true)} className="flex items-center space-x-2 hover:text-[#F5F7FA] transition-colors py-2 px-3 hover:bg-[#171D27] rounded-[6px]">
                                <Send className="w-4 h-4 text-[#3B82F6]" />
                                <span>Share</span>
                              </button>
                            </div>
                          </div>
                        ) : (
                          <motion.form
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.16 }}
                            onSubmit={handleCreatePost}
                            className="space-y-5 overflow-hidden"
                          >
                            <div className="flex justify-between items-center pb-3 border-b border-[#1E242E]">
                              <h4 className="text-[14px] font-semibold text-[#F5F7FA]">Create New Post</h4>
                              <button 
                                type="button" 
                                onClick={() => setIsCreatingPost(false)}
                                className="text-[13px] font-medium text-[#9AA3AF] hover:text-[#E10600] transition-colors"
                              >
                                Close
                              </button>
                            </div>

                            <textarea
                              value={newPostContent}
                              onChange={(e) => setNewPostContent(e.target.value)}
                              placeholder="What are you thinking about today?"
                              className="w-full bg-[#0B0E13] border border-[#1E242E] rounded-[6px] p-3.5 focus:outline-none focus:border-[#3B82F6] text-[15px] text-[#F5F7FA] placeholder:text-[#9AA3AF]/60 resize-none min-h-[120px]"
                              autoFocus
                            />
                            
                            {postMediaPreview && (
                              <div className="relative w-full aspect-video rounded-[8px] overflow-hidden bg-[#0B0E13] border border-[#1E242E]">
                                {postMediaFile?.type.startsWith('image') ? (
                                  <img src={postMediaPreview} className="w-full h-full object-cover" />
                                ) : (
                                  <video src={postMediaPreview} controls playsInline className="w-full h-full object-cover" />
                                )}
                                <button 
                                  type="button" 
                                  onClick={() => { setPostMediaFile(null); setPostMediaPreview(null); }}
                                  className="absolute top-3 right-3 p-2 bg-[#0B0E13]/85 rounded-[6px] text-[#F5F7FA] hover:text-[#E10600] transition-colors z-10 border border-[#1E242E]"
                                >
                                  <Plus className="w-4 h-4 rotate-45" />
                                </button>
                              </div>
                            )}

                            <div className="flex justify-between items-center pt-4 border-t border-[#1E242E]">
                              <div className="flex space-x-3">
                                <label className="p-2 text-[#9AA3AF] hover:text-[#3B82F6] transition-colors cursor-pointer">
                                  <input type="file" className="hidden" accept="image/*" onChange={handlePostFileChange} />
                                  <ImageIcon className="w-5 h-5" />
                                </label>
                                <label className="p-2 text-[#9AA3AF] hover:text-[#3B82F6] transition-colors cursor-pointer">
                                  <input type="file" className="hidden" accept="video/*" onChange={handlePostFileChange} />
                                  <Video className="w-5 h-5" />
                                </label>
                              </div>
                              <button
                                type="submit"
                                disabled={!newPostContent.trim() || postUploading}
                                className="min-h-[44px] px-6 bg-[#F5F7FA] text-[#0B0E13] font-semibold rounded-[6px] disabled:opacity-50 hover:bg-white transition-colors text-[14px] flex items-center space-x-2"
                              >
                                {postUploading && <div className="w-4 h-4 border-2 border-[#0B0E13] border-t-transparent rounded-full animate-spin" />}
                                <span>{postUploading ? 'Uploading...' : 'Publish'}</span>
                              </button>
                            </div>
                          </motion.form>
                        )}
                      </div>
                    )}
                    {posts.length > 0 ? (
                      posts.map((post) => <PostCard key={post.id} post={post} />)
                    ) : (
                      <div className="text-center py-16 bg-[#12161D] rounded-[8px] border border-dashed border-[#1E242E]">
                        <MessageSquare className="w-10 h-10 text-[#9AA3AF]/40 mx-auto mb-4" />
                        <h3 className="text-[18px] font-display font-semibold text-[#9AA3AF]">You haven't posted anything yet.</h3>
                      </div>
                    )}
                  </>
                ) : activeTab === 'bookings' ? (
                  bookings.length > 0 ? (
                    <div className="space-y-6">
                      {bookings.map((booking: Booking) => (
                        <div key={booking.id} className="bg-[#12161D] rounded-[8px] p-6 border border-[#1E242E] space-y-5">
                          <div className="flex flex-wrap justify-between items-start gap-4">
                            <div className="space-y-1">
                              <div className="flex items-center gap-3">
                                <span className={cn(
                                  "px-2.5 py-0.5 rounded-[4px] text-[11px] font-semibold capitalize",
                                  booking.status === 'confirmed' ? "bg-[#12805C]/15 text-[#12805C] border border-[#12805C]/30" : 
                                  booking.status === 'cancelled' ? "bg-[#E10600]/15 text-[#E10600] border border-[#E10600]/30" :
                                  "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                                )}>
                                  {booking.status}
                                </span>
                                <h4 className="text-[12px] font-mono text-[#9AA3AF]">#{booking.id.slice(0, 8)}</h4>
                              </div>
                              <h3 className="text-[18px] font-display font-semibold text-[#F5F7FA]">{booking.event_type}</h3>
                            </div>
                            <div className="text-left sm:text-right">
                              <p className="text-[14px] font-mono text-[#F5F7FA] tabular-nums">{format(new Date(booking.date), 'MMM d, yyyy')}</p>
                              <p className="text-[12px] text-[#9AA3AF] mt-0.5">Event Date</p>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-6 py-5 border-y border-[#1E242E]">
                            <div className="flex-1 space-y-1">
                              <p className="text-[12px] text-[#9AA3AF] font-medium">Requirements</p>
                              <p className="text-[14px] text-[#F5F7FA]/90 leading-relaxed line-clamp-3">"{booking.message}"</p>
                            </div>
                            {booking.budget && (
                              <div className="space-y-1">
                                <p className="text-[12px] text-[#9AA3AF] font-medium">Budget</p>
                                <p className="text-[14px] text-[#3B82F6] font-semibold tabular-nums">{booking.budget}</p>
                              </div>
                            )}
                          </div>

                          {booking.status === 'confirmed' && (
                            <div className="pt-1 space-y-4">
                              {booking.feedback ? (
                                <div className="p-5 bg-[#171D27] border border-[#1E242E] rounded-[8px] space-y-2.5">
                                  <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-2 text-[#3B82F6]">
                                      <Star className="w-4 h-4 fill-current" />
                                      <span className="text-[12px] font-semibold">Your Experience</span>
                                    </div>
                                    <div className="flex gap-1">
                                      {[1, 2, 3, 4, 5].map((star) => (
                                        <Star key={star} className={cn(
                                          "w-3.5 h-3.5",
                                          star <= (booking.rating || 0) ? "fill-[#3B82F6] text-[#3B82F6]" : "text-[#9AA3AF]/30"
                                        )} />
                                      ))}
                                    </div>
                                  </div>
                                  <p className="text-[14px] text-[#9AA3AF] leading-relaxed">"{booking.feedback}"</p>
                                </div>
                              ) : new Date(booking.date) < new Date() ? (
                                <div className="space-y-4">
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-[#9AA3AF]">
                                      <CheckCircle2 className="w-4 h-4" />
                                      <span className="text-[13px] font-medium">How was your session?</span>
                                    </div>
                                    <div className="flex gap-2">
                                      {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                          key={star}
                                          onClick={() => setRating(star)}
                                          className="transition-transform active:scale-90"
                                        >
                                          <Star className={cn(
                                            "w-5 h-5 transition-colors",
                                            star <= rating ? "fill-[#3B82F6] text-[#3B82F6]" : "text-[#9AA3AF]/30 hover:text-[#9AA3AF]"
                                          )} />
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                  <div className="relative">
                                    <textarea
                                      value={feedbackText}
                                      onChange={(e) => setFeedbackText(e.target.value)}
                                      placeholder="Tell us about your experience..."
                                      className="w-full bg-[#0B0E13] border border-[#1E242E] rounded-[6px] p-4 text-[14px] text-[#F5F7FA] focus:outline-none focus:border-[#3B82F6] transition-colors min-h-[100px] resize-none"
                                    />
                                    <button
                                      onClick={() => submitFeedback(booking.id)}
                                      disabled={submittingFeedback === booking.id || !feedbackText.trim() || rating === 0}
                                      className="absolute bottom-3 right-3 p-2.5 bg-[#F5F7FA] text-[#0B0E13] rounded-[6px] hover:bg-white transition-colors disabled:opacity-50"
                                    >
                                      {submittingFeedback === booking.id ? (
                                        <div className="w-4 h-4 border-2 border-[#0B0E13] border-t-transparent rounded-full animate-spin" />
                                      ) : (
                                        <Send className="w-4 h-4" />
                                      )}
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <div className="p-4 bg-[#0B0E13] border border-dashed border-[#1E242E] rounded-[8px] text-center">
                                  <p className="text-[12px] text-[#9AA3AF]">Feedback will be available after your session.</p>
                                </div>
                              )}
                            </div>
                          )}

                          {booking.status === 'pending' && (
                            <p className="text-[12px] text-[#9AA3AF] text-center">Your booking is currently under review. Check your email for updates.</p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16 bg-[#12161D] rounded-[8px] border border-dashed border-[#1E242E]">
                      <Calendar className="w-10 h-10 text-[#9AA3AF]/40 mx-auto mb-4" />
                      <h3 className="text-[18px] font-display font-semibold text-[#9AA3AF]">No bookings found.</h3>
                      <button onClick={() => navigate('/booking')} className="mt-5 min-h-[44px] px-5 bg-[#F5F7FA] text-[#0B0E13] rounded-[6px] text-[14px] font-semibold hover:bg-white transition-colors">Book a session</button>
                    </div>
                  )
                ) : (
                  <div className="text-center py-16 bg-[#12161D] rounded-[8px] border border-dashed border-[#1E242E]">
                    <Heart className="w-10 h-10 text-[#9AA3AF]/40 mx-auto mb-4" />
                    <h3 className="text-[18px] font-display font-semibold text-[#9AA3AF]">You haven't liked any posts yet.</h3>
                  </div>
                )}
             </div>
          </div>
        </div>
      </div>

      {isVerifying && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-[#0B0E13]/85" onClick={() => setIsVerifying(false)} />
          <div className="relative w-full max-w-lg bg-[#12161D] rounded-[8px] border border-[#1E242E] p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="space-y-1.5">
              <h2 className="text-[24px] font-display font-bold text-[#F5F7FA]">Request Verification</h2>
              <p className="text-[#9AA3AF] text-[14px]">Share supporting details or external links for review.</p>
            </div>

            <div className="space-y-2">
              <label className="text-[14px] font-medium text-[#F5F7FA] block">Supporting Details</label>
              <textarea
                value={verificationDetails}
                onChange={e => setVerificationDetails(e.target.value)}
                placeholder="Provide links or details to verify your profile..."
                className="w-full bg-[#171D27] border border-[#1E242E] rounded-[6px] p-4 text-[#F5F7FA] placeholder-[#9AA3AF] text-[14px] min-h-[120px] focus:outline-none focus:border-[#3B82F6]"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setIsVerifying(false)}
                className="flex-1 min-h-[44px] bg-[#171D27] border border-[#1E242E] hover:border-[#3B82F6] text-[14px] font-medium text-[#F5F7FA] rounded-[6px] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={requestVerification}
                disabled={sendingRequest || !verificationDetails}
                className="flex-1 min-h-[44px] bg-[#F5F7FA] hover:bg-white text-[#0B0E13] text-[14px] font-semibold rounded-[6px] transition-colors disabled:opacity-50"
              >
                {sendingRequest ? 'Sending...' : 'Submit Request'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
