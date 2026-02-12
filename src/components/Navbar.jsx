import React, { useState } from 'react'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

export const Navbar = () => {
  const { isDark, toggleTheme } = useTheme()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="glass rounded-2xl px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold gradient-text"
            >
              &lt;Dev /&gt;
            </motion.div>

            {/* Navigation Items */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  whileHover={{ x: 5, color: '#00f0ff' }}
                  className="text-gray-700 dark:text-gray-300 font-medium transition-colors hover:text-neon-cyan"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleTheme}
                className="glass-sm p-2 rounded-full flex items-center justify-center"
              >
                <motion.div
                  initial={false}
                  animate={{ rotate: isDark ? 180 : 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {isDark ? (
                    <Sun size={20} className="text-neon-cyan" />
                  ) : (
                    <Moon size={20} className="text-neon-purple" />
                  )}
                </motion.div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className="glass-sm p-2 rounded-full flex items-center justify-center md:hidden"
                aria-label="Toggle navigation"
              >
                {isMenuOpen ? (
                  <X size={20} className="text-neon-cyan" />
                ) : (
                  <Menu size={20} className="text-neon-purple" />
                )}
              </motion.button>
            </div>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-glass-dark dark:border-glass-light">
              <div className="flex flex-col items-center text-center gap-3">
                {navItems.map((item) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    whileHover={{ x: 5, color: '#00f0ff' }}
                    className="text-gray-700 dark:text-gray-300 font-medium transition-colors hover:text-neon-cyan"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </motion.a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.nav>
  )
}
