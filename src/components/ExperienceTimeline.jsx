import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Calendar } from 'lucide-react'

export const ExperienceTimeline = () => {
  const experiences = [
    {
      id: 1,
      title: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc',
      duration: '2022 - Present',
      description: 'Leading development of scalable web applications using React and FastAPI. Mentoring junior developers and architecting system solutions.',
      skills: ['React', 'Python', 'FastAPI', 'AWS'],
      highlight: 'from-neon-cyan to-neon-purple',
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'Digital Solutions Ltd',
      duration: '2020 - 2022',
      description: 'Developed and maintained multiple full-stack applications. Implemented real-time features using WebSocket technology.',
      skills: ['React', 'Django', 'PostgreSQL', 'Docker'],
      highlight: 'from-neon-purple to-neon-pink',
    },
    {
      id: 3,
      title: 'Frontend Developer',
      company: 'Creative Web Studios',
      duration: '2019 - 2020',
      description: 'Built responsive and interactive user interfaces. Collaborated with UI/UX designers to implement pixel-perfect designs.',
      skills: ['JavaScript', 'React', 'TailwindCSS', 'Vue.js'],
      highlight: 'from-neon-pink to-neon-cyan',
    },
    {
      id: 4,
      title: 'Junior Developer',
      company: 'StartUp Ventures',
      duration: '2018 - 2019',
      description: 'Started career learning full-stack development. Worked on various projects using JavaScript and Python technologies.',
      skills: ['JavaScript', 'HTML/CSS', 'Python', 'Git'],
      highlight: 'from-neon-cyan to-neon-pink',
    },
  ]

  return (
    <section className="py-20 overflow-hidden" id="experience">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-neon-cyan via-neon-purple to-neon-pink" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
              >
                {/* Content */}
                <motion.div
                  whileHover={{
                    boxShadow: `0 0 30px rgba(${index % 2 === 0 ? '0, 240, 255' : '179, 68, 255'}, 0.3)`,
                  }}
                  className={`glass p-8 rounded-2xl ${index % 2 === 1 ? 'md:order-2' : 'md:order-1'}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Briefcase className="text-neon-cyan" size={24} />
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {exp.title}
                    </h3>
                  </div>
                  <p className="text-neon-cyan font-semibold mb-2">{exp.company}</p>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-4">
                    <Calendar size={16} />
                    <span>{exp.duration}</span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">{exp.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-3 py-1 rounded-full border border-neon-cyan text-neon-cyan bg-neon-cyan/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Timeline dot */}
                <div
                  className={`hidden md:flex justify-center ${
                    index % 2 === 1 ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    className={`w-6 h-6 rounded-full bg-gradient-to-br ${exp.highlight} border-4 border-glass-dark dark:border-glass-light`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
