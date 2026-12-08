'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, CardHeader, Badge, Button } from '@/components/ui';
import { Plus, Search, Filter, ShieldCheck, XCircle, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function QualityControlPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const metrics = [
    { label: 'Inspections Today', value: '18', icon: ShieldCheck, color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { label: 'Passed', value: '15', icon: CheckCircle2, color: 'text-green-600', bgColor: 'bg-green-100' },
    { label: 'Failed', value: '2', icon: XCircle, color: 'text-red-600', bgColor: 'bg-red-100' },
    { label: 'Pending Review', value: '1', icon: AlertTriangle, color: 'text-orange-600', bgColor: 'bg-orange-100' },
  ];

  const inspections = [
    {
      id: 'QC-2024-156',
      batchId: 'BATCH-2024-089',
      product: 'Ginger Herbal Tea - 500ml',
      inspector: 'Jane Nakato',
      date: '2024-12-08',
      time: '10:30 AM',
      testResults: { ph: 'Pass', clarity: 'Pass', taste: 'Pass', packaging: 'Pass' },
      status: 'passed',
    },
    {
      id: 'QC-2024-157',
      batchId: 'BATCH-2024-090',
      product: 'Lemon Grass Tea - 500ml',
      inspector: 'Paul Ssemwogerere',
      date: '2024-12-08',
      time: '11:15 AM',
      testResults: { ph: 'Pass', clarity: 'Pass', taste: 'Pass', packaging: 'Pass' },
      status: 'passed',
    },
    {
      id: 'QC-2024-158',
      batchId: 'BATCH-2024-091',
      product: 'Organic Ginger Mix - 500ml',
      inspector: 'Jane Nakato',
      date: '2024-12-08',
      time: '01:45 PM',
      testResults: { ph: 'Pass', clarity: 'Fail', taste: 'Pass', packaging: 'Pass' },
      status: 'failed',
    },
    {
      id: 'QC-2024-159',
      batchId: 'BATCH-2024-092',
      product: 'Premium Herbal Blend - 1L',
      inspector: 'Paul Ssemwogerere',
      date: '2024-12-08',
      time: '02:30 PM',
      testResults: { ph: 'Pending', clarity: 'Pending', taste: 'Pending', packaging: 'Pending' },
      status: 'pending',
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">Quality Control</h1>
            <p className="text-neutral-700 mt-1">Track quality inspections and compliance</p>
          </div>
          <Button className="inline-flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Inspection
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
                  placeholder="Search inspections by ID, batch, or product..."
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
          <CardHeader title="Quality Inspections" subtitle={`${inspections.length} inspections recorded`} />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Inspection ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Batch / Product</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Inspector</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Test Results</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Date & Time</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {inspections.map((inspection) => (
                  <tr key={inspection.id} className="hover:bg-neutral-50">
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-neutral-900">{inspection.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-neutral-900">{inspection.product}</div>
                      <div className="text-xs text-neutral-500">{inspection.batchId}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-neutral-700">{inspection.inspector}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {Object.entries(inspection.testResults).map(([test, result]) => (
                          <Badge
                            key={test}
                            variant={result === 'Pass' ? 'success' : result === 'Fail' ? 'danger' : 'default'}
                            size="sm"
                          >
                            {test}: {result}
                          </Badge>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-neutral-700">{inspection.date}</div>
                      <div className="text-xs text-neutral-500">{inspection.time}</div>
                    </td>
                    <td className="px-6 py-4">
                      {inspection.status === 'passed' && <Badge variant="success" size="sm">Passed</Badge>}
                      {inspection.status === 'failed' && <Badge variant="danger" size="sm">Failed</Badge>}
                      {inspection.status === 'pending' && <Badge variant="warning" size="sm">Pending</Badge>}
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
