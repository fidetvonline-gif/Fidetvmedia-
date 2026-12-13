import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { Send, User as UserIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

interface Message {
  id: string;
  author_id: string;
  content: string;
  created_at: string;
  profiles?: {
    username: string;
    avatar_url: string;
  };
}

export default function LiveChat({
  eventId,
  onPresenceUpdate
}: {
  eventId: string;
  onPresenceUpdate?: (count: number) => void;
}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newChat, setNewChat] = useState('');
  const [user, setUser] = useState<any>(null);
  const [presenceCount, setPresenceCount] = useState(1);
  const [reactions, setReactions] = useState<{ id: string; emoji: string }[]>([]);
  const [showScrollBottom, setShowScrollBottom] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const isAtBottom = target.scrollHeight - target.scrollTop <= target.clientHeight + 100;
    setShowScrollBottom(!isAtBottom);
  };

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    }).catch(() => {
      setUser(null);
    });

    const fetchMessages = async () => {
      try {
        const { data, error } = await supabase
          .from('comments')
          .select('*, profiles(username, avatar_url)')
          .eq('post_id', `live_${eventId}`)
          .order('created_at', { ascending: true })
          .limit(100);

        if (!error && data) {
          setMessages(data as any);
          setTimeout(scrollToBottom, 500);
        }
      } catch (e) {
        console.error("Error fetching chat history", e);
      }
    };

    fetchMessages();

    let channel: any;

    const setupChat = async () => {
      const channelName = `live-chat-${eventId}`;
      channel = supabase.channel(channelName);

      channel
        .on(
          'postgres_changes',
          {
            event: 'INSERT',
            schema: 'public',
            table: 'comments',
            filter: `post_id=eq.live_${eventId}`,
          },
          async (payload) => {
            const { data: profile } = await supabase
              .from('profiles')
              .select('username, avatar_url')
              .eq('id', payload.new.author_id)
              .single();

            const newMessage = {
              ...payload.new,
              profiles: profile,
            } as Message;

            setMessages((prev) => {
              if (prev.find(m => m.id === newMessage.id)) return prev;
              const next = [...prev, newMessage];
              return next.length > 150 ? next.slice(-150) : next;
            });
          }
        )
        .on('broadcast', { event: 'reaction' }, ({ payload }) => {
          const id = Math.random().toString(36).substring(7);
          setReactions(prev => [...prev.slice(-15), { id, emoji: payload.emoji }]);
          setTimeout(() => {
            setReactions(prev => prev.filter(r => r.id !== id));
          }, 3000);
        })
        .on('presence', { event: 'sync' }, () => {
          const state = channel.presenceState();
          const count = Object.keys(state).length;
          setPresenceCount(count || 1);
          onPresenceUpdate?.(count || 1);
        })
        .subscribe(async (status: string) => {
          if (status === 'SUBSCRIBED' && channel) {
            await channel.track({
              user_id: user?.id || `anon-${Math.random().toString(36).substring(7)}`,
              online_at: new Date().toISOString(),
            });
          }
        });
    };

    setupChat();

    return () => {
      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [eventId, user?.id]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChat.trim() || !user) return;

    const messageContent = newChat;
    setNewChat('');

    const { error } = await supabase.from('comments').insert({
      post_id: `live_${eventId}`,
      author_id: user.id,
      content: messageContent,
    });

    if (error) {
      console.error('Error sending message:', error);
    }
  };

  const sendReaction = (emoji: string) => {
    const channelName = `live-chat-${eventId}`;
    const channel = supabase.getChannels().find(c => c.topic === `realtime:${channelName}`);
    if (channel) {
      channel.send({
        type: 'broadcast',
        event: 'reaction',
        payload: { emoji }
      });

      const id = Math.random().toString(36).substring(7);
      setReactions(prev => [...prev.slice(-15), { id, emoji }]);
      setTimeout(() => {
        setReactions(prev => prev.filter(r => r.id !== id));
      }, 3000);
    }
  };

  return (
    <div className="flex flex-col h-[500px] lg:h-full bg-[#12161D] rounded-[8px] overflow-hidden border border-[#1E242E] relative">
      {/* Floating Reactions Layer */}
      <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
        {reactions.map((r) => (
          <motion.div
            key={r.id}
            initial={{ y: 400, x: 200 + Math.random() * 100, opacity: 0, scale: 0.5 }}
            animate={{
              y: -100,
              x: 200 + Math.random() * 100 + (Math.random() - 0.5) * 100,
              opacity: [0, 1, 1, 0],
              scale: [0.5, 1.2, 1, 0.8]
            }}
            transition={{ duration: 3, ease: "easeOut" }}
            className="absolute text-3xl"
          >
            {r.emoji}
          </motion.div>
        ))}
      </div>

      <div className="p-4 border-b border-[#1E242E] flex justify-between items-center bg-[#171D27] shrink-0">
        <div className="flex flex-col">
          <h3 className="font-display font-semibold text-[#F5F7FA] text-[14px] leading-none">Live Chat</h3>
          <div className="flex items-center gap-1.5 mt-1.5">
            <span className="w-2 h-2 rounded-full bg-[#E10600]" />
            <span className="text-[12px] text-[#9AA3AF] tabular-nums">{presenceCount} watching</span>
          </div>
        </div>
        <div>
          <span className="text-[12px] text-[#9AA3AF] tabular-nums">{messages.length} messages</span>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-grow overflow-y-auto p-4 space-y-4 scroll-smooth custom-scrollbar relative"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
            <div className="w-10 h-10 bg-[#171D27] border border-[#1E242E] rounded-full flex items-center justify-center">
              <UserIcon className="w-5 h-5 text-[#9AA3AF]" />
            </div>
            <p className="text-[#9AA3AF] text-[14px]">No messages yet. Start the conversation.</p>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex flex-col space-y-1",
              msg.author_id === user?.id ? "items-end" : "items-start"
            )}
          >
            <div className="flex items-center gap-2">
              <Link to={`/profile/${msg.profiles?.username}`} className="text-[12px] font-medium text-[#9AA3AF] hover:text-[#3B82F6] transition-colors">
                {msg.profiles?.username || 'User'}
              </Link>
              <span className="text-[11px] text-[#9AA3AF] tabular-nums">{format(new Date(msg.created_at), 'HH:mm')}</span>
            </div>
            <div
              className={cn(
                "px-3.5 py-2.5 rounded-[8px] text-[14px] max-w-[90%] break-words",
                msg.author_id === user?.id
                  ? "bg-[#3B82F6] text-white"
                  : "bg-[#171D27] text-[#F5F7FA] border border-[#1E242E]"
              )}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {showScrollBottom && (
          <button
            onClick={scrollToBottom}
            aria-label="Scroll to latest messages"
            className="sticky bottom-2 ml-auto block min-h-[36px] px-3 bg-[#171D27] border border-[#3B82F6] text-[#F5F7FA] rounded-[6px] text-[12px] font-medium"
          >
            Latest messages
          </button>
        )}
      </div>

      {/* Reactions Bar */}
      <div className="px-3 py-2 bg-[#0B0E13] flex items-center justify-around border-t border-[#1E242E] gap-1 shrink-0">
        {['🔥', '❤️', '👏', '😂', '😮', '🙌'].map(emoji => (
          <button
            key={emoji}
            onClick={() => sendReaction(emoji)}
            className="text-base hover:bg-[#171D27] rounded-[6px] min-h-[36px] min-w-[36px] flex items-center justify-center transition-colors"
          >
            {emoji}
          </button>
        ))}
      </div>

      <div className="p-3 bg-[#171D27] border-t border-[#1E242E] shrink-0">
        {user ? (
          <form onSubmit={sendMessage} className="flex items-center gap-2">
            <input
              type="text"
              value={newChat}
              onChange={(e) => setNewChat(e.target.value)}
              placeholder="Send a message..."
              className="flex-1 min-h-[44px] bg-[#12161D] border border-[#1E242E] rounded-[6px] px-4 py-2 text-[14px] focus:outline-none focus:border-[#3B82F6] text-[#F5F7FA] placeholder-[#9AA3AF]"
            />
            <button
              type="submit"
              disabled={!newChat.trim()}
              aria-label="Send message"
              className="min-h-[44px] min-w-[44px] bg-[#F5F7FA] hover:bg-white rounded-[6px] flex items-center justify-center text-[#0B0E13] disabled:opacity-50 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <Link
            to="/auth"
            className="inline-flex w-full min-h-[44px] items-center justify-center px-5 bg-[#F5F7FA] hover:bg-white text-[#0B0E13] font-semibold text-[14px] rounded-[6px] transition-colors"
          >
            Sign in to join chat
          </Link>
        )}
      </div>
    </div>
  );
}
