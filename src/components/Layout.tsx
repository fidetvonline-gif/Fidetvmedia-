import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  PlayCircle,
  Briefcase,
  Info,
  Mail,
  LayoutDashboard,
  LogOut,
  User,
  Headset,
  Home as HomeIcon,
  DownloadCloud,
  Megaphone,
  Construction,
Newspaper, Clapperboard, LayoutGrid, Trophy,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { safeLocalStorage } from '@/lib/storage';
import { cn } from '@/lib/utils';
import FideTvLogo from '@/components/FideTvLogo';
import NotificationTray from '@/components/NotificationTray';
import LiveEventBanner from '@/components/LiveEventBanner';
import PromotionPopup from '@/components/PromotionPopup';
import FeaturedChannelPopup from '@/components/FeaturedChannelPopup';
import MobileBottomNav from '@/components/MobileBottomNav';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [hasProfileSet, setHasProfileSet] = useState<boolean | null>(null);
  const [isStandalone, setIsStandalone] = useState(false);
    const [showEventBanner, setShowEventBanner] = useState(true);
  const [showComingSoon, setShowComingSoon] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const standsAlone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone ||
      document.referrer.includes('android-app://');
    setIsStandalone(standsAlone);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.classList.add('dark');
    safeLocalStorage.setItem('fidetv-theme', 'dark');
  }, []);

  useEffect(() => {
    const fetchEventBannerStatus = async () => {
      try {
        const { data, error } = await supabase
          .from('site_settings')
          .select('*')
          .eq('key', 'enable_event_banner')
          .single();

        if (!error && data) {
          setShowEventBanner(data.value !== 'false');
        }
      } catch (err) {
        console.error('Error fetching banner status:', err);
      }
    };
    fetchEventBannerStatus();
  }, []);

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data: { session } }) => {
        setUser(session?.user ?? null);
        if (session?.user) {
          checkProfile(session.user.id, session.user.email);
        }
      })
      .catch(() => {
        setUser(null);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        checkProfile(session.user.id, session.user.email);
      } else {
        setHasProfileSet(null);
        setIsAdmin(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    if (user) {
      checkProfile(user.id, user.email);
    }
  }, [location.pathname, user]);

  const checkProfile = async (userId: string, email?: string) => {
    const publicPaths = [
      '/',
      '/news',
      '/auth',
      '/onboarding',
      '/policies',
      '/about',
      '/contact',
      '/services',
      '/admin',
      '/profile',
      '/download',
      '/advertise',
      '/spaces',
      '/community',
      '/content', '/movies',
    ];
    const isPublicPath = publicPaths.some(
      (path) =>
        location.pathname === path ||
        (path !== '/' && (location.pathname.startsWith(path) || location.pathname.startsWith('/news')))
    );

    if (['fidetvonline@gmail.com', 'fidelissibe@gmail.com'].includes(email)) setIsAdmin(true);

    if (hasProfileSet !== null && isPublicPath) {
      return;
    }

    const { data } = await supabase
      .from('profiles')
      .select('username, role')
      .eq('id', userId)
      .single();

    if (data?.role === 'blogger' || data?.role === 'admin') {
      setIsAdmin(true);
    }

    if (data?.username) {
      setHasProfileSet(true);
    } else {
      setHasProfileSet(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/', icon: HomeIcon },
    { name: 'Live TV', path: '/live', icon: PlayCircle, id: 'nav-live' },
    { name: 'News', path: '/news', icon: Newspaper }, { name: 'Movies', path: '/movies', icon: Clapperboard },
    { name: 'Services', path: '/services', icon: Briefcase },
    { name: 'Advertise', path: '/advertise', icon: Megaphone },
    { name: 'Content', path: '/content', icon: LayoutDashboard, id: 'nav-content' },
    { name: 'Fidesave', path: '/fidesave', icon: DownloadCloud },    { name: 'FideSpace', path: '/fidespace', icon: Headset },
    { name: 'Scores', path: '/live-scores', icon: Trophy },
    { name: 'Tools', path: '/tools', icon: Construction },
    { name: 'How To', path: '/how-to', icon: Construction },
    { name: 'Apps', path: '/apps', icon: LayoutGrid },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Contact', path: '/contact', icon: Mail },
  ];

  if (isAdmin) {
    navLinks.push({ name: 'Admin', path: '/admin', icon: LayoutDashboard, id: 'nav-admin' });
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0E13] text-[#F5F7FA] overflow-x-clip selection:bg-[#3B82F6]/30">
      <PromotionPopup />
      <FeaturedChannelPopup />

      <header
        className={cn(
          'sticky top-0 left-0 right-0 bg-[#0B0E13] border-b border-[#1E242E]',
          isMenuOpen ? 'z-[99999]' : 'z-[1000]'
        )}
      >
        {location.pathname !== '/live' && showEventBanner && <LiveEventBanner />}
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex justify-between h-16 items-center gap-4">
            <Link to="/" className="flex items-center shrink-0 gap-2.5 text-[#F5F7FA] focus-visible:outline-2 focus-visible:outline-[#3B82F6] rounded-[6px]">
              <span className="w-8 h-8 flex items-center justify-center">
                <FideTvLogo className="w-full h-full" />
              </span>
              <span className="font-display font-bold text-xl tracking-tight text-[#F5F7FA]">
                FideTV
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-4 xl:gap-5">
              {navLinks.map((link) => {
                const isActive =
                  location.pathname === link.path ||
                  (link.path !== '/' && location.pathname.startsWith(link.path));
                return (
                  <Link
                    key={link.path}
                    id={link.id}
                    to={link.path}
                    className={cn(
                      'text-sm font-medium transition-colors duration-150 ease-out py-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#3B82F6] rounded-[4px]',
                      isActive ? 'text-[#3B82F6]' : 'text-[#9AA3AF] hover:text-[#F5F7FA]'
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Right Actions */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              {!isStandalone && (
                <Link
                  to="/download"
                  aria-label="Download App"
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center text-[#9AA3AF] hover:text-[#3B82F6] rounded-[6px] transition-colors duration-150 ease-out"
                >
                  <DownloadCloud className="w-5 h-5" />
                </Link>
              )}

              {user ? (
                <div className="flex items-center gap-2">
                  <NotificationTray />
                  <Link
                    to="/profile"
                    aria-label="Profile"
                    className="w-10 h-10 rounded-full bg-[#171D27] border border-[#1E242E] flex items-center justify-center overflow-hidden hover:border-[#3B82F6] transition-colors duration-150 ease-out"
                  >
                    {user.user_metadata?.avatar_url ? (
                      <img src={user.user_metadata.avatar_url} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-4 h-4 text-[#9AA3AF]" />
                    )}
                  </Link>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    aria-label="Sign Out"
                    className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[6px] text-[#9AA3AF] hover:text-[#F5F7FA] hover:bg-[#171D27] transition-colors duration-150 ease-out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Link
                  to="/auth"
                  className="min-h-[44px] px-4 inline-flex items-center justify-center bg-[#F5F7FA] text-[#0B0E13] hover:bg-[#E5E7EB] text-sm font-semibold rounded-[6px] transition-colors duration-150 ease-out"
                >
                  Sign In
                </Link>
              )}
            </div>

            {/* Mobile / Tablet Actions */}
            <div className="lg:hidden flex items-center gap-2">
              {user ? (
                <Link
                  to="/profile"
                  aria-label="Profile"
                  className="w-10 h-10 rounded-full bg-[#171D27] border border-[#1E242E] flex items-center justify-center overflow-hidden"
                >
                  {user.user_metadata?.avatar_url ? (
                    <img src={user.user_metadata.avatar_url} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-4 h-4 text-[#9AA3AF]" />
                  )}
                </Link>
              ) : (
                <Link
                  to="/auth"
                  className="min-h-[44px] px-4 inline-flex items-center justify-center bg-[#F5F7FA] text-[#0B0E13] text-sm font-semibold rounded-[6px]"
                >
                  Sign In
                </Link>
              )}
              <button
                type="button"
                onClick={() => setIsMenuOpen(true)}
                aria-label="Open navigation menu"
                className="inline-flex lg:hidden min-h-[44px] px-3.5 items-center justify-center bg-[#12161D] border border-[#1E242E] hover:border-[#3B82F6] text-sm font-medium text-[#F5F7FA] rounded-[6px] transition-colors duration-150"
              >
                Menu
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-[9990] bg-black/70 lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-[360px] z-[9999] bg-[#12161D] border-l border-[#1E242E] lg:hidden flex flex-col"
            >
              <div className="px-6 h-16 flex items-center justify-between border-b border-[#1E242E]">
                <div className="flex items-center gap-2.5">
                  <FideTvLogo className="w-6 h-6 text-[#F5F7FA]" />
                  <span className="font-display font-semibold text-base text-[#F5F7FA]">FideTV</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close Menu"
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[6px] bg-[#171D27] border border-[#1E242E] text-[#F5F7FA]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav aria-label="Drawer navigation" className="flex-grow overflow-y-auto p-5 space-y-6">
                <div className="space-y-1">
                  {navLinks.map((link) => {
                    const isActive = location.pathname === link.path;
                    return (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={() => setIsMenuOpen(false)}
                        className={cn(
                          'flex items-center gap-3 px-4 min-h-[44px] rounded-[6px] text-sm font-semibold transition-colors duration-150 ease-out',
                          isActive
                            ? 'bg-[#171D27] text-[#3B82F6] border border-[#1E242E]'
                            : 'text-[#9AA3AF] hover:bg-[#171D27] hover:text-[#F5F7FA]'
                        )}
                      >
                        {link.icon && <link.icon className="w-4 h-4 shrink-0" />}
                        <span>{link.name}</span>
                      </Link>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-[#1E242E] space-y-2">
                  {!isStandalone && (
                    <Link
                      to="/download"
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-3 px-4 min-h-[44px] rounded-[6px] bg-[#171D27] border border-[#1E242E] text-sm font-medium text-[#F5F7FA]"
                    >
                      <DownloadCloud className="w-4 h-4 text-[#3B82F6]" />
                      <span>Download App</span>
                    </Link>
                  )}

                  {user ? (
                    <div className="space-y-2">
                      <Link
                        to="/profile"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-3 px-4 min-h-[44px] rounded-[6px] bg-[#171D27] border border-[#1E242E] text-sm font-medium text-[#F5F7FA]"
                      >
                        <User className="w-4 h-4 text-[#3B82F6]" />
                        <span>My Account</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          handleSignOut();
                          setIsMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 min-h-[44px] rounded-[6px] bg-[#171D27] border border-[#1E242E] text-sm font-medium text-[#E10600]"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  ) : (
                    <Link
                      to="/auth"
                      onClick={() => setIsMenuOpen(false)}
                      className="w-full min-h-[44px] inline-flex items-center justify-center bg-[#F5F7FA] text-[#0B0E13] font-semibold text-sm rounded-[6px]"
                    >
                      Sign In
                    </Link>
                  )}
                </div>
              </nav>

              <div className="px-6 py-4 border-t border-[#1E242E] text-xs text-[#9AA3AF]">
                &copy; {new Date().getFullYear()} FideTV Media
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <MobileBottomNav onActionClick={() => setIsMenuOpen(true)} />

      <main className="flex-grow pb-16 md:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {location.pathname !== '/messages' &&
        location.pathname !== '/live-chat' &&
        !location.pathname.startsWith('/community') && (
          <footer className="bg-[#12161D] border-t border-[#1E242E] py-12 md:py-[72px]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 text-[#F5F7FA] flex items-center justify-center">
                      <FideTvLogo className="w-full h-full" />
                    </div>
                    <span className="font-display font-bold text-lg text-[#F5F7FA]">FideTV</span>
                  </div>
                  <p className="text-[#9AA3AF] text-sm leading-relaxed">
                    Digital broadcasting network and creative production studio.
                  </p>
                  <div className="text-xs text-[#9AA3AF] space-y-1">
                    <div>CAC Registered · BN 3647744</div>
                    <div>SMEDAN Certified · SUIN28515358</div>
                  </div>
                </div>

                <div>
                  <h4 className="font-display font-semibold text-sm text-[#F5F7FA] mb-4">Broadcast & Media</h4>
                  <ul className="space-y-2.5 text-sm text-[#9AA3AF]">
                    <li>
                      <Link to="/live" className="hover:text-[#3B82F6] transition-colors duration-150">
                        Live Channels
                      </Link>
                    </li>
                    <li>
                      <Link to="/content" className="hover:text-[#3B82F6] transition-colors duration-150">
                        Featured Work
                      </Link>
                    </li>
                    <li>
                      <Link to="/news" className="hover:text-[#3B82F6] transition-colors duration-150">
                        Latest News
                      </Link>
                    </li>
                    <li>
                      <Link to="/movies" className="hover:text-[#3B82F6] transition-colors duration-150">
                        Movies
                      </Link>
                    </li>
                    <li>
                      <Link to="/live-scores" className="hover:text-[#3B82F6] transition-colors duration-150">
                        Live Scores
                      </Link>
                    </li>
                    <li>
                      <Link to="/match-centre" className="hover:text-[#3B82F6] transition-colors duration-150">
                        Match Centre
                      </Link>
                    </li>
                    <li>
                      <Link to="/fidesave" className="hover:text-[#3B82F6] transition-colors duration-150">
                        Fidesave Downloader
                      </Link>
                    </li>
                    <li>
                      <Link to="/advertise" className="hover:text-[#3B82F6] transition-colors duration-150">
                        Advertise
                      </Link>
                    </li>
                  </ul>
                </div>

                {!isStandalone && (
                  <div>
                    <h4 className="font-display font-semibold text-sm text-[#F5F7FA] mb-4">Company</h4>
                    <ul className="space-y-2.5 text-sm text-[#9AA3AF]">
                      <li>
                        <Link to="/services" className="hover:text-[#3B82F6] transition-colors duration-150">
                          Agency Services
                        </Link>
                      </li>
                      <li>
                        <Link to="/apps" className="hover:text-[#3B82F6] transition-colors duration-150">
                          Our Apps
                        </Link>
                      </li>
                      <li>
                        <Link to="/tools" className="hover:text-[#3B82F6] transition-colors duration-150">
                          Free File Tools
                        </Link>
                      </li>
                      <li>
                        <Link to="/how-to" className="hover:text-[#3B82F6] transition-colors duration-150">
                          How-To Guides
                        </Link>
                      </li>
                      <li>
                        <Link to="/book" className="hover:text-[#3B82F6] transition-colors duration-150">
                          Book: Earn with AI
                        </Link>
                      </li>
                      <li>
                        <Link to="/about" className="hover:text-[#3B82F6] transition-colors duration-150">
                          About FideTV
                        </Link>
                      </li>
                      <li>
                        <Link to="/booking" className="hover:text-[#3B82F6] transition-colors duration-150">
                          Book Production
                        </Link>
                      </li>
                      <li>
                        <Link to="/website-design-nigeria" className="hover:text-[#3B82F6] transition-colors duration-150">
                          Website Design Nigeria
                        </Link>
                      </li>
                      <li>
                        <Link to="/watch-live-tv-nigeria" className="hover:text-[#3B82F6] transition-colors duration-150">
                          Watch Live TV in Nigeria
                        </Link>
                      </li>
                      <li>
                        <Link to="/download" className="hover:text-[#3B82F6] transition-colors duration-150">
                          Download
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}

                <div>
                  <h4 className="font-display font-semibold text-sm text-[#F5F7FA] mb-4">Contact</h4>
                  <ul className="space-y-2.5 text-sm text-[#9AA3AF]">
                    <li>Uyo, Akwa Ibom, Nigeria</li>
                    <li>
                      <a href="mailto:fidetvonline@gmail.com" className="hover:text-[#3B82F6] transition-colors duration-150">
                        fidetvonline@gmail.com
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://wa.me/2348124323608?text=Hi%20FideTV%2C%20I%20want%20updates.%20My%20name%20is%20"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#3B82F6] transition-colors duration-150"
                      >
                        WhatsApp updates: 08124323608
                      </a>
                    </li>
                    <li>
                      <a href="tel:+2348124323608" className="hover:text-[#3B82F6] transition-colors duration-150">
                        Phone: 08124323608
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://youtube.com/@fidetvmedia?si=JkdixDjpkGPah9ay"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#3B82F6] transition-colors duration-150"
                      >
                        YouTube Channel
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#1E242E] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex flex-wrap items-center gap-4">
                  <p className="text-xs text-[#9AA3AF] whitespace-nowrap">
                    &copy; {new Date().getFullYear()} <a href="https://fidelissibe.fidetv.online/" target="_blank" rel="noopener noreferrer" className="hover:text-[#FF8C00] transition-colors">FideTV Media Studio</a>. All rights reserved.
                  </p>
                  <div className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-gray-400 flex items-center gap-1.5"><span>Audience measured with</span><Link to="/policies" className="text-[#F5F7FA] font-medium hover:text-[#FF8C00] transition-colors">Google Analytics</Link></div>
                </div>
                <div className="flex items-center gap-5 text-xs text-[#9AA3AF]">
                  <Link to="/profile" className="hover:text-[#3B82F6] transition-colors duration-150 inline-flex items-center gap-1.5">
                    <Headset className="w-3.5 h-3.5" />
                    Support
                  </Link>
                  <Link to="/policies" className="hover:text-[#3B82F6] transition-colors duration-150">
                    Privacy
                  </Link>
                  <Link to="/policies" className="hover:text-[#3B82F6] transition-colors duration-150">
                    Terms
                  </Link>
                </div>
              </div>
            </div>
          </footer>
        )}

      <AnimatePresence>
        {showComingSoon && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="fixed inset-0 z-[100000] bg-black/75 flex items-center justify-center p-4"
            onClick={() => setShowComingSoon(false)}
          >
            <div
              className="bg-[#12161D] border border-[#1E242E] p-6 rounded-[8px] max-w-sm w-full text-left shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Construction className="w-8 h-8 text-[#3B82F6] mb-4" />
              <h2 className="text-xl font-display font-semibold text-[#F5F7FA] mb-2">Coming Soon</h2>
              <p className="text-sm text-[#9AA3AF] mb-6">
                This update is currently in production. Check back shortly.
              </p>
              <button
                type="button"
                onClick={() => setShowComingSoon(false)}
                className="w-full min-h-[44px] bg-[#F5F7FA] text-[#0B0E13] font-semibold text-sm rounded-[6px]"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
