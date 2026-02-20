import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Leaf, ShoppingCart, Truck, Users, ArrowLeft, Mail, Lock } from 'lucide-react';
import type { User, UserRole } from '../App';

interface LoginPageProps {
  onLogin: (user: User) => void;
  onBack: () => void;
}

const roles = [
  {
    type: 'customer' as UserRole,
    title: 'Customer',
    icon: ShoppingCart,
    color: 'from-green-400 to-emerald-500',
    description: 'Shop fresh vegetables',
    demoEmail: 'customer@freshmart.com',
    demoPass: 'demo123'
  },
  {
    type: 'vendor' as UserRole,
    title: 'Vendor/Farmer',
    icon: Leaf,
    color: 'from-emerald-400 to-teal-500',
    description: 'Manage your products',
    demoEmail: 'vendor@freshmart.com',
    demoPass: 'demo123'
  },
  {
    type: 'delivery' as UserRole,
    title: 'Delivery Partner',
    icon: Truck,
    color: 'from-teal-400 to-cyan-500',
    description: 'Deliver orders',
    demoEmail: 'delivery@freshmart.com',
    demoPass: 'demo123'
  },
  {
    type: 'admin' as UserRole,
    title: 'Admin',
    icon: Users,
    color: 'from-cyan-400 to-blue-500',
    description: 'Manage platform',
    demoEmail: 'admin@freshmart.com',
    demoPass: 'demo123'
  },
];

export default function LoginPage({ onLogin, onBack }: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    const selectedRoleData = roles.find(r => r.type === role);
    if (selectedRoleData) {
      setEmail(selectedRoleData.demoEmail);
      setPassword(selectedRoleData.demoPass);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;

    // Mock login - in production, this would validate against backend
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: selectedRole === 'customer' ? 'John Doe' :
            selectedRole === 'vendor' ? 'Green Farm Co.' :
            selectedRole === 'delivery' ? 'Rahul Sharma' :
            'Admin User',
      email,
      role: selectedRole,
    };

    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-green-50 to-emerald-50 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 text-9xl">🥬</div>
        <div className="absolute top-40 right-20 text-9xl">🥕</div>
        <div className="absolute bottom-40 left-40 text-9xl">🥦</div>
        <div className="absolute bottom-20 right-40 text-9xl">🌽</div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-8">
        {/* Back button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          Back to Home
        </motion.button>

        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                <Leaf className="text-white" size={32} />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-4">
              Welcome to <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">FreshMart</span>
            </h1>
            <p className="text-xl text-gray-600">Select your role to continue</p>
          </div>

          {!selectedRole ? (
            // Role Selection
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {roles.map((role, index) => (
                <motion.div
                  key={role.type}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  onClick={() => handleRoleSelect(role.type)}
                  className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border-2 border-green-100 shadow-xl hover:shadow-2xl transition-all cursor-pointer hover:border-green-300"
                >
                  <div className={`w-20 h-20 bg-gradient-to-br ${role.color} rounded-3xl flex items-center justify-center mb-6 mx-auto`}>
                    <role.icon className="text-white" size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-center mb-2">{role.title}</h3>
                  <p className="text-gray-600 text-center">{role.description}</p>
                </motion.div>
              ))}
            </div>
          ) : (
            // Login Form
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="max-w-md mx-auto"
            >
              <div className="bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-green-100">
                {/* Selected Role Display */}
                <div className="text-center mb-8">
                  {(() => {
                    const role = roles.find(r => r.type === selectedRole);
                    if (!role) return null;
                    return (
                      <>
                        <div className={`w-20 h-20 bg-gradient-to-br ${role.color} rounded-3xl flex items-center justify-center mb-4 mx-auto`}>
                          <role.icon className="text-white" size={40} />
                        </div>
                        <h2 className="text-3xl font-bold mb-2">Login as {role.title}</h2>
                        <p className="text-gray-600">{role.description}</p>
                      </>
                    );
                  })()}
                  <button
                    onClick={() => setSelectedRole(null)}
                    className="mt-4 text-green-600 hover:text-green-700 text-sm font-medium"
                  >
                    Change Role
                  </button>
                </div>

                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-white/50 border-2 border-green-100 rounded-2xl focus:outline-none focus:border-green-400 transition-colors"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 bg-white/50 border-2 border-green-100 rounded-2xl focus:outline-none focus:border-green-400 transition-colors"
                        placeholder="Enter password"
                        required
                      />
                    </div>
                  </div>

                  {/* Demo Credentials Info */}
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
                    <p className="text-sm text-gray-700 mb-2 font-medium">Demo Credentials:</p>
                    <p className="text-xs text-gray-600">Email: {roles.find(r => r.type === selectedRole)?.demoEmail}</p>
                    <p className="text-xs text-gray-600">Password: demo123</p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-shadow"
                  >
                    Login to Dashboard
                  </motion.button>
                </form>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
