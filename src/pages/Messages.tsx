import React, { useState, useEffect, useRef } from 'react';
import { parseResponseJson } from '@/lib/api';
import { supabase } from '@/lib/supabase';
import { Search, Send, User, Check, CheckCheck, EyeOff, X, Eye, Paperclip, Image as ImageIcon, Trash2, MessageSquare, DownloadCloud, Zap, ExternalLink } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { useNavigate } from 'react-router-dom';

export default function Messages() {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [profiles, setProfiles] = useState<any[]>([]);
  const [activeChat, setActiveChat] = useState<any>(null);
  const [newMessage, setNewMessage] = useState('');
  const [isViewOnce, setIsViewOnce] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deletingConversation, setDeletingConversation] = useState(false);

  const [viewingMessageId, setViewingMessageId] = useState<string | null>(null);
  const [viewedTimeout, setViewedTimeout] = useState<NodeJS.Timeout | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    if (!user) return;

    let channel: any;

    const setupSync = async () => {
      const channelName = 'direct_messages_sync';
      const existing = supabase.getChannels().find(c => c.topic === `realtime:${channelName}`);
      if (existing) {
        await supabase.removeChannel(existing);
      }

      channel = supabase
        .channel(channelName)
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'direct_messages',
          filter: `receiver_id=eq.${user.id}`
        }, () => {
          fetchData(user.id);
        })
        .on('postgres_changes', {
          event: '*',
          schema: 'public',
          table: 'direct_messages',
          filter: `sender_id=eq.${user.id}`
        }, () => {
          fetchData(user.id);
        })
        .subscribe();
    };

    setupSync();

    return () => {
      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [user]);

  const fetchUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    setUser(user);
    if (user) {
      fetchData(user.id);
    }
  };

  const fetchData = async (userId: string) => {
    setLoading(true);
    const { data: profilesData } = await supabase
      .from('profiles')
      .select('*');

    if (profilesData) {
      setProfiles(profilesData.filter(p => p.id !== userId));
    }

    const { data: msgs } = await supabase
      .from('direct_messages')
      .select(`
        *,
        sender:profiles!sender_id(id, username, avatar_url, full_name),
        receiver:profiles!receiver_id(id, username, avatar_url, full_name)
      `)
      .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
      .order('created_at', { ascending: true });

    if (msgs) {
      setMessages(msgs);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (activeChat) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, activeChat]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !activeChat || !newMessage.trim()) return;

    const msgContent = newMessage.trim();
    const msgIsViewOnce = isViewOnce;

    setNewMessage('');
    setIsViewOnce(false);

    const { data: msgData, error } = await supabase.from('direct_messages').insert({
      sender_id: user.id,
      receiver_id: activeChat.id,
      content: msgContent,
      is_view_once: msgIsViewOnce
    }).select().single();

    if (!error && msgData) {
      await supabase.from('notifications').insert({
        recipient_id: activeChat.id,
        actor_id: user.id,
        type: 'direct_message',
        resource_id: msgData.id,
        read: false
      });
    } else if (error) {
      console.error("Error sending message:", error);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user || !activeChat) return;

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append('file', file);
      formData.append('bucket', 'message-attachments');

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
      const isImage = file.type.startsWith('image/');

      const { data: msgData, error: msgError } = await supabase.from('direct_messages').insert({
        sender_id: user.id,
        receiver_id: activeChat.id,
        media_url: publicUrl,
        media_type: isImage ? 'image' : 'file',
        is_view_once: isViewOnce
      }).select().single();

      if (!msgError && msgData) {
        await supabase.from('notifications').insert({
          recipient_id: activeChat.id,
          actor_id: user.id,
          type: 'direct_message',
          resource_id: msgData.id,
          read: false
        });
      }

      setIsViewOnce(false);
    } catch (err: any) {
      console.error('Upload error:', err);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const deleteMessage = async (msgId: string) => {
    if (!window.confirm("Delete this message permanently?")) return;

    const { error } = await supabase
      .from('direct_messages')
      .delete()
      .match({ id: msgId })
      .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`);

    if (error) {
      console.error("Error deleting message:", error);
      alert("Could not delete message. You may not have permission.");
    } else {
      setMessages(prev => prev.filter(m => m.id !== msgId));
    }
  };

  const deleteConversation = async () => {
    if (!user || !activeChat) return;
    if (!window.confirm("Are you sure you want to delete this entire conversation? This cannot be undone.")) return;

    setDeletingConversation(true);
    const { error } = await supabase
      .from('direct_messages')
      .delete()
      .or(`and(sender_id.eq.${user.id},receiver_id.eq.${activeChat.id}),and(sender_id.eq.${activeChat.id},receiver_id.eq.${user.id})`);

    if (!error) {
      setActiveChat(null);
      setMessages(messages.filter(m =>
        !((m.sender_id === user.id && m.receiver_id === activeChat.id) ||
          (m.sender_id === activeChat.id && m.receiver_id === user.id))
      ));
    }
    setDeletingConversation(false);
  };

  const handleViewMessage = async (msgId: string) => {
    setViewingMessageId(msgId);

    const timeout = setTimeout(async () => {
      setViewingMessageId(null);
      await supabase.from('direct_messages')
        .update({ is_viewed: true })
        .eq('id', msgId);
    }, 5000);

    setViewedTimeout(timeout);
  };

  const closeViewedMessage = async (msgId: string) => {
    if (viewedTimeout) clearTimeout(viewedTimeout);
    setViewingMessageId(null);
    await supabase.from('direct_messages')
      .update({ is_viewed: true })
      .eq('id', msgId);
  };

  const getRecentContacts = () => {
    const sortedMsgs = [...messages].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    const contactsMap = new Map();

    sortedMsgs.forEach(msg => {
      const otherUser = msg.sender_id === user?.id ? msg.receiver : msg.sender;
      if (otherUser && !contactsMap.has(otherUser.id)) {
        contactsMap.set(otherUser.id, {
          profile: otherUser,
          lastMessage: msg
        });
      }
    });

    return Array.from(contactsMap.values());
  };

  const recentContacts = getRecentContacts();

  const displayContacts = searchQuery
    ? profiles.filter(p => (p.username || '').toLowerCase().includes(searchQuery.toLowerCase()) || (p.full_name || '').toLowerCase().includes(searchQuery.toLowerCase())).map(p => ({ profile: p, lastMessage: null }))
    : recentContacts;

  const activeChatMessages = activeChat
    ? messages.filter(m =>
        (m.sender_id === user?.id && m.receiver_id === activeChat.id) ||
        (m.sender_id === activeChat.id && m.receiver_id === user?.id)
      )
    : [];

  const viewingMessage = messages.find(m => m.id === viewingMessageId);

  if (!user) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-[#0B0E13]">
        <p className="text-[#F5F7FA] text-[16px]">Please sign in to view messages.</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 h-[calc(100vh-100px)]">
      <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] overflow-hidden flex h-full">
        {/* Sidebar */}
        <div className={`
          w-full md:w-88 border-r border-[#1E242E] flex flex-col bg-[#12161D]
          ${activeChat ? 'hidden md:flex' : 'flex'}
        `}>
          <div className="p-5 border-b border-[#1E242E] space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-[24px] font-display font-bold text-[#F5F7FA]">Messages</h1>
              <div className="w-9 h-9 bg-[#171D27] border border-[#1E242E] rounded-[6px] flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-[#3B82F6]" />
              </div>
            </div>

            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9AA3AF]" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full min-h-[44px] bg-[#171D27] border border-[#1E242E] rounded-[6px] py-2 pl-10 pr-4 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:border-[#3B82F6] outline-none"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-2">
            {loading ? (
              <div className="py-12 text-center text-[14px] text-[#9AA3AF]">
                Loading conversations...
              </div>
            ) : displayContacts.length > 0 ? (
              displayContacts.map((contact: any) => {
                const isActive = activeChat?.id === contact.profile.id;
                const unread = contact.lastMessage && contact.lastMessage.receiver_id === user.id && !contact.lastMessage.is_view_once && !contact.lastMessage.is_viewed;

                return (
                  <div
                    key={contact.profile.id}
                    onClick={() => setActiveChat(contact.profile)}
                    className={`
                      w-full flex items-center justify-between p-3 rounded-[8px] transition-colors cursor-pointer border
                      ${isActive
                        ? 'bg-[#171D27] border-[#3B82F6]'
                        : 'bg-[#12161D] hover:bg-[#171D27] border-[#1E242E]'
                      }
                    `}
                  >
                    <div className="flex items-center gap-3 overflow-hidden text-left w-full">
                      <div
                        className="relative cursor-pointer shrink-0"
                        title="View Profile"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (contact.profile.username) {
                            navigate(`/profile/${contact.profile.username}`);
                          }
                        }}
                      >
                        <div className="w-11 h-11 rounded-full overflow-hidden bg-[#171D27] border border-[#1E242E]">
                          {contact.profile.avatar_url ? (
                            <img src={contact.profile.avatar_url} alt={contact.profile.username} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <User className="w-5 h-5 text-[#9AA3AF]" />
                            </div>
                          )}
                        </div>
                        {unread && (
                          <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-[#3B82F6] rounded-full border-2 border-[#12161D]" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex justify-between items-center mb-0.5 gap-2">
                          <span
                            className="font-semibold text-[#F5F7FA] text-[14px] truncate hover:text-[#3B82F6] transition-colors cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (contact.profile.username) {
                                navigate(`/profile/${contact.profile.username}`);
                              }
                            }}
                          >
                            {contact.profile.full_name || contact.profile.username}
                          </span>
                          {contact.lastMessage ? (
                            <span className="text-[11px] text-[#9AA3AF] shrink-0">
                              {formatDistanceToNow(new Date(contact.lastMessage.created_at))}
                            </span>
                          ) : (
                            <span className="text-[11px] text-[#3B82F6] font-medium shrink-0">
                              New
                            </span>
                          )}
                        </div>
                        {contact.lastMessage ? (
                          <div className={`text-[12px] truncate ${unread ? 'text-[#F5F7FA] font-semibold' : 'text-[#9AA3AF]'}`}>
                            {contact.lastMessage.sender_id === user.id && <span className="text-[#3B82F6] mr-1">You:</span>}
                            {contact.lastMessage.is_view_once
                              ? 'View-once message'
                              : contact.lastMessage.content || 'Sent an attachment'}
                          </div>
                        ) : (
                          <div className="text-[12px] text-[#9AA3AF]">
                            No messages yet
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 space-y-2">
                <Search className="w-6 h-6 text-[#9AA3AF] mx-auto" />
                <p className="text-[#9AA3AF] text-[14px]">No users found</p>
              </div>
            )}
          </div>
        </div>

        {/* Chat Area */}
        {activeChat ? (
          <div className="flex-1 flex flex-col h-full bg-[#0B0E13]">
            <div className="px-5 py-3.5 border-b border-[#1E242E] flex items-center gap-3 bg-[#12161D]">
              <button
                onClick={() => setActiveChat(null)}
                aria-label="Back to conversations"
                className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center -ml-2 text-[#9AA3AF] hover:text-[#F5F7FA]"
              >
                <X className="w-5 h-5" />
              </button>
              <div
                className="w-10 h-10 rounded-full overflow-hidden bg-[#171D27] shrink-0 cursor-pointer border border-[#1E242E]"
                onClick={() => {
                  if (activeChat.username) {
                    navigate(`/profile/${activeChat.username}`);
                  }
                }}
              >
                {activeChat.avatar_url ? (
                  <img src={activeChat.avatar_url} alt={activeChat.username} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <User className="w-5 h-5 text-[#9AA3AF]" />
                  </div>
                )}
              </div>
              <div
                className="cursor-pointer min-w-0"
                onClick={() => {
                  if (activeChat.username) {
                    navigate(`/profile/${activeChat.username}`);
                  }
                }}
              >
                <h3 className="font-display font-semibold text-[#F5F7FA] hover:text-[#3B82F6] transition-colors flex items-center gap-1.5 text-[16px] leading-tight">
                  <span className="truncate">{activeChat.full_name || activeChat.username}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
                </h3>
                <p className="text-[12px] text-[#9AA3AF]">@{activeChat.username}</p>
              </div>

              <div className="ml-auto flex items-center gap-2">
                <button
                  onClick={() => {
                    if (activeChat.username) {
                      navigate(`/profile/${activeChat.username}`);
                    }
                  }}
                  className="min-h-[36px] px-3.5 bg-[#171D27] hover:border-[#3B82F6] border border-[#1E242E] rounded-[6px] text-[12px] font-medium text-[#F5F7FA] transition-colors flex items-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Profile</span>
                </button>

                <button
                  onClick={deleteConversation}
                  disabled={deletingConversation}
                  aria-label="Delete Conversation"
                  className="min-h-[36px] min-w-[36px] flex items-center justify-center text-[#9AA3AF] hover:text-[#E10600] transition-colors rounded-[6px] border border-[#1E242E] bg-[#171D27]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4 flex flex-col">
              {activeChatMessages.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                  <Zap className="w-8 h-8 text-[#3B82F6] mb-3" />
                  <h3 className="text-[18px] font-display font-semibold text-[#F5F7FA] mb-1">No messages yet</h3>
                  <p className="text-[#9AA3AF] text-[14px]">Start a conversation with @{activeChat.username}</p>
                </div>
              ) : activeChatMessages.map((msg: any) => {
                const isMine = msg.sender_id === user.id;

                return (
                  <div key={msg.id} className={`flex flex-col group ${isMine ? 'items-end' : 'items-start'}`}>
                    <div className="flex items-center gap-2 max-w-[85%]">
                      {isMine && !msg.is_view_once && (
                        <button
                          onClick={() => deleteMessage(msg.id)}
                          aria-label="Delete message"
                          className="opacity-0 group-hover:opacity-100 p-1.5 text-[#9AA3AF] hover:text-[#E10600] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                      {!isMine && (
                        <button
                          onClick={() => deleteMessage(msg.id)}
                          aria-label="Delete message"
                          className="opacity-0 group-hover:opacity-100 p-1.5 text-[#9AA3AF] hover:text-[#E10600] transition-colors order-last"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}

                      {msg.is_view_once ? (
                        <div className={`p-1 rounded-[8px] border ${isMine ? 'bg-[#171D27] border-[#3B82F6]' : 'bg-[#12161D] border-[#1E242E]'}`}>
                          {isMine ? (
                            <div className="px-4 py-3 text-[14px] text-[#9AA3AF] flex items-center gap-3">
                              <EyeOff className="w-4 h-4 text-[#3B82F6]" />
                              <div>
                                <span className="font-medium text-[#F5F7FA] block">View-once sent</span>
                                {msg.is_viewed && <span className="text-[11px] text-[#3B82F6]">Recipient opened</span>}
                              </div>
                            </div>
                          ) : msg.is_viewed ? (
                            <div className="px-4 py-3 text-[14px] text-[#9AA3AF] flex items-center gap-2">
                              <EyeOff className="w-4 h-4" />
                              Message viewed
                            </div>
                          ) : (
                            <button
                              onClick={() => handleViewMessage(msg.id)}
                              className="px-5 py-3 text-[14px] text-[#F5F7FA] font-semibold flex items-center gap-3 hover:bg-[#171D27] rounded-[6px] transition-colors"
                            >
                              <Eye className="w-5 h-5 text-[#3B82F6]" />
                              <div className="text-left">
                                <span className="block">Tap to view</span>
                                <span className="text-[11px] text-[#9AA3AF] font-normal">Disappears after viewing</span>
                              </div>
                            </button>
                          )}
                        </div>
                      ) : (
                        <div className={`px-4 py-3 rounded-[8px] text-[14px] leading-[1.5] ${isMine ? 'bg-[#3B82F6] text-white' : 'bg-[#12161D] text-[#F5F7FA] border border-[#1E242E]'}`}>
                          {msg.media_url && (
                            <div className="mb-2">
                              {msg.media_type === 'image' ? (
                                <a href={msg.media_url} target="_blank" rel="noopener noreferrer" className="block rounded-[6px] overflow-hidden border border-[#1E242E]">
                                  <img src={msg.media_url} alt="Shared" className="w-full h-auto max-h-[360px] object-cover" />
                                </a>
                              ) : (
                                <a
                                  href={msg.media_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-3 p-3 bg-[#171D27] rounded-[6px] text-[#F5F7FA] border border-[#1E242E] hover:border-[#3B82F6]"
                                >
                                  <Paperclip className="w-4 h-4 text-[#3B82F6] shrink-0" />
                                  <div className="flex flex-col min-w-0 flex-1">
                                    <span className="text-[13px] font-semibold truncate">File Attachment</span>
                                    <span className="text-[11px] text-[#9AA3AF]">Download file</span>
                                  </div>
                                  <DownloadCloud className="w-4 h-4 text-[#9AA3AF]" />
                                </a>
                              )}
                            </div>
                          )}
                          {msg.content && <p className="whitespace-pre-wrap">{msg.content}</p>}
                        </div>
                      )}
                    </div>

                    <div className={`flex items-center gap-1.5 mt-1 px-1 ${isMine ? 'flex-row-reverse' : 'flex-row'}`}>
                      <span className="text-[11px] text-[#9AA3AF]">
                        {formatDistanceToNow(new Date(msg.created_at))} ago
                      </span>
                      {isMine && !msg.is_deleted && (
                        msg.is_viewed ? <CheckCheck className="w-3.5 h-3.5 text-[#3B82F6]" /> : <Check className="w-3.5 h-3.5 text-[#9AA3AF]" />
                      )}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-[#12161D] border-t border-[#1E242E]">
              <form onSubmit={handleSendMessage} className="flex items-end gap-2">
                <input
                  type="file"
                  hidden
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                  aria-label="Attach file"
                  className="min-h-[44px] min-w-[44px] shrink-0 bg-[#171D27] border border-[#1E242E] text-[#9AA3AF] rounded-[6px] flex items-center justify-center hover:text-[#F5F7FA] hover:border-[#3B82F6] transition-colors"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
                <div className="flex-1 bg-[#171D27] border border-[#1E242E] rounded-[6px] overflow-hidden focus-within:border-[#3B82F6] transition-colors">
                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="w-full bg-transparent px-4 py-2.5 text-[14px] text-[#F5F7FA] placeholder-[#9AA3AF] focus:outline-none resize-none max-h-32 min-h-[44px]"
                    rows={1}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage(e);
                      }
                    }}
                  />
                  <div className="px-3 pb-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setIsViewOnce(!isViewOnce)}
                      className={`inline-flex items-center gap-1.5 text-[12px] font-medium px-2.5 py-1 rounded-[6px] transition-colors ${
                        isViewOnce ? 'bg-[#3B82F6] text-white' : 'bg-[#12161D] text-[#9AA3AF] hover:text-[#F5F7FA] border border-[#1E242E]'
                      }`}
                    >
                      <EyeOff className="w-3.5 h-3.5" />
                      View Once
                    </button>
                    <span className="text-[11px] text-[#9AA3AF]">Enter to send</span>
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  aria-label="Send message"
                  className="min-h-[44px] min-w-[44px] shrink-0 bg-[#F5F7FA] hover:bg-white text-[#0B0E13] rounded-[6px] flex items-center justify-center disabled:opacity-50 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="hidden md:flex flex-1 items-center justify-center flex-col text-center p-8 bg-[#0B0E13]">
            <div className="w-16 h-16 bg-[#12161D] rounded-[8px] flex items-center justify-center mb-4 border border-[#1E242E]">
              <MessageSquare className="w-7 h-7 text-[#3B82F6]" />
            </div>
            <h2 className="text-[24px] font-display font-bold text-[#F5F7FA] mb-2">Select a conversation</h2>
            <p className="text-[#9AA3AF] text-[14px] max-w-xs">
              Pick a contact from the sidebar or search to start messaging.
            </p>
          </div>
        )}
      </div>

      {/* View Once Modal */}
      {viewingMessageId && viewingMessage && (
        <div className="fixed inset-0 z-[9999] bg-[#0B0E13]/95 flex flex-col items-center justify-center p-4 sm:p-8">
          <button
            onClick={() => closeViewedMessage(viewingMessage.id)}
            aria-label="Close view once message"
            className="absolute top-6 right-6 min-h-[44px] min-w-[44px] bg-[#12161D] border border-[#1E242E] rounded-[6px] flex items-center justify-center text-[#F5F7FA] hover:border-[#3B82F6]"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="max-w-2xl w-full text-center space-y-4">
            <p className="text-[#3B82F6] text-[12px] font-medium">View Once Message</p>
            <div className="bg-[#12161D] border border-[#1E242E] rounded-[8px] p-8 sm:p-12 shadow-2xl">
              <p className="text-[20px] sm:text-[28px] font-display font-medium text-[#F5F7FA] leading-[1.35]">
                {viewingMessage.content}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
