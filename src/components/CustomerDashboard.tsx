import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShoppingCart, Search, Filter, Leaf, Star,
  Package, MapPin, LogOut, Gift, Sparkles,
  Home, ShoppingBag, ChevronRight, Award, X, Plus, Minus, Check, UserCircle
} from 'lucide-react';
import type { User } from '../App';
import { products, orders, type Product } from '../data/mockData';

interface CustomerDashboardProps {
  user: User;
  onLogout: () => void;
}

type Tab = 'home' | 'shop' | 'cart' | 'orders' | 'profile';

interface CartItem {
  product: Product;
  quantity: number;
}

export default function CustomerDashboard({ user, onLogout }: CustomerDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [organicOnly, setOrganicOnly] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);

  const categories = ['all', 'Leafy Vegetables', 'Root Vegetables', 'Exotic Vegetables', 'Vegetables'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesOrganic = !organicOnly || product.organic;
    return matchesSearch && matchesCategory && matchesOrganic;
  });

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, change: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.product.id === productId) {
          const newQuantity = Math.max(0, item.quantity + change);
          return { ...item, quantity: newQuantity };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const renderHome = () => (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 text-9xl opacity-10">🥬</div>
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name}! 🎉</h2>
          <p className="text-lg opacity-90 mb-4">Fresh vegetables delivered to your doorstep</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab('shop')}
            className="px-6 py-3 bg-white text-green-600 rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-shadow"
          >
            Start Shopping
          </motion.button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        {[
          { icon: Award, label: 'Loyalty Points', value: '850', color: 'from-yellow-400 to-orange-500' },
          { icon: ShoppingBag, label: 'Total Orders', value: orders.length.toString(), color: 'from-green-400 to-emerald-500' },
          { icon: Gift, label: 'Cashback', value: '₹240', color: 'from-purple-400 to-pink-500' },
          { icon: Sparkles, label: 'Member Since', value: 'Jan 2026', color: 'from-blue-400 to-cyan-500' },
        ].map((stat, index) => (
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
            <p className="text-2xl font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Recommended Products */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold">AI Recommended For You</h3>
          <button
            onClick={() => setActiveTab('shop')}
            className="text-green-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all"
          >
            View All
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {products.slice(0, 4).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-green-100 shadow-lg hover:shadow-xl transition-all cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="text-6xl mb-4 text-center">{product.emoji}</div>
              <h4 className="font-bold text-lg mb-2">{product.name}</h4>
              <p className="text-sm text-gray-600 mb-2">{product.origin}</p>
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-green-600">₹{product.price}</span>
                <span className="text-sm text-gray-500">/{product.unit}</span>
              </div>
              {product.organic && (
                <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full mb-4">
                  🌿 Organic
                </span>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product);
                }}
                className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-shadow"
              >
                Add to Cart
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold">Recent Orders</h3>
          <button
            onClick={() => setActiveTab('orders')}
            className="text-green-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all"
          >
            View All
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="space-y-4">
          {orders.slice(0, 2).map((order) => (
            <div
              key={order.id}
              className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-green-100 shadow-lg"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-bold text-lg">Order #{order.id}</h4>
                  <p className="text-sm text-gray-600">{order.orderDate}</p>
                </div>
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                  order.status === 'out-for-delivery' ? 'bg-blue-100 text-blue-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {order.status === 'out-for-delivery' ? 'Out for Delivery' : order.status}
                </span>
              </div>
              <div className="flex items-center gap-2 mb-4">
                {order.items.map((item, idx) => (
                  <span key={idx} className="text-2xl">{item.emoji}</span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold">₹{order.total}</span>
                {order.status === 'out-for-delivery' && (
                  <button className="text-green-600 font-semibold flex items-center gap-2">
                    Track Order
                    <MapPin size={16} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderShop = () => (
    <div>
      {/* Search and Filters */}
      <div className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-green-100 shadow-lg mb-8">
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search vegetables..."
              className="w-full pl-12 pr-4 py-4 bg-white/50 border-2 border-green-100 rounded-2xl focus:outline-none focus:border-green-400 transition-colors"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold shadow-lg"
          >
            <Filter size={20} />
          </motion.button>
        </div>

        {/* Category Filter */}
        <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                  : 'bg-white/50 text-gray-700 hover:bg-white'
              }`}
            >
              {category === 'all' ? 'All' : category}
            </button>
          ))}
        </div>

        {/* Additional Filters */}
        <div className="flex gap-4 items-center">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={organicOnly}
              onChange={(e) => setOrganicOnly(e.target.checked)}
              className="w-5 h-5 rounded border-gray-300"
            />
            <span className="font-medium">🌿 Organic Only</span>
          </label>
          <div className="flex-1" />
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -10 }}
            className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-green-100 shadow-lg hover:shadow-xl transition-all cursor-pointer"
            onClick={() => setSelectedProduct(product)}
          >
            <div className="text-6xl mb-4 text-center">{product.emoji}</div>
            <h4 className="font-bold text-lg mb-2">{product.name}</h4>
            <div className="flex items-center gap-2 mb-2">
              <MapPin size={14} className="text-gray-400" />
              <span className="text-sm text-gray-600">{product.origin}</span>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex-1 bg-green-100 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${product.freshness}%` }}
                />
              </div>
              <span className="text-xs text-gray-600">{product.freshness}% Fresh</span>
            </div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold text-green-600">₹{product.price}</span>
              <span className="text-sm text-gray-500">/{product.unit}</span>
            </div>
            {product.organic && (
              <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full mb-4">
                🌿 Organic
              </span>
            )}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product);
              }}
              className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-shadow"
            >
              Add to Cart
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderCart = () => (
    <div>
      <h2 className="text-3xl font-bold mb-8">Shopping Cart ({cartItemCount} items)</h2>
      {cart.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-8xl mb-6">🛒</div>
          <h3 className="text-2xl font-bold mb-4">Your cart is empty</h3>
          <p className="text-gray-600 mb-8">Add some fresh vegetables to get started!</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab('shop')}
            className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold shadow-xl"
          >
            Browse Products
          </motion.button>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            {cart.map((item) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-green-100 shadow-lg"
              >
                <div className="flex items-center gap-6">
                  <div className="text-5xl">{item.product.emoji}</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-lg mb-1">{item.product.name}</h4>
                    <p className="text-sm text-gray-600 mb-2">{item.product.origin}</p>
                    <span className="text-xl font-bold text-green-600">₹{item.product.price}/{item.product.unit}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => updateQuantity(item.product.id, -1)}
                      className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600 font-bold"
                    >
                      <Minus size={20} />
                    </motion.button>
                    <span className="text-xl font-bold w-12 text-center">{item.quantity}</span>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => updateQuantity(item.product.id, 1)}
                      className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600 font-bold"
                    >
                      <Plus size={20} />
                    </motion.button>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">₹{item.product.price * item.quantity}</p>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-red-500 text-sm mt-2"
                    >
                      Remove
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="md:col-span-1">
            <div className="bg-white/70 backdrop-blur-lg p-6 rounded-3xl border border-green-100 shadow-lg sticky top-6">
              <h3 className="text-xl font-bold mb-6">Order Summary</h3>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">₹{cartTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery</span>
                  <span className="font-semibold text-green-600">FREE</span>
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-green-600">₹{cartTotal}</span>
                  </div>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowCheckout(true)}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-shadow mb-4"
              >
                Proceed to Checkout
              </motion.button>
              <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
                <p className="text-sm text-gray-700 mb-2 font-medium">💰 Coupon Code</p>
                <input
                  type="text"
                  placeholder="Enter code"
                  className="w-full px-4 py-2 bg-white border border-green-200 rounded-xl text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderOrders = () => (
    <div>
      <h2 className="text-3xl font-bold mb-8">My Orders</h2>
      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-green-100 shadow-lg"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="font-bold text-xl mb-1">Order #{order.id}</h4>
                <p className="text-gray-600">{order.orderDate} • {order.deliverySlot}</p>
              </div>
              <span className={`px-6 py-3 rounded-full font-semibold ${
                order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                order.status === 'out-for-delivery' ? 'bg-blue-100 text-blue-700' :
                'bg-yellow-100 text-yellow-700'
              }`}>
                {order.status === 'out-for-delivery' ? 'Out for Delivery' : order.status}
              </span>
            </div>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h5 className="font-semibold mb-3">Items</h5>
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <span className="text-3xl">{item.emoji}</span>
                      <div>
                        <p className="font-medium">{item.productName}</p>
                        <p className="text-sm text-gray-600">Qty: {item.quantity} • ₹{item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h5 className="font-semibold mb-3">Delivery Details</h5>
                <div className="flex items-start gap-3 mb-3">
                  <MapPin className="text-gray-400 mt-1" size={20} />
                  <p className="text-gray-600">{order.address}</p>
                </div>
                {order.deliveryPartnerName && (
                  <div className="flex items-center gap-3">
                    <UserCircle className="text-gray-400" size={20} />
                    <p className="text-gray-600">{order.deliveryPartnerName}</p>
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center justify-between pt-6 border-t border-gray-200">
              <span className="text-2xl font-bold">Total: ₹{order.total}</span>
              {order.status === 'out-for-delivery' && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold shadow-lg"
                >
                  Track Live
                </motion.button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProfile = () => (
    <div>
      <h2 className="text-3xl font-bold mb-8">My Profile</h2>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-green-100 shadow-lg text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-4xl font-bold mx-auto mb-4">
              {user.name.charAt(0)}
            </div>
            <h3 className="text-2xl font-bold mb-2">{user.name}</h3>
            <p className="text-gray-600 mb-6">{user.email}</p>
            <div className="flex items-center justify-center gap-2 text-yellow-500 mb-6">
              <Star size={24} fill="currentColor" />
              <span className="text-xl font-bold">Gold Member</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold shadow-lg"
            >
              Edit Profile
            </motion.button>
          </div>
        </div>
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-green-100 shadow-lg">
            <h3 className="text-xl font-bold mb-6">Loyalty Rewards</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl">
                <Award className="text-yellow-500 mx-auto mb-3" size={32} />
                <p className="text-3xl font-bold text-yellow-600 mb-1">850</p>
                <p className="text-sm text-gray-600">Points</p>
              </div>
              <div className="text-center p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl">
                <Gift className="text-green-500 mx-auto mb-3" size={32} />
                <p className="text-3xl font-bold text-green-600 mb-1">₹240</p>
                <p className="text-sm text-gray-600">Cashback</p>
              </div>
            </div>
          </div>
          <div className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-green-100 shadow-lg">
            <h3 className="text-xl font-bold mb-6">Saved Addresses</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-green-50 rounded-2xl">
                <MapPin className="text-green-500 mt-1" size={20} />
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">Home</h4>
                  <p className="text-gray-600 text-sm">123 Green Street, Bangalore, Karnataka 560001</p>
                </div>
              </div>
            </div>
          </div>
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
        <div className="absolute bottom-40 left-40 text-9xl">🥦</div>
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
                <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  FreshMart
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveTab('cart')}
                    className="relative p-3 bg-green-100 rounded-2xl"
                  >
                    <ShoppingCart className="text-green-600" size={24} />
                    {cartItemCount > 0 && (
                      <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs flex items-center justify-center font-bold">
                        {cartItemCount}
                      </span>
                    )}
                  </motion.button>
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
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-green-100 z-50">
          <div className="container mx-auto px-6">
            <div className="flex items-center justify-around py-4">
              {[
                { id: 'home', icon: Home, label: 'Home' },
                { id: 'shop', icon: ShoppingBag, label: 'Shop' },
                { id: 'cart', icon: ShoppingCart, label: 'Cart' },
                { id: 'orders', icon: Package, label: 'Orders' },
                { id: 'profile', icon: UserCircle, label: 'Profile' },
              ].map((tab) => (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setActiveTab(tab.id as Tab)}
                  className={`flex flex-col items-center gap-1 px-6 py-2 rounded-2xl transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                      : 'text-gray-600 hover:text-green-600'
                  }`}
                >
                  <tab.icon size={24} />
                  <span className="text-xs font-medium">{tab.label}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-6 py-8 pb-32">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'home' && renderHome()}
              {activeTab === 'shop' && renderShop()}
              {activeTab === 'cart' && renderCart()}
              {activeTab === 'orders' && renderOrders()}
              {activeTab === 'profile' && renderProfile()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Product Details Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-3xl font-bold">{selectedProduct.name}</h3>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setSelectedProduct(null)}
                  className="p-2 hover:bg-gray-100 rounded-xl"
                >
                  <X size={24} />
                </motion.button>
              </div>
              <div className="text-8xl mb-6 text-center">{selectedProduct.emoji}</div>
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-bold text-green-600">₹{selectedProduct.price}</span>
                  <span className="text-xl text-gray-500">/{selectedProduct.unit}</span>
                </div>
                <div className="flex items-center gap-4">
                  <MapPin size={20} className="text-gray-400" />
                  <span className="text-gray-700">{selectedProduct.origin}</span>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Freshness</span>
                    <span className="text-sm text-green-600">{selectedProduct.freshness}%</span>
                  </div>
                  <div className="w-full bg-green-100 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-green-500 to-emerald-600 h-3 rounded-full"
                      style={{ width: `${selectedProduct.freshness}%` }}
                    />
                  </div>
                </div>
                {selectedProduct.organic && (
                  <div className="flex items-center gap-2 px-4 py-3 bg-green-50 rounded-2xl">
                    <Check className="text-green-600" size={20} />
                    <span className="font-medium text-green-700">Certified Organic</span>
                  </div>
                )}
              </div>
              <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                <h4 className="font-bold mb-3">Nutrition (per 100g)</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-700">{selectedProduct.nutrition.calories}</p>
                    <p className="text-sm text-gray-600">Calories</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-700">{selectedProduct.nutrition.protein}g</p>
                    <p className="text-sm text-gray-600">Protein</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-gray-700">{selectedProduct.nutrition.fiber}g</p>
                    <p className="text-sm text-gray-600">Fiber</p>
                  </div>
                </div>
              </div>
              <div className="mb-6">
                <h4 className="font-bold mb-3">Recipe Ideas</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProduct.recipes.map((recipe, idx) => (
                    <span key={idx} className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm">
                      {recipe}
                    </span>
                  ))}
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-bold shadow-xl hover:shadow-2xl transition-shadow"
              >
                Add to Cart
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout Modal */}
      <AnimatePresence>
        {showCheckout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setShowCheckout(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-2xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">✅</div>
                <h3 className="text-3xl font-bold mb-2">Order Placed!</h3>
                <p className="text-gray-600">Your fresh vegetables are on the way</p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-6">
                <h4 className="font-bold mb-3">Order Summary</h4>
                <div className="space-y-2 mb-4">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex items-center justify-between">
                      <span className="text-gray-700">{item.product.emoji} {item.product.name} x {item.quantity}</span>
                      <span className="font-semibold">₹{item.product.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-green-200 pt-4">
                  <div className="flex items-center justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-green-600">₹{cartTotal}</span>
                  </div>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setShowCheckout(false);
                  setCart([]);
                  setActiveTab('orders');
                }}
                className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-bold shadow-xl"
              >
                Track Order
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
