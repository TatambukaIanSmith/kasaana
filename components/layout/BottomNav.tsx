'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Warehouse,
  Factory,
  TrendingUp,
  Menu,
} from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const bottomNavItems: NavItem[] = [
  {
    name: 'Home',
    href: '/dashboard',
    icon: Home,
  },
  {
    name: 'Inventory',
    href: '/inventory',
    icon: Warehouse,
  },
  {
    name: 'Production',
    href: '/production',
    icon: Factory,
  },
  {
    name: 'Sales',
    href: '/sales',
    icon: TrendingUp,
  },
  {
    name: 'More',
    href: '/dashboard',
    icon: Menu,
  },
];

interface BottomNavProps {
  onMoreClick?: () => void;
}

export function BottomNav({ onMoreClick }: BottomNavProps) {
  const pathname = usePathname();

  const handleMoreClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onMoreClick) {
      onMoreClick();
    }
  };

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-[#1a1a1a]/98 backdrop-blur-xl border-t border-white/10 z-50 safe-bottom">
      <div className="flex items-center justify-around px-2 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
        {bottomNavItems.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(item.href + '/');
          const Icon = item.icon;
          const isMore = item.name === 'More';

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={isMore ? handleMoreClick : undefined}
              className={`
                flex flex-col items-center justify-center min-w-[64px] py-1.5 px-3 rounded-xl transition-all
                ${isActive 
                  ? 'text-[#4caf50]' 
                  : 'text-gray-400 active:text-white'
                }
              `}
            >
              <div className={`
                relative flex items-center justify-center w-10 h-10 rounded-xl transition-all
                ${isActive 
                  ? 'bg-[#4caf50]/20' 
                  : 'hover:bg-white/5 active:bg-white/10'
                }
              `}>
                <Icon className="w-6 h-6" />
                {isActive && (
                  <div className="absolute -bottom-1 w-1 h-1 bg-[#4caf50] rounded-full" />
                )}
              </div>
              <span className={`
                text-[10px] font-medium mt-0.5 transition-all
                ${isActive ? 'text-[#4caf50]' : 'text-gray-400'}
              `}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
