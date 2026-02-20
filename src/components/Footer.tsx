import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube, GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

type FooterProps = {
  navigate: (page: string) => void;
};

export function Footer({ navigate }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div className="space-y-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate('home')}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <GraduationCap className="text-white" size={28} />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-semibold">Excellence Academy</span>
                <span className="text-slate-400 text-sm">Quality Education</span>
              </div>
            </motion.div>
            <p className="text-slate-400 leading-relaxed">
              Providing quality education for classes 9th to 12th with experienced teaching and personalized attention.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Youtube].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-all"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4 font-semibold">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Classes', 'Schedule', 'Register', 'Contact'].map((link) => (
                <li key={link}>
                  <motion.button
                    onClick={() => navigate(link.toLowerCase())}
                    whileHover={{ x: 5 }}
                    className="text-slate-400 hover:text-blue-400 transition-colors"
                  >
                    {link}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Classes */}
          <div>
            <h4 className="text-white mb-4 font-semibold">Classes Offered</h4>
            <ul className="space-y-3">
              {['Class 9th', 'Class 10th', 'Class 11th', 'Class 12th'].map((cls) => (
                <li key={cls}>
                  <button
                    onClick={() => navigate('classes')}
                    className="text-slate-400 hover:text-blue-400 transition-colors"
                  >
                    {cls}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white mb-4 font-semibold">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="text-blue-400 flex-shrink-0 mt-1" size={18} />
                <div>
                  <a href="tel:+919876543210" className="text-slate-400 hover:text-blue-400 transition-colors">
                    +91 98765 43210
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-blue-400 flex-shrink-0 mt-1" size={18} />
                <div>
                  <a href="mailto:contact@excellence.edu" className="text-slate-400 hover:text-blue-400 transition-colors">
                    contact@excellence.edu
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-blue-400 flex-shrink-0 mt-1" size={18} />
                <div>
                  <span className="text-slate-400">
                    123 Education Street<br />City, State - 123456
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-blue-400 flex-shrink-0 mt-1" size={18} />
                <div>
                  <span className="text-slate-400">
                    Mon - Sat: 9:00 AM - 12:00 PM
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400">© 2025 Excellence Academy. All rights reserved.</p>
            <div className="flex gap-6">
              <button onClick={() => navigate('home')} className="text-slate-400 hover:text-blue-400 transition-colors">
                Privacy Policy
              </button>
              <button onClick={() => navigate('home')} className="text-slate-400 hover:text-blue-400 transition-colors">
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
