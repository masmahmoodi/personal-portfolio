import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, Filter, Star, Calendar, Code } from 'lucide-react'
import { Button } from '../components/ui/button'
import { toast } from '../components/ui/use-toast'

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Apps' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'design', label: 'UI/UX' },
    { id: 'fullstack', label: 'Full Stack' }
  ]

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A modern, responsive e-commerce platform built with React, Node.js, and PostgreSQL. Features include real-time inventory, payment processing, and admin dashboard.',
      image: 'Modern e-commerce website with clean design and shopping interface',
      category: 'fullstack',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
      featured: true,
      year: '2024',
      status: 'Completed'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates, team collaboration features, and advanced project tracking capabilities.',
      image: 'Task management dashboard with kanban boards and team collaboration',
      category: 'web',
      technologies: ['React', 'Firebase', 'Material-UI', 'Socket.io'],
      featured: true,
      year: '2024',
      status: 'Completed'
    },
    {
      id: 3,
      title: 'Fitness Tracking Mobile App',
      description: 'Cross-platform mobile app for fitness tracking with workout plans, progress monitoring, and social features for motivation.',
      image: 'Fitness mobile app interface with workout tracking and progress charts',
      category: 'mobile',
      technologies: ['React Native', 'Redux', 'Firebase', 'Chart.js'],
      featured: false,
      year: '2023',
      status: 'Completed'
    },
    {
      id: 4,
      title: 'Portfolio Website Redesign',
      description: 'Complete redesign of a creative agency portfolio with stunning animations, case studies, and interactive elements.',
      image: 'Creative portfolio website with stunning animations and modern design',
      category: 'design',
      technologies: ['Figma', 'React', 'Framer Motion', 'GSAP'],
      featured: false,
      year: '2023',
      status: 'Completed'
    },
    {
      id: 5,
      title: 'Real Estate Platform',
      description: 'Comprehensive real estate platform with property listings, virtual tours, mortgage calculator, and agent management system.',
      image: 'Real estate platform with property listings and virtual tour features',
      category: 'fullstack',
      technologies: ['Next.js', 'MongoDB', 'Mapbox', 'Cloudinary'],
      featured: true,
      year: '2024',
      status: 'In Progress'
    },
    {
      id: 6,
      title: 'Weather Dashboard',
      description: 'Beautiful weather dashboard with detailed forecasts, interactive maps, and personalized weather alerts for multiple locations.',
      image: 'Weather dashboard with interactive maps and detailed forecasts',
      category: 'web',
      technologies: ['Vue.js', 'OpenWeather API', 'Chart.js', 'Leaflet'],
      featured: false,
      year: '2023',
      status: 'Completed'
    }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  const handleProjectClick = (type, projectTitle) => {
    toast({
      title: "🚧 Feature Coming Soon!",
      description: `${type} for "${projectTitle}" isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀`,
    })
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl floating-animation"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl floating-animation" style={{ animationDelay: '3s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">My Projects</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A showcase of my latest work, featuring innovative solutions and creative implementations
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 ${
                  activeFilter === filter.id
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                    : 'glass-effect text-gray-300 hover:bg-white/10'
                }`}
              >
                <Filter size={16} />
                <span className="font-medium">{filter.label}</span>
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`glass-effect rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 project-card ${
                    project.featured ? 'lg:col-span-2' : ''
                  }`}
                >
                  {/* Project Image */}
                  <div className="relative overflow-hidden">
                    <img  
                      className={`w-full object-cover transition-transform duration-300 hover:scale-105 ${
                        project.featured ? 'h-64' : 'h-48'
                      }`}
                      alt={`${project.title} project screenshot`}
                     src="https://images.unsplash.com/photo-1572177812156-58036aae439c" />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            onClick={() => handleProjectClick('Live demo', project.title)}
                            className="bg-white/20 hover:bg-white/30 text-white border-0"
                          >
                            <ExternalLink size={16} className="mr-1" />
                            Live
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleProjectClick('GitHub repository', project.title)}
                            variant="outline"
                            className="border-white/20 text-white hover:bg-white/10"
                          >
                            <Github size={16} className="mr-1" />
                            Code
                          </Button>
                        </div>
                        
                        {project.featured && (
                          <div className="flex items-center space-x-1 bg-yellow-500/20 px-2 py-1 rounded-full">
                            <Star size={14} className="text-yellow-400" />
                            <span className="text-yellow-400 text-xs font-medium">Featured</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        project.status === 'Completed' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-blue-500/20 text-blue-400'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-white">{project.title}</h3>
                      <div className="flex items-center space-x-1 text-gray-400 text-sm">
                        <Calendar size={14} />
                        <span>{project.year}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-300 text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Project Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                      <div className="flex items-center space-x-1 text-gray-400 text-sm">
                        <Code size={14} />
                        <span>{project.category}</span>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          onClick={() => handleProjectClick('Project details', project.title)}
                          variant="ghost"
                          className="text-gray-400 hover:text-white hover:bg-white/10"
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* No Projects Message */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="text-gray-400 text-lg">
                No projects found in this category.
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-black/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold gradient-text mb-6">
              Let's Build Something Amazing Together
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Have a project in mind? I'd love to hear about it and discuss how we can bring your ideas to life.
            </p>
            <Button
              onClick={() => handleProjectClick('Contact form', 'new project')}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 glow-effect"
            >
              Start a Project
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Projects