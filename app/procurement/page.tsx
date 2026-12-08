'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, CardHeader, Badge, Button } from '@/components/ui';
import { Plus, Search, Filter, Eye, Download, Package, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export default function ProcurementPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const metrics = [
    { label: 'Active POs', value: '12', icon: Package, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { label: 'Pending Approval', value: '5', icon: AlertCircle, color: 'text-orange-600', bgColor: 'bg-orange-100' },
    { label: 'Completed This Month', value: '34', icon: CheckCircle, color: 'text-green-600', bgColor: 'bg-green-100' },
    { label: 'Total Value', value: formatCurrency(45800000), icon: TrendingUp, color: 'text-primary-600', bgColor: 'bg-primary-100' },
  ];

  const purchaseOrders = [
    {
      id: 'PO-2024-012',
      supplier: 'Fresh Farms Ltd',
      items: 'Ginger Root, Lemon Grass',
      quantity: '500 kg',
      amount: 4250000,
      requestedBy: 'Production Team',
      date: '2024-12-08',
      deliveryDate: '2024-12-15',
      status: 'approved',
    },
    {
      id: 'PO-2024-013',
      supplier: 'Bee Natural Co.',
      items: 'Organic Honey',
      quantity: '200 liters',
      amount: 5000000,
      requestedBy: 'Production Team',
      date: '2024-12-07',
      deliveryDate: '2024-12-12',
      status: 'pending',
    },
    {
      id: 'PO-2024-014',
      supplier: 'PackPro Industries',
      items: 'Glass Bottles 500ml',
      quantity: '10,000 units',
      amount: 8000000,
      requestedBy: 'Packaging Dept',
      date: '2024-12-06',
      deliveryDate: '2024-12-10',
      status: 'processing',
    },
    {
      id: 'PO-2024-015',
      supplier: 'Green Valley Suppliers',
      items: 'Mixed Herbs, Natural Flavors',
      quantity: '300 kg',
      amount: 3850000,
      requestedBy: 'Production Team',
      date: '2024-12-05',
      deliveryDate: '2024-12-09',
      status: 'approved',
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">Procurement</h1>
            <p className="text-neutral-700 mt-1">Manage purchase orders and supplier relationships</p>
          </div>
          <Button className="inline-flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Purchase Order
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric, index) => {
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
          <div className="p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search purchase orders by ID, supplier, or items..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <Button variant="outline" className="inline-flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Purchase Orders" subtitle={`${purchaseOrders.length} active orders`} />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">PO Number</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Supplier</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Items</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Delivery Date</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-neutral-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {purchaseOrders.map((po) => (
                  <tr key={po.id} className="hover:bg-neutral-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-neutral-900">{po.id}</div>
                      <div className="text-xs text-neutral-500">{po.date}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-neutral-900">{po.supplier}</div>
                      <div className="text-xs text-neutral-500">Requested by {po.requestedBy}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-neutral-700">{po.items}</div>
                      <div className="text-xs text-neutral-500">{po.quantity}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-neutral-900">{formatCurrency(po.amount)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-neutral-700">{po.deliveryDate}</span>
                    </td>
                    <td className="px-6 py-4">
                      {po.status === 'approved' && <Badge variant="success" size="sm">Approved</Badge>}
                      {po.status === 'pending' && <Badge variant="warning" size="sm">Pending</Badge>}
                      {po.status === 'processing' && <Badge variant="info" size="sm">Processing</Badge>}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-1.5 hover:bg-neutral-100 rounded-lg transition-colors" title="View">
                          <Eye className="w-4 h-4 text-neutral-600" />
                        </button>
                        <button className="p-1.5 hover:bg-neutral-100 rounded-lg transition-colors" title="Download">
                          <Download className="w-4 h-4 text-neutral-600" />
                        </button>
                      </div>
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
