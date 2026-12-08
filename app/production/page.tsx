'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, CardHeader, Badge, Button } from '@/components/ui';
import { Plus, Search, Filter, Play, Pause, CheckCircle, Factory, Clock, Users } from 'lucide-react';

export default function ProductionPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const metrics = [
    { label: 'Active Batches', value: '8', icon: Factory, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { label: 'In Progress', value: '5', icon: Play, color: 'text-orange-600', bgColor: 'bg-orange-100' },
    { label: 'Completed Today', value: '12', icon: CheckCircle, color: 'text-green-600', bgColor: 'bg-green-100' },
    { label: 'Production Staff', value: '24', icon: Users, color: 'text-purple-600', bgColor: 'bg-purple-100' },
  ];

  const productionBatches = [
    {
      id: 'BATCH-2024-089',
      product: 'Ginger Herbal Tea - 500ml',
      quantity: 2000,
      startDate: '2024-12-08 06:00 AM',
      estimatedCompletion: '2024-12-08 02:00 PM',
      supervisor: 'John Mukasa',
      progress: 65,
      status: 'in_progress',
    },
    {
      id: 'BATCH-2024-090',
      product: 'Lemon Grass Tea - 500ml',
      quantity: 1500,
      startDate: '2024-12-08 08:00 AM',
      estimatedCompletion: '2024-12-08 03:00 PM',
      supervisor: 'Sarah Namubiru',
      progress: 45,
      status: 'in_progress',
    },
    {
      id: 'BATCH-2024-087',
      product: 'Premium Herbal Blend - 1L',
      quantity: 800,
      startDate: '2024-12-07 02:00 PM',
      estimatedCompletion: '2024-12-07 10:00 PM',
      supervisor: 'David Okello',
      progress: 100,
      status: 'completed',
    },
    {
      id: 'BATCH-2024-091',
      product: 'Organic Ginger Mix - 500ml',
      quantity: 1200,
      startDate: '2024-12-08 10:00 AM',
      estimatedCompletion: '2024-12-08 05:00 PM',
      supervisor: 'Mary Alupo',
      progress: 25,
      status: 'in_progress',
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">Production</h1>
            <p className="text-neutral-700 mt-1">Monitor and manage production batches</p>
          </div>
          <Button className="inline-flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Start New Batch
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
                  placeholder="Search batches by ID, product, or supervisor..."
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
          <CardHeader title="Production Batches" subtitle={`${productionBatches.length} batches tracked`} />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Batch ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Quantity</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Progress</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Supervisor</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Est. Completion</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {productionBatches.map((batch) => (
                  <tr key={batch.id} className="hover:bg-neutral-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-neutral-900">{batch.id}</div>
                      <div className="text-xs text-neutral-500">{batch.startDate}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-neutral-900">{batch.product}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-neutral-900">{batch.quantity} units</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="font-semibold text-neutral-900">{batch.progress}%</span>
                        </div>
                        <div className="w-full bg-neutral-100 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all ${
                              batch.progress === 100 ? 'bg-green-500' : 'bg-primary-500'
                            }`}
                            style={{ width: `${batch.progress}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-neutral-700">{batch.supervisor}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-sm text-neutral-700">
                        <Clock className="w-4 h-4" />
                        {batch.estimatedCompletion.split(' ')[1]} {batch.estimatedCompletion.split(' ')[2]}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {batch.status === 'completed' && <Badge variant="success" size="sm">Completed</Badge>}
                      {batch.status === 'in_progress' && <Badge variant="info" size="sm">In Progress</Badge>}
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
