import React from 'react'
import { motion } from 'framer-motion'
import { Heart, Linkedin, Github, Twitter, MessageCircle } from 'lucide-react'

export const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative border-t border-glass-dark dark:border-gray-700">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-neon-cyan to-transparent rounded-tr-full filter blur-3xl opacity-20"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold gradient-text mb-2">&lt;Dev /&gt;</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Building amazing digital experiences with modern technologies
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {['Home', 'Projects', 'Skills', 'Contact'].map((link) => (
                <li key={link}>
                  <motion.a
                    href={`#${link.toLowerCase()}`}
                    whileHover={{ x: 5 }}
                    className="text-gray-600 dark:text-gray-400 hover:text-neon-cyan transition-colors text-sm"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
              Follow
            </h4>
            <div className="flex gap-3">
              {[
                { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com', color: 'text-blue-500' },
                { name: 'GitHub', icon: Github, url: 'https://github.com', color: 'text-gray-700 dark:text-gray-300' },
                { name: 'Twitter', icon: Twitter, url: 'https://twitter.com', color: 'text-sky-500' },
                { name: 'WhatsApp', icon: MessageCircle, url: 'https://whatsapp.com', color: 'text-green-500' },
              ].map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{
                      scale: 1.15,
                      boxShadow: '0 0 15px rgba(0, 240, 255, 0.5)',
                    }}
                    title={social.name}
                    className="glass p-2 rounded-lg transition-colors"
                  >
                    <Icon size={18} className={`${social.color} transition-colors`} />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-glass-dark dark:border-gray-700 pt-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              © {currentYear} Fullstack Developer. All rights reserved.
            </p>
            <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400 text-sm">
              Made with
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Heart size={14} className="text-neon-pink fill-neon-pink" />
              </motion.div>
              and coffee
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
