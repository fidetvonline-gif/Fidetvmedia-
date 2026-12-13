import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, PlayCircle, Newspaper, Briefcase, Menu } from 'lucide-react';
import { cn } from '@/lib/utils';

const MOBILE_NAV_ITEMS = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Live TV', path: '/live', icon: PlayCircle },
  { name: 'News', path: '/news', icon: Newspaper },
  { name: 'Services', path: '/services', icon: Briefcase },
  { name: 'Menu', path: '#menu', icon: Menu, isAction: true },
];

export default function MobileBottomNav({ onActionClick }: { onActionClick: () => void }) {
  const location = useLocation();

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-[5000] bg-[#0B0E13] border-t border-[#1E242E]"
    >
      <div className="max-w-md mx-auto grid grid-cols-5 h-[60px] px-1">
        {MOBILE_NAV_ITEMS.map((item) => {
          if (item.isAction) {
            return (
              <button
                key="mobile-menu-action"
                type="button"
                onClick={onActionClick}
                className="flex flex-col items-center justify-center gap-1 min-h-[44px] text-[#9AA3AF] hover:text-[#F5F7FA] transition-colors duration-150 ease-out"
                aria-label="Open Studio Menu"
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[11px] font-medium leading-none">{item.name}</span>
              </button>
            );
          }

          const isActive =
            location.pathname === item.path ||
            (item.path !== '/' && location.pathname.startsWith(item.path));

          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'flex flex-col items-center justify-center gap-1 min-h-[44px] transition-colors duration-150 ease-out',
                isActive ? 'text-[#3B82F6]' : 'text-[#9AA3AF] hover:text-[#F5F7FA]'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[11px] font-medium leading-none">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
