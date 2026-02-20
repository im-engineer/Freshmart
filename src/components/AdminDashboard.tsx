import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users, LogOut, Package, DollarSign, TrendingUp, Shield,
  Settings, AlertCircle, CheckCircle, XCircle, Edit2, Eye,
  BarChart3, ShoppingCart, Truck, Leaf, Bell, Tag, Layout
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import type { User } from '../App';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

type Tab = 'overview' | 'users' | 'vendors' | 'orders' | 'disputes' | 'cms' | 'settings';

const platformStats = {
  totalUsers: 12450,
  totalVendors: 245,
  totalDelivery: 189,
  dailyRevenue: 145000,
  activeOrders: 342,
  monthlyGrowth: 18.5
};

const revenueData = [
  { month: 'Jan', revenue: 3200000 },
  { month: 'Feb', revenue: 3800000 },
  { month: 'Mar', revenue: 3500000 },
  { month: 'Apr', revenue: 4200000 },
  { month: 'May', revenue: 4000000 },
  { month: 'Jun', revenue: 4800000 },
];

const userDistribution = [
  { name: 'Customers', value: 12450, color: '#10b981' },
  { name: 'Vendors', value: 245, color: '#3b82f6' },
  { name: 'Delivery', value: 189, color: '#f59e0b' },
];

const categoryData = [
  { name: 'Leafy Vegetables', products: 45, sales: 245000 },
  { name: 'Root Vegetables', products: 32, sales: 189000 },
  { name: 'Exotic Vegetables', products: 28, sales: 312000 },
  { name: 'Regular Vegetables', products: 52, sales: 456000 },
];

