import styles from './Approach.module.scss';
import ProfilePrinciple from '@/components/ui/ProfilePrinciple/ProfilePrinciple';
import { principles } from '@/data/principles';

export default function Approach() {
  return (
    <section className={styles['section'] + ' ' + styles['approach']} id="approach" tabIndex={-1}>
      <div className={styles['wrap']}>
        <div className={styles['section-heading']}>
          <div>
            <p className={styles['eyebrow']}>Принцип работы</p>
            <h2>
              От идеи — <em>к решению.</em>
            </h2>
          </div>
        </div>
        <ol className={styles['steps']}>
          <li>
            <span aria-hidden="true">01</span>
            <h3>Понять</h3>
            <p>Разобраться в контексте, целях и потребностях участников.</p>
          </li>
          <li>
            <span aria-hidden="true">02</span>
            <h3>Связать</h3>
            <p>Выявить требования, зависимости и точки взаимодействия.</p>
          </li>
          <li>
            <span aria-hidden="true">03</span>
            <h3>Спроектировать</h3>
            <p>Сформировать понятное архитектурное решение и документацию.</p>
          </li>
          <li>
            <span aria-hidden="true">04</span>
            <h3>Сопроводить</h3>
            <p>Сверить реализацию с требованиями и участвовать в приёмке.</p>
          </li>
        </ol>
        <ProfilePrinciple text={principles.approach} />
      </div>
    </section>
  );
}
