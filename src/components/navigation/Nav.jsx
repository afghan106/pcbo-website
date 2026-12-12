import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import style from './Nav.module.css';
import { useLanguage } from '../../i18n/LanguageContext';

const Nav = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLanguage();

  const links = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${style.header} ${scrolled ? style.scrolled : ''}`}>
      {/* Top header bar */}
      <div className={style.topBar}>
        <div className="container d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div className="d-flex flex-wrap gap-3 small">
            <span>
              {t.common.emailLabel}: <span dir="ltr">pcbo.ngoworld@gmail.com</span>
            </span>
            <span>
              {t.common.phoneLabel}: <span dir="ltr">+93 (0) 779 561 367</span>
            </span>
          </div>
          <div className={`d-flex gap-3 ${style.socialIcons}`}>
            <a href="https://www.facebook.com" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://twitter.com" aria-label="Twitter"><FaTwitter /></a>
            <a href="https://www.instagram.com" aria-label="Instagram"><FaInstagram /></a>
          </div>
        </div>
      </div>

      {/* Main navigation (Bootstrap navbar) */}
      <nav className={`navbar navbar-expand-lg navbar-dark ${style.navbar}`} aria-label={t.nav.mainNavigation}>
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center gap-2 py-0" to="/" onClick={() => setOpen(false)}>
            <img src="/logo.jpg" alt={t.nav.logoAlt} width="512" height="512" className={style.logo} />
            <span className={style.brandText}>PCBO</span>
          </Link>

          {/* Language switcher: always visible (desktop + mobile).
              On desktop it sits after the menu links; on mobile it
              stays in the bar next to the menu button. */}
          <div className={style.langSwitch} role="group" aria-label={t.nav.language}>
            <button
              type="button"
              className={`${style.langBtn} ${lang === 'en' ? style.langActive : ''}`}
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
            >
              English
            </button>
            <span className={style.langDivider} aria-hidden="true">|</span>
            <button
              type="button"
              className={`${style.langBtn} ${lang === 'ps' ? style.langActive : ''}`}
              aria-pressed={lang === 'ps'}
              onClick={() => setLang('ps')}
            >
              پښتو
            </button>
          </div>

          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            aria-controls="mainNav"
            aria-expanded={open}
            aria-label={t.nav.toggleNavigation}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className={`collapse navbar-collapse ${open ? 'show' : ''}`} id="mainNav">
            <ul className={`navbar-nav ${style.navList} align-items-lg-center gap-lg-2 pt-3 pt-lg-0`}>
              {links.map((link) => (
                <li className="nav-item" key={link.to}>
                  <NavLink
                    to={link.to}
                    end={link.end}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) => `nav-link px-lg-3 ${style.navLink} ${isActive ? style.active : ''}`}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Nav;
