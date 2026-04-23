import type { Author, AboutSection as AboutSectionData } from '@/types'
import styles from './About.module.scss'

interface AboutProps {
  author: Author
  about: AboutSectionData
}

export default function About({ about }: AboutProps) {
  return (
    <section className={styles.about} id="about">
      <div className={styles.about__inner}>
        <header className={styles.about__header}>
          <h2 className={styles.about__heading}>{about.heading}</h2>
          <div className={styles.about__line} aria-hidden="true" />
        </header>

        <div className={styles.about__grid}>
          <div className={styles.about__bio}>
            <p>{about.description}</p>
          </div>

          <div className={styles.about__skills}>
            <h3 className={styles.about__subtitle}>Specjalizacje</h3>
            <ul className={styles.about__skill_list}>
              {about.skills.map((skill) => (
                <li key={skill.name} className={styles.about__skill_item}>
                  <div className={styles.about__skill_meta}>
                    <span className={styles.about__skill_name}>{skill.name}</span>
                    <span className={styles.about__skill_pct}>{skill.level}%</span>
                  </div>
                  <div className={styles.about__skill_bar}>
                    <div
                      className={styles.about__skill_fill}
                      style={{ '--skill-level': `${skill.level}%` } as React.CSSProperties}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.about__tech}>
            <h3 className={styles.about__subtitle}>Narzędzia</h3>
            <ul className={styles.about__tech_list}>
              {about.technologies.map((tech) => (
                <li key={tech} className={styles.about__tech_item}>
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
