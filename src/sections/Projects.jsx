import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Plus } from 'lucide-react'
import { Button } from '../components/ui/button'
import ProjectModal from '../components/ProjectModal'

const projectsData = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured e-commerce platform with a modern UI, real-time inventory, and secure payment processing.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    imageUrl: 'https://images.unsplash.com/photo-1522199755839-a2bacb67c546',
    githubUrl: null,
    liveUrl: '#',
    features: ['User authentication', 'Product catalog & search', 'Shopping cart & checkout', 'Admin dashboard']
  },
  {
    title: 'Task Management App',
    description: 'A collaborative task management app designed for teams to organize, track, and manage their work efficiently.',
    technologies: ['Next.js', 'Firebase', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166',
    githubUrl: '#',
    liveUrl: '#',
    features: ['Kanban boards', 'Real-time collaboration', 'Due dates & reminders', 'Team management']
  },
  {
    title: 'Fitness Tracking App',
    description: 'A mobile-first fitness app for tracking workouts, monitoring progress, and connecting with a community.',
    technologies: ['React Native', 'GraphQL', 'MongoDB'],
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b',
    githubUrl: '#',
    liveUrl: null,
    features: ['Workout logging', 'Progress charts', 'Social feed', 'Personalized plans']
  },
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio website to showcase my skills and projects, featuring a clean design and smooth animations.',
    technologies: ['React', 'Framer Motion', 'Vite'],
    imageUrl: 'https://images.unsplash.com/photo-1558655146-364adaf1fcc9',
    githubUrl: '#',
    liveUrl: '#',
    features: ['Responsive design', 'Light/Dark mode', 'Interactive sections', 'Contact form']
  },
]

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="section bg-secondary/30 dark:bg-secondary/20">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Here's a selection of my recent work. Click on a project to learn more.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-lg border border-transparent hover:border-primary/50 transition-all duration-300"
            >
              <img  
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                alt={`${project.title} screenshot`}
                src={project.imageUrl}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-white/20 text-white rounded-full text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button onClick={() => setSelectedProject(project)} variant="secondary" size="lg">
                  <Plus className="mr-2" size={20} /> View Details
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <ProjectModal 
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        project={selectedProject}
      />
    </section>
  )
}

export default Projects