import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { Send, MessageSquare, X, Headset } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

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

export default function SupportWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newChat, setNewChat] = useState('');
  const [user, setUser] = useState<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    }).catch(() => {
      setUser(null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    const fetchMessages = async () => {
      const { data } = await supabase
        .from('comments')
        .select('*, profiles(username, avatar_url)')
        .eq('post_id', `support_${user.id}`)
        .order('created_at', { ascending: true });

      if (data) setMessages(data as any);
    };

    if (isOpen) {
      fetchMessages();
    }

    const channel = supabase
      .channel(`support-${user.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'comments',
          filter: `post_id=eq.support_${user.id}`,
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

          setMessages((prev) => [...prev, newMessage]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, isOpen]);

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
      post_id: `support_${user.id}`,
      author_id: user.id,
      content: messageContent,
    });

    if (error) console.error('Error sending support message:', error);
  };

  if (!user) return null;

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-[200]">
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-[calc(100vw-2rem)] max-w-[360px] sm:w-[380px] sm:max-w-none h-[480px] bg-[#12161D] rounded-[8px] border border-[#1E242E] shadow-2xl overflow-hidden flex flex-col">
          <div className="p-4 bg-[#171D27] border-b border-[#1E242E] flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#12161D] rounded-[6px] flex items-center justify-center border border-[#1E242E]">
                <Headset className="w-4 h-4 text-[#3B82F6]" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-[#F5F7FA] text-[14px]">Live Support</h3>
                <p className="text-[12px] text-[#9AA3AF]">FideTV Desk</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close support chat"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#9AA3AF] hover:text-[#F5F7FA] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex-grow overflow-y-auto p-4 space-y-4 custom-scrollbar"
          >
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-3 px-4">
                <MessageSquare className="w-8 h-8 text-[#9AA3AF]" />
                <p className="text-[#9AA3AF] text-[13px] leading-[1.5]">
                  Send us a message and our support desk will reply here.
                </p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex flex-col space-y-1",
                    msg.author_id === user?.id ? "items-end" : "items-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[85%] px-4 py-2.5 rounded-[8px] text-[14px] leading-[1.45]",
                      msg.author_id === user?.id
                        ? "bg-[#3B82F6] text-white"
                        : "bg-[#171D27] text-[#F5F7FA] border border-[#1E242E]"
                    )}
                  >
                    {msg.content}
                  </div>
                  <span className="text-[11px] text-[#9AA3AF] tabular-nums px-1">
                    {format(new Date(msg.created_at), 'HH:mm')}
                  </span>
                </div>
              ))
            )}
          </div>

          <div className="p-4 bg-[#171D27] border-t border-[#1E242E]">
            <form onSubmit={sendMessage} className="flex items-center gap-2">
              <input
                type="text"
                value={newChat}
                onChange={(e) => setNewChat(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 min-h-[44px] bg-[#12161D] border border-[#1E242E] rounded-[6px] px-4 py-2 text-[14px] focus:outline-none focus:border-[#3B82F6] text-[#F5F7FA] placeholder-[#9AA3AF]"
              />
              <button
                type="submit"
                disabled={!newChat.trim()}
                aria-label="Send support message"
                className="min-h-[44px] min-w-[44px] bg-[#F5F7FA] hover:bg-white text-[#0B0E13] rounded-[6px] flex items-center justify-center disabled:opacity-50 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close support widget' : 'Open support widget'}
        className={cn(
          "w-12 h-12 rounded-[8px] border flex items-center justify-center shadow-2xl transition-colors duration-150",
          isOpen
            ? "bg-[#171D27] border-[#1E242E] text-[#F5F7FA]"
            : "bg-[#F5F7FA] border-[#F5F7FA] text-[#0B0E13] hover:bg-white"
        )}
      >
        {isOpen ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
      </button>
    </div>
  );
}
