import React from 'react'
import { motion } from 'framer-motion'
import { Code, Palette, Zap, Heart, Award, Coffee } from 'lucide-react'

const About = () => {
  const values = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code that stands the test of time.'
    },
    {
      icon: Palette,
      title: 'Creative Design',
      description: 'Blending aesthetics with functionality to create beautiful user experiences.'
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimizing every aspect for lightning-fast load times and smooth interactions.'
    },
    {
      icon: Heart,
      title: 'User-Centric',
      description: 'Putting users first in every design decision and development choice.'
    }
  ]

  const timeline = [
    {
      year: '2024',
      title: 'Senior Full-Stack Developer',
      company: 'Tech Innovations Inc.',
      description: 'Leading development of enterprise-scale applications using React, Node.js, and cloud technologies.'
    },
    {
      year: '2022',
      title: 'Full-Stack Developer',
      company: 'Digital Solutions Co.',
      description: 'Developed and maintained multiple client projects, specializing in modern web technologies.'
    },
    {
      year: '2021',
      title: 'Frontend Developer',
      company: 'Creative Agency',
      description: 'Focused on creating stunning user interfaces and interactive web experiences.'
    },
    {
      year: '2020',
      title: 'Computer Science Graduate',
      company: 'University of Technology',
      description: 'Graduated with honors, specializing in software engineering and web development.'
    }
  ]

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl floating-animation"></div>
          <div className="absolute bottom-20 left-10 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl floating-animation" style={{ animationDelay: '3s' }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">About Me</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Passionate developer with a love for creating digital experiences that make a difference
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur-lg opacity-30"></div>
              <img  
                className="relative w-full h-96 object-cover rounded-2xl shadow-2xl"
                alt="Developer working on creative projects in modern workspace"
               src="https://images.unsplash.com/photo-1603985585179-3d71c35a537c" />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-white mb-6">
                Crafting Digital Excellence
              </h2>
              
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm a passionate full-stack developer with over 3 years of experience creating 
                innovative web applications. My journey began with a curiosity about how websites 
                work, and it has evolved into a deep love for crafting exceptional digital experiences.
              </p>
              
              <p className="text-gray-300 text-lg leading-relaxed">
                I specialize in modern JavaScript frameworks, particularly React and Node.js, 
                and I'm always exploring new technologies to stay at the forefront of web development. 
                When I'm not coding, you'll find me contributing to open-source projects or 
                mentoring aspiring developers.
              </p>

              <div className="flex items-center space-x-4 pt-4">
                <Coffee className="text-blue-400" size={24} />
                <span className="text-gray-300">Fueled by coffee and creativity</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold gradient-text mb-6">My Values</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              The principles that guide my work and drive my passion for development
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-effect p-6 rounded-2xl text-center hover:bg-white/10 transition-all duration-300 group"
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-4 group-hover:shadow-lg transition-all duration-300"
                  >
                    <Icon className="text-white" size={28} />
                  </motion.div>
                  <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold gradient-text mb-6">My Journey</h2>
            <p className="text-xl text-gray-300">
              Key milestones in my professional development
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-600"></div>

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative flex items-start mb-12 last:mb-0"
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full border-4 border-slate-950"></div>
                
                {/* Content */}
                <div className="ml-16 glass-effect p-6 rounded-2xl hover:bg-white/10 transition-all duration-300">
                  <div className="flex items-center mb-2">
                    <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm font-semibold">
                      {item.year}
                    </span>
                    <Award className="ml-3 text-purple-400" size={20} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-1">{item.title}</h3>
                  <p className="text-blue-400 font-medium mb-3">{item.company}</p>
                  <p className="text-gray-300 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About