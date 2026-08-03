import { motion } from 'framer-motion'
import { ArrowDown, Download, Mail, Palette, Sparkles } from 'lucide-react'
import { profile } from '../data/portfolio'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

const orbitSkills = [
  { icon: '⚛️', label: 'React.js', delay: 0 },
  { icon: '▲', label: 'Next.js', delay: 0.4 },
  { icon: null, lucide: Sparkles, label: 'UI/UX', delay: 0.8 },
  { icon: null, lucide: Palette, label: 'Figma', delay: 1.2 },
]

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__bg">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__content">
        <motion.div className="hero__text" variants={container} initial="hidden" animate="visible">
          <motion.div className="hero__badge" variants={item}>
            <span className="hero__badge-dot" />
            Available for new opportunities
          </motion.div>

          <motion.p className="hero__greeting" variants={item}>
            Hi, I&apos;m
          </motion.p>

          <motion.h1 className="hero__name" variants={item}>
            <span className="gradient-text">{profile.name}</span>
          </motion.h1>

          <motion.p className="hero__title" variants={item}>
            {profile.title}
          </motion.p>

          <motion.p className="hero__tagline" variants={item}>
            {profile.tagline}
          </motion.p>

          <motion.div className="hero__actions" variants={item}>
            <a href="#projects" className="btn btn--primary">
              View My Work
            </a>
            <a href="#contact" className="btn btn--outline">
              <Mail size={18} />
              Contact Me
            </a>
            {/* <a href={profile.resumeUrl} className="btn btn--ghost" download>
              <Download size={18} />
              Download Resume
            </a> */}
          </motion.div>

          {/* <motion.div className="hero__stats" variants={item}>
            {[
              { value: '10+', label: 'Years Experience' },
              { value: '20+', label: 'Projects Delivered' },
              { value: '30+', label: 'Happy Clients' },
            ].map((stat) => (
              <div key={stat.label} className="hero__stat">
                <span className="hero__stat-value">{stat.value}</span>
                <span className="hero__stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div> */}
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__orbit-hub">
            <div className="hero__orbit-glow" aria-hidden="true" />

            <div className="hero__orbit-rings" aria-hidden="true">
              <span className="hero__orbit-ripple hero__orbit-ripple--1" />
              <span className="hero__orbit-ripple hero__orbit-ripple--2" />
              <span className="hero__orbit-ripple hero__orbit-ripple--3" />
              <span className="hero__orbit-ring hero__orbit-ring--outer" />
              <span className="hero__orbit-ring hero__orbit-ring--mid" />
              <span className="hero__orbit-ring hero__orbit-ring--spin" />
              <span className="hero__orbit-ring hero__orbit-ring--inner" />
            </div>

            <motion.div
              className="hero__avatar"
              animate={{ boxShadow: ['0 8px 40px rgba(196,122,94,0.15)', '0 12px 48px rgba(196,122,94,0.28)', '0 8px 40px rgba(196,122,94,0.15)'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="hero__avatar-ring" aria-hidden="true" />
              <span className="hero__avatar-mark" aria-hidden="true">
                <span className="hero__avatar-bracket">&lt;</span>
                C
                <span className="hero__avatar-bracket">/&gt;</span>
              </span>
            </motion.div>

            {orbitSkills.map((skill, i) => {
              const LucideIcon = skill.lucide
              return (
                <div key={skill.label} className={`hero__orbit-slot hero__orbit-slot--${i}`}>
                  <motion.div
                    className="hero__orbit-card"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                    transition={{
                      opacity: { duration: 0.5, delay: 0.6 + i * 0.12 },
                      scale: { duration: 0.5, delay: 0.6 + i * 0.12 },
                      y: { duration: 3.5 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: skill.delay },
                    }}
                    whileHover={{ scale: 1.08 }}
                  >
                    <span className="hero__orbit-card-icon">
                      {skill.icon ? skill.icon : LucideIcon && <LucideIcon size={16} />}
                    </span>
                    <span className="hero__orbit-card-label">{skill.label}</span>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        aria-label="Scroll to about section"
      >
        <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={20} />
        </motion.span>
      </motion.a>
    </section>
  )
}
