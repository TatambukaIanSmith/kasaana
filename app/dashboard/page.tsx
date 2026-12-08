'use client';

import { Card, CardHeader, Badge } from '@/components/ui';
import { DashboardLayout } from '@/components/layout';
import { MetricCard, StockAlertCard, QuickActionButton, OrdersTable } from '@/components/dashboard';
import { formatCurrency } from '@/lib/utils';

export default function DashboardPage() {
  // Sample data
  const metrics = [
    {
      label: 'Total Revenue',
      value: formatCurrency(45000000),
      change: 12.5,
      changeType: 'increase' as const,
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      label: 'Finished Products',
      value: '15,234',
      subtitle: 'bottles',
      change: -5.2,
      changeType: 'decrease' as const,
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
    },
    {
      label: 'Pending Orders',
      value: '23',
      change: 8.1,
      changeType: 'increase' as const,
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      label: 'Production Batches',
      value: '8',
      subtitle: 'Active',
      change: 0,
      changeType: 'neutral' as const,
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
    },
  ];

  const lowStockItems = [
    { name: 'Ginger Root', current: 45, minimum: 100, unit: 'kg', percentage: 45 },
    { name: 'Honey', current: 15, minimum: 50, unit: 'liters', percentage: 30 },
    { name: 'Lemon Grass', current: 28, minimum: 75, unit: 'kg', percentage: 37 },
  ];

  const recentOrders = [
    { id: 'ORD-001', customer: 'ABC Supermarket', amount: 1250000, status: 'pending' as const, date: '2 hours ago' },
    { id: 'ORD-002', customer: 'XYZ Distributors', amount: 3400000, status: 'confirmed' as const, date: '5 hours ago' },
    { id: 'ORD-003', customer: 'Retail Shop Ltd', amount: 450000, status: 'dispatched' as const, date: '1 day ago' },
    { id: 'ORD-004', customer: 'Fresh Mart', amount: 890000, status: 'confirmed' as const, date: '1 day ago' },
  ];

  const quickActions = [
    {
      title: 'Create Order',
      description: 'New sales order',
      bgGradient: 'from-primary-50 to-blue-50 hover:from-primary-100 hover:to-blue-100',
      iconBg: 'bg-primary-600',
      icon: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      ),
    },
    {
      title: 'Start Production',
      description: 'New batch',
      bgGradient: 'from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100',
      iconBg: 'bg-purple-600',
      icon: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
    },
    {
      title: 'View Reports',
      description: 'Analytics & insights',
      bgGradient: 'from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100',
      iconBg: 'bg-green-600',
      icon: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
  ];


  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">Dashboard</h1>
            <p className="text-neutral-700 mt-1">
              Welcome back! Here&apos;s what&apos;s happening with your business today.
            </p>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {metrics.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Low Stock Alerts - Takes 2 columns */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader
                title="Low Stock Alerts"
                subtitle={`${lowStockItems.length} materials below reorder level`}
                action={
                  <Badge variant="warning" size="sm">
                    Urgent
                  </Badge>
                }
              />
              <div className="space-y-4">
                {lowStockItems.map((item, index) => (
                  <StockAlertCard key={index} {...item} />
                ))}
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <div>
            <Card>
              <CardHeader title="Quick Actions" />
              <div className="space-y-2">
                {quickActions.map((action, index) => (
                  <QuickActionButton key={index} {...action} />
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Recent Orders */}
        <Card>
          <CardHeader
            title="Recent Orders"
            subtitle="Latest sales transactions"
            action={
              <a href="/sales" className="text-sm text-primary-600 hover:text-primary-700 font-semibold hover:underline flex items-center gap-1">
                View all 
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            }
          />
          <OrdersTable orders={recentOrders} />
        </Card>
      </div>
    </DashboardLayout>
  );
}
