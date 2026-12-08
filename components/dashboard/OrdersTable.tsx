import React from 'react';
import { Badge, Button } from '@/components/ui';
import { formatCurrency } from '@/lib/utils';

interface Order {
  id: string;
  customer: string;
  amount: number;
  status: 'pending' | 'confirmed' | 'dispatched';
  date: string;
}

interface OrdersTableProps {
  orders: Order[];
  onViewOrder?: (orderId: string) => void;
}

export function OrdersTable({ orders, onViewOrder }: OrdersTableProps) {
  return (
    <div className="overflow-x-auto -mx-6">
      <div className="inline-block min-w-full align-middle">
        <div className="overflow-hidden">
          <table className="min-w-full divide-y divide-neutral-200">
            <thead>
              <tr className="border-b border-neutral-200">
                <th className="px-6 py-4 text-left text-xs font-bold text-neutral-800 uppercase tracking-wide">Order ID</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-neutral-800 uppercase tracking-wide">Customer</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-neutral-800 uppercase tracking-wide">Amount</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-neutral-800 uppercase tracking-wide">Status</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-neutral-800 uppercase tracking-wide">Time</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-neutral-800 uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-primary-50/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-semibold text-neutral-900">{order.id}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-neutral-800 font-medium">{order.customer}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="font-semibold text-neutral-900">{formatCurrency(order.amount)}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge
                      variant={
                        order.status === 'confirmed'
                          ? 'success'
                          : order.status === 'dispatched'
                          ? 'info'
                          : 'warning'
                      }
                      size="sm"
                    >
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-neutral-700">{order.date}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => onViewOrder?.(order.id)}
                    >
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
