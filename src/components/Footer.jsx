import React from 'react'
import { Github, Linkedin, Twitter } from 'lucide-react'
import { toast } from './ui/use-toast'

const Footer = () => {
  const handleSocialClick = (platform) => {
    toast({
      title: "🚧 Feature Coming Soon!",
      description: `${platform} link isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀`,
    })
  }
  
  const socialLinks = [
    { icon: Github, label: 'GitHub' },
    { icon: Linkedin, label: 'LinkedIn' },
    { icon: Twitter, label: 'Twitter' },
  ]

  return (
    <footer className="bg-slate-900/50 dark:bg-slate-950/50 border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm text-slate-400">&copy {new Date().getFullYear()} Masoud Mahmoodi. All Rights Reserved.</p>
            <p className="text-xs text-slate-500 mt-1">
              Built with React, TailwindCSS, and lots of ☕
            </p>
          </div>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <button
                key={social.label}
                onClick={() => handleSocialClick(social.label)}
                className="text-slate-400 hover:text-primary transition-colors"
                aria-label={`Link to ${social.label}`}
              >
                <social.icon size={20} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer