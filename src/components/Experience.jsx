import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { AnimatedSection, SectionHeading } from './AnimatedSection'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <AnimatedSection id="experience" className="section experience">
      <div className="container">
        <SectionHeading
          label="Experience"
          title="Professional journey"
          subtitle="Building impactful products across industries and teams."
        />

        <div className="experience__timeline">
          {experience.map((job, i) => (
            <motion.article
              key={job.company}
              className="experience__card"
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="experience__marker">
                <Briefcase size={18} />
              </div>

              <div className="experience__header">
                <div>
                  <h3 className="experience__role">{job.role}</h3>
                  <p className="experience__company">{job.company}</p>
                </div>
                <span className="experience__duration">{job.duration}</span>
              </div>

              <div className="experience__tech">
                {job.technologies.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="experience__body">
                <div>
                  <h4 className="experience__subtitle">Responsibilities</h4>
                  <ul className="experience__list">
                    {job.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="experience__subtitle">Achievements</h4>
                  <ul className="experience__list experience__list--achievements">
                    {job.achievements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
