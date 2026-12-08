import React from 'react';

interface QuickActionButtonProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  bgGradient: string;
  iconBg: string;
  onClick?: () => void;
}

export function QuickActionButton({
  title,
  description,
  icon,
  bgGradient,
  iconBg,
  onClick
}: QuickActionButtonProps) {
  return (
    <button 
      onClick={onClick}
      className={`w-full p-4 bg-gradient-to-r ${bgGradient} rounded-xl text-left transition-all group hover:shadow-md`}
    >
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 ${iconBg} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        <div>
          <p className="font-semibold text-neutral-900">{title}</p>
          <p className="text-xs text-neutral-700">{description}</p>
        </div>
      </div>
    </button>
  );
}
