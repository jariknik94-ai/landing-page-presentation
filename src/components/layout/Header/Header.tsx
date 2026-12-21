'use client';
import { type MouseEvent, useRef, useState } from 'react';
import styles from './Header.module.scss';

const navigation = [
  { id: 'about', label: 'Обо мне' },
  { id: 'experience', label: 'Опыт' },
  { id: 'projects', label: 'Проекты' },
  { id: 'expertise', label: 'Экспертиза' },
  { id: 'skills', label: 'Навыки' },
  { id: 'contact', label: 'Контакты' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);

  function navigate(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    document.getElementById(event.currentTarget.hash.slice(1))?.focus({ preventScroll: true });
    setMenuOpen(false);
  }

  return (
    <header
      className={styles['site-header']}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          menuToggle.current?.focus();
        }
      }}
    >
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
        <button
          ref={menuToggle}
          type="button"
          className={styles['menu-toggle']}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          aria-controls="site-nav"
        >
          <span></span>
          <span></span>
          <span className={styles['sr-only']}>{menuOpen ? 'Закрыть меню' : 'Открыть меню'}</span>
        </button>
        <nav
          className={`${styles['nav']} ${menuOpen ? styles['is-open'] : ''}`}
          id="site-nav"
          aria-label="Основная навигация"
        >
          {navigation.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={navigate}>
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
