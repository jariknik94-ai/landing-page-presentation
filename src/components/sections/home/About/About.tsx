import styles from './About.module.scss';
import ProfilePrinciple from '@/components/ui/ProfilePrinciple/ProfilePrinciple';
import { principles } from '@/data/principles';

export default function About() {
  return (
    <section className={styles['section'] + ' ' + styles['about']} id="about" tabIndex={-1}>
      <div className={styles['wrap']}>
        <div className={styles['section-grid']}>
          <div>
            <p className={styles['eyebrow']}>О специалисте</p>
            <h2>
              От требований&nbsp;— <em>к&nbsp;архитектуре.</em>
            </h2>
          </div>
          <div className={styles['about-copy']}>
            <p className={styles['lead']}>
              В Сбере работаю с архитектурой решений и системным анализом, в том числе в направлении
              цифровых финансовых активов.
            </p>
            <p>
              Ранее занимался корпоративными системами в «Транснефть-Технологиях» и
              бизнес-процессами аэропорта Домодедово.
            </p>
            <p>
              Объединяю бизнес-требования, технические ограничения и вопросы безопасности:
              проектирую интеграции, документирую решения и сопровождаю их реализацию.
            </p>
          </div>
        </div>
        <ProfilePrinciple text={principles.about} />
      </div>
    </section>
  );
}
