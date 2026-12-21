import Image from 'next/image';
import styles from './ProfilePrinciple.module.scss';

export default function ProfilePrinciple({ text }: { text: string }) {
  return (
    <aside className={styles.principle}>
      <Image
        className={styles.avatar}
        src="/assets/vladimir-avatar.webp"
        alt=""
        width={64}
        height={64}
      />
      <div>
        <p className={styles.label}>Принцип работы</p>
        <p className={styles.text}>{text}</p>
      </div>
    </aside>
  );
}
