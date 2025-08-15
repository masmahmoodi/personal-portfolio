import React, { useState, useEffect } from 'react'
import { Helmet } from 'react-helmet'
import { Toaster } from './components/ui/toaster'
import Navbar from './components/Navbar'
import Home from './sections/Home'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Contact from './sections/Contact'
import { ThemeProvider } from './components/ThemeProvider'
import Footer from './components/Footer'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'contact']
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-30% 0px -70% 0px' }
    )

    sections.forEach((id) => {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id)
        if (element) {
          observer.unobserve(element)
        }
      })
    }
  }, [])

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Helmet>
        <title>Masoud Mahmoodi — Creative Developer</title>
        <meta
          name="description"
          content="The personal portfolio of Masoud Mahmoodi, a creative developer crafting elegant and efficient solutions for the web."
        />
        <meta
          property="og:title"
          content="Masoud Mahmoodi — Creative Developer"
        />
        <meta
          property="og:description"
          content="Explore Masoud Mahmoodi's professional portfolio showcasing innovative web development projects, technical skills, and creative solutions."
        />
      </Helmet>

      <div className="bg-background text-foreground transition-colors duration-300">
        <Navbar activeSection={activeSection} />
        <main>
          <Home />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
        <Toaster />
      </div>
    </ThemeProvider>
  )
}

export default App
