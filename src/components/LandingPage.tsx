import React from 'react';
import { motion } from 'motion/react';
import { Leaf, ShoppingCart, Truck, BarChart3, Shield, Clock, Award, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import farmerImage from '../assets/freshmart.jpg';

interface LandingPageProps {
  onGetStarted: () => void;
}

export default function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-green-50 to-emerald-50 relative overflow-hidden">
      {/* Decorative vegetable sketches background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 text-9xl">🥬</div>
        <div className="absolute top-40 right-20 text-9xl">🥕</div>
        <div className="absolute bottom-40 left-40 text-9xl">🥦</div>
        <div className="absolute bottom-20 right-40 text-9xl">🌽</div>
        <div className="absolute top-1/2 left-1/3 text-9xl">🍅</div>
      </div>

      {/* Hero Section */}
      <div className="relative z-10">
        <nav className="container mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center">
              <Leaf className="text-white" size={28} />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              FreshMart
            </span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onGetStarted}
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-medium shadow-lg hover:shadow-xl transition-shadow"
          >
            Get Started
          </motion.button>
        </nav>

        <div className="container mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-6xl font-bold mb-6 leading-tight">
                Fresh, Organic
                <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent block">
                  Vegetables
                </span>
                Delivered Daily
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Smart marketplace connecting farmers, customers, and delivery partners. 
                Fresh from farm to your doorstep in hours.
              </p>
              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onGetStarted}
                  className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-shadow"
                >
                  Start Shopping
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onGetStarted}
                  className="px-8 py-4 bg-white/80 backdrop-blur-sm border-2 border-green-500 text-green-600 rounded-2xl font-semibold hover:bg-white transition-colors"
                >
                  I'm a Vendor
                </motion.button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src={farmerImage}
                  alt="Farmer with fresh vegetables from FreshMart"
                  className="w-full h-full object-cover"
                />
                {/* Floating cards */}
                <motion.div
                  initial={{ y: 0 }}
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-10 -left-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                      🥬
                    </div>
                    <div>
                      <p className="font-semibold">Fresh Spinach</p>
                      <p className="text-sm text-green-600">₹40/kg</p>
                    </div>
                  </div>
                </motion.div>
                <motion.div
                  initial={{ y: 0 }}
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute bottom-10 -right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                      🥕
                    </div>
                    <div>
                      <p className="font-semibold">Organic Carrot</p>
                      <p className="text-sm text-green-600">₹60/kg</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Features Section */}
        <div className="container mx-auto px-6 py-20">
          <h2 className="text-4xl font-bold text-center mb-16">
            Why Choose <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">FreshMart?</span>
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Leaf, title: '100% Organic', desc: 'Certified organic vegetables from trusted farms' },
              { icon: Clock, title: 'Same Day Delivery', desc: 'Order before 12 PM, get it by evening' },
              { icon: Shield, title: 'Quality Assured', desc: 'Freshness guaranteed or 100% refund' },
              { icon: Award, title: 'Farm Direct', desc: 'No middlemen, support local farmers directly' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="bg-white/60 backdrop-blur-md p-8 rounded-3xl border border-green-100 shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mb-4">
                  <feature.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Multi-Role Platform Section */}
        <div className="container mx-auto px-6 py-20">
          <h2 className="text-4xl font-bold text-center mb-16">
            Built For <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">Everyone</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: ShoppingCart,
                role: 'Customers',
                desc: 'Browse fresh vegetables, order online, track delivery in real-time',
                color: 'from-green-400 to-emerald-500'
              },
              {
                icon: Leaf,
                role: 'Vendors/Farmers',
                desc: 'List your products, manage inventory, grow your business',
                color: 'from-emerald-400 to-teal-500'
              },
              {
                icon: Truck,
                role: 'Delivery Partners',
                desc: 'Accept deliveries, earn daily, flexible working hours',
                color: 'from-teal-400 to-cyan-500'
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white/70 backdrop-blur-lg p-8 rounded-3xl border border-green-100 shadow-xl hover:shadow-2xl transition-all cursor-pointer"
                onClick={onGetStarted}
              >
                <div className={`w-20 h-20 bg-gradient-to-br ${item.color} rounded-3xl flex items-center justify-center mb-6`}>
                  <item.icon className="text-white" size={40} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.role}</h3>
                <p className="text-gray-600 mb-6">{item.desc}</p>
                <button className="text-green-600 font-semibold flex items-center gap-2 hover:gap-4 transition-all">
                  Learn More
                  <Sparkles size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="container mx-auto px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-16 text-center text-white relative overflow-hidden"
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 left-10 text-9xl">🥬</div>
              <div className="absolute bottom-10 right-10 text-9xl">🥕</div>
            </div>
            <div className="relative z-10">
              <h2 className="text-5xl font-bold mb-6">Ready to Get Fresh?</h2>
              <p className="text-xl mb-8 opacity-90">Join thousands of happy customers getting fresh vegetables daily</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onGetStarted}
                className="px-12 py-5 bg-white text-green-600 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-3xl transition-shadow"
              >
                Start Your Journey
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="container mx-auto px-6 py-12 text-center text-gray-600">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
              <Leaf className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              FreshMart
            </span>
          </div>
          <p>© 2026 FreshMart. Fresh vegetables, delivered with care.</p>
        </div>
      </div>
    </div>
  );
}
