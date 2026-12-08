'use client';

import { DashboardLayout } from '@/components/layout';
import { Card, CardHeader, Badge } from '@/components/ui';
import { Package, AlertTriangle, TrendingDown, TrendingUp, Warehouse } from 'lucide-react';

export default function InventoryPage() {
  const inventoryMetrics = [
    {
      label: 'Total Items',
      value: '2,847',
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      label: 'Low Stock Items',
      value: '12',
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      label: 'Out of Stock',
      value: '3',
      icon: TrendingDown,
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      label: 'Well Stocked',
      value: '2,832',
      icon: Warehouse,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
  ];

  const inventoryItems = [
    { product: 'Ginger Herbal Tea - 500ml', sku: 'GHT-500', location: 'Warehouse A, Shelf 12', quantity: 1250, reserved: 150, available: 1100, status: 'adequate' },
    { product: 'Lemon Grass Tea - 500ml', sku: 'LGT-500', location: 'Warehouse A, Shelf 13', quantity: 890, reserved: 200, available: 690, status: 'adequate' },
    { product: 'Premium Herbal Blend - 1L', sku: 'PHB-1000', location: 'Warehouse B, Shelf 5', quantity: 320, reserved: 80, available: 240, status: 'low' },
    { product: 'Organic Ginger Mix - 500ml', sku: 'OGM-500', location: 'Warehouse A, Shelf 14', quantity: 150, reserved: 50, available: 100, status: 'low' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Inventory Management</h1>
          <p className="text-neutral-700 mt-1">Track stock levels and warehouse locations</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {inventoryMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <Card key={index}>
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-neutral-600">{metric.label}</p>
                      <p className="text-2xl font-bold text-neutral-900 mt-1">{metric.value}</p>
                    </div>
                    <div className={`p-3 rounded-xl ${metric.bgColor}`}>
                      <Icon className={`w-6 h-6 ${metric.color}`} />
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <Card>
          <CardHeader title="Inventory Overview" subtitle="Real-time stock levels and locations" />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Quantity</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Reserved</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Available</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {inventoryItems.map((item, index) => (
                  <tr key={index} className="hover:bg-neutral-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-neutral-900">{item.product}</div>
                      <div className="text-xs text-neutral-500">{item.sku}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-neutral-700">{item.location}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-neutral-900">{item.quantity}</td>
                    <td className="px-6 py-4 text-sm text-neutral-600">{item.reserved}</td>
                    <td className="px-6 py-4 text-sm font-bold text-green-600">{item.available}</td>
                    <td className="px-6 py-4">
                      {item.status === 'adequate' ? (
                        <Badge variant="success" size="sm">Adequate</Badge>
                      ) : (
                        <Badge variant="warning" size="sm">Low</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
