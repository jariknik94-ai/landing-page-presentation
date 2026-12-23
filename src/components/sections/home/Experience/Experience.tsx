import { experience, publishedCases } from '@/data/resume';
import Image from 'next/image';
import styles from './Experience.module.scss';

type Position = (typeof experience)[number];

const highlightedRoles = experience.filter((position) => 'specialization' in position);
const projectById = new Map(publishedCases.map((project) => [project.id, project]));

const employers = experience.reduce<{ company: string; positions: Position[] }[]>(
  (groups, position) => {
    const last = groups[groups.length - 1];

    if (last?.company === position.company) {
      last.positions.push(position);
    } else {
      groups.push({ company: position.company, positions: [position] });
    }

    return groups;
  },
  [],
);

export default function Experience() {
  return (
    <section className={`${styles.section} ${styles.experience}`} id="experience" tabIndex={-1}>
      <div className={styles.wrap}>
        <div className={styles['section-heading']}>
          <div>
            <p className={styles.eyebrow}>Профессиональный путь</p>
            <h2>
              Опыт <em>работы.</em>
            </h2>
          </div>
          <p>От моделирования бизнес-процессов до архитектуры банковских систем.</p>
        </div>
        <ul className={styles['career-highlights']} aria-label="Ключевые роли">
          {highlightedRoles.map((position) => (
            <li key={position.id}>
              <a href={`#${position.id}`}>
                <strong>{position.specialization}</strong>
                <span>{position.role}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className={styles['career-layout']}>
          <div className={styles.portrait}>
            <Image
              src="/assets/experience-portrait-mirrored.webp"
              alt="Владимир Скворцов"
              width={800}
              height={1200}
              sizes="(max-width: 700px) min(54vw, 144px, 37svh), (max-width: 1366px) and (orientation: portrait) min(260px, 34svh), (max-width: 1000px) and (max-height: 500px) and (orientation: landscape) 39vw, min(66vw, 800px)"
            />
          </div>
          <div className={styles.timeline}>
            {employers.map((employer) => (
              <article
                className={styles['timeline-company']}
                key={`${employer.company}-${employer.positions[0].period}`}
              >
                <h3>{employer.company}</h3>
                {employer.positions.map((position) => {
                  const project =
                    'projectId' in position ? projectById.get(position.projectId) : undefined;

                  return (
                    <section
                      className={styles['timeline-item']}
                      id={position.id}
                      key={position.id}
                      tabIndex={-1}
                    >
                      <h4 className={styles['timeline-role']}>{position.role}</h4>
                      <span className={styles['timeline-date']}>{position.period}</span>
                      <p>{position.summary}</p>
                      {project && (
                        <a
                          className={styles['project-link']}
                          href={`#${project.id}`}
                          aria-label={`Смотреть кейс «${project.title}»`}
                        >
                          Смотреть кейс <span aria-hidden="true">↑</span>
                        </a>
                      )}
                      <details className={styles.details}>
                        <summary aria-label={`Подробнее о работе: ${position.role}`}>
                          Подробнее
                        </summary>
                        <ul>
                          {position.details.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </details>
                    </section>
                  );
                })}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
