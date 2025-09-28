import React, { useState } from 'react';
import { Package, AlertTriangle, Plus, Search, Filter } from 'lucide-react';

const Inventory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const inventoryItems = [
    {
      id: '1',
      name: 'Triphala Powder',
      category: 'Herbal Powder',
      currentStock: 25,
      minStock: 10,
      maxStock: 100,
      unit: 'kg',
      lastUpdated: '2024-01-15',
      supplier: 'Ayurvedic Herbs Co.',
      price: 450,
    },
    {
      id: '2',
      name: 'Sesame Oil',
      category: 'Medicated Oil',
      currentStock: 5,
      minStock: 15,
      maxStock: 50,
      unit: 'liters',
      lastUpdated: '2024-01-14',
      supplier: 'Pure Oil Industries',
      price: 800,
    },
    {
      id: '3',
      name: 'Neem Leaves (Dried)',
      category: 'Raw Material',
      currentStock: 40,
      minStock: 20,
      maxStock: 80,
      unit: 'kg',
      lastUpdated: '2024-01-16',
      supplier: 'Natural Herbs Ltd.',
      price: 250,
    },
    {
      id: '4',
      name: 'Abhyanga Oil',
      category: 'Treatment Oil',
      currentStock: 12,
      minStock: 10,
      maxStock: 30,
      unit: 'liters',
      lastUpdated: '2024-01-13',
      supplier: 'Traditional Oils',
      price: 1200,
    },
    {
      id: '5',
      name: 'Ashwagandha Extract',
      category: 'Herbal Extract',
      currentStock: 8,
      minStock: 15,
      maxStock: 50,
      unit: 'kg',
      lastUpdated: '2024-01-12',
      supplier: 'Herbal Extracts Inc.',
      price: 2500,
    },
    {
      id: '6',
      name: 'Turmeric Powder',
      category: 'Herbal Powder',
      currentStock: 35,
      minStock: 20,
      maxStock: 100,
      unit: 'kg',
      lastUpdated: '2024-01-16',
      supplier: 'Spice Garden',
      price: 300,
    },
  ];

  const categories = ['all', ...new Set(inventoryItems.map(item => item.category))];

  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const lowStockItems = inventoryItems.filter(item => item.currentStock <= item.minStock);

  const getStockStatus = (item: any) => {
    const percentage = (item.currentStock / item.maxStock) * 100;
    if (item.currentStock <= item.minStock) return { status: 'low', color: 'text-red-600 bg-red-100', text: 'Low Stock' };
    if (percentage <= 50) return { status: 'medium', color: 'text-yellow-600 bg-yellow-100', text: 'Medium Stock' };
    return { status: 'good', color: 'text-green-600 bg-green-100', text: 'Good Stock' };
  };

  const getStockBar = (item: any) => {
    const percentage = Math.min((item.currentStock / item.maxStock) * 100, 100);
    const { status } = getStockStatus(item);
    const barColor = status === 'low' ? 'bg-red-500' : 
                    status === 'medium' ? 'bg-yellow-500' : 'bg-green-500';
    
    return (
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-500 ${barColor}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Inventory Management</h1>
          <p className="text-gray-600">Monitor and manage medicine and herb inventory</p>
        </div>
        <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="h-5 w-5" />
          <span>Add Item</span>
        </button>
      </div>

      {/* Alerts */}
      {lowStockItems.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <h3 className="font-semibold text-red-800">Low Stock Alert</h3>
          </div>
          <p className="text-red-700">
            {lowStockItems.length} item{lowStockItems.length > 1 ? 's' : ''} running low on stock:
          </p>
          <ul className="mt-2 space-y-1">
            {lowStockItems.map(item => (
              <li key={item.id} className="text-red-600 text-sm">
                • {item.name}: {item.currentStock} {item.unit} remaining (min: {item.minStock} {item.unit})
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center space-x-3">
            <Package className="h-8 w-8 text-blue-600" />
            <div>
              <p className="text-2xl font-bold text-gray-800">{inventoryItems.length}</p>
              <p className="text-gray-600 text-sm">Total Items</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="h-8 w-8 text-red-600" />
            <div>
              <p className="text-2xl font-bold text-gray-800">{lowStockItems.length}</p>
              <p className="text-gray-600 text-sm">Low Stock</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-green-600 font-bold">₹</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">
                ₹{inventoryItems.reduce((sum, item) => sum + (item.currentStock * item.price), 0).toLocaleString()}
              </p>
              <p className="text-gray-600 text-sm">Total Value</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-purple-600 font-bold">%</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800">
                {Math.round((inventoryItems.filter(item => item.currentStock > item.minStock).length / inventoryItems.length) * 100)}%
              </p>
              <p className="text-gray-600 text-sm">Stock Health</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Value</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Supplier</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Updated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredItems.map((item) => {
                const stockStatus = getStockStatus(item);
                return (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium text-gray-800">{item.name}</div>
                        <div className="text-sm text-gray-500">{item.currentStock} / {item.maxStock} {item.unit}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.category}</td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="text-sm font-medium text-gray-800">
                          {item.currentStock} {item.unit}
                        </div>
                        {getStockBar(item)}
                        <div className="text-xs text-gray-500">
                          Min: {item.minStock} | Max: {item.maxStock}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${stockStatus.color}`}>
                        {stockStatus.text}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">
                      ₹{(item.currentStock * item.price).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.supplier}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.lastUpdated}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Inventory;