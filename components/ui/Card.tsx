'use client';

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: boolean;
}

export function Card({ children, className = '', padding = true }: CardProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className={cn(
      isMobile 
        ? 'bg-gradient-to-br from-[#1e1e1e]/95 to-[#161616]/98 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-black/40'
        : 'bg-white/70 backdrop-blur-xl border border-white/50 shadow-xl shadow-orange-500/5 hover:shadow-2xl hover:shadow-orange-500/10 hover:bg-white/80',
      'rounded-2xl transition-all duration-300',
      padding && 'p-6',
      className
    )}>
      {children}
    </div>
  );
}

interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function CardHeader({ title, subtitle, action }: CardHeaderProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="flex items-start justify-between mb-6">
      <div>
        <h3 className={cn(
          "text-xl font-bold",
          isMobile ? "text-white" : "text-neutral-900"
        )}>{title}</h3>
        {subtitle && <p className={cn(
          "text-sm mt-1",
          isMobile ? "text-white/70" : "text-neutral-600"
        )}>{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

