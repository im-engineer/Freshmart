import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Leaf, LogOut, Package, TrendingUp, DollarSign, Users,
  Plus, Edit2, Trash2, AlertCircle, BarChart3, MessageSquare,
  Calendar, Download, ChevronRight, Upload, Image as ImageIcon
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import type { User } from '../App';
import { products as allProducts } from '../data/mockData';

interface VendorDashboardProps {
  user: User;
  onLogout: () => void;
}

type Tab = 'dashboard' | 'products' | 'orders' | 'analytics' | 'messages' | 'payouts';

const salesData = [
  { month: 'Jan', sales: 45000, orders: 120 },
  { month: 'Feb', sales: 52000, orders: 145 },
  { month: 'Mar', sales: 48000, orders: 132 },
  { month: 'Apr', sales: 61000, orders: 167 },
  { month: 'May', sales: 55000, orders: 152 },
  { month: 'Jun', sales: 67000, orders: 189 },
];

const topProducts = [
  { name: 'Spinach', sold: 450, revenue: 18000 },
  { name: 'Carrot', sold: 380, revenue: 22800 },
  { name: 'Tomatoes', sold: 520, revenue: 18200 },
  { name: 'Cauliflower', sold: 290, revenue: 13050 },
];

export default function VendorDashboard({ user, onLogout }: VendorDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [showAddProduct, setShowAddProduct] = useState(false);

  const vendorProducts = allProducts.filter(p => p.vendorId === 'v1');

  const stats = [
    { label: 'Total Sales', value: '₹67,000', change: '+12.5%', icon: DollarSign, color: 'from-green-400 to-emerald-500' },
    { label: 'Orders This Month', value: '189', change: '+8.3%', icon: Package, color: 'from-blue-400 to-cyan-500' },
    { label: 'Products Listed', value: vendorProducts.length.toString(), change: '+2', icon: Leaf, color: 'from-purple-400 to-pink-500' },
    { label: 'Total Customers', value: '1,247', change: '+15.2%', icon: Users, color: 'from-orange-400 to-red-500' },
  ];

  const renderDashboard = () => (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name}! 🌱</h2>
        <p className="text-lg opacity-90">Here's what's happening with your farm today</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-green-100 shadow-lg"
          >
            <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
              <stat.icon className="text-white" size={24} />
            </div>
            <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
            <p className="text-2xl font-bold mb-2">{stat.value}</p>
            <span className="text-green-600 text-sm font-semibold">{stat.change}</span>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-green-100 shadow-lg">
          <h3 className="text-xl font-bold mb-6">Sales Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="url(#colorGreen)" radius={[10, 10, 0, 0]} />
              <defs>
                <linearGradient id="colorGreen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-green-100 shadow-lg">
          <h3 className="text-xl font-bold mb-6">Order Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="orders" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Products */}
      <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-green-100 shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Top Selling Products</h3>
          <button className="text-green-600 font-semibold flex items-center gap-2">
            View All
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="space-y-4">
          {topProducts.map((product, index) => (
            <div key={index} className="flex items-center gap-4 p-4 bg-green-50 rounded-2xl">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl">
                {index === 0 ? '🥬' : index === 1 ? '🥕' : index === 2 ? '🍅' : '🥦'}
              </div>
              <div className="flex-1">
                <h4 className="font-bold">{product.name}</h4>
                <p className="text-sm text-gray-600">{product.sold} units sold</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-600">₹{product.revenue.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Revenue</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Low Stock Alert */}
      <div className="bg-orange-50 border-2 border-orange-200 rounded-3xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center">
            <AlertCircle className="text-orange-600" size={24} />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-lg mb-2">Low Stock Alert</h4>
            <p className="text-gray-700 mb-4">3 products are running low on stock. Restock soon to avoid missing sales.</p>
            <button className="text-orange-600 font-semibold flex items-center gap-2">
              View Products
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">My Products</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAddProduct(true)}
          className="flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold shadow-lg"
        >
          <Plus size={20} />
          Add Product
        </motion.button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {vendorProducts.map((product) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-green-100 shadow-lg"
          >
            <div className="text-6xl mb-4 text-center">{product.emoji}</div>
            <h4 className="font-bold text-lg mb-2">{product.name}</h4>
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Price</span>
                <span className="font-semibold">₹{product.price}/{product.unit}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Stock</span>
                <span className={`font-semibold ${product.stock < 50 ? 'text-orange-600' : 'text-green-600'}`}>
                  {product.stock} {product.unit}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Freshness</span>
                <span className="font-semibold">{product.freshness}%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Harvest Date</span>
                <span className="font-semibold">{product.harvestDate}</span>
              </div>
            </div>
            {product.organic && (
              <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full mb-4">
                🌿 Organic
              </span>
            )}
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 py-2 bg-green-100 text-green-600 rounded-xl font-medium flex items-center justify-center gap-2"
              >
                <Edit2 size={16} />
                Edit
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-red-100 text-red-600 rounded-xl"
              >
                <Trash2 size={16} />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderOrders = () => (
    <div>
      <h2 className="text-3xl font-bold mb-8">Recent Orders</h2>
      <div className="space-y-4">
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-green-100 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-4xl">🥬</div>
                <div>
                  <h4 className="font-bold">Order #ORD00{index + 1}</h4>
                  <p className="text-sm text-gray-600">Customer: John Doe</p>
                  <p className="text-sm text-gray-600">2026-02-{11 - index}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-green-600">₹{(140 + index * 20)}</p>
                <span className="inline-block px-4 py-1 bg-blue-100 text-blue-700 text-sm rounded-full mt-2">
                  Processing
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div>
      <h2 className="text-3xl font-bold mb-8">Analytics & Reports</h2>
      
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {[
          { label: 'Monthly Revenue', value: '₹67,000', icon: DollarSign },
          { label: 'Avg Order Value', value: '₹354', icon: TrendingUp },
          { label: 'Repeat Customers', value: '68%', icon: Users },
        ].map((stat, index) => (
          <div
            key={index}
            className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-green-100 shadow-lg"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                <stat.icon className="text-green-600" size={24} />
              </div>
              <div>
                <p className="text-gray-600 text-sm">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-green-100 shadow-lg mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Performance Overview</h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-600 rounded-xl font-medium"
          >
            <Download size={16} />
            Export CSV
          </motion.button>
        </div>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Line yAxisId="left" type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={3} />
            <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-green-100 shadow-lg">
        <h3 className="text-xl font-bold mb-6">Seasonal Performance</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-green-50 rounded-2xl">
            <h4 className="font-bold mb-4">Best Selling Season</h4>
            <p className="text-3xl font-bold text-green-600 mb-2">Summer</p>
            <p className="text-gray-600">June - August had highest sales</p>
          </div>
          <div className="p-6 bg-orange-50 rounded-2xl">
            <h4 className="font-bold mb-4">Growth Opportunity</h4>
            <p className="text-3xl font-bold text-orange-600 mb-2">Winter</p>
            <p className="text-gray-600">Stock exotic vegetables for 25% growth</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMessages = () => (
    <div>
      <h2 className="text-3xl font-bold mb-8">Customer Messages</h2>
      <div className="space-y-4">
        {[
          { customer: 'John Doe', message: 'Is the spinach organic certified?', time: '2 hours ago', unread: true },
          { customer: 'Sarah Smith', message: 'When will carrots be back in stock?', time: '5 hours ago', unread: true },
          { customer: 'Mike Johnson', message: 'Thanks for the fresh delivery!', time: '1 day ago', unread: false },
        ].map((msg, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className={`bg-white/70 backdrop-blur-lg p-6 rounded-3xl border shadow-lg cursor-pointer ${
              msg.unread ? 'border-green-300 bg-green-50/50' : 'border-green-100'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                {msg.customer.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold">{msg.customer}</h4>
                  <span className="text-sm text-gray-600">{msg.time}</span>
                </div>
                <p className="text-gray-700">{msg.message}</p>
              </div>
              {msg.unread && (
                <div className="w-3 h-3 bg-green-500 rounded-full" />
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderPayouts = () => (
    <div>
      <h2 className="text-3xl font-bold mb-8">Payout Management</h2>
      
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-8 rounded-3xl shadow-xl">
          <p className="text-sm opacity-90 mb-2">Total Earnings</p>
          <p className="text-4xl font-bold mb-4">₹67,000</p>
          <p className="text-sm opacity-75">This month</p>
        </div>
        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-green-100 shadow-lg">
          <p className="text-sm text-gray-600 mb-2">Commission</p>
          <p className="text-3xl font-bold mb-4">₹6,700</p>
          <p className="text-sm text-gray-600">10% platform fee</p>
        </div>
        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-green-100 shadow-lg">
          <p className="text-sm text-gray-600 mb-2">Net Payout</p>
          <p className="text-3xl font-bold text-green-600 mb-4">₹60,300</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold"
          >
            Request Payout
          </motion.button>
        </div>
      </div>

      <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-green-100 shadow-lg">
        <h3 className="text-xl font-bold mb-6">Payout History</h3>
        <div className="space-y-4">
          {[
            { date: '2026-01-31', amount: 55400, status: 'Completed' },
            { date: '2025-12-31', amount: 48200, status: 'Completed' },
            { date: '2025-11-30', amount: 51800, status: 'Completed' },
          ].map((payout, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-green-50 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <DollarSign className="text-green-600" size={24} />
                </div>
                <div>
                  <p className="font-bold">₹{payout.amount.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">{payout.date}</p>
                </div>
              </div>
              <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                {payout.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-green-50 to-emerald-50 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 text-9xl">🥬</div>
        <div className="absolute top-40 right-20 text-9xl">🥕</div>
      </div>

      <div className="relative z-10">
        {/* Top Navigation */}
        <div className="bg-white/80 backdrop-blur-lg border-b border-green-100 sticky top-0 z-50">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                  <Leaf className="text-white" size={24} />
                </div>
                <div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                    Vendor Portal
                  </span>
                  <p className="text-sm text-gray-600">{user.name}</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-2xl font-medium hover:bg-red-100 transition-colors"
              >
                <LogOut size={20} />
                Logout
              </motion.button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white/60 backdrop-blur-lg border-b border-green-100">
          <div className="container mx-auto px-6">
            <div className="flex gap-2 overflow-x-auto py-4">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
                { id: 'products', label: 'Products', icon: Package },
                { id: 'orders', label: 'Orders', icon: TrendingUp },
                { id: 'analytics', label: 'Analytics', icon: BarChart3 },
                { id: 'messages', label: 'Messages', icon: MessageSquare },
                { id: 'payouts', label: 'Payouts', icon: DollarSign },
              ].map((tab) => (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(tab.id as Tab)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-medium whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                      : 'text-gray-700 hover:bg-green-50'
                  }`}
                >
                  <tab.icon size={20} />
                  {tab.label}
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-6 py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'dashboard' && renderDashboard()}
              {activeTab === 'products' && renderProducts()}
              {activeTab === 'orders' && renderOrders()}
              {activeTab === 'analytics' && renderAnalytics()}
              {activeTab === 'messages' && renderMessages()}
              {activeTab === 'payouts' && renderPayouts()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Add Product Modal */}
      <AnimatePresence>
        {showAddProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setShowAddProduct(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-3xl font-bold mb-6">Add New Product</h3>
              <form className="space-y-6">
                <div>
                  <label className="block font-medium mb-2">Product Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Fresh Spinach"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-green-400"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-medium mb-2">Price (₹)</label>
                    <input
                      type="number"
                      placeholder="0"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-green-400"
                    />
                  </div>
                  <div>
                    <label className="block font-medium mb-2">Unit</label>
                    <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-green-400">
                      <option>kg</option>
                      <option>piece</option>
                      <option>bunch</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block font-medium mb-2">Category</label>
                  <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-green-400">
                    <option>Leafy Vegetables</option>
                    <option>Root Vegetables</option>
                    <option>Exotic Vegetables</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium mb-2">Stock Quantity</label>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-green-400"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-2">Harvest Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-green-400"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" className="w-5 h-5 rounded border-gray-300" />
                    <span className="font-medium">🌿 Organic Certified</span>
                  </label>
                </div>
                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="flex-1 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-bold shadow-xl"
                  >
                    Add Product
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => setShowAddProduct(false)}
                    className="px-8 py-4 bg-gray-200 text-gray-700 rounded-2xl font-bold"
                  >
                    Cancel
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
