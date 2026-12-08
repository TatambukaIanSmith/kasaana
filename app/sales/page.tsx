'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, CardHeader, Badge, Button } from '@/components/ui';
import { Plus, Search, Filter, Eye, Download, TrendingUp, DollarSign, ShoppingBag, Users } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export default function SalesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('today');

  // Sample sales metrics
  const metrics = [
    {
      label: 'Total Revenue',
      value: formatCurrency(12500000),
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      label: 'Orders',
      value: '156',
      change: '+8.2%',
      trend: 'up',
      icon: ShoppingBag,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      label: 'Customers',
      value: '89',
      change: '+15.3%',
      trend: 'up',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      label: 'Avg Order Value',
      value: formatCurrency(80128),
      change: '+4.1%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-primary-600',
      bgColor: 'bg-primary-100',
    },
  ];

  // Sample orders data
  const orders = [
    {
      id: 'ORD-2024-001',
      customer: 'ABC Supermarket Chain',
      contact: 'John Mukasa',
      date: '2024-12-08',
      time: '10:30 AM',
      items: 5,
      amount: 3450000,
      status: 'completed',
      paymentStatus: 'paid',
      deliveryStatus: 'delivered',
    },
    {
      id: 'ORD-2024-002',
      customer: 'Fresh Mart Ltd',
      contact: 'Sarah Namubiru',
      date: '2024-12-08',
      time: '09:15 AM',
      items: 3,
      amount: 1850000,
      status: 'processing',
      paymentStatus: 'paid',
      deliveryStatus: 'pending',
    },
    {
      id: 'ORD-2024-003',
      customer: 'City Retail Shop',
      contact: 'David Okello',
      date: '2024-12-08',
      time: '08:45 AM',
      items: 8,
      amount: 5200000,
      status: 'confirmed',
      paymentStatus: 'pending',
      deliveryStatus: 'pending',
    },
    {
      id: 'ORD-2024-004',
      customer: 'Wellness Store',
      contact: 'Mary Alupo',
      date: '2024-12-07',
      time: '04:20 PM',
      items: 2,
      amount: 980000,
      status: 'completed',
      paymentStatus: 'paid',
      deliveryStatus: 'delivered',
    },
    {
      id: 'ORD-2024-005',
      customer: 'Green Valley Distributors',
      contact: 'James Kasozi',
      date: '2024-12-07',
      time: '02:10 PM',
      items: 12,
      amount: 8750000,
      status: 'processing',
      paymentStatus: 'paid',
      deliveryStatus: 'in_transit',
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">Sales</h1>
            <p className="text-neutral-700 mt-1">
              Manage orders and track sales performance
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="inline-flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
            <Button className="inline-flex items-center gap-2">
              <Plus className="w-4 h-4" />
              New Order
            </Button>
          </div>
        </div>

        {/* Period Selector */}
        <div className="flex gap-2">
          {['today', 'week', 'month', 'year'].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                selectedPeriod === period
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-neutral-600 hover:bg-neutral-50 border border-neutral-200'
              }`}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </button>
          ))}
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <Card key={index}>
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-neutral-600">{metric.label}</p>
                      <p className="text-2xl font-bold text-neutral-900 mt-1">{metric.value}</p>
                      <div className="flex items-center gap-1 mt-2">
                        <span className={`text-sm font-semibold ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                          {metric.change}
                        </span>
                        <span className="text-xs text-neutral-500">vs last {selectedPeriod}</span>
                      </div>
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

        {/* Search and Filter */}
        <Card>
          <div className="p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search orders by ID, customer, or contact..."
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

        {/* Orders Table */}
        <Card>
          <CardHeader 
            title="Recent Orders" 
            subtitle={`${orders.length} orders in the selected period`}
            action={
              <span className="text-sm text-neutral-500">
                Total: {formatCurrency(orders.reduce((sum, order) => sum + order.amount, 0))}
              </span>
            }
          />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Order
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Date & Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Items
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Payment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Delivery
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-semibold text-neutral-900">{order.id}</div>
                        {order.status === 'completed' && (
                          <Badge variant="success" size="sm" className="mt-1">Completed</Badge>
                        )}
                        {order.status === 'processing' && (
                          <Badge variant="info" size="sm" className="mt-1">Processing</Badge>
                        )}
                        {order.status === 'confirmed' && (
                          <Badge variant="warning" size="sm" className="mt-1">Confirmed</Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-semibold text-neutral-900">{order.customer}</div>
                        <div className="text-xs text-neutral-500">{order.contact}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm text-neutral-900">{order.date}</div>
                        <div className="text-xs text-neutral-500">{order.time}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-neutral-700">{order.items} items</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-neutral-900">
                        {formatCurrency(order.amount)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {order.paymentStatus === 'paid' ? (
                        <Badge variant="success" size="sm">Paid</Badge>
                      ) : (
                        <Badge variant="warning" size="sm">Pending</Badge>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {order.deliveryStatus === 'delivered' ? (
                        <Badge variant="success" size="sm">Delivered</Badge>
                      ) : order.deliveryStatus === 'in_transit' ? (
                        <Badge variant="info" size="sm">In Transit</Badge>
                      ) : (
                        <Badge variant="default" size="sm">Pending</Badge>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-1.5 hover:bg-neutral-100 rounded-lg transition-colors" title="View Details">
                          <Eye className="w-4 h-4 text-neutral-600" />
                        </button>
                        <button className="p-1.5 hover:bg-neutral-100 rounded-lg transition-colors" title="Download Invoice">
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
