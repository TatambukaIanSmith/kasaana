'use client';

import { DashboardLayout } from '@/components/layout';
import { Card, CardHeader, Badge } from '@/components/ui';
import { FileEdit, Trash2, UserPlus, Settings } from 'lucide-react';

export default function AuditLogsPage() {
  const logs = [
    { id: '1', user: 'John Doe', action: 'Updated product', resource: 'PRD-001', timestamp: '2024-12-08 10:30 AM', type: 'update', icon: FileEdit },
    { id: '2', user: 'Jane Smith', action: 'Created purchase order', resource: 'PO-2024-012', timestamp: '2024-12-08 09:15 AM', type: 'create', icon: UserPlus },
    { id: '3', user: 'Mike Johnson', action: 'Deleted raw material', resource: 'RM-045', timestamp: '2024-12-07 04:20 PM', type: 'delete', icon: Trash2 },
    { id: '4', user: 'Sarah Williams', action: 'Changed system settings', resource: 'Settings', timestamp: '2024-12-07 02:10 PM', type: 'update', icon: Settings },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Audit Logs</h1>
          <p className="text-neutral-700 mt-1">Track system activities and user actions</p>
        </div>

        <Card>
          <CardHeader title="Activity Log" subtitle="System activity history" />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">User</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Action</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Resource</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Timestamp</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {logs.map((log) => {
                  const Icon = log.icon;
                  return (
                    <tr key={log.id} className="hover:bg-neutral-50">
                      <td className="px-6 py-4 text-sm font-medium text-neutral-900">{log.user}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4 text-neutral-500" />
                          <span className="text-sm text-neutral-700">{log.action}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-mono text-neutral-700">{log.resource}</td>
                      <td className="px-6 py-4 text-sm text-neutral-700">{log.timestamp}</td>
                      <td className="px-6 py-4">
                        {log.type === 'create' && <Badge variant="success" size="sm">Create</Badge>}
                        {log.type === 'update' && <Badge variant="info" size="sm">Update</Badge>}
                        {log.type === 'delete' && <Badge variant="danger" size="sm">Delete</Badge>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
