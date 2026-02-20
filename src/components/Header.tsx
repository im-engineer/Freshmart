import { Menu, X, GraduationCap, LogIn, LogOut, User } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type HeaderProps = {
  currentPage: string;
  navigate: (page: string) => void;
  isAdmin: boolean;
  setIsAdmin: (value: boolean) => void;
  isAuthenticated?: boolean;
  userRole?: 'student' | 'teacher' | null;
  onLogout?: () => void;
};

const navItems = [
  { label: 'Home', page: 'home' },
  { label: 'Classes', page: 'classes' },
  { label: 'Schedule', page: 'schedule' },
  { label: 'Contact', page: 'contact' },
];

export function Header({ currentPage, navigate, isAdmin, setIsAdmin, isAuthenticated = false, userRole = null, onLogout }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (page: string) => {
    navigate(page);
    setIsMenuOpen(false);
  };

  const toggleAdmin = () => {
    if (isAdmin) {
      setIsAdmin(false);
      navigate('home');
    } else {
      const password = prompt('Enter admin password:');
      if (password === 'admin123') {
        setIsAdmin(true);
        navigate('dashboard');
      } else {
        alert('Incorrect password');
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-lg'
          : 'bg-white/80 backdrop-blur-md'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={() => navigate('home')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <GraduationCap className="text-white" size={28} />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-slate-900 font-semibold">Excellence Academy</span>
              <span className="text-slate-600 text-sm">Classes 9th - 12th</span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item, index) => (
              <motion.button
                key={item.page}
                onClick={() => handleNavigate(item.page)}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`px-4 py-2 rounded-lg transition-all relative group ${
                  currentPage === item.page
                    ? 'text-blue-600'
                    : 'text-slate-700 hover:text-blue-600'
                }`}
              >
                {item.label}
                {currentPage === item.page && (
                  <motion.span
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
            
            {/* Authenticated User Menu */}
            {isAuthenticated ? (
              <>
                {userRole === 'teacher' && (
                  <motion.button
                    onClick={() => navigate('dashboard')}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      currentPage === 'dashboard' ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'
                    }`}
                  >
                    Dashboard
                  </motion.button>
                )}
                {userRole === 'student' && (
                  <motion.button
                    onClick={() => navigate('student-dashboard')}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      currentPage === 'student-dashboard' ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'
                    }`}
                  >
                    My Portal
                  </motion.button>
                )}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onLogout}
                  className="ml-4 px-6 py-2.5 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all flex items-center gap-2"
                >
                  <LogOut size={18} />
                  Logout
                </motion.button>
              </>
            ) : (
              <>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('login')}
                  className="ml-4 px-6 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                >
                  <LogIn size={18} />
                  Login
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('register')}
                  className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all duration-300"
                >
                  Enroll Now
                </motion.button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-blue-600 transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-4 space-y-2 border-t border-slate-200">
                {navItems.map((item) => (
                  <button
                    key={item.page}
                    onClick={() => handleNavigate(item.page)}
                    className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      currentPage === item.page
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                {isAdmin && (
                  <button
                    onClick={() => handleNavigate('dashboard')}
                    className={`block w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      currentPage === 'dashboard' ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Dashboard
                  </button>
                )}
                <button
                  onClick={() => handleNavigate('register')}
                  className="w-full px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl mt-2"
                >
                  Enroll Now
                </button>
                <button
                  onClick={toggleAdmin}
                  className="w-full px-4 py-2 bg-slate-100 rounded-xl text-slate-700 flex items-center justify-center gap-2"
                >
                  {isAdmin ? <><LogOut size={18} /> Logout</> : <><LogIn size={18} /> Admin Login</>}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}