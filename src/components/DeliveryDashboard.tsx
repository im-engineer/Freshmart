import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Truck, LogOut, Package, DollarSign, Clock, MapPin,
  Navigation, Phone, Check, X, Star, TrendingUp, Award,
  Calendar, Leaf
} from 'lucide-react';
import type { User } from '../App';
import { deliveryTasks, type DeliveryTask } from '../data/mockData';

interface DeliveryDashboardProps {
  user: User;
  onLogout: () => void;
}

type Tab = 'available' | 'active' | 'history' | 'earnings';

export default function DeliveryDashboard({ user, onLogout }: DeliveryDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('available');
  const [selectedTask, setSelectedTask] = useState<DeliveryTask | null>(null);
  const [acceptedTasks, setAcceptedTasks] = useState<DeliveryTask[]>([]);

  const availableTasks = deliveryTasks.filter(task => task.status === 'available');
  const activeTasks = [...acceptedTasks, ...deliveryTasks.filter(task => task.status === 'picked-up')];

  const handleAcceptTask = (task: DeliveryTask) => {
    setAcceptedTasks([...acceptedTasks, { ...task, status: 'accepted' }]);
    setSelectedTask(null);
  };

  const stats = [
    { label: "Today's Earnings", value: '₹580', icon: DollarSign, color: 'from-green-400 to-emerald-500' },
    { label: 'Active Deliveries', value: activeTasks.length.toString(), icon: Package, color: 'from-blue-400 to-cyan-500' },
    { label: 'Completed Today', value: '8', icon: Check, color: 'from-purple-400 to-pink-500' },
    { label: 'Rating', value: '4.9', icon: Star, color: 'from-yellow-400 to-orange-500' },
  ];

  const renderAvailable = () => (
    <div>
      <div className="bg-gradient-to-r from-blue-500 to-cyan-600 rounded-3xl p-6 text-white mb-8">
        <h3 className="text-2xl font-bold mb-2">Available Deliveries</h3>
        <p className="opacity-90">Accept deliveries near you and start earning!</p>
      </div>

      <div className="space-y-4">
        {availableTasks.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-8xl mb-6">📦</div>
            <h3 className="text-2xl font-bold mb-4">No deliveries available</h3>
            <p className="text-gray-600">Check back soon for new delivery requests</p>
          </div>
        ) : (
          availableTasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-green-100 shadow-lg cursor-pointer hover:shadow-xl transition-shadow"
              onClick={() => setSelectedTask(task)}
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center text-white">
                  <Package size={32} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-lg">Order #{task.orderId}</h4>
                    <span className="text-2xl font-bold text-green-600">₹{task.earnings}</span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin size={16} />
                      <span className="text-sm">{task.address}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <Navigation size={14} className="text-gray-400" />
                        {task.distance} km
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign size={14} className="text-gray-400" />
                        Order Value: ₹{task.amount}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAcceptTask(task);
                      }}
                      className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold shadow-lg flex items-center justify-center gap-2"
                    >
                      <Check size={20} />
                      Accept
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-red-100 text-red-600 rounded-2xl font-semibold"
                    >
                      <X size={20} />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );

  const renderActive = () => (
    <div>
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-6 text-white mb-8">
        <h3 className="text-2xl font-bold mb-2">Active Deliveries</h3>
        <p className="opacity-90">Complete these deliveries to earn your incentives</p>
      </div>

      <div className="space-y-4">
        {activeTasks.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-8xl mb-6">✅</div>
            <h3 className="text-2xl font-bold mb-4">No active deliveries</h3>
            <p className="text-gray-600 mb-8">Accept available deliveries to get started</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab('available')}
              className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold shadow-xl"
            >
              View Available Deliveries
            </motion.button>
          </div>
        ) : (
          activeTasks.map((task, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-green-100 shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center text-white">
                  <Truck size={32} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-bold text-lg">Order #{task.orderId}</h4>
                      <p className="text-sm text-gray-600">{task.customerName}</p>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      task.status === 'picked-up' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {task.status === 'picked-up' ? 'Out for Delivery' : 'Accepted'}
                    </span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-start gap-2 text-gray-600">
                      <MapPin size={16} className="mt-1" />
                      <span className="text-sm">{task.address}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <Navigation size={14} className="text-gray-400" />
                        {task.distance} km away
                      </span>
                      <span className="flex items-center gap-1 text-green-600 font-semibold">
                        <DollarSign size={14} />
                        Earn: ₹{task.earnings}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="py-3 bg-blue-100 text-blue-600 rounded-2xl font-semibold flex items-center justify-center gap-2"
                    >
                      <Navigation size={18} />
                      Navigate
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="py-3 bg-green-100 text-green-600 rounded-2xl font-semibold flex items-center justify-center gap-2"
                    >
                      <Phone size={18} />
                      Call Customer
                    </motion.button>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-3 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold shadow-lg"
                  >
                    Mark as Delivered
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );

  const renderHistory = () => (
    <div>
      <h2 className="text-3xl font-bold mb-8">Delivery History</h2>
      <div className="space-y-4">
        {[...Array(10)].map((_, index) => (
          <div
            key={index}
            className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-green-100 shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <Check className="text-green-600" size={24} />
                </div>
                <div>
                  <h4 className="font-bold">Order #ORD{String(index + 1).padStart(3, '0')}</h4>
                  <p className="text-sm text-gray-600">2026-02-{String(11 - index).padStart(2, '0')} • 3.{index} km</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-green-600">+₹{45 + index * 5}</p>
                <div className="flex items-center gap-1 text-yellow-500 mt-1">
                  <Star size={14} fill="currentColor" />
                  <span className="text-sm">5.0</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderEarnings = () => (
    <div>
      <h2 className="text-3xl font-bold mb-8">Earnings & Incentives</h2>
      
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-8 rounded-3xl shadow-xl">
          <p className="text-sm opacity-90 mb-2">Total Earnings This Month</p>
          <p className="text-5xl font-bold mb-4">₹12,450</p>
          <div className="flex items-center gap-2 text-sm opacity-90">
            <TrendingUp size={16} />
            <span>+18% from last month</span>
          </div>
        </div>
        <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-green-100 shadow-lg">
          <p className="text-gray-600 mb-2">This Week</p>
          <p className="text-4xl font-bold mb-4">₹2,890</p>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Deliveries: 42</span>
              <span className="font-semibold">₹2,520</span>
            </div>
            <div className="flex justify-between">
              <span>Bonus: 5 peak hours</span>
              <span className="font-semibold text-green-600">₹370</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-green-100 shadow-lg mb-8">
        <h3 className="text-xl font-bold mb-6">Daily Breakdown</h3>
        <div className="space-y-3">
          {[
            { day: 'Mon', deliveries: 8, earnings: 580 },
            { day: 'Tue', deliveries: 6, earnings: 430 },
            { day: 'Wed', deliveries: 9, earnings: 640 },
            { day: 'Thu', deliveries: 7, earnings: 510 },
            { day: 'Fri', deliveries: 8, earnings: 590 },
            { day: 'Sat', deliveries: 4, earnings: 280 },
          ].map((day, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="w-12 text-sm font-medium text-gray-600">{day.day}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-600">{day.deliveries} deliveries</span>
                  <span className="font-bold text-green-600">₹{day.earnings}</span>
                </div>
                <div className="w-full bg-green-100 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-green-500 to-emerald-600 h-2 rounded-full"
                    style={{ width: `${(day.earnings / 640) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-200 rounded-3xl p-8">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center">
            <Award className="text-yellow-600" size={32} />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-2">Weekend Bonus Challenge! 🎯</h3>
            <p className="text-gray-700 mb-4">Complete 15 deliveries this weekend and earn an extra ₹500 bonus!</p>
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-yellow-200 rounded-full h-3">
                <div className="bg-gradient-to-r from-yellow-500 to-orange-500 h-3 rounded-full" style={{ width: '60%' }} />
              </div>
              <span className="font-bold text-yellow-700">9/15</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-cyan-50 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 text-9xl">🚚</div>
        <div className="absolute top-40 right-20 text-9xl">📦</div>
      </div>

      <div className="relative z-10">
        {/* Top Navigation */}
        <div className="bg-white/80 backdrop-blur-lg border-b border-blue-100 sticky top-0 z-50">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center">
                  <Truck className="text-white" size={24} />
                </div>
                <div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    Delivery Partner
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

        {/* Stats */}
        <div className="container mx-auto px-6 py-8">
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-blue-100 shadow-lg"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
                  <stat.icon className="text-white" size={24} />
                </div>
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
            {[
              { id: 'available', label: 'Available', icon: Package },
              { id: 'active', label: 'Active', icon: Truck },
              { id: 'history', label: 'History', icon: Clock },
              { id: 'earnings', label: 'Earnings', icon: DollarSign },
            ].map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id as Tab)}
                className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-medium whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg'
                    : 'bg-white/70 text-gray-700 hover:bg-white'
                }`}
              >
                <tab.icon size={20} />
                {tab.label}
              </motion.button>
            ))}
          </div>

          {/* Main Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'available' && renderAvailable()}
              {activeTab === 'active' && renderActive()}
              {activeTab === 'history' && renderHistory()}
              {activeTab === 'earnings' && renderEarnings()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Task Details Modal */}
      <AnimatePresence>
        {selectedTask && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedTask(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-lg w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-2xl font-bold mb-6">Delivery Details</h3>
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-2xl">
                  <span className="text-gray-700">Order ID</span>
                  <span className="font-bold">{selectedTask.orderId}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-2xl">
                  <span className="text-gray-700">Customer</span>
                  <span className="font-bold">{selectedTask.customerName}</span>
                </div>
                <div className="p-4 bg-blue-50 rounded-2xl">
                  <p className="text-gray-700 mb-2">Delivery Address</p>
                  <p className="font-bold">{selectedTask.address}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 rounded-2xl">
                    <p className="text-gray-700 mb-1">Distance</p>
                    <p className="font-bold text-lg">{selectedTask.distance} km</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-2xl">
                    <p className="text-gray-700 mb-1">You'll Earn</p>
                    <p className="font-bold text-lg text-green-600">₹{selectedTask.earnings}</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleAcceptTask(selectedTask)}
                  className="flex-1 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-bold shadow-xl"
                >
                  Accept Delivery
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedTask(null)}
                  className="px-6 py-4 bg-gray-200 text-gray-700 rounded-2xl font-bold"
                >
                  Cancel
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
