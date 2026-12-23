import { site } from '@/data/site';
import Image from 'next/image';
import styles from './Contact.module.scss';

type ContactIconName = 'phone' | 'email' | 'telegram' | 'vk' | 'instagram';

function ContactIcon({ name }: { name: ContactIconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {name === 'phone' && (
        <path d="M21 16.5v2.7a2 2 0 0 1-2.2 2 17.6 17.6 0 0 1-7.7-2.7 17.3 17.3 0 0 1-5.3-5.3 17.6 17.6 0 0 1-2.7-7.8 2 2 0 0 1 2-2.2h2.7a2 2 0 0 1 2 1.7l.4 2.3a2 2 0 0 1-.6 1.8L8.3 10.3a14.2 14.2 0 0 0 5.4 5.4l1.3-1.3a2 2 0 0 1 1.8-.6l2.3.4a2 2 0 0 1 1.9 2.3Z" />
      )}
      {name === 'email' && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m4 7 8 6 8-6" />
        </>
      )}
      {name === 'telegram' && (
        <path
          d="M21.5 4.6 18.4 19c-.2 1-1 1.3-1.8.8l-4.7-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.4-4.8 8.7-7.8c.4-.4-.1-.6-.6-.3L6.4 12.8l-4.6-1.4c-1-.3-1-1 .2-1.5l18-6.9c.8-.3 1.6.2 1.5 1.6Z"
          fill="currentColor"
          stroke="none"
        />
      )}
      {name === 'vk' && (
        <path
          d="M12.6 18.2c-5.5 0-8.6-3.8-8.7-10.2h2.8c.1 4.7 2.2 6.7 3.9 7.1V8h2.6v4.1c1.7-.2 3.4-2 4-4.1h2.6a7.7 7.7 0 0 1-3.5 5 7.9 7.9 0 0 1 4.1 5.2h-2.9c-.7-2-2.2-3.5-4.3-3.7v3.7h-.6Z"
          fill="currentColor"
          stroke="none"
        />
      )}
      {name === 'instagram' && (
        <>
          <rect x="3.3" y="3.3" width="17.4" height="17.4" rx="5" />
          <circle cx="12" cy="12" r="4.1" />
          <circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
}

const contacts: {
  icon: ContactIconName;
  name: string;
  label: string;
  href: string;
  external?: boolean;
}[] = [
  {
    icon: 'telegram',
    name: 'Telegram',
    label: 'Telegram — написать Владимиру',
    href: site.social.telegram,
    external: true,
  },
  { icon: 'email', name: 'Почта', label: `Почта — ${site.email}`, href: `mailto:${site.email}` },
  { icon: 'phone', name: 'Звонок', label: `Звонок — ${site.phone.label}`, href: site.phone.href },
  { icon: 'vk', name: 'ВК', label: 'ВК — ВКонтакте', href: site.social.vk, external: true },
  {
    icon: 'instagram',
    name: 'Instagram',
    label: 'Instagram',
    href: site.social.instagram,
    external: true,
  },
];

const showResumeDownloads = false;
const resumes = [
  { title: 'Системный аналитик', file: 'vladimir-skvortsov-system-analyst.pdf' },
  { title: 'Архитектор решений', file: 'vladimir-skvortsov-solution-architect.pdf' },
  { title: 'Эксперт по кибербезопасности', file: 'vladimir-skvortsov-cybersecurity.pdf' },
];

export default function Contact() {
  return (
    <section className={styles.contact} id="contact" tabIndex={-1}>
      <div className={`${styles.wrap} ${styles['contact-inner']}`}>
        <div className={styles['contact-heading']}>
          <p className={styles.eyebrow}>Контакты</p>
          <h2>
            Будем
            <br />
            <em>на связи.</em>
          </h2>
        </div>
        <div className={styles.portrait}>
          <Image
            src="/assets/contact-portrait.webp"
            alt="Владимир Скворцов"
            width={800}
            height={967}
            sizes="(max-width: 700px) 42vw, 50vw"
          />
        </div>
        <div className={styles['contact-copy']}>
          <p>
            Готов обсудить вакансии в системном анализе, архитектуре и кибербезопасности и подробнее
            рассказать об опыте на собеседовании.
          </p>
        </div>
        <div className={styles['contact-aside']}>
          <div className={styles['contact-buttons']}>
            {contacts.map(({ icon, name, label, href, external }) => (
              <a
                className={styles['contact-button']}
                key={icon}
                href={href}
                aria-label={label}
                title={label}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
              >
                <span className={styles['contact-icon']}>
                  <ContactIcon name={icon} />
                </span>
                {name}
              </a>
            ))}
          </div>
          {showResumeDownloads && (
            <div className={styles['resume-downloads']}>
              <h3>Скачать резюме</h3>
              <ul>
                {resumes.map(({ title, file }) => (
                  <li key={file}>
                    <a href={`/resumes/${file}`} type="application/pdf" download>
                      <span>{title}</span> <small>PDF</small>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
