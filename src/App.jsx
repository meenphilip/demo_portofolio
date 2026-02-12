import React from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { ScrollProgress } from './components/ScrollProgress'
import { AnimatedParticles } from './components/AnimatedParticles'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { StatsCounter } from './components/StatsCounter'
import { TechStackMarquee } from './components/TechStackMarquee'
import { ExperienceTimeline } from './components/ExperienceTimeline'
import { Projects } from './components/Projects'
import { Testimonials } from './components/Testimonials'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg text-gray-900 dark:text-white transition-colors duration-300">
        {/* Scroll Progress Bar */}
        <ScrollProgress />

        {/* Animated Background Particles */}
        <AnimatedParticles />

        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="relative">
          {/* Hero Section */}
          <section id="home">
            <Hero />
          </section>

          {/* Stats Counter Section */}
          <section id="stats">
            <StatsCounter />
          </section>

          {/* Tech Stack Section */}
          <section id="skills">
            <TechStackMarquee />
          </section>

          {/* Experience Timeline Section */}
          <section id="experience">
            <ExperienceTimeline />
          </section>

          {/* Projects Section */}
          <section id="projects">
            <Projects />
          </section>

          {/* Testimonials Section */}
          <section id="testimonials">
            <Testimonials />
          </section>

          {/* Contact Section */}
          <section id="contact">
            <Contact />
          </section>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
