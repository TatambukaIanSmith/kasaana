'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, CardHeader, Badge, Button, Modal, ModalFooter, DeleteModal } from '@/components/ui';
import { Plus, Search, Filter, Edit, Trash2, Eye } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  category: string;
  sku: string;
  stock: number;
  price: number;
  status: string;
  reorderLevel: number;
}

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [editForm, setEditForm] = useState({
    name: '',
    category: '',
    sku: '',
    stock: 0,
    price: 0,
    reorderLevel: 0,
  });

  // Sample products data
  const products = [
    {
      id: 'PRD-001',
      name: 'Ginger Herbal Tea - 500ml',
      category: 'Beverages',
      sku: 'GHT-500',
      stock: 1250,
      price: 3500,
      status: 'active',
      reorderLevel: 500,
    },
    {
      id: 'PRD-002',
      name: 'Lemon Grass Tea - 500ml',
      category: 'Beverages',
      sku: 'LGT-500',
      stock: 890,
      price: 3200,
      status: 'active',
      reorderLevel: 400,
    },
    {
      id: 'PRD-003',
      name: 'Premium Herbal Blend - 1L',
      category: 'Beverages',
      sku: 'PHB-1000',
      stock: 320,
      price: 6500,
      status: 'active',
      reorderLevel: 300,
    },
    {
      id: 'PRD-004',
      name: 'Organic Ginger Mix - 500ml',
      category: 'Beverages',
      sku: 'OGM-500',
      stock: 150,
      price: 4200,
      status: 'low_stock',
      reorderLevel: 200,
    },
  ];

  const categories = [
    { name: 'All Products', count: products.length, color: 'bg-blue-100 text-blue-700' },
    { name: 'Beverages', count: 4, color: 'bg-green-100 text-green-700' },
    { name: 'Active', count: 3, color: 'bg-primary-100 text-primary-700' },
    { name: 'Low Stock', count: 1, color: 'bg-orange-100 text-orange-700' },
  ];

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setEditForm({
      name: product.name,
      category: product.category,
      sku: product.sku,
      stock: product.stock,
      price: product.price,
      reorderLevel: product.reorderLevel,
    });
    setIsEditModalOpen(true);
  };

  const handleDelete = (product: Product) => {
    setSelectedProduct(product);
    setIsDeleteModalOpen(true);
  };

  const handleEditSubmit = () => {
    // TODO: Implement actual edit logic
    console.log('Editing product:', selectedProduct?.id, editForm);
    setIsEditModalOpen(false);
  };

  const handleDeleteConfirm = () => {
    // TODO: Implement actual delete logic
    console.log('Deleting product:', selectedProduct?.id);
    setIsDeleteModalOpen(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">Products</h1>
            <p className="text-neutral-700 mt-1">
              Manage your product catalog and inventory
            </p>
          </div>
          <Button className="inline-flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Product
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((category, index) => (
            <Card key={index}>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-neutral-600">{category.name}</p>
                    <p className="text-2xl font-bold text-neutral-900 mt-1">{category.count}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full ${category.color} text-sm font-semibold`}>
                    {category.count}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Search and Filter */}
        <Card>
          <div className="p-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search products by name, SKU, or category..."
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

        {/* Products Table */}
        <Card>
          <CardHeader title="Product List" subtitle={`${products.length} total products`} />
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-50 border-b border-neutral-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    SKU
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Stock
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-neutral-600 uppercase tracking-wider">
                    Price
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
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-neutral-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-semibold text-neutral-900">{product.name}</div>
                        <div className="text-xs text-neutral-500">{product.id}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-neutral-700 font-mono">{product.sku}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-neutral-700">{product.category}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-semibold text-neutral-900">{product.stock} units</div>
                        {product.stock < product.reorderLevel && (
                          <div className="text-xs text-orange-600 font-medium">Below reorder level</div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-neutral-900">
                        UGX {product.price.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {product.status === 'active' ? (
                        <Badge variant="success" size="sm">Active</Badge>
                      ) : (
                        <Badge variant="warning" size="sm">Low Stock</Badge>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-1.5 hover:bg-neutral-100 rounded-lg transition-colors" title="View">
                          <Eye className="w-4 h-4 text-neutral-600" />
                        </button>
                        <button 
                          className="p-1.5 hover:bg-neutral-100 rounded-lg transition-colors" 
                          title="Edit"
                          onClick={() => handleEdit(product)}
                        >
                          <Edit className="w-4 h-4 text-neutral-600" />
                        </button>
                        <button 
                          className="p-1.5 hover:bg-red-50 rounded-lg transition-colors" 
                          title="Delete"
                          onClick={() => handleDelete(product)}
                        >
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

        {/* Edit Modal */}
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          title="Edit Product"
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Product Name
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
                  SKU
                </label>
                <input
                  type="text"
                  value={editForm.sku}
                  onChange={(e) => setEditForm({ ...editForm, sku: e.target.value })}
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Category
                </label>
                <select
                  value={editForm.category}
                  onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="Beverages">Beverages</option>
                  <option value="Food">Food</option>
                  <option value="Supplies">Supplies</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Price (UGX)
                </label>
                <input
                  type="number"
                  value={editForm.price}
                  onChange={(e) => setEditForm({ ...editForm, price: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  value={editForm.stock}
                  onChange={(e) => setEditForm({ ...editForm, stock: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Reorder Level
                </label>
                <input
                  type="number"
                  value={editForm.reorderLevel}
                  onChange={(e) => setEditForm({ ...editForm, reorderLevel: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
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
          title="Delete Product"
          itemName={selectedProduct?.name || ''}
          description="All associated data and history will be permanently removed."
        />
      </div>
    </DashboardLayout>
  );
}
