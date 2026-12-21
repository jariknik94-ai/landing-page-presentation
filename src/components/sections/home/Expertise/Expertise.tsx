import Icon from '@/components/ui/Icon/Icon';
import ProfilePrinciple from '@/components/ui/ProfilePrinciple/ProfilePrinciple';
import { principles } from '@/data/principles';
import { instructionProfiles } from '@/data/resume';
import styles from './Expertise.module.scss';

const areas = [
  {
    icon: 'architecture',
    title: 'Архитектура решений',
    text: 'Проектирование и развитие информационных систем, архитектурные решения и ревью.',
  },
  {
    icon: 'analysis',
    title: 'Системный анализ',
    text: 'Исследование требований, декомпозиция задач и подготовка технической документации.',
  },
  {
    icon: 'integration',
    title: 'Интеграции и процессы',
    text: 'Проектирование взаимодействия систем, описание и развитие бизнес-процессов.',
  },
  {
    icon: 'enterprise',
    title: 'Корпоративная архитектура',
    text: 'Архитектурные принципы, стандарты и оценка влияния изменений на ИТ-ландшафт.',
  },
  {
    icon: 'security',
    title: 'Кибербезопасность',
    text: 'Анализ угроз и рисков, экспертиза требований безопасности и участие в приёмке систем.',
  },
] as const;

export default function Expertise() {
  return (
    <section className={`${styles.section} ${styles.expertise}`} id="expertise" tabIndex={-1}>
      <div className={styles.wrap}>
        <div className={styles['section-heading']}>
          <div>
            <p className={styles.eyebrow}>Направления работы</p>
            <h2>
              Экспертиза<span className={styles.dot}>.</span>
            </h2>
          </div>
          <p>Архитектура, анализ и безопасность корпоративных систем.</p>
        </div>
        <div className={styles['expertise-grid']}>
          {areas.map((area) => (
            <article className={styles['expertise-card']} key={area.title}>
              <span className={styles['card-icon']}>
                <Icon name={area.icon} />
              </span>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </article>
          ))}
        </div>
        <ProfilePrinciple text={principles.expertise} />
        <div className={styles['instruction-profiles']}>
          <h3>Должностные профили</h3>
          <p>Функции и требования по направлениям из должностных инструкций.</p>
          <div className={styles['instruction-list']}>
            {instructionProfiles.map((profile) => (
              <details
                className={styles['instruction-details']}
                name="instruction-profile"
                key={profile.title}
              >
                <summary>{profile.title}</summary>
                <div className={styles['instruction-content']}>
                  <p className={styles['instruction-role']}>{profile.role}</p>
                  <ul>
                    {profile.duties.map((duty) => (
                      <li key={duty}>{duty}</li>
                    ))}
                  </ul>
                  {'requirements' in profile && (
                    <p className={styles['instruction-note']}>{profile.requirements}</p>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
