import React from 'react'
import { motion } from 'framer-motion'

export const TechStackMarquee = () => {
  const techs = [
    { name: 'Python', color: '#3776ab', icon: '🐍' },
    { name: 'JavaScript', color: '#f1e05a', icon: '⚡' },
    { name: 'React', color: '#61dafb', icon: '⚛️' },
    { name: 'Django DRF', color: '#092e20', icon: '🎯' },
    { name: 'FastAPI', color: '#009485', icon: '🚀' },
    { name: 'TailwindCSS', color: '#06b6d4', icon: '🎨' },
    { name: 'PostgreSQL', color: '#336791', icon: '🗄️' },
    { name: 'Docker', color: '#2496ed', icon: '🐳' },
  ]

  // Duplicate array for seamless scrolling
  const extendedTechs = [...techs, ...techs]

  return (
    <div className="py-20 overflow-hidden" id="skills">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Tech Stack
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full" />
        </motion.div>

        <div className="relative overflow-hidden py-6">
          {/* Gradient masks for smooth edges */}
          <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-light-bg dark:from-dark-bg to-transparent z-10" />
          <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-light-bg dark:from-dark-bg to-transparent z-10" />

          <motion.div
            animate={{ x: -1000 }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="flex gap-8 w-max"
          >
            {extendedTechs.map((tech, index) => (
              <motion.div
                key={`${tech.name}-${index}`}
                whileHover={{ y: -10, scale: 1.1, boxShadow: '0 0 30px rgba(0, 240, 255, 0.5)' }}
                className="glass px-8 py-4 rounded-xl flex items-center gap-3 min-w-max transition-shadow"
              >
                <span className="text-3xl">{tech.icon}</span>
                <span className="font-semibold text-gray-900 dark:text-white whitespace-nowrap">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Additional tech info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
        >
          <motion.div whileHover={{ y: -5, boxShadow: '0 0 30px rgba(0, 240, 255, 0.4)' }} className="glass p-6 rounded-xl transition-shadow">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Backend
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Django DRF, FastAPI, PostgreSQL
            </p>
          </motion.div>
          <motion.div whileHover={{ y: -5, boxShadow: '0 0 30px rgba(179, 68, 255, 0.4)' }} className="glass p-6 rounded-xl transition-shadow">
            <div className="text-3xl mb-3">⚛️</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Frontend
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              React, TailwindCSS, Framer Motion
            </p>
          </motion.div>
          <motion.div whileHover={{ y: -5, boxShadow: '0 0 30px rgba(255, 0, 110, 0.4)' }} className="glass p-6 rounded-xl transition-shadow">
            <div className="text-3xl mb-3">🐳</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              DevOps
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Docker, CI/CD, Cloud Deployment
            </p>
          </motion.div>
          <motion.div whileHover={{ y: -5, boxShadow: '0 0 30px rgba(0, 240, 255, 0.4)' }} className="glass p-6 rounded-xl transition-shadow">
            <div className="text-3xl mb-3">🔧</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
              Tools
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Git, VS Code, Postman, REST APIs
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
