import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Github, ExternalLink } from 'lucide-react'
import { Button } from './ui/button'
import { toast } from './ui/use-toast'

const ProjectModal = ({ project, isOpen, onClose }) => {
  const handleLinkClick = (type, url) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer')
    } else {
      toast({
        title: "🚧 Link Not Available",
        description: `The ${type} link for this project is not available yet.`,
      })
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="bg-card text-card-foreground rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img  
                className="w-full h-48 md:h-64 object-cover"
                alt={`${project.title} screenshot`}
                src={project.imageUrl || 'https://images.unsplash.com/photo-1572177812156-58036aae439c'}
              />
              <button
                onClick={onClose}
                className="absolute top-4 right-4 bg-background/50 text-foreground rounded-full p-2 hover:bg-background/80 transition-colors"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-6 md:p-8 overflow-y-auto">
              <h2 className="text-3xl font-bold mb-2 text-primary">{project.title}</h2>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium">
                    {tech}
                  </span>
                ))}
              </div>
              <p className="text-muted-foreground leading-relaxed mb-6">{project.description}</p>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Key Features</h3>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    {project.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button onClick={() => handleLinkClick('live demo', project.liveUrl)} className="bg-primary hover:bg-primary/90">
                  <ExternalLink size={16} className="mr-2" />
                  Live Demo
                </Button>
                <Button onClick={() => handleLinkClick('GitHub repository', project.githubUrl)} variant="secondary">
                  <Github size={16} className="mr-2" />
                  View Code
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default ProjectModal