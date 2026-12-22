'use client';
import { type MouseEvent, useEffect, useRef, useState } from 'react';
import styles from './Header.module.scss';

const navigation = [
  { id: 'about', label: 'Обо мне' },
  { id: 'projects', label: 'Проекты' },
  { id: 'experience', label: 'Опыт' },
  { id: 'expertise', label: 'Экспертиза' },
  { id: 'skills', label: 'Навыки' },
  { id: 'approach', label: 'Подход' },
  { id: 'education', label: 'Образование' },
  { id: 'contact', label: 'Контакты' },
];

export default function Header() {
  const [activeSection, setActiveSection] = useState('top');
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const headerElement = header.current;
    const mobileMenu = menu.current;
    if (!headerElement || !mobileMenu) return;

    headerElement.dataset.enhanced = '';
    const desktop = window.matchMedia('(min-width: 1001px)');
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter((section) => section !== null)
      .reverse();
    let frame = 0;

    const updateSection = () => {
      frame = 0;
      const offset = headerElement.offsetHeight + 24;
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = atEnd
        ? sections[0]
        : sections.find((section) => section.getBoundingClientRect().top <= offset);
      setActiveSection(current?.id ?? 'top');
    };

    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateSection);
    };

    const closeOnResize = () => {
      mobileMenu.open = false;
    };

    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !mobileMenu.contains(event.target))
        mobileMenu.open = false;
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !mobileMenu.open) return;
      if (mobileMenu.contains(document.activeElement)) mobileMenu.querySelector('summary')?.focus();
      mobileMenu.open = false;
    };

    updateSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    desktop.addEventListener('change', closeOnResize);
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      delete headerElement.dataset.enhanced;
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      desktop.removeEventListener('change', closeOnResize);
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const section = document.getElementById(event.currentTarget.hash.slice(1));
    if (section) {
      section.focus({ preventScroll: true });
      setActiveSection(section.id);
    }
    if (menu.current) menu.current.open = false;
  }

  const links = navigation.map(({ id, label }) => (
    <a
      key={id}
      href={`#${id}`}
      aria-current={activeSection === id ? 'location' : undefined}
      onClick={navigate}
    >
      {label}
    </a>
  ));

  return (
    <header className={styles['site-header']} ref={header}>
      <div className={styles['wrap'] + ' ' + styles['header-inner']}>
        <a
          href="#top"
          className={styles['brand']}
          aria-label="Владимир Скворцов, на главную"
          onClick={navigate}
        >
          <img className={styles['brand-mark']} src="/assets/logo.svg" alt="" aria-hidden="true" />
          <span>Владимир Скворцов</span>
        </a>
        <nav className={`${styles.nav} ${styles['desktop-nav']}`} aria-label="Основная навигация">
          {links}
        </nav>
        <details
          className={styles['mobile-menu']}
          ref={menu}
          onBlur={(event) => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
              event.currentTarget.open = false;
            }
          }}
        >
          <summary className={styles['menu-toggle']} aria-label="Меню" aria-controls="site-nav">
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </summary>
          <nav
            className={`${styles.nav} ${styles['mobile-nav']}`}
            id="site-nav"
            aria-label="Основная навигация"
          >
            {links}
          </nav>
        </details>
      </div>
    </header>
  );
}
