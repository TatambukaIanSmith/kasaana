'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, CardHeader, Badge, Button } from '@/components/ui';
import { Plus, Search, Filter, Mail, Phone, MapPin, TrendingUp } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export default function CustomersPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const metrics = [
    { label: 'Total Customers', value: '156', icon: TrendingUp, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { label: 'Active This Month', value: '89', icon: TrendingUp, color: 'text-green-600', bgColor: 'bg-green-100' },
    { label: 'New This Month', value: '12', icon: TrendingUp, color: 'text-primary-600', bgColor: 'bg-primary-100' },
    { label: 'Total Value', value: formatCurrency(145000000), icon: TrendingUp, color: 'text-purple-600', bgColor: 'bg-purple-100' },
  ];

  const customers = [
    {
      id: 'CUST-001',
      name: 'ABC Supermarket Chain',
      contact: 'John Mukasa',
      email: 'john@abcsupermarket.com',
      phone: '+256 700 123456',
      location: 'Kampala, Uganda',
      totalOrders: 45,
      totalValue: 25600000,
      lastOrder: '2024-12-08',
      status: 'active',
    },
    {
      id: 'CUST-002',
      name: 'Fresh Mart Ltd',
      contact: 'Sarah Namubiru',
      email: 'sarah@freshmart.ug',
      phone: '+256 700 234567',
      location: 'Entebbe, Uganda',
      totalOrders: 32,
      totalValue: 18900000,
      lastOrder: '2024-12-07',
      status: 'active',
    },
    {
      id: 'CUST-003',
      name: 'City Retail Shop',
      contact: 'David Okello',
      email: 'david@cityretail.com',
      phone: '+256 700 345678',
      location: 'Jinja, Uganda',
      totalOrders: 28,
      totalValue: 15400000,
      lastOrder: '2024-12-05',
      status: 'active',
    },
    {
      id: 'CUST-004',
      name: 'Green Valley Distributors',
      contact: 'James Kasozi',
      email: 'james@greenvalley.ug',
      phone: '+256 700 456789',
      location: 'Mbarara, Uganda',
      totalOrders: 51,
      totalValue: 42300000,
      lastOrder: '2024-11-28',
      status: 'inactive',
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">Customers</h1>
            <p className="text-neutral-700 mt-1">Manage customer relationships and accounts</p>
          </div>
          <Button className="inline-flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Customer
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
                  placeholder="Search customers by name, contact, or location..."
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
          <CardHeader title="Customer Directory" subtitle={`${customers.length} customers registered`} />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Contact Info</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Orders</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Total Value</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Last Order</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {customers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-neutral-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-neutral-900">{customer.name}</div>
                      <div className="text-xs text-neutral-500">{customer.id}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1 text-sm text-neutral-700">
                          <Mail className="w-3 h-3" />
                          {customer.email}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-neutral-500">
                          <Phone className="w-3 h-3" />
                          {customer.phone}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-sm text-neutral-700">
                        <MapPin className="w-4 h-4" />
                        {customer.location}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-neutral-900">{customer.totalOrders}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-bold text-neutral-900">{formatCurrency(customer.totalValue)}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-neutral-700">{customer.lastOrder}</span>
                    </td>
                    <td className="px-6 py-4">
                      {customer.status === 'active' ? (
                        <Badge variant="success" size="sm">Active</Badge>
                      ) : (
                        <Badge variant="default" size="sm">Inactive</Badge>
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
