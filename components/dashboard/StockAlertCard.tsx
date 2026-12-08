import React from 'react';
import { Button } from '@/components/ui';

interface StockAlertCardProps {
  name: string;
  current: number;
  minimum: number;
  unit: string;
  percentage: number;
  onOrderClick?: () => void;
}

export function StockAlertCard({
  name,
  current,
  minimum,
  unit,
  percentage,
  onOrderClick
}: StockAlertCardProps) {
  return (
    <div className="p-4 bg-gradient-to-r from-warning-50 to-orange-50 border border-warning-200 rounded-xl hover:shadow-md transition-all">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="font-semibold text-neutral-900">{name}</p>
          <p className="text-sm text-neutral-700 mt-0.5">
            Current: <span className="font-semibold text-warning-700">{current} {unit}</span> | 
            Minimum: <span className="font-medium">{minimum} {unit}</span>
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={onOrderClick}>
          Order Now
        </Button>
      </div>
      <div className="w-full bg-neutral-200 rounded-full h-2 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-warning-500 to-orange-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
