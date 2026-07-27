import { motion } from 'framer-motion'
import { Code, Layers, Palette, Smartphone, Zap, Box } from 'lucide-react'
import { AnimatedSection, SectionHeading } from './AnimatedSection'
import { services } from '../data/portfolio'
import { ease } from '../utils/motion'

const iconMap = {
  code: Code,
  react: Box,
  layers: Layers,
  smartphone: Smartphone,
  palette: Palette,
  zap: Zap,
}

const bentoClass = ['services__card--wide', '', 'services__card--wide', '', '', '']

export default function Services() {
  return (
    <AnimatedSection id="services" className="section services">
      <div className="services__deco" aria-hidden="true">
        <span className="services__deco-line" />
      </div>

      <div className="container">
        <SectionHeading
          label="Services"
          title="What I offer"
          subtitle="End-to-end frontend solutions tailored to your needs."
        />

        <motion.div
          className="services__grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
          }}
        >
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Code
            const num = String(index + 1).padStart(2, '0')

            return (
              <motion.article
                key={service.title}
                className={`service-card ${bentoClass[index] || ''}`}
                variants={{
                  hidden: { opacity: 0, y: 32, scale: 0.95 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.55, ease },
                  },
                }}
                whileHover={{ y: -8, transition: { duration: 0.3, ease } }}
              >
                <span className="service-card__glow" aria-hidden="true" />
                <div className="service-card__top">
                  <motion.div
                    className="service-card__icon"
                    whileHover={{ rotate: 8, scale: 1.08 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  >
                    <Icon size={22} />
                  </motion.div>
                  <span className="service-card__num">{num}</span>
                </div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>
                <span className="service-card__arrow" aria-hidden="true">
                  →
                </span>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </AnimatedSection>
  )
}
