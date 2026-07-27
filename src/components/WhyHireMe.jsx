import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Award,
  Code2,
  Globe,
  Layers,
  Lightbulb,
  Smartphone,
  Users,
  Zap,
} from 'lucide-react'
import { AnimatedSection, SectionHeading } from './AnimatedSection'
import { whyHireMe, testimonials } from '../data/portfolio'
import { ease } from '../utils/motion'

const iconMap = {
  award: Award,
  code: Code2,
  smartphone: Smartphone,
  layers: Layers,
  zap: Zap,
  globe: Globe,
  users: Users,
  lightbulb: Lightbulb,
}

const marqueeItems = [
  'React.js',
  'Next.js',
  'TypeScript',
  'Figma',
  'AI Bots',
  'Performance',
  'Accessibility',
  'Clean Code',
]

export default function WhyHireMe() {
  const [active, setActive] = useState(0)

  return (
    <>
      <AnimatedSection id="why-hire" className="section why-hire">
        <div className="why-hire__split">
          <motion.aside
            className="why-hire__spotlight"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="why-hire__spotlight-inner">
              <span className="why-hire__eyebrow">Why Hire Me</span>
              <h2 className="why-hire__headline">
                Built for
                <span className="why-hire__headline-accent"> impact.</span>
              </h2>
              <p className="why-hire__lede">
                Eight proven strengths that help teams ship faster, scale smarter, and delight users.
              </p>

              <div className="why-hire__hero-stat">
                <span className="why-hire__hero-num">10+</span>
                <span className="why-hire__hero-label">Years of frontend mastery</span>
              </div>

              <div className="why-hire__rings" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="why-hire__marquee" aria-hidden="true">
              <div className="why-hire__marquee-track">
                {[...marqueeItems, ...marqueeItems].map((item, i) => (
                  <span key={`${item}-${i}`} className="why-hire__marquee-item">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.aside>

          <div className="why-hire__timeline">
            <motion.div
              className="why-hire__line"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease }}
              style={{ transformOrigin: 'top' }}
              aria-hidden="true"
            />

            {whyHireMe.map((item, i) => {
              const Icon = iconMap[item.icon] || Award
              const num = String(i + 1).padStart(2, '0')
              const isActive = active === i

              return (
                <motion.div
                  key={item.title}
                  className={`why-hire__step${isActive ? ' is-active' : ''}`}
                  initial={{ opacity: 0, x: 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: i * 0.06, ease }}
                  onHoverStart={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <div className="why-hire__marker">
                    <motion.span
                      className="why-hire__marker-dot"
                      animate={isActive ? { scale: 1.15 } : { scale: 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    >
                      <Icon size={18} />
                    </motion.span>
                  </div>

                  <motion.article
                    className="why-hire__tile"
                    animate={isActive ? { x: 8 } : { x: 0 }}
                    transition={{ duration: 0.3, ease }}
                    tabIndex={0}
                  >
                    <span className="why-hire__tile-num">{num}</span>
                    <div className="why-hire__tile-body">
                      <h3 className="why-hire__tile-title">{item.title}</h3>
                      <p className="why-hire__tile-desc">{item.desc}</p>
                    </div>
                    <span className="why-hire__tile-arrow" aria-hidden="true">↗</span>
                  </motion.article>
                </motion.div>
              )
            })}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="section testimonials">
        <div className="container">
          <SectionHeading
            label="Testimonials"
            title="What people say"
            subtitle="Feedback from colleagues and clients I've worked with."
          />

          <div className="testimonials__grid">
            {testimonials.map((t, i) => (
              <motion.blockquote
                key={t.author}
                className="testimonial-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <p className="testimonial-card__quote">&ldquo;{t.quote}&rdquo;</p>
                <footer className="testimonial-card__author">
                  <strong>{t.author}</strong>
                  <span>{t.role}</span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  )
}
