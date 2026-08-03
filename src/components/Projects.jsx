import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { AnimatedSection, SectionHeading, StaggerContainer, StaggerItem } from './AnimatedSection'
import { projects } from '../data/portfolio'

export default function Projects() {
  return (
    <AnimatedSection id="projects" className="section projects">
      <div className="container">
        <SectionHeading
          label="Projects"
          title="Featured work"
          subtitle="Selected projects showcasing my skills and impact."
        />

        <StaggerContainer className="projects__grid">
          {projects.map((project, index) => (
            <StaggerItem key={project.name}>
              <motion.article
                className="project-card"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className={`project-card__visual project-card__visual--${index}`}>
                  <div className="project-card__visual-inner">
                    <span className="project-card__emoji">
                      {project.name.includes('E-Commerce') ? '🛒' : project.name.includes('SaaS') ? '🚀' : '✅'}
                    </span>
                  </div>
                </div>

                <div className="project-card__body">
                  <h3 className="project-card__name">{project.name}</h3>
                  <p className="project-card__desc">{project.description}</p>

                  <div className="project-card__tech">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tag tag--sm">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="project-card__features">
                    {project.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <div className="project-card__links">
                    {project.demo ? (
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-card__link project-card__link--primary">
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="project-card__link project-card__link--primary"
                        onClick={() => window.alert('Coming soon')}
                      >
                        <ExternalLink size={16} />
                        Coming Soon
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </AnimatedSection>
  )
}
