import React, { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef, useEffect } from 'react'

const AnimatedCounter = ({ target, duration = 2 }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return

    let start = 0
    const increment = target / (duration * 60)
    const interval = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(interval)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(interval)
  }, [inView, target, duration])

  return <span ref={ref}>{count}</span>
}

export const StatsCounter = () => {
  const stats = [
    { number: 50, suffix: '+', label: 'Projects Completed', icon: '🚀' },
    { number: 5, suffix: '+', label: 'Years Experience', icon: '⭐' },
    { number: 100, suffix: '%', label: 'Client Satisfaction', icon: '💯' },
    { number: 25, suffix: '+', label: 'Happy Clients', icon: '😊' },
  ]

  return (
    <section className="py-16 overflow-hidden" id="stats">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            My Impact
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, boxShadow: '0 0 30px rgba(0, 240, 255, 0.3)' }}
              className="glass p-6 rounded-2xl text-center transition-all"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-4xl font-bold gradient-text mb-2">
                <AnimatedCounter target={stat.number} duration={2} />
                {stat.suffix}
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
