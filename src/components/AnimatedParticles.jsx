import React from 'react'
import { motion } from 'framer-motion'

export const AnimatedParticles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 5,
    left: Math.random() * 100,
    initialY: Math.random() * 100,
  }))

  return (
    <div className="fixed inset-0 -z-5 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{
            y: -100,
            x: `${particle.left}%`,
            opacity: 0,
          }}
          animate={{
            y: window.innerHeight + 100,
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute rounded-full"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: `linear-gradient(135deg, rgba(0, 240, 255, 0.6), rgba(179, 68, 255, 0.3))`,
            boxShadow: '0 0 20px rgba(0, 240, 255, 0.4)',
          }}
        />
      ))}
    </div>
  )
}
