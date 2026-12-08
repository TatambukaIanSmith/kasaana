'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, CardHeader, Badge, Button, Modal, ModalFooter, DeleteModal } from '@/components/ui';
import { Plus, Search, Filter, Edit, Trash2, Shield } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  lastLogin: string;
}

export default function UsersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    role: '',
    status: '',
  });

  const users = [
    { id: '1', name: 'John Doe', email: 'john@kasaana.com', role: 'Administrator', status: 'active', lastLogin: '2024-12-08 10:30 AM' },
    { id: '2', name: 'Jane Smith', email: 'jane@kasaana.com', role: 'Manager', status: 'active', lastLogin: '2024-12-08 09:15 AM' },
    { id: '3', name: 'Mike Johnson', email: 'mike@kasaana.com', role: 'Supervisor', status: 'active', lastLogin: '2024-12-07 04:20 PM' },
    { id: '4', name: 'Sarah Williams', email: 'sarah@kasaana.com', role: 'Staff', status: 'inactive', lastLogin: '2024-12-01 11:00 AM' },
  ];

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setEditForm({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    });
    setIsEditModalOpen(true);
  };

  const handleDelete = (user: User) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const handleEditSubmit = () => {
    console.log('Editing user:', selectedUser?.id, editForm);
    setIsEditModalOpen(false);
  };

  const handleDeleteConfirm = () => {
    console.log('Deleting user:', selectedUser?.id);
    setIsDeleteModalOpen(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">Users & Roles</h1>
            <p className="text-neutral-700 mt-1">Manage system users and access permissions</p>
          </div>
          <Button className="inline-flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add User
          </Button>
        </div>

        <Card>
          <div className="p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search users by name, email, or role..."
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
          <CardHeader title="System Users" subtitle={`${users.length} users registered`} />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">User</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Last Login</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-neutral-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-neutral-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-neutral-900">{user.name}</div>
                      <div className="text-xs text-neutral-500">{user.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-primary-600" />
                        <span className="text-sm font-medium text-neutral-900">{user.role}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-neutral-700">{user.lastLogin}</td>
                    <td className="px-6 py-4">
                      {user.status === 'active' ? (
                        <Badge variant="success" size="sm">Active</Badge>
                      ) : (
                        <Badge variant="default" size="sm">Inactive</Badge>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-1.5 hover:bg-neutral-100 rounded-lg transition-colors" title="Edit">
                          <Edit className="w-4 h-4 text-neutral-600" />
                        </button>
                        <button className="p-1.5 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4 text-red-600" />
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
