'use client';

import React, { useState, useEffect } from 'react';
import { formatDate } from '@/lib/utils';
import { Search, Bell, Plus, ChevronDown } from 'lucide-react';

interface HeaderProps {
  user?: {
    name: string;
    role: string;
    avatar?: string;
  };
  toggleSidebar?: () => void;
}

export function Header({ user, toggleSidebar }: HeaderProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [currentDate, setCurrentDate] = useState<string>('');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setCurrentDate(formatDate(new Date()));
    
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Mobile - No header, full screen experience
  if (isMobile) {
    return null;
  }

  // Desktop Header
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-white/50 sticky top-0 z-40 shadow-lg shadow-neutral-200/50">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Left Section - Logo + System Name */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Mobile hamburger menu */}
          <button
            type="button"
            onClick={toggleSidebar}
            className="lg:hidden p-2 text-neutral-600 hover:bg-neutral-100 rounded-lg transition-colors"
            aria-label="Toggle navigation"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Logo + Name */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-600 to-primary-500 rounded-lg flex items-center justify-center shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <span className="font-bold text-xl text-primary-600 whitespace-nowrap">KASAANA</span>
          </div>
        </div>

        {/* Center Section - Search Bar */}
        <div className="flex-1 max-w-2xl mx-auto px-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="search"
              placeholder="Search products, brands and categories"
              className="w-full h-10 pl-11 pr-28 bg-neutral-50 border border-neutral-200 rounded-lg text-sm text-neutral-900 placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent focus:bg-white transition-all"
            />
            <button className="absolute right-1.5 top-1/2 -translate-y-1/2 px-5 py-1.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold rounded-md transition-colors">
              Search
            </button>
          </div>
        </div>

        {/* Right Section - Date, Actions, Notifications, Profile */}
        <div className="flex items-center gap-3">
          {/* Date Badge */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-neutral-50 rounded-lg border border-neutral-200">
            <svg className="w-4 h-4 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-sm font-medium text-neutral-700">{currentDate}</span>
          </div>

          {/* Quick Add Button */}
          <button className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors shadow-sm">
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">New</span>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-neutral-600 hover:bg-neutral-100 rounded-lg transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl border border-neutral-200 shadow-xl z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-neutral-200 bg-neutral-50">
                  <h3 className="font-semibold text-neutral-900">Notifications</h3>
                  <p className="text-xs text-neutral-500 mt-0.5">You have 3 unread messages</p>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  <div className="p-3 hover:bg-neutral-50 cursor-pointer border-l-4 border-l-orange-500 bg-orange-50/50">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-neutral-900">Low stock alert</p>
                        <p className="text-xs text-neutral-600 mt-0.5">Ginger Root is running low (45 kg remaining)</p>
                        <p className="text-xs text-neutral-500 mt-1">2 hours ago</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 hover:bg-neutral-50 cursor-pointer border-l-4 border-l-transparent">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-neutral-900">New order received</p>
                        <p className="text-xs text-neutral-600 mt-0.5">Order #12345 from ABC Supermarket</p>
                        <p className="text-xs text-neutral-500 mt-1">5 hours ago</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 hover:bg-neutral-50 cursor-pointer border-l-4 border-l-transparent">
                    <div className="flex-1 text-center py-2">
                      <button className="text-sm text-primary-600 hover:text-primary-700 font-semibold">
                        View all notifications
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 hover:bg-neutral-100 rounded-lg transition-colors"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-500 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-sm">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-sm font-semibold text-neutral-900 leading-tight">{user?.name || 'User'}</p>
                <p className="text-xs text-neutral-500 leading-tight">{user?.role || 'Employee'}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-neutral-400" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl border border-neutral-200 shadow-xl z-50 overflow-hidden">
                <div className="bg-gradient-to-br from-primary-50 to-blue-50 px-6 py-5 border-b border-neutral-200">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-2xl ring-4 ring-white">
                      {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                    <div>
                      <p className="text-base font-bold text-neutral-900">{user?.name || 'User'}</p>
                      <p className="text-sm text-neutral-600">{user?.role || 'Employee'}</p>
                    </div>
                  </div>
                </div>

                <div className="py-2">
                  <a href="/profile" className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-neutral-800 hover:bg-neutral-50 transition-colors">
                    <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-neutral-900">My Profile</div>
                      <div className="text-xs text-neutral-500">View and edit your profile</div>
                    </div>
                  </a>

                  <a href="/account/settings" className="flex items-center gap-3 px-6 py-3 text-sm font-medium text-neutral-800 hover:bg-neutral-50 transition-colors">
                    <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center">
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-neutral-900">Account Settings</div>
                      <div className="text-xs text-neutral-500">Manage your account</div>
                    </div>
                  </a>

                  <div className="border-t border-neutral-200 my-2"></div>

                  <button className="flex items-center gap-3 w-full px-6 py-3 text-sm font-semibold text-red-700 hover:bg-red-50 transition-colors">
                    <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center">
                      <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-bold text-red-700">Sign Out</div>
                      <div className="text-xs text-red-600">Log out of your account</div>
                    </div>
                  </button>
                </div>

                <div className="bg-neutral-50 px-6 py-3 border-t border-neutral-200">
                  <p className="text-xs text-neutral-500 text-center">
                    KASAANA Management System v1.0
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
