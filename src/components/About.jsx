import { motion } from 'framer-motion'
import { Calendar, Code2, Layers, Sparkles, Zap } from 'lucide-react'
import { AnimatedSection, SectionHeading } from './AnimatedSection'
import { aboutParagraphs, aboutHighlights } from '../data/portfolio'
import { ease } from '../utils/motion'

const iconMap = {
  calendar: Calendar,
  code: Code2,
  zap: Zap,
  layers: Layers,
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const fadeLeft = {
  hidden: { opacity: 0, x: -28 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
}

const cardVariant = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, delay: i * 0.08, ease },
  }),
}

export default function About() {
  return (
    <AnimatedSection id="about" className="section about">
      <div className="about__deco" aria-hidden="true">
        <span className="about__deco-ring" />
        <span className="about__deco-dots" />
      </div>

      <div className="container">
        <SectionHeading
          label="About Me"
          title="Crafting digital experiences that matter"
          subtitle="A decade of turning ideas into elegant, performant web applications."
        />

        <div className="about__layout">
          <motion.div
            className="about__story"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <motion.blockquote className="about__quote" variants={fadeLeft}>
              <Sparkles size={20} className="about__quote-icon" aria-hidden="true" />
              <p>{aboutParagraphs[0]}</p>
            </motion.blockquote>

            <div className="about__paragraphs">
              {aboutParagraphs.slice(1).map((paragraph, i) => (
                <motion.p key={i} className="about__paragraph" variants={fadeLeft}>
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <motion.div className="about__tags" variants={fadeLeft}>
              {['React.js', 'Next.js', 'Figma', 'AI Bots', 'Performance'].map((tag) => (
                <span key={tag} className="about__tag">
                  {tag}
                </span>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="about__highlights"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {aboutHighlights.map((item, i) => {
              const Icon = iconMap[item.icon] || Code2
              return (
                <motion.article
                  key={item.label}
                  className={`about__highlight-card${item.featured ? ' about__highlight-card--featured' : ''}`}
                  variants={cardVariant}
                  custom={i}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                >
                  <span className="about__highlight-accent" aria-hidden="true" />
                  <div className="about__highlight-icon">
                    <Icon size={20} />
                  </div>
                  <span className="about__highlight-label">{item.label}</span>
                  <span className="about__highlight-value">{item.value}</span>
                </motion.article>
              )
            })}
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}
