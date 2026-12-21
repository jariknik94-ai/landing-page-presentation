import { cases } from '@/data/resume';
import ProjectVisual from '@/components/ui/ProjectVisual/ProjectVisual';
import styles from './Projects.module.scss';

const publishedCases = cases.filter((project) => project.status === 'published');

export default function Projects() {
  return (
    <section className={`${styles.section} ${styles.projects}`} id="projects" tabIndex={-1}>
      <div className={styles.wrap}>
        <div className={styles['section-heading']}>
          <div>
            <h2>
              Проекты <em>и результаты.</em>
            </h2>
          </div>
          <p>Сбер, «Транснефть-Технологии» и аэропорт Домодедово.</p>
        </div>
        <div className={styles['project-list']}>
          {publishedCases.map((project) => (
            <article className={styles.project} key={project.id} id={project.id} tabIndex={-1}>
              <header className={styles['project-heading']}>
                <p className={styles['project-category']}>
                  {project.company} · {project.category}
                </p>
                <h3>{project.title}</h3>
                <p className={styles['project-role']}>{project.role}</p>
              </header>
              <div className={styles['project-visual']}>
                <ProjectVisual variant={project.visual} />
              </div>
              <div className={styles['project-content']}>
                <div className={styles['project-result']}>
                  <h4>Главный результат</h4>
                  <p>{project.result}</p>
                </div>
                <h4>Задача</h4>
                <p>{project.task}</p>
                <details className={styles['project-details']}>
                  <summary>Вклад в проект</summary>
                  <ul>
                    {project.contributions.map((contribution) => (
                      <li key={contribution}>{contribution}</li>
                    ))}
                  </ul>
                </details>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
