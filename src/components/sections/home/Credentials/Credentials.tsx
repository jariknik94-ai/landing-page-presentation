import { courses, degrees, qualifications } from '@/data/resume';
import styles from './Credentials.module.scss';

const credentialGroups = [
  { title: 'Профессиональная квалификация', items: qualifications },
  { title: 'Высшее образование', items: degrees },
];

export default function Credentials() {
  return (
    <section className={`${styles.section} ${styles.credentials}`} id="education" tabIndex={-1}>
      <div className={styles.wrap}>
        <div className={styles['credentials-inner']}>
          <div>
            <h2>
              Образование <em>и обучение.</em>
            </h2>
          </div>
          <div className={styles['credentials-groups']}>
            {credentialGroups.map(({ title, items }) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul className={styles['credentials-list']}>
                  {items.map((item) => (
                    <li key={item.label}>
                      <span>{item.label}</span>
                      <p>
                        {item.title}
                        <br />
                        <small>{item.detail}</small>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className={styles['course-groups']}>
          <h3>Дополнительные курсы</h3>
          {courses.map((group) => (
            <details className={styles['courses-details']} name="course-topic" key={group.title}>
              <summary>{group.title}</summary>
              <ul>
                {group.items.map(({ title, year }) => (
                  <li key={`${title}-${year}`}>
                    <span>{title}</span>
                    <time dateTime={String(year)}>{year}</time>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
