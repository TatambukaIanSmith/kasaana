'use client';

import React, { useState, useEffect } from 'react';

interface MetricCardProps {
  label: string;
  value: string | number;
  subtitle?: string;
  change?: number;
  changeType?: 'increase' | 'decrease' | 'neutral';
  icon: React.ReactNode;
}

export function MetricCard({
  label,
  value,
  subtitle,
  change,
  changeType = 'neutral',
  icon
}: MetricCardProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile) {
    return (
      <div className="group">
        <div className="relative overflow-hidden bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] rounded-2xl p-5 border border-white/10 shadow-2xl shadow-black/40 hover:shadow-orange-500/20 transition-all duration-300">
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/10 text-orange-400 backdrop-blur-sm border border-orange-500/20">
                {icon}
              </div>
              {change !== undefined && change !== 0 && (
                <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-md border ${
                  changeType === 'increase' 
                    ? 'bg-green-500/20 text-green-400 border-green-500/30' 
                    : 'bg-red-500/20 text-red-400 border-red-500/30'
                }`}>
                  {changeType === 'increase' ? '↑' : '↓'} {Math.abs(change)}%
                </div>
              )}
            </div>
            <p className="text-sm font-semibold text-white/60 mb-2 tracking-wide uppercase">{label}</p>
            <div className="flex items-baseline gap-2">
              <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
              {subtitle && <span className="text-sm font-medium text-white/50">{subtitle}</span>}
            </div>
            {change !== undefined && change !== 0 && (
              <p className="text-xs text-white/40 mt-3 font-medium">vs last month</p>
            )}
          </div>
          
          {/* Shine effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group">
      <div className="bg-white rounded-xl p-5 border border-neutral-200/80 shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
        <div className="flex items-start justify-between mb-4">
          <div className="p-2.5 rounded-lg bg-[#e9f7f4] text-[#168579]">
            {icon}
          </div>
          {change !== undefined && change !== 0 && (
            <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
              changeType === 'increase' ? 'bg-success-50 text-success-700' : 'bg-danger-50 text-danger-700'
            }`}>
              {changeType === 'increase' ? '↑' : '↓'} {Math.abs(change)}%
            </div>
          )}
        </div>
        <p className="text-sm font-medium text-neutral-700 mb-1">{label}</p>
        <div className="flex items-baseline gap-2">
          <p className="text-2xl lg:text-3xl font-bold text-neutral-900">{value}</p>
          {subtitle && <span className="text-sm font-medium text-neutral-600">{subtitle}</span>}
        </div>
        {change !== undefined && change !== 0 && (
          <p className="text-xs text-neutral-600 mt-2">vs last month</p>
        )}
      </div>
    </div>
  );
}

