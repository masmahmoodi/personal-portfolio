import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter } from 'lucide-react'
import { Button } from '../components/ui/button'
import { toast } from '../components/ui/use-toast'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const newErrors = {}
    if (!formData.name) newErrors.name = 'Name is required'
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+.\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid'
    }
    if (!formData.message) newErrors.message = 'Message is required'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setErrors({})
    toast({
      title: "Message Sent! (Just Kidding 😉)",
      description: "This form isn't wired up yet, but you can request it in your next prompt! 🚀",
    })
    setFormData({ name: '', email: '', message: '' })
  }
  
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors[name]) {
      setErrors({ ...errors, [name]: null })
    }
  }
  
  const socialLinks = [
    { icon: Github, label: 'GitHub' },
    { icon: Linkedin, label: 'LinkedIn' },
    { icon: Twitter, label: 'Twitter' },
  ]

  return (
    <section id="contact" className="section bg-secondary/30 dark:bg-secondary/20">
      <div className="section-container">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Have a project in mind or just want to say hi? I'd love to hear from you!</p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full text-primary"><Mail size={24} /></div>
              <div>
                <h3 className="font-semibold text-lg">Email</h3>
                <p className="text-muted-foreground">masoud.mahmoodi.email.com</p>
              </div>
            </div>
             <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full text-primary"><Phone size={24} /></div>
              <div>
                <h3 className="font-semibold text-lg">Phone</h3>
                <p className="text-muted-foreground">+1 (916) 2801747</p>
              </div>
            </div>
             <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-full text-primary"><MapPin size={24} /></div>
              <div>
                <h3 className="font-semibold text-lg">Location</h3>
                <p className="text-muted-foreground">Carmichael, CA</p>
              </div>
            </div>
            <div className="flex gap-4 pt-4">
              {socialLinks.map(link => (
                <button key={link.label} onClick={() => toast({ description: `This ${link.label} link isn't implemented yet.`})} className="text-muted-foreground hover:text-primary transition-colors">
                  <link.icon size={24} />
                </button>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-6"
            noValidate
          >
            <div>
              <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleInputChange} className={`w-full p-3 bg-muted rounded-lg border ${errors.name ? 'border-destructive' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-primary`} />
              {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
            </div>
            <div>
              <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleInputChange} className={`w-full p-3 bg-muted rounded-lg border ${errors.email ? 'border-destructive' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-primary`} />
              {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
            </div>
            <div>
              <textarea name="message" placeholder="Your Message" rows="5" value={formData.message} onChange={handleInputChange} className={`w-full p-3 bg-muted rounded-lg border ${errors.message ? 'border-destructive' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-primary resize-none`}></textarea>
              {errors.message && <p className="text-destructive text-sm mt-1">{errors.message}</p>}
            </div>
            <Button type="submit" size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              <Send className="mr-2" size={18} />
              Send Message
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact