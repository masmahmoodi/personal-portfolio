import React from 'react'
import { motion } from 'framer-motion'
import { Code, Server, Palette, PenTool, Database, Cloud } from 'lucide-react'

const skillsData = [
  { name: 'React', level: 95, icon: Code },
  { name: 'Node.js', level: 90, icon: Server },
  { name: 'Figma', level: 85, icon: Palette },
  { name: 'TypeScript', level: 90, icon: Code },
  { name: 'PostgreSQL', level: 80, icon: Database },
  { name: 'Next.js', level: 88, icon: Code },
  { name: 'GraphQL', level: 75, icon: PenTool },
  { name: 'AWS', level: 70, icon: Cloud },
]

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">A snapshot of the tools and technologies I use to bring ideas to life.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {skillsData.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card p-6 rounded-2xl border border-transparent hover:border-primary/50 shadow-lg text-center flex flex-col items-center transition-all duration-300"
            >
              <div className="mb-4 text-primary">
                <skill.icon size={40} strokeWidth={1.5} />
              </div>
              <h3 className="font-semibold text-lg mb-2">{skill.name}</h3>
              <div className="w-full bg-muted rounded-full h-2.5">
                <motion.div
                  className="bg-primary h-2.5 rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                />
              </div>
              <p className="text-sm text-muted-foreground mt-2">{skill.level}%</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills