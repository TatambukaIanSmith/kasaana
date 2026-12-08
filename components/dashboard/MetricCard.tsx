import React from 'react';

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
