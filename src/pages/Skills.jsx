import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Code, Palette, Database, Cloud, Smartphone, Zap } from 'lucide-react'

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('frontend')

  const categories = [
    { id: 'frontend', label: 'Frontend', icon: Code },
    { id: 'backend', label: 'Backend', icon: Database },
    { id: 'design', label: 'Design', icon: Palette },
    { id: 'mobile', label: 'Mobile', icon: Smartphone },
    { id: 'cloud', label: 'Cloud', icon: Cloud },
    { id: 'tools', label: 'Tools', icon: Zap }
  ]

  const skillsData = {
    frontend: [
      { name: 'React', level: 95, color: 'from-blue-400 to-blue-600' },
      { name: 'TypeScript', level: 90, color: 'from-blue-500 to-blue-700' },
      { name: 'Next.js', level: 88, color: 'from-gray-400 to-gray-600' },
      { name: 'Vue.js', level: 85, color: 'from-green-400 to-green-600' },
      { name: 'Tailwind CSS', level: 92, color: 'from-cyan-400 to-cyan-600' },
      { name: 'Framer Motion', level: 87, color: 'from-purple-400 to-purple-600' }
    ],
    backend: [
      { name: 'Node.js', level: 90, color: 'from-green-400 to-green-600' },
      { name: 'Express.js', level: 88, color: 'from-gray-400 to-gray-600' },
      { name: 'Python', level: 85, color: 'from-yellow-400 to-yellow-600' },
      { name: 'PostgreSQL', level: 82, color: 'from-blue-400 to-blue-600' },
      { name: 'MongoDB', level: 80, color: 'from-green-500 to-green-700' },
      { name: 'GraphQL', level: 78, color: 'from-pink-400 to-pink-600' }
    ],
    design: [
      { name: 'UI/UX Design', level: 88, color: 'from-purple-400 to-purple-600' },
      { name: 'Figma', level: 90, color: 'from-red-400 to-red-600' },
      { name: 'Adobe XD', level: 85, color: 'from-pink-400 to-pink-600' },
      { name: 'Prototyping', level: 87, color: 'from-indigo-400 to-indigo-600' },
      { name: 'Design Systems', level: 83, color: 'from-blue-400 to-blue-600' },
      { name: 'User Research', level: 80, color: 'from-teal-400 to-teal-600' }
    ],
    mobile: [
      { name: 'React Native', level: 85, color: 'from-blue-400 to-blue-600' },
      { name: 'Flutter', level: 78, color: 'from-cyan-400 to-cyan-600' },
      { name: 'iOS Development', level: 75, color: 'from-gray-400 to-gray-600' },
      { name: 'Android Development', level: 72, color: 'from-green-400 to-green-600' },
      { name: 'PWA', level: 88, color: 'from-purple-400 to-purple-600' },
      { name: 'Responsive Design', level: 92, color: 'from-pink-400 to-pink-600' }
    ],
    cloud: [
      { name: 'AWS', level: 82, color: 'from-orange-400 to-orange-600' },
      { name: 'Docker', level: 85, color: 'from-blue-400 to-blue-600' },
      { name: 'Kubernetes', level: 75, color: 'from-blue-500 to-blue-700' },
      { name: 'Vercel', level: 90, color: 'from-gray-400 to-gray-600' },
      { name: 'Netlify', level: 88, color: 'from-teal-400 to-teal-600' },
      { name: 'Firebase', level: 83, color: 'from-yellow-400 to-yellow-600' }
    ],
    tools: [
      { name: 'Git', level: 92, color: 'from-red-400 to-red-600' },
      { name: 'VS Code', level: 95, color: 'from-blue-400 to-blue-600' },
      { name: 'Webpack', level: 80, color: 'from-blue-500 to-blue-700' },
      { name: 'Jest', level: 85, color: 'from-red-500 to-red-700' },
      { name: 'Cypress', level: 78, color: 'from-green-400 to-green-600' },
      { name: 'Postman', level: 88, color: 'from-orange-400 to-orange-600' }
    ]
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl floating-animation"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl floating-animation" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">My Skills</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A comprehensive overview of my technical expertise and creative abilities
            </p>
          </motion.div>

          {/* Category Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'glass-effect text-gray-300 hover:bg-white/10'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{category.label}</span>
                </button>
              )
            })}
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {skillsData[activeCategory].map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="glass-effect p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 skill-card"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
                  <span className="text-sm text-gray-400">{skill.level}%</span>
                </div>
                
                <div className="relative h-2 bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.5 }}
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                  >
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold gradient-text mb-6">Certifications & Achievements</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Professional certifications and recognition in the field
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'AWS Certified Developer',
                issuer: 'Amazon Web Services',
                year: '2024',
                image: 'AWS certification badge with cloud computing elements'
              },
              {
                title: 'React Professional Certificate',
                issuer: 'Meta',
                year: '2023',
                image: 'React certification with modern UI elements'
              },
              {
                title: 'Google UX Design Certificate',
                issuer: 'Google',
                year: '2023',
                image: 'Google UX design certification with creative elements'
              },
              {
                title: 'JavaScript Algorithms Certification',
                issuer: 'freeCodeCamp',
                year: '2022',
                image: 'JavaScript certification with coding symbols'
              },
              {
                title: 'Responsive Web Design',
                issuer: 'freeCodeCamp',
                year: '2022',
                image: 'Responsive design certification with device mockups'
              },
              {
                title: 'Node.js Application Development',
                issuer: 'OpenJS Foundation',
                year: '2023',
                image: 'Node.js certification with server-side development theme'
              }
            ].map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-effect p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 group"
              >
                <div className="relative mb-4 overflow-hidden rounded-lg">
                  <img  
                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                    alt={`${cert.title} certification badge`}
                   src="https://images.unsplash.com/photo-1702306257239-52fac9e29b79" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                
                <h3 className="text-lg font-semibold text-white mb-2">{cert.title}</h3>
                <p className="text-blue-400 font-medium mb-1">{cert.issuer}</p>
                <p className="text-gray-400 text-sm">{cert.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Skills