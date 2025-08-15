import React from 'react'
import { motion } from 'framer-motion'
import masoudImg from "../assets/images/masoud.jpg"
const skills = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Framer Motion', 'Figma', 'GraphQL'
]

const About = () => {
  return (
    <section id="about" className="section">
      <div className="section-container">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">A passionate developer who loves building beautiful and functional web applications.</p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <div className="relative w-full max-w-sm mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-2xl"></div>
              <img  
                className="relative w-full rounded-full object-cover shadow-lg aspect-square"
                alt="Professional headshot of Alex Johnson"
               src={masoudImg} />
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="md:col-span-3 space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              Hello! I'm Masoud, a full-stack developer with a passion for creating intuitive, dynamic user experiences. With a background in both design and engineering, I bridge the gap between aesthetics and functionality to deliver high-quality web applications.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My journey in tech began with a curiosity for how things work, which led me to dive deep into the world of web development. I thrive on solving complex problems and continuously learning new technologies to push the boundaries of what's possible.
            </p>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <motion.div 
                  key={skill}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-primary/10 text-primary text-sm font-medium px-4 py-2 rounded-full"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About