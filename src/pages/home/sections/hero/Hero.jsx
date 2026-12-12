import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Hero.module.css';
import { useLanguage } from '../../../../i18n/LanguageContext';

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className={styles.hero}>
      <img
        src="/images/hero-main.webp"
        alt=""
        width="1280"
        height="720"
        fetchPriority="high"
        decoding="async"
        className={styles.heroImage}
      />
      <div className={styles.overlay} />
      <div className="container position-relative">
        <div className="row">
          <div className="col-lg-8 col-xl-7">
            <div className={`${styles.contentBox} p-4 p-md-5`}>
              <h1 className={`${styles.title} display-5 fw-bold mb-3`}>{t.home.heroTitle}</h1>
              <p className={`${styles.text} lead`}>{t.home.heroText1}</p>
              <p className={styles.text}>{t.home.heroText2}</p>
              <Link to="/background" className="btn btn-pcbo btn-lg rounded-pill px-4 mt-2">
                {t.home.learnMore}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
