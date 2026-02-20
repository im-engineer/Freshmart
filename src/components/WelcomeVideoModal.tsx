import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

type WelcomeVideoModalProps = {
  isOpen: boolean;
  onClose: () => void;
  studentName?: string;
};

export function WelcomeVideoModal({ isOpen, onClose, studentName = 'Student' }: WelcomeVideoModalProps) {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setShowVideo(true), 500);
    } else {
      setShowVideo(false);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden relative">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
              >
                <X size={20} />
              </button>

              {/* Animated Header */}
              <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 animate-gradient p-8 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl animate-blob"></div>
                  <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl animate-blob animation-delay-2000"></div>
                </div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative z-10 text-center text-white"
                >
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="inline-block mb-4"
                  >
                    <Sparkles size={48} />
                  </motion.div>
                  <h2 className="text-4xl mb-2">Welcome, {studentName}! 🎉</h2>
                  <p className="text-xl text-pink-100">Let's embark on an exciting learning journey!</p>
                </motion.div>
              </div>

              {/* Video/Animation Section */}
              <div className="p-8">
                <AnimatePresence>
                  {showVideo && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative"
                    >
                      {/* Ghibli-style Animated Scene */}
                      <div className="relative bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 rounded-2xl overflow-hidden aspect-video mb-6">
                        {/* Animated Background */}
                        <div className="absolute inset-0">
                          {/* Clouds */}
                          <motion.div
                            animate={{ x: [-100, 800] }}
                            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                            className="absolute top-8 left-0 w-32 h-16 bg-white/60 rounded-full blur-sm"
                          />
                          <motion.div
                            animate={{ x: [-200, 800] }}
                            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                            className="absolute top-16 left-0 w-24 h-12 bg-white/50 rounded-full blur-sm"
                          />
                          
                          {/* Sparkles */}
                          {[...Array(10)].map((_, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, scale: 0 }}
                              animate={{ 
                                opacity: [0, 1, 0],
                                scale: [0, 1, 0],
                                y: [0, -30]
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: i * 0.3,
                                repeatDelay: 1
                              }}
                              className="absolute"
                              style={{
                                left: `${10 + i * 9}%`,
                                top: `${20 + (i % 3) * 20}%`
                              }}
                            >
                              <Sparkles className="text-yellow-400" size={16} />
                            </motion.div>
                          ))}
                        </div>

                        {/* Teacher Character (Ghibli-style) */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <motion.div
                            animate={{ 
                              y: [0, -10, 0],
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                            className="relative"
                          >
                            {/* Character */}
                            <div className="w-48 h-64 relative">
                              {/* Body */}
                              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-40 bg-gradient-to-b from-blue-600 to-blue-700 rounded-t-full" />
                              
                              {/* Head */}
                              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-24 bg-gradient-to-b from-amber-200 to-amber-300 rounded-full border-4 border-amber-400" />
                              
                              {/* Eyes */}
                              <motion.div
                                animate={{ scaleY: [1, 0.1, 1] }}
                                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                                className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-3"
                              >
                                <div className="w-3 h-3 bg-slate-800 rounded-full" />
                                <div className="w-3 h-3 bg-slate-800 rounded-full" />
                              </motion.div>
                              
                              {/* Smile */}
                              <div className="absolute top-14 left-1/2 -translate-x-1/2 w-8 h-4 border-b-2 border-slate-800 rounded-full" />
                              
                              {/* Book */}
                              <motion.div
                                animate={{ rotate: [-5, 5, -5] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="absolute top-32 left-1/2 -translate-x-1/2 w-16 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-sm shadow-lg"
                              />
                            </div>

                            {/* Speech Bubble */}
                            <motion.div
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ delay: 0.5 }}
                              className="absolute -right-24 top-0 bg-white px-6 py-3 rounded-2xl shadow-lg border-2 border-slate-200"
                            >
                              <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-white" />
                              <p className="text-slate-800 font-medium whitespace-nowrap">Let's learn together! 📚</p>
                            </motion.div>
                          </motion.div>
                        </div>

                        {/* Floating Books */}
                        {[...Array(5)].map((_, i) => (
                          <motion.div
                            key={`book-${i}`}
                            animate={{ 
                              y: [0, -20, 0],
                              rotate: [0, 10, 0]
                            }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              delay: i * 0.5
                            }}
                            className="absolute"
                            style={{
                              left: `${10 + i * 18}%`,
                              bottom: `${10 + (i % 2) * 20}%`
                            }}
                          >
                            <div className={`w-8 h-10 bg-gradient-to-br ${
                              i % 3 === 0 ? 'from-blue-500 to-blue-600' :
                              i % 3 === 1 ? 'from-purple-500 to-purple-600' :
                              'from-pink-500 to-pink-600'
                            } rounded-sm shadow-lg opacity-60`} />
                          </motion.div>
                        ))}
                      </div>

                      {/* Welcome Message */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                        className="text-center space-y-4"
                      >
                        <h3 className="text-2xl text-slate-900">
                          Get ready for an amazing learning adventure!
                        </h3>
                        <p className="text-slate-600">
                          Complete quizzes, play educational games, and earn diamonds 💎
                        </p>
                        
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={onClose}
                          className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl shadow-lg inline-flex items-center gap-2"
                        >
                          <Play size={20} />
                          Start Learning
                        </motion.button>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
