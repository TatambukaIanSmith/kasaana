'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, CardHeader, Badge, Button, Modal, ModalFooter, DeleteModal } from '@/components/ui';
import { Plus, Search, Filter, Edit, Trash2, AlertTriangle, TrendingDown } from 'lucide-react';

interface Material {
  id: string;
  name: string;
  category: string;
  unit: string;
  currentStock: number;
  minimumStock: number;
  reorderPoint: number;
  unitCost: number;
  supplier: string;
  lastRestocked: string;
  status: string;
}

export default function RawMaterialsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null);
  const [editForm, setEditForm] = useState({
    name: '',
    category: '',
    unit: '',
    currentStock: 0,
    minimumStock: 0,
    reorderPoint: 0,
    unitCost: 0,
    supplier: '',
  });

  // Sample raw materials data
  const materials = [
    {
      id: 'RM-001',
      name: 'Ginger Root',
      category: 'Herbs',
      unit: 'kg',
      currentStock: 450,
      minimumStock: 500,
      reorderPoint: 600,
      unitCost: 8500,
      supplier: 'Fresh Farms Ltd',
      lastRestocked: '2024-12-01',
      status: 'low',
    },
    {
      id: 'RM-002',
      name: 'Honey (Organic)',
      category: 'Sweeteners',
      unit: 'liters',
      currentStock: 850,
      minimumStock: 400,
      reorderPoint: 500,
      unitCost: 25000,
      supplier: 'Bee Natural Co.',
      lastRestocked: '2024-12-05',
      status: 'adequate',
    },
    {
      id: 'RM-003',
      name: 'Lemon Grass',
      category: 'Herbs',
      unit: 'kg',
      currentStock: 280,
      minimumStock: 300,
      reorderPoint: 400,
      unitCost: 6500,
      supplier: 'Green Valley Suppliers',
      lastRestocked: '2024-11-28',
      status: 'critical',
    },
    {
      id: 'RM-004',
      name: 'Glass Bottles (500ml)',
      category: 'Packaging',
      unit: 'units',
      currentStock: 5000,
      minimumStock: 2000,
      reorderPoint: 3000,
      unitCost: 800,
      supplier: 'PackPro Industries',
      lastRestocked: '2024-12-07',
      status: 'adequate',
    },
    {
      id: 'RM-005',
      name: 'Product Labels',
      category: 'Packaging',
      unit: 'sheets',
      currentStock: 1500,
      minimumStock: 1000,
      reorderPoint: 1500,
      unitCost: 350,
      supplier: 'Print Masters',
      lastRestocked: '2024-12-03',
      status: 'adequate',
    },
  ];

  const stats = [
    { label: 'Total Materials', value: materials.length, color: 'bg-blue-100 text-blue-700' },
    { label: 'Critical Stock', value: materials.filter(m => m.status === 'critical').length, color: 'bg-red-100 text-red-700' },
    { label: 'Low Stock', value: materials.filter(m => m.status === 'low').length, color: 'bg-orange-100 text-orange-700' },
    { label: 'Adequate', value: materials.filter(m => m.status === 'adequate').length, color: 'bg-green-100 text-green-700' },
  ];

  const getStockPercentage = (current: number, minimum: number) => {
    return Math.round((current / minimum) * 100);
  };

  const handleEdit = (material: Material) => {
    setSelectedMaterial(material);
    setEditForm({
      name: material.name,
      category: material.category,
      unit: material.unit,
      currentStock: material.currentStock,
      minimumStock: material.minimumStock,
      reorderPoint: material.reorderPoint,
      unitCost: material.unitCost,
      supplier: material.supplier,
    });
    setIsEditModalOpen(true);
  };

  const handleDelete = (material: Material) => {
    setSelectedMaterial(material);
    setIsDeleteModalOpen(true);
  };

  const handleEditSubmit = () => {
    console.log('Editing material:', selectedMaterial?.id, editForm);
    setIsEditModalOpen(false);
  };

  const handleDeleteConfirm = () => {
    console.log('Deleting material:', selectedMaterial?.id);
    setIsDeleteModalOpen(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">Raw Materials</h1>
            <p className="text-neutral-700 mt-1">
              Track and manage raw material inventory
            </p>
          </div>
          <Button className="inline-flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Material
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index}>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-neutral-600">{stat.label}</p>
                    <p className="text-2xl font-bold text-neutral-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full ${stat.color} text-sm font-semibold`}>
                    {stat.value}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Critical Alerts */}
        {materials.some(m => m.status === 'critical' || m.status === 'low') && (
          <Card>
            <CardHeader 
              title="Stock Alerts" 
              subtitle="Materials requiring immediate attention"
              action={<Badge variant="danger" size="sm">Urgent</Badge>}
            />
            <div className="space-y-3">
              {materials
                .filter(m => m.status === 'critical' || m.status === 'low')
                .map((material) => (
                  <div key={material.id} className="flex items-center justify-between p-4 bg-orange-50 rounded-lg border border-orange-200">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${material.status === 'critical' ? 'bg-red-100' : 'bg-orange-100'}`}>
                        <AlertTriangle className={`w-5 h-5 ${material.status === 'critical' ? 'text-red-600' : 'text-orange-600'}`} />
                      </div>
                      <div>
                        <div className="font-semibold text-neutral-900">{material.name}</div>
                        <div className="text-sm text-neutral-600">
                          Current: {material.currentStock} {material.unit} | Minimum: {material.minimumStock} {material.unit}
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Reorder Now
                    </Button>
                  </div>
                ))}
            </div>
          </Card>
        )}

        {/* Search and Filter */}
        <Card>
          <div className="p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search materials by name, category, or supplier..."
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

        {/* Materials Table */}
        <Card>
          <CardHeader title="Materials Inventory" subtitle={`${materials.length} materials in stock`} />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Material
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Stock Level
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Unit Cost
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Supplier
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {materials.map((material) => {
                  const stockPercent = getStockPercentage(material.currentStock, material.minimumStock);
                  return (
                    <tr key={material.id} className="hover:bg-neutral-50 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm font-semibold text-neutral-900">{material.name}</div>
                          <div className="text-xs text-neutral-500">{material.id}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-neutral-700">{material.category}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-semibold text-neutral-900">
                              {material.currentStock} {material.unit}
                            </span>
                            <span className="text-xs text-neutral-500">{stockPercent}%</span>
                          </div>
                          <div className="w-full bg-neutral-100 rounded-full h-1.5">
                            <div
                              className={`h-1.5 rounded-full transition-all ${
                                stockPercent < 50 ? 'bg-red-500' :
                                stockPercent < 80 ? 'bg-orange-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${Math.min(stockPercent, 100)}%` }}
                            />
                          </div>
                          <div className="text-xs text-neutral-500">
                            Min: {material.minimumStock} {material.unit}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-semibold text-neutral-900">
                          UGX {material.unitCost.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-neutral-700">{material.supplier}</div>
                        <div className="text-xs text-neutral-500">Last: {material.lastRestocked}</div>
                      </td>
                      <td className="px-6 py-4">
                        {material.status === 'critical' ? (
                          <Badge variant="danger" size="sm">Critical</Badge>
                        ) : material.status === 'low' ? (
                          <Badge variant="warning" size="sm">Low</Badge>
                        ) : (
                          <Badge variant="success" size="sm">Adequate</Badge>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            className="p-1.5 hover:bg-neutral-100 rounded-lg transition-colors" 
                            title="Edit"
                            onClick={() => handleEdit(material)}
                          >
                            <Edit className="w-4 h-4 text-neutral-600" />
                          </button>
                          <button 
                            className="p-1.5 hover:bg-red-50 rounded-lg transition-colors" 
                            title="Delete"
                            onClick={() => handleDelete(material)}
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Edit Modal */}
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          title="Edit Raw Material"
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Material Name
                </label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Category
                </label>
                <select
                  value={editForm.category}
                  onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="Herbs">Herbs</option>
                  <option value="Sweeteners">Sweeteners</option>
                  <option value="Packaging">Packaging</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Unit
                </label>
                <input
                  type="text"
                  value={editForm.unit}
                  onChange={(e) => setEditForm({ ...editForm, unit: e.target.value })}
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Current Stock
                </label>
                <input
                  type="number"
                  value={editForm.currentStock}
                  onChange={(e) => setEditForm({ ...editForm, currentStock: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Unit Cost (UGX)
                </label>
                <input
                  type="number"
                  value={editForm.unitCost}
                  onChange={(e) => setEditForm({ ...editForm, unitCost: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Minimum Stock
                </label>
                <input
                  type="number"
                  value={editForm.minimumStock}
                  onChange={(e) => setEditForm({ ...editForm, minimumStock: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Reorder Point
                </label>
                <input
                  type="number"
                  value={editForm.reorderPoint}
                  onChange={(e) => setEditForm({ ...editForm, reorderPoint: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Supplier
              </label>
              <input
                type="text"
                value={editForm.supplier}
                onChange={(e) => setEditForm({ ...editForm, supplier: e.target.value })}
                className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>

          <ModalFooter>
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditSubmit}>
              Save Changes
            </Button>
          </ModalFooter>
        </Modal>

        {/* Delete Modal */}
        <DeleteModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={handleDeleteConfirm}
          title="Delete Raw Material"
          itemName={selectedMaterial?.name || ''}
          description="All inventory records and history for this material will be removed."
        />
      </div>
    </DashboardLayout>
  );
}
