'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  Boxes,
  ShoppingCart,
  Factory,
  ShieldCheck,
  Warehouse,
  TrendingUp,
  Users,
  Wallet,
  BarChart3,
  UserCog,
  FileText,
  Settings,
} from 'lucide-react';

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  permission?: string;
}

const navigation: NavItem[] = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'Products',
    href: '/products',
    icon: Package,
  },
  {
    name: 'Raw Materials',
    href: '/raw-materials',
    icon: Boxes,
  },
  {
    name: 'Procurement',
    href: '/procurement',
    icon: ShoppingCart,
  },
  {
    name: 'Production',
    href: '/production',
    icon: Factory,
  },
  {
    name: 'Quality Control',
    href: '/quality',
    icon: ShieldCheck,
  },
  {
    name: 'Inventory',
    href: '/inventory',
    icon: Warehouse,
  },
  {
    name: 'Sales',
    href: '/sales',
    icon: TrendingUp,
  },
  {
    name: 'Customers',
    href: '/customers',
    icon: Users,
  },
  {
    name: 'Finance',
    href: '/finance',
    icon: Wallet,
  },
  {
    name: 'Reports',
    href: '/reports',
    icon: BarChart3,
  },
];

const adminNavigation: NavItem[] = [
  {
    name: 'Users & Roles',
    href: '/admin/users',
    icon: UserCog,
  },
  {
    name: 'Audit Logs',
    href: '/admin/audit',
    icon: FileText,
  },
  {
    name: 'Settings',
    href: '/admin/settings',
    icon: Settings,
  },
];

interface SidebarProps {
  isOpen?: boolean;
  toggleSidebar?: () => void;
}

export function Sidebar({ isOpen = false, toggleSidebar }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={toggleSidebar}
          className="fixed inset-0 z-40 bg-neutral-950/40 lg:hidden"
        />
      )}
      <aside className={`fixed inset-y-0 left-0 z-50 flex h-full w-64 flex-col bg-neutral-50 transition-transform duration-300 lg:static lg:z-auto lg:flex-shrink-0 border-r border-neutral-200/50 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        {/* Logo */}
        <div className="flex items-center px-5 py-6 border-b border-neutral-200/50">
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-500 rounded-xl mr-3 shadow-sm">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-bold text-neutral-800">KASAANA</h1>
            <p className="text-xs text-neutral-500">Management</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <div className="px-3 space-y-0.5">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`
                    flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all
                    ${isActive
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                    }
                  `}
                  onClick={toggleSidebar}
                >
                  <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-primary-600' : 'text-neutral-500'}`} />
                  <span className="ml-3">{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Admin Section */}
          <div className="mt-6 px-3">
            <h3 className="px-3 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
              Administration
            </h3>
            <div className="space-y-0.5">
              {adminNavigation.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`
                      flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all
                      ${isActive
                        ? 'bg-primary-100 text-primary-700'
                        : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                      }
                    `}
                    onClick={toggleSidebar}
                  >
                    <Icon className={`w-4.5 h-4.5 ${isActive ? 'text-primary-600' : 'text-neutral-500'}`} />
                    <span className="ml-3">{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
}
