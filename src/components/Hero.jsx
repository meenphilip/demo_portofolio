import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export const Hero = () => {
  const [displayedText, setDisplayedText] = useState('')
  const fullText = "Hi, I'm a Fullstack Developer specialized in building modern web applications with JavaScript, Python, and React."
  
  // Typing effect
  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(interval)
      }
    }, 30)
    return () => clearInterval(interval)
  }, [])

  // Blob animation variants
  const blobVariants = {
    animate: {
      scale: [1, 1.1, 0.95, 1],
      rotate: [0, 40, -20, 0],
      borderRadius: ['60% 40% 30% 70%', '40% 60% 70% 30%', '70% 30% 40% 60%', '60% 40% 30% 70%'],
    },
  }

  const floatingBlobVariants = {
    animate: {
      y: [0, -30, 0],
      x: [0, 20, -10],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  }

  return (
    <div className="min-h-screen pt-20 overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          variants={floatingBlobVariants}
          animate="animate"
          className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-full mix-blend-screen filter blur-3xl opacity-30"
        />
        <motion.div
          variants={floatingBlobVariants}
          animate="animate"
          transition={{ duration: 7, delay: 1 }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-neon-pink to-neon-purple rounded-full mix-blend-screen filter blur-3xl opacity-20"
        />
        <motion.div
          variants={floatingBlobVariants}
          animate="animate"
          transition={{ duration: 6, delay: 2 }}
          className="absolute top-1/2 left-1/2 w-80 h-80 bg-gradient-to-br from-neon-cyan to-neon-pink rounded-full mix-blend-screen filter blur-3xl opacity-20"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[calc(100vh-80px)]">
          {/* Left Side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white leading-tight">
                  Building Digital
                  <span className="gradient-text"> Experiences</span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed min-h-[120px]"
              >
                {displayedText}
                <span className="animate-pulse">|</span>
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 pt-8"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 240, 255, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="glass px-8 py-4 rounded-xl font-semibold text-neon-cyan border-2 border-neon-cyan hover:glow-cyan transition-all flex items-center justify-center gap-2"
              >
                View My Work
                <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass px-8 py-4 rounded-xl font-semibold text-gray-900 dark:text-white border border-glass-dark dark:border-glass-light hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              >
                Download Resume
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex gap-8 pt-8 text-sm"
            >
              <div>
                <p className="text-2xl font-bold text-neon-cyan">50+</p>
                <p className="text-gray-600 dark:text-gray-400">Projects</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-neon-purple">5+</p>
                <p className="text-gray-600 dark:text-gray-400">Years</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-neon-pink">100%</p>
                <p className="text-gray-600 dark:text-gray-400">Satisfied</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Morphing Blob with Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative w-full h-[500px] flex items-center justify-center"
          >
            {/* Main blob with morphing animation */}
            <motion.div
              variants={blobVariants}
              animate="animate"
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-72 h-72 bg-gradient-to-br from-neon-cyan via-neon-purple to-neon-pink relative shadow-glow-cyan"
            >
              {/* Inner content */}
              <div className="absolute inset-0 flex items-center justify-center rounded-full">
                <div className="text-center text-white">
                  <motion.p
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-4xl font-bold"
                  >
                    &lt; /&gt;
                  </motion.p>
                </div>
              </div>
            </motion.div>

            {/* Profile Image - In Front of Animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute z-10 w-64 h-64 rounded-full overflow-hidden border-4 border-neon-cyan shadow-glow-cyan"
            >
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Orbiting elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full"
            >
              <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-neon-cyan rounded-full"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-neon-purple rounded-full"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.67 }}
              />
              <motion.div
                className="absolute top-1/2 right-0 -translate-y-1/2 w-4 h-4 bg-neon-pink rounded-full"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1.34 }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="flex justify-center pb-8 absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <p className="text-sm text-gray-600 dark:text-gray-400">Scroll to explore</p>
      </motion.div>
    </div>
  )
}
