import { AnimatedSection, SectionHeading, StaggerContainer, StaggerItem } from './AnimatedSection'
import { skillCategories, technicalSkills } from '../data/portfolio'

export default function Skills() {
  return (
    <AnimatedSection id="skills" className="section skills">
      <div className="container">
        <SectionHeading
          label="Skills"
          title="Technical expertise"
          subtitle="A comprehensive toolkit for building modern web applications."
        />

        <StaggerContainer className="skills__grid">
          {skillCategories.map((category) => (
            <StaggerItem key={category.title}>
              <div className="skills__card">
                <h3 className="skills__card-title">{category.title}</h3>
                <ul className="skills__list">
                  {category.skills.map((skill) => (
                    <li key={skill} className="skills__item">
                      <span className="skills__dot" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="skills__table-wrap">
          <h3 className="skills__table-title">Technical Skills Overview</h3>
          <div className="skills__table">
            {technicalSkills.map((row) => (
              <div key={row.category} className="skills__table-row">
                <span className="skills__table-category">{row.category}</span>
                <span className="skills__table-skills">{row.skills}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
