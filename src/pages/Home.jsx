import React, { useEffect, useState } from 'react'
import { motion, useAnimation, useMotionValue, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Download, Github, Linkedin, Mail, Code, Palette, Server, Star } from 'lucide-react'
import { Button } from '../components/ui/button'
import { toast } from '../components/ui/use-toast'

const Home = () => {
  const controls = useAnimation()
  const [textIndex, setTextIndex] = useState(0)
  const roles = ["Full-Stack Developer", "UI/UX Enthusiast", "Creative Coder"]

  useEffect(() => {
    const sequence = async () => {
      while (true) {
        await controls.start({ opacity: 1, y: 0, transition: { duration: 0.5 } })
        await new Promise(resolve => setTimeout(resolve, 2000))
        await controls.start({ opacity: 0, y: -20, transition: { duration: 0.5 } })
        setTextIndex(prev => (prev + 1) % roles.length)
      }
    }
    sequence()
  }, [controls, roles.length])

  const handleDownloadCV = () => {
    toast({
      title: "🚧 Feature Coming Soon!",
      description: "CV download isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    })
  }

  const handleSocialClick = (platform) => {
    toast({
      title: "🚧 Feature Coming Soon!",
      description: `${platform} link isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀`,
    })
  }

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-100, 100], [30, -30])
  const rotateY = useTransform(x, [-100, 100], [-30, 30])

  return (
    <div className="min-h-screen w-full overflow-x-hidden scroll-smooth">
      <section className="relative min-h-screen w-full flex items-center justify-center hero-bg overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl opacity-50 floating-animation"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl opacity-50 floating-animation" style={{ animationDelay: '4s' }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <motion.div
              style={{ x, y, rotateX, rotateY, z: 100 }}
              drag
              dragElastic={0.18}
              dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
              whileTap={{ cursor: "grabbing" }}
              className="relative w-40 h-40 md:w-48 md:h-48 mb-8 cursor-grab"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full blur-lg opacity-75"></div>
              <motion.img
                style={{
                  x, y, rotateX, rotateY, z: 100,
                  boxShadow: "0px 0px 10px rgba(255,255,255,0.1), 0px 10px 30px rgba(0,0,0,0.3)"
                }}
                className="relative w-full h-full rounded-full object-cover border-4 border-slate-700 glow-effect"
                alt="Professional headshot of a creative developer"
                src="https://images.unsplash.com/photo-1698509423497-e4bd813c89b4"
              />
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 font-space text-slate-100">
              Hello, I'm <span className="gradient-text">Masoud Mahmoodi</span>
            </h1>
            
            <motion.div animate={controls} className="h-12">
              <p className="text-xl md:text-2xl text-slate-300 font-space">{roles[textIndex]}</p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto"
            >
              I design and build beautiful, responsive, and performant web experiences that users love.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mt-10 flex flex-wrap gap-4 justify-center"
            >
              <Link to="/projects">
                <Button variant="shine" size="xl">
                  View My Work
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
              <Button onClick={handleDownloadCV} variant="outline" size="xl" className="border-2 border-slate-700 text-slate-300 bg-slate-800/20 hover:bg-slate-700/50 hover:text-white backdrop-blur-sm">
                <Download className="mr-2" size={20} />
                Download CV
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex justify-center space-x-6 mt-12"
            >
              {[
                { icon: Github, label: 'GitHub' },
                { icon: Linkedin, label: 'LinkedIn' },
                { icon: Mail, label: 'Email' }
              ].map((social) => (
                <motion.button
                  key={social.label}
                  onClick={() => handleSocialClick(social.label)}
                  whileHover={{ scale: 1.15, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-3 text-slate-400 hover:text-white glass-effect rounded-full"
                >
                  <social.icon size={24} />
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="w-6 h-10 border-2 border-slate-600 rounded-full flex justify-center">
            <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 2, repeat: Infinity }} className="w-1 h-3 bg-slate-500 rounded-full mt-2" />
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-space gradient-text">What I Do</h2>
            <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">I specialize in turning complex problems into beautiful, intuitive digital solutions.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Code, title: 'Frontend Development', description: 'Crafting responsive and dynamic user interfaces with modern frameworks like React and Vue.' },
              { icon: Server, title: 'Backend Development', description: 'Building robust, scalable server-side applications and APIs using Node.js, Python, and more.' },
              { icon: Palette, title: 'UI/UX Design', description: 'Designing user-centric, visually appealing interfaces in Figma that are both functional and delightful.' }
            ].map((service, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }} className="glass-card p-8 rounded-2xl text-center card-glow">
                <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="inline-block p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl mb-6">
                  <service.icon size={32} />
                </motion.div>
                <h3 className="text-2xl font-bold font-space text-slate-100 mb-3">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-24 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-space gradient-text">Featured Projects</h2>
            <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">A glimpse into some of my proudest work. Check out the projects page for more.</p>
          </motion.div>
          <div className="grid lg:grid-cols-2 gap-8">
            {[
              { title: 'E-Commerce Platform', image: 'Modern e-commerce website with clean design and shopping interface', tech: ['React', 'Node.js', 'PostgreSQL'] },
              { title: 'Task Management App', image: 'Task management dashboard with kanban boards and team collaboration', tech: ['React', 'Firebase', 'Socket.io'] }
            ].map((project, index) => (
              <motion.div key={index} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }} className="glass-card rounded-2xl overflow-hidden card-glow group">
                <div className="overflow-hidden">
                  <img  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" alt={project.title} src="https://images.unsplash.com/photo-1572177812156-58036aae439c" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold font-space text-slate-100 mb-3">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map(t => <span key={t} className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-medium">{t}</span>)}
                  </div>
                  <Link to="/projects">
                    <Button variant="ghost" className="text-blue-400 hover:text-white hover:bg-blue-500/10">
                      View Details <ArrowRight className="ml-2" size={16} />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
            <h2 className="text-4xl font-bold font-space gradient-text mb-6">Let's Build Something Amazing</h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">Have a project idea? I'm always excited to hear about new challenges. Let's connect and turn your vision into reality.</p>
            <Link to="/contact">
              <Button variant="shine" size="xl" className="cta-glow">
                Get In Touch
                <Mail className="ml-3" size={22} />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home