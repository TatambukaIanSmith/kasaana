'use client';

import { DashboardLayout } from '@/components/layout';
import { Card, CardHeader } from '@/components/ui';
import { TrendingUp, TrendingDown, DollarSign, CreditCard } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export default function FinancePage() {
  const metrics = [
    { label: 'Revenue', value: formatCurrency(145000000), change: '+12%', trend: 'up', icon: TrendingUp, color: 'text-green-600', bgColor: 'bg-green-100' },
    { label: 'Expenses', value: formatCurrency(78000000), change: '+5%', trend: 'up', icon: TrendingDown, color: 'text-red-600', bgColor: 'bg-red-100' },
    { label: 'Net Profit', value: formatCurrency(67000000), change: '+18%', trend: 'up', icon: DollarSign, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { label: 'Outstanding Payments', value: formatCurrency(12500000), change: '-8%', trend: 'down', icon: CreditCard, color: 'text-orange-600', bgColor: 'bg-orange-100' },
  ];

  const transactions = [
    { date: '2024-12-08', type: 'Revenue', description: 'Sales - ABC Supermarket', amount: 3450000, category: 'Sales' },
    { date: '2024-12-08', type: 'Expense', description: 'Raw Materials - Fresh Farms', amount: -4250000, category: 'Procurement' },
    { date: '2024-12-07', type: 'Revenue', description: 'Sales - Fresh Mart Ltd', amount: 1850000, category: 'Sales' },
    { date: '2024-12-07', type: 'Expense', description: 'Utilities - Electricity Bill', amount: -850000, category: 'Operations' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Finance</h1>
          <p className="text-neutral-700 mt-1">Financial reports and accounting management</p>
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
                      <span className={`text-sm font-semibold ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                        {metric.change}
                      </span>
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
          <CardHeader title="Recent Transactions" subtitle="Last 30 days" />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Category</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-neutral-600 uppercase">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {transactions.map((txn, index) => (
                  <tr key={index} className="hover:bg-neutral-50">
                    <td className="px-6 py-4 text-sm text-neutral-700">{txn.date}</td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-neutral-900">{txn.description}</div>
                      <div className="text-xs text-neutral-500">{txn.type}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-neutral-700">{txn.category}</td>
                    <td className="px-6 py-4 text-right">
                      <span className={`text-sm font-bold ${txn.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatCurrency(Math.abs(txn.amount))}
                      </span>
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
