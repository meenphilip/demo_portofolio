import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { ProjectDetail } from './ProjectDetail'

export const Projects = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-featured e-commerce platform with React frontend and Django DRF backend. Features include product filtering, cart management, and secure checkout.',
      fullDescription: 'A comprehensive e-commerce solution built with modern technologies. This platform handles high-traffic loads, implements secure payment processing through Stripe, and provides a seamless shopping experience with real-time inventory management.',
      tech: ['React', 'Django DRF', 'PostgreSQL', 'Stripe API'],
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
      link: '#',
      github: '#',
      color: 'from-neon-cyan to-neon-purple',
      rating: 5,
      features: [
        'Advanced product filtering and search',
        'Secure payment processing with Stripe',
        'Real-time inventory management',
        'User authentication and profiles',
        'Order tracking and notifications',
        'Admin dashboard for management'
      ],
      stats: {
        duration: '6 months',
        team: '4 devs',
        role: 'Full Stack'
      }
    },
    {
      id: 2,
      title: 'Real-time Chat Application',
      description: 'WebSocket-based chat application with React and FastAPI. Real-time messaging, user presence, and message history with efficient database queries.',
      fullDescription: 'A scalable real-time messaging application leveraging WebSocket technology for instant communication. Features include user presence indicators, message history persistence, and optimized database queries for handling thousands of concurrent users.',
      tech: ['React', 'FastAPI', 'WebSocket', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=600&fit=crop',
      link: '#',
      github: '#',
      color: 'from-neon-purple to-neon-pink',
      rating: 5,
      features: [
        'Real-time messaging with WebSocket',
        'User presence indicators',
        'Message history and search',
        'Private and group conversations',
        'Typing indicators',
        'File sharing capability'
      ],
      stats: {
        duration: '4 months',
        team: '3 devs',
        role: 'Backend Lead'
      }
    },
    {
      id: 3,
      title: 'Task Management Dashboard',
      description: 'Interactive task management system with drag-and-drop functionality. Built with React and powered by a Python backend API with real-time updates.',
      fullDescription: 'An intuitive task management system designed for team collaboration. Features drag-and-drop boards, real-time synchronization, customizable workflows, and detailed analytics on project progress.',
      tech: ['React', 'Python', 'REST API', 'TailwindCSS'],
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      link: '#',
      github: '#',
      color: 'from-neon-pink to-neon-cyan',
      rating: 4,
      features: [
        'Drag-and-drop Kanban boards',
        'Task assignments and deadlines',
        'Real-time collaboration',
        'Progress tracking and analytics',
        'Custom workflows',
        'Team notifications'
      ],
      stats: {
        duration: '3 months',
        team: '2 devs',
        role: 'Full Stack'
      }
    },
    {
      id: 4,
      title: 'Analytics Dashboard',
      description: 'Data visualization dashboard with real-time analytics. Features interactive charts, filtering options, and export capabilities built with modern tech stack.',
      fullDescription: 'A powerful analytics platform providing real-time insights with interactive visualizations. Handles complex data aggregations and provides customizable dashboards for different user roles and analytics needs.',
      tech: ['React', 'FastAPI', 'Chart.js', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      link: '#',
      github: '#',
      color: 'from-neon-cyan to-neon-pink',
      rating: 5,
      features: [
        'Real-time data visualization',
        'Interactive charts and graphs',
        'Advanced filtering options',
        'Data export (CSV, PDF)',
        'Custom report generation',
        'Performance metrics tracking'
      ],
      stats: {
        duration: '5 months',
        team: '5 devs',
        role: 'Frontend Lead'
      }
    },
    {
      id: 5,
      title: 'Content Management System',
      description: 'Headless CMS with powerful admin interface. Built with React for UI and Django DRF for API, supporting rich text editing and media management.',
      fullDescription: 'A flexible headless CMS designed for modern content delivery. Supports multiple content types, version control, scheduled publishing, and integrations with various platforms.',
      tech: ['React', 'Django DRF', 'AWS S3', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=600&fit=crop',
      link: '#',
      github: '#',
      color: 'from-neon-purple to-neon-cyan',
      rating: 4,
      features: [
        'Rich text editor with formatting',
        'Media library management',
        'Version history and rollback',
        'Scheduled publishing',
        'SEO optimization tools',
        'Multi-language support'
      ],
      stats: {
        duration: '7 months',
        team: '6 devs',
        role: 'Tech Lead'
      }
    },
    {
      id: 6,
      title: 'Social Media Feed',
      description: 'Modern social media platform with infinite scroll, real-time notifications, and user interactions. Optimized for performance with lazy loading.',
      fullDescription: 'A feature-rich social media platform with real-time notifications, infinite scrolling feeds, and optimized performance. Handles millions of interactions daily with advanced caching strategies.',
      tech: ['React', 'Python', 'WebSocket', 'Redis'],
      image: 'https://images.unsplash.com/photo-1460925895917-adf4ea918635?w=800&h=600&fit=crop',
      link: '#',
      github: '#',
      color: 'from-neon-pink to-neon-purple',
      rating: 5,
      features: [
        'Infinite scroll feed',
        'Real-time notifications',
        'Like and comment system',
        'User following system',
        'Search and discovery',
        'Content recommendations'
      ],
      stats: {
        duration: '8 months',
        team: '8 devs',
        role: 'Full Stack'
      }
    },
  ]

  return (
    <div className="py-20 relative" id="projects">
      {/* Background decorative element */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-neon-purple to-transparent rounded-full filter blur-3xl opacity-20"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full" />
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Showcase of my latest work across different technologies and domains. Click on any project to see more details.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setSelectedProject(project)}
              whileHover={{
                rotateX: 10,
                rotateY: -10,
                scale: 1.05,
              }}
              style={{
                perspective: '1000px',
                transformStyle: 'preserve-3d',
              }}
              className="group relative min-h-[28rem] cursor-pointer"
            >
              {/* Glowing Border Effect */}
              {hoveredIndex === index && (
                <motion.div
                  layoutId={`glow-${project.id}`}
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${project.color} p-[1px] z-0`}
                >
                  <div className="absolute inset-0 rounded-2xl bg-glass-dark dark:bg-glass-dark" />
                </motion.div>
              )}

              {/* Card Content */}
              <div
                className={`glass relative z-10 h-full rounded-2xl overflow-hidden flex flex-col justify-between transition-all ${
                  hoveredIndex === index ? 'border-transparent' : ''
                }`}
              >
                {/* Project Image */}
                <motion.div
                  className="w-full h-40 overflow-hidden rounded-lg mb-4 flex-shrink-0"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </motion.div>

                {/* Text Content Section with Gradient overlay on hover */}
                <div className="relative flex-1 flex flex-col justify-between">
                  {hoveredIndex === index && (
                    <motion.div
                      layoutId={`overlay-${project.id}`}
                      className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-10 pointer-events-none rounded-lg`}
                    />
                  )}

                  {/* Project Header */}
                  <div className="relative z-20 px-6 pt-2">
                    <motion.h3
                      animate={{
                        color: hoveredIndex === index ? '#00f0ff' : 'currentColor',
                      }}
                      transition={{ duration: 0.3 }}
                      className="text-2xl font-bold text-gray-900 dark:text-white mb-3"
                    >
                      {project.title}
                    </motion.h3>
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech Stack */}
                  <div className="relative z-20 mb-4 px-6">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <motion.span
                          key={tech}
                          whileHover={{ scale: 1.1 }}
                          className="text-xs bg-glass-light dark:bg-glass-dark border border-gray-400 dark:border-gray-600 px-3 py-1 rounded-full text-gray-700 dark:text-gray-300"
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="relative z-20 flex gap-3 px-6 pb-6">
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedProject(project)
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 glass-sm px-6 py-3 rounded-lg flex items-center justify-center gap-2 font-semibold text-neon-cyan border border-neon-cyan hover:shadow-glow-cyan transition-shadow"
                  >
                    Read More
                  </motion.button>
                  <motion.a
                    href={project.github}
                    onClick={(e) => e.stopPropagation()}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 glass-sm px-6 py-3 rounded-lg flex items-center justify-center gap-2 font-semibold text-gray-700 dark:text-gray-300 border border-gray-400 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <Github size={16} />
                    Code
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(179, 68, 255, 0.5)' }}
            whileTap={{ scale: 0.95 }}
            className="glass px-8 py-4 rounded-xl font-semibold text-neon-purple border-2 border-neon-purple hover:glow-purple transition-all"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <ProjectDetail
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
