import React, { useRef } from 'react'
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import masoudImg from '../assets/images/masoud.jpg'

const skills = [
  'React', 'Next.js', 'TypeScript', 'Node.js',
  'Tailwind CSS', 'Framer Motion', 'Figma', 'GraphQL'
]

const About = () => {
  // --- 3D tilt based on cursor ---
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-1, 1], [10, -10]), { stiffness: 180, damping: 15 })
  const ry = useSpring(useTransform(mx, [-1, 1], [-10, 10]), { stiffness: 180, damping: 15 })
  const tx = useSpring(useTransform(mx, [-1, 1], [-6, 6]), { stiffness: 220, damping: 18 })
  const ty = useSpring(useTransform(my, [-1, 1], [-6, 6]), { stiffness: 220, damping: 18 })

  const handleMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width // 0..1
    const py = (e.clientY - rect.top) / rect.height
    // normalize to -1..1
    mx.set(px * 2 - 1)
    my.set(py * 2 - 1)
  }
  const handleMouseLeave = () => { mx.set(0); my.set(0) }

  return (
    <section id="about" className="relative section overflow-hidden">
      {/* Aurora ribbon background */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] -z-10 blur-3xl opacity-40 dark:opacity-50"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 50%, hsl(var(--primary)/0.15), hsl(var(--secondary)/0.15), hsl(var(--accent)/0.15), hsl(var(--primary)/0.15))'
        }}
      />

      <div className="section-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">About Me</h2>
          <div className="mx-auto mt-3 h-[3px] w-24 rounded-full bg-gradient-to-r from-primary/60 via-primary to-primary/60" />
          <p className="mt-5 text-lg text-muted-foreground max-w-3xl mx-auto">
            A passionate developer who loves building beautiful and functional web applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 items-center">
          {/* === Avatar with spicy animation === */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <motion.div
              ref={ref}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ rotateX: rx, rotateY: ry, x: tx, y: ty, transformStyle: 'preserve-3d' }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.06, y: -8 }}
              className="relative w-full max-w-sm mx-auto group portrait will-change-transform"
            >
              {/* turbo conic ring (speeds up on hover) */}
              <div className="absolute -inset-3 rounded-[2rem] portrait-ring -z-10 group-hover:[animation-duration:8s]" />
              {/* glow pulse on hover */}
              <div className="absolute -inset-3 rounded-[2rem] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                   style={{ boxShadow: '0 0 0 8px hsl(var(--primary)/0.10), 0 0 60px hsl(var(--primary)/0.25)' }} />
              {/* texture grid */}
              <div className="absolute inset-0 rounded-[2rem] portrait-grid -z-0" />
              {/* image */}
              <img
                src={masoudImg}
                alt="Masoud Mahmoodi portrait"
                className="relative z-10 w-full aspect-square object-cover shadow-2xl portrait-img"
              />
              {/* shine sweep (faster on hover) */}
              <span className="portrait-shine group-hover:[transition-duration:700ms]" />
            </motion.div>
          </motion.div>

          {/* Bio & skills */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            viewport={{ once: true }}
            className="md:col-span-3 space-y-8"
          >
            {/* gradient border card */}
            <div className="relative rounded-2xl p-6 md:p-7 gradient-frame">
              <div className="rounded-2xl bg-background/60 dark:bg-background/50 backdrop-blur">
                <div className="p-5 md:p-6">
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                    Hello! I'm <span className="font-semibold text-foreground">Masoud</span>, a full-stack developer
                    focused on intuitive, dynamic user experiences. With roots in both design and engineering, I bridge
                    aesthetics and functionality to ship high-quality web apps.
                  </p>
                  <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
                    I’m curious by nature and love solving hard problems. Lately I’ve been refining performance, motion,
                    and accessibility patterns to craft fast, delightful interfaces.
                  </p>

                  {/* stats */}
                  <div className="mt-6 flex flex-wrap gap-3">
                    {[
                      { k: '4+', v: 'Years Coding' },
                      { k: '25+', v: 'Projects' },
                      { k: '100%', v: 'On-time Delivery' }
                    ].map((s) => (
                      <div key={s.v} className="px-4 py-2 rounded-xl bg-muted/40 text-foreground/90 text-sm font-medium">
                        <span className="text-primary font-bold mr-2">{s.k}</span>{s.v}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* skills */}
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.2 + i * 0.06 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
                             bg-[hsl(var(--primary)/0.10)] ring-1 ring-[hsl(var(--primary)/0.30)]
                             text-[hsl(var(--primary))] hover:bg-[hsl(var(--primary)/0.16)] transition-colors"
                >
                  <span className="size-1.5 rounded-full bg-[hsl(var(--primary))] shadow-[0_0_10px_hsl(var(--primary)/0.8)]" />
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Local styles */}
      <style jsx>{`
        .portrait { border-radius: 2rem; perspective: 1000px; }

        /* rotating conic ring */
        .portrait-ring {
          background:
            radial-gradient(60% 60% at 50% 40%, hsl(var(--primary) / 0.25), transparent 70%),
            conic-gradient(from 0deg, hsl(var(--primary)/0.18), hsl(var(--secondary)/0.18), hsl(var(--accent)/0.18), hsl(var(--primary)/0.18));
          filter: blur(8px);
          animation: about-spin 14s linear infinite;
          transition: animation-duration 300ms ease;
        }
        @keyframes about-spin { to { transform: rotate(360deg); } }

        /* squircle frame morph */
        .portrait-img {
          border-radius: 32% 42% 36% 44% / 38% 34% 46% 40%;
          border: 1px solid hsl(var(--border));
          transition: border-radius 600ms cubic-bezier(.2,.8,.2,1), filter 300ms ease, transform 300ms ease;
          will-change: transform, border-radius, filter;
        }
        .portrait:hover .portrait-img {
          border-radius: 26% 38% 44% 34% / 32% 44% 36% 48%;
          filter: saturate(1.08) contrast(1.05) brightness(1.03);
        }

        /* texture grid */
        .portrait-grid {
          pointer-events: none;
          opacity: 0.06;
          background-image:
            linear-gradient(to right, currentColor 1px, transparent 1px),
            linear-gradient(to bottom, currentColor 1px, transparent 1px);
          background-size: 20px 20px;
          color: hsl(var(--foreground));
          border-radius: 32% 42% 36% 44% / 38% 34% 46% 40%;
          transition: border-radius 600ms cubic-bezier(.2,.8,.2,1), opacity 300ms ease;
        }
        .portrait:hover .portrait-grid {
          border-radius: 26% 38% 44% 34% / 32% 44% 36% 48%;
          opacity: 0.08;
        }

        /* shine sweep */
        .portrait-shine {
          position: absolute;
          inset: 0;
          border-radius: 32% 42% 36% 44% / 38% 34% 46% 40%;
          background: linear-gradient(115deg, transparent 0%, rgba(255,255,255,0.45) 14%, transparent 28%);
          transform: translateX(-130%);
          transition: transform 900ms ease, border-radius 600ms cubic-bezier(.2,.8,.2,1);
          pointer-events: none;
          mix-blend-mode: screen;
        }
        .portrait:hover .portrait-shine {
          transform: translateX(130%);
          border-radius: 26% 38% 44% 34% / 32% 44% 36% 48%;
        }

        /* gradient border for bio card */
        .gradient-frame::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 1rem;
          padding: 1px;
          background: linear-gradient(135deg, hsl(var(--primary)/0.5), hsl(var(--accent)/0.5));
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor;
                  mask-composite: exclude;
          pointer-events: none;
        }
      `}</style>
    </section>
  )
}

export default About
