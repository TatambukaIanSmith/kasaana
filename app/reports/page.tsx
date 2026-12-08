'use client';

import { DashboardLayout } from '@/components/layout';
import { Card, CardHeader, Button } from '@/components/ui';
import { FileText, Download, Calendar, TrendingUp } from 'lucide-react';

export default function ReportsPage() {
  const reports = [
    { name: 'Sales Report', description: 'Monthly sales performance', icon: TrendingUp, lastGenerated: '2024-12-08', color: 'text-blue-600', bgColor: 'bg-blue-100' },
    { name: 'Inventory Report', description: 'Stock levels and movements', icon: FileText, lastGenerated: '2024-12-07', color: 'text-green-600', bgColor: 'bg-green-100' },
    { name: 'Financial Summary', description: 'Revenue and expenses', icon: TrendingUp, lastGenerated: '2024-12-06', color: 'text-purple-600', bgColor: 'bg-purple-100' },
    { name: 'Production Report', description: 'Manufacturing metrics', icon: FileText, lastGenerated: '2024-12-05', color: 'text-orange-600', bgColor: 'bg-orange-100' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Reports & Analytics</h1>
          <p className="text-neutral-700 mt-1">Business intelligence and data insights</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reports.map((report, index) => {
            const Icon = report.icon;
            return (
              <Card key={index}>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl ${report.bgColor}`}>
                      <Icon className={`w-8 h-8 ${report.color}`} />
                    </div>
                    <Button variant="outline" size="sm" className="inline-flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Download
                    </Button>
                  </div>
                  <h3 className="text-lg font-bold text-neutral-900 mb-1">{report.name}</h3>
                  <p className="text-sm text-neutral-600 mb-3">{report.description}</p>
                  <div className="flex items-center gap-2 text-xs text-neutral-500">
                    <Calendar className="w-4 h-4" />
                    Last generated: {report.lastGenerated}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
