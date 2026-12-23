'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { BottomNav } from './BottomNav';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const user = {
    name: 'John Doe',
    role: 'Administrator',
  };

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentYear, setCurrentYear] = useState<number>(2024);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
    
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  // Mobile Layout - Full screen with only bottom nav
  if (isMobile) {
    return (
      <div className="flex flex-col h-screen bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        {/* Sidebar for mobile menu */}
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        
        {/* Main Content - Full Screen */}
        <main className="flex-1 overflow-y-auto pb-20">
          {children}
        </main>
        
        {/* Bottom Navigation - Only nav on mobile */}
        <BottomNav onMoreClick={toggleSidebar} />
      </div>
    );
  }

  // Desktop Layout - Normal with header, sidebar, footer
  return (
    <div className="flex h-screen bg-[#f6f5f3] overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      <div className="flex flex-col flex-1 min-w-0 w-full lg:w-auto overflow-hidden">
        <Header user={user} toggleSidebar={toggleSidebar} />
        <main className="flex-1 overflow-y-auto overflow-x-hidden w-full">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-6">
            {children}
          </div>
          
          {/* Copyright Footer */}
          <footer className="border-t border-neutral-200 bg-white/50 backdrop-blur-sm mt-12">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 py-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-primary-600 to-primary-500 rounded-lg flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <span className="text-sm text-neutral-600">
                    © {currentYear} <span className="font-semibold text-primary-600">KASAANA</span> Management System. All rights reserved.
                  </span>
                </div>
                <div className="flex items-center gap-6 text-sm text-neutral-500">
                  <a href="/privacy" className="hover:text-primary-600 transition-colors">Privacy Policy</a>
                  <a href="/terms" className="hover:text-primary-600 transition-colors">Terms of Service</a>
                  <a href="/help" className="hover:text-primary-600 transition-colors">Help</a>
                </div>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