export default function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-600 rounded-3xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-2">Platform Overview 🎯</h2>
        <p className="text-lg opacity-90">Complete control of your FreshMart marketplace</p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-6">
        {[
          { label: 'Total Users', value: platformStats.totalUsers.toLocaleString(), icon: Users, color: 'from-green-400 to-emerald-500', change: '+12.3%' },
          { label: 'Total Vendors', value: platformStats.totalVendors.toString(), icon: Leaf, color: 'from-blue-400 to-cyan-500', change: '+8.1%' },
          { label: 'Daily Revenue', value: `₹${(platformStats.dailyRevenue / 1000).toFixed(0)}k`, icon: DollarSign, color: 'from-purple-400 to-pink-500', change: '+18.5%' },
          { label: 'Active Orders', value: platformStats.activeOrders.toString(), icon: Package, color: 'from-orange-400 to-red-500', change: '+5.7%' },
        ].map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-purple-100 shadow-lg"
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

      {/* Charts Row */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-purple-100 shadow-lg">
          <h3 className="text-xl font-bold mb-6">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#a855f7" strokeWidth={3} dot={{ fill: '#a855f7', r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-purple-100 shadow-lg">
          <h3 className="text-xl font-bold mb-6">User Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={userDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {userDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Performance */}
      <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-purple-100 shadow-lg">
        <h3 className="text-xl font-bold mb-6">Category Performance</h3>
        <div className="space-y-4">
          {categoryData.map((category, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="w-48">
                <h4 className="font-semibold">{category.name}</h4>
                <p className="text-sm text-gray-600">{category.products} products</p>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div className="w-full bg-purple-100 rounded-full h-3 mr-4">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full"
                      style={{ width: `${(category.sales / 456000) * 100}%` }}
                    />
                  </div>
                  <span className="font-bold text-purple-600 whitespace-nowrap">₹{(category.sales / 1000).toFixed(0)}k</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-purple-100 shadow-lg">
          <h3 className="text-xl font-bold mb-6">Recent Registrations</h3>
          <div className="space-y-3">
            {[
              { name: 'Green Valley Farm', type: 'Vendor', time: '2 hours ago' },
              { name: 'Organic Harvest Co.', type: 'Vendor', time: '5 hours ago' },
              { name: 'Fresh Delivery Partners', type: 'Delivery', time: '1 day ago' },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-purple-50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 font-bold">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{item.name}</h4>
                    <p className="text-xs text-gray-600">{item.type}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-purple-100 shadow-lg">
          <h3 className="text-xl font-bold mb-6">System Alerts</h3>
          <div className="space-y-3">
            {[
              { message: 'Low stock alert for 12 products', type: 'warning', time: '1 hour ago' },
              { message: '3 new vendor applications pending', type: 'info', time: '3 hours ago' },
              { message: 'Daily backup completed', type: 'success', time: '6 hours ago' },
            ].map((alert, index) => (
              <div key={index} className={`flex items-start gap-3 p-4 rounded-2xl ${
                alert.type === 'warning' ? 'bg-orange-50' :
                alert.type === 'info' ? 'bg-blue-50' : 'bg-green-50'
              }`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  alert.type === 'warning' ? 'bg-orange-100' :
                  alert.type === 'info' ? 'bg-blue-100' : 'bg-green-100'
                }`}>
                  {alert.type === 'warning' ? <AlertCircle size={16} className="text-orange-600" /> :
                   alert.type === 'info' ? <Bell size={16} className="text-blue-600" /> :
                   <CheckCircle size={16} className="text-green-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{alert.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">User Management</h2>
        <div className="flex gap-3">
          <select className="px-4 py-2 bg-white border border-purple-200 rounded-xl">
            <option>All Users</option>
            <option>Customers</option>
            <option>Active</option>
            <option>Suspended</option>
          </select>
        </div>
      </div>

      <div className="bg-white/70 backdrop-blur-lg rounded-3xl border border-purple-100 shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-purple-50">
            <tr>
              <th className="px-6 py-4 text-left font-semibold">User</th>
              <th className="px-6 py-4 text-left font-semibold">Email</th>
              <th className="px-6 py-4 text-left font-semibold">Joined</th>
              <th className="px-6 py-4 text-left font-semibold">Orders</th>
              <th className="px-6 py-4 text-left font-semibold">Status</th>
              <th className="px-6 py-4 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {[...Array(10)].map((_, index) => (
              <tr key={index} className="border-t border-purple-100 hover:bg-purple-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                      U{index + 1}
                    </div>
                    <span className="font-medium">User {index + 1}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">user{index + 1}@example.com</td>
                <td className="px-6 py-4 text-gray-600">2026-01-{String(index + 1).padStart(2, '0')}</td>
                <td className="px-6 py-4 font-semibold">{12 + index * 3}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    index % 3 === 0 ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {index % 3 === 0 ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-purple-100 rounded-lg transition-colors">
                      <Eye size={16} className="text-purple-600" />
                    </button>
                    <button className="p-2 hover:bg-purple-100 rounded-lg transition-colors">
                      <Edit2 size={16} className="text-purple-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderVendors = () => (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold">Vendor Management</h2>
        <div className="flex gap-3">
          <span className="px-4 py-2 bg-orange-100 text-orange-700 rounded-xl font-semibold">
            3 Pending Approvals
          </span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {[
          { name: 'Organic Valley Farm', status: 'pending', products: 0, sales: 0 },
          { name: 'Fresh Harvest Co.', status: 'pending', products: 0, sales: 0 },
          { name: 'Green Fields Ltd.', status: 'pending', products: 0, sales: 0 },
        ].map((vendor, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-orange-200 shadow-lg"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
                {vendor.name.charAt(0)}
              </div>
              <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs rounded-full font-semibold">
                Pending
              </span>
            </div>
            <h4 className="font-bold text-lg mb-4">{vendor.name}</h4>
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 py-2 bg-green-100 text-green-600 rounded-xl font-medium flex items-center justify-center gap-2"
              >
                <CheckCircle size={16} />
                Approve
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 py-2 bg-red-100 text-red-600 rounded-xl font-medium flex items-center justify-center gap-2"
              >
                <XCircle size={16} />
                Reject
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-purple-100 shadow-lg">
        <h3 className="text-xl font-bold mb-6">Active Vendors</h3>
        <div className="space-y-4">
          {[
            { name: 'Green Farm Co.', products: 15, sales: 67000, status: 'active' },
            { name: 'Organic Valley', products: 12, sales: 54000, status: 'active' },
          ].map((vendor, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-green-50 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 font-bold text-xl">
                  {vendor.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold">{vendor.name}</h4>
                  <p className="text-sm text-gray-600">{vendor.products} products listed</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-600">₹{vendor.sales.toLocaleString()}</p>
                <p className="text-sm text-gray-600">Monthly sales</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderOrders = () => (
    <div>
      <h2 className="text-3xl font-bold mb-8">Order Management</h2>
      
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        {[
          { status: 'Pending', count: 45, color: 'yellow' },
          { status: 'Processing', count: 128, color: 'blue' },
          { status: 'Out for Delivery', count: 89, color: 'purple' },
          { status: 'Delivered', count: 1247, color: 'green' },
        ].map((item, index) => (
          <div key={index} className={`bg-${item.color}-50 p-6 rounded-3xl border border-${item.color}-200`}>
            <p className={`text-${item.color}-600 font-semibold mb-2`}>{item.status}</p>
            <p className="text-3xl font-bold">{item.count}</p>
          </div>
        ))}
      </div>

      <div className="bg-white/70 backdrop-blur-lg rounded-3xl border border-purple-100 shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-purple-50">
            <tr>
              <th className="px-6 py-4 text-left font-semibold">Order ID</th>
              <th className="px-6 py-4 text-left font-semibold">Customer</th>
              <th className="px-6 py-4 text-left font-semibold">Vendor</th>
              <th className="px-6 py-4 text-left font-semibold">Amount</th>
              <th className="px-6 py-4 text-left font-semibold">Status</th>
              <th className="px-6 py-4 text-left font-semibold">Date</th>
            </tr>
          </thead>
          <tbody>
            {[...Array(10)].map((_, index) => (
              <tr key={index} className="border-t border-purple-100 hover:bg-purple-50/50 transition-colors">
                <td className="px-6 py-4 font-semibold">ORD{String(index + 1).padStart(3, '0')}</td>
                <td className="px-6 py-4">Customer {index + 1}</td>
                <td className="px-6 py-4 text-gray-600">Green Farm Co.</td>
                <td className="px-6 py-4 font-semibold text-green-600">₹{140 + index * 20}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    index % 4 === 0 ? 'bg-yellow-100 text-yellow-700' :
                    index % 4 === 1 ? 'bg-blue-100 text-blue-700' :
                    index % 4 === 2 ? 'bg-purple-100 text-purple-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {index % 4 === 0 ? 'Pending' :
                     index % 4 === 1 ? 'Processing' :
                     index % 4 === 2 ? 'Shipping' : 'Delivered'}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-600">2026-02-{String(11 - index).padStart(2, '0')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderDisputes = () => (
    <div>
      <h2 className="text-3xl font-bold mb-8">Dispute Resolution</h2>
      
      <div className="space-y-4">
        {[
          { id: 'DSP001', customer: 'John Doe', vendor: 'Green Farm Co.', issue: 'Product quality issue', status: 'open', date: '2026-02-10' },
          { id: 'DSP002', customer: 'Sarah Smith', vendor: 'Organic Valley', issue: 'Late delivery', status: 'in-progress', date: '2026-02-09' },
          { id: 'DSP003', customer: 'Mike Johnson', vendor: 'Green Farm Co.', issue: 'Wrong product delivered', status: 'resolved', date: '2026-02-08' },
        ].map((dispute, index) => (
          <div
            key={index}
            className={`bg-white/70 backdrop-blur-lg p-6 rounded-3xl border shadow-lg ${
              dispute.status === 'open' ? 'border-red-200' :
              dispute.status === 'in-progress' ? 'border-yellow-200' :
              'border-green-200'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="font-bold text-lg mb-1">Dispute #{dispute.id}</h4>
                <p className="text-gray-600">{dispute.issue}</p>
              </div>
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                dispute.status === 'open' ? 'bg-red-100 text-red-700' :
                dispute.status === 'in-progress' ? 'bg-yellow-100 text-yellow-700' :
                'bg-green-100 text-green-700'
              }`}>
                {dispute.status === 'in-progress' ? 'In Progress' : dispute.status}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-600 mb-1">Customer</p>
                <p className="font-semibold">{dispute.customer}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Vendor</p>
                <p className="font-semibold">{dispute.vendor}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Date</p>
                <p className="font-semibold">{dispute.date}</p>
              </div>
            </div>
            {dispute.status !== 'resolved' && (
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-2 bg-purple-100 text-purple-600 rounded-xl font-medium"
                >
                  View Details
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-2 bg-green-100 text-green-600 rounded-xl font-medium"
                >
                  Resolve
                </motion.button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderCMS = () => (
    <div>
      <h2 className="text-3xl font-bold mb-8">Content Management</h2>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-purple-100 shadow-lg">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Layout size={24} className="text-purple-600" />
            Homepage Banners
          </h3>
          <div className="space-y-4 mb-6">
            {[
              { title: 'Summer Special Offer', active: true },
              { title: 'Organic Week Campaign', active: true },
              { title: 'New Vendor Spotlight', active: false },
            ].map((banner, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-purple-50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Layout size={20} className="text-purple-600" />
                  </div>
                  <span className="font-medium">{banner.title}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    banner.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {banner.active ? 'Active' : 'Inactive'}
                  </span>
                  <button className="p-2 hover:bg-purple-100 rounded-lg">
                    <Edit2 size={16} className="text-purple-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-2xl font-semibold shadow-lg"
          >
            Add New Banner
          </motion.button>
        </div>

        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-purple-100 shadow-lg">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Tag size={24} className="text-purple-600" />
            Seasonal Offers
          </h3>
          <div className="space-y-4 mb-6">
            {[
              { name: 'Valentine Week Sale', discount: '25%', ends: '2026-02-14' },
              { name: 'Holi Special', discount: '15%', ends: '2026-03-14' },
            ].map((offer, index) => (
              <div key={index} className="p-4 bg-purple-50 rounded-2xl">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold">{offer.name}</h4>
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full font-semibold">
                    {offer.discount} OFF
                  </span>
                </div>
                <p className="text-sm text-gray-600">Ends: {offer.ends}</p>
              </div>
            ))}
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-2xl font-semibold shadow-lg"
          >
            Create Offer
          </motion.button>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div>
      <h2 className="text-3xl font-bold mb-8">Platform Settings</h2>
      
      <div className="space-y-8">
        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-purple-100 shadow-lg">
          <h3 className="text-xl font-bold mb-6">Commission Settings</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block font-medium mb-2">Vendor Commission (%)</label>
              <input
                type="number"
                defaultValue="10"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-purple-400"
              />
            </div>
            <div>
              <label className="block font-medium mb-2">Delivery Partner Commission (%)</label>
              <input
                type="number"
                defaultValue="15"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-purple-400"
              />
            </div>
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-purple-100 shadow-lg">
          <h3 className="text-xl font-bold mb-6">Delivery Charges</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block font-medium mb-2">Base Delivery Charge (₹)</label>
              <input
                type="number"
                defaultValue="0"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-purple-400"
              />
              <p className="text-sm text-gray-600 mt-2">Set to 0 for free delivery</p>
            </div>
            <div>
              <label className="block font-medium mb-2">Free Delivery Above (₹)</label>
              <input
                type="number"
                defaultValue="199"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:outline-none focus:border-purple-400"
              />
            </div>
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-purple-100 shadow-lg">
          <h3 className="text-xl font-bold mb-6">Category Management</h3>
          <div className="space-y-3 mb-6">
            {categoryData.map((category, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-purple-50 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Package size={20} className="text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{category.name}</h4>
                    <p className="text-sm text-gray-600">{category.products} products</p>
                  </div>
                </div>
                <button className="p-2 hover:bg-purple-100 rounded-lg">
                  <Edit2 size={16} className="text-purple-600" />
                </button>
              </div>
            ))}
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-2xl font-semibold shadow-lg"
          >
            Add Category
          </motion.button>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-bold shadow-xl"
        >
          Save All Settings
        </motion.button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 text-9xl">🛡️</div>
        <div className="absolute top-40 right-20 text-9xl">⚙️</div>
      </div>

      <div className="relative z-10">
        {/* Top Navigation */}
        <div className="bg-white/80 backdrop-blur-lg border-b border-purple-100 sticky top-0 z-50">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center">
                  <Shield className="text-white" size={24} />
                </div>
                <div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Admin Portal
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
        <div className="bg-white/60 backdrop-blur-lg border-b border-purple-100">
          <div className="container mx-auto px-6">
            <div className="flex gap-2 overflow-x-auto py-4">
              {[
                { id: 'overview', label: 'Overview', icon: BarChart3 },
                { id: 'users', label: 'Users', icon: Users },
                { id: 'vendors', label: 'Vendors', icon: Leaf },
                { id: 'orders', label: 'Orders', icon: Package },
                { id: 'disputes', label: 'Disputes', icon: AlertCircle },
                { id: 'cms', label: 'CMS', icon: Layout },
                { id: 'settings', label: 'Settings', icon: Settings },
              ].map((tab) => (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(tab.id as Tab)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-medium whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg'
                      : 'text-gray-700 hover:bg-purple-50'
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
              {activeTab === 'overview' && renderOverview()}
              {activeTab === 'users' && renderUsers()}
              {activeTab === 'vendors' && renderVendors()}
              {activeTab === 'orders' && renderOrders()}
              {activeTab === 'disputes' && renderDisputes()}
              {activeTab === 'cms' && renderCMS()}
              {activeTab === 'settings' && renderSettings()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
