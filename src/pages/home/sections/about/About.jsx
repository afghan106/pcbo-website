import React from 'react';
import { Link } from 'react-router-dom';
import styles from './About.module.css';
import { useLanguage } from '../../../../i18n/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  return (
    <section className={`${styles.aboutSection} py-5`}>
      <div className="container py-lg-4">
        <div className={styles.line} data-reveal="zoom" />
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-6" data-reveal="left">
            <h2 className={`${styles.heading} display-6 fw-bold mb-4`}>{t.home.aboutHeading}</h2>
            <p className={styles.text}>{t.home.aboutText1}</p>
            <p className={styles.text}>{t.home.aboutText2}</p>
            <Link to="/about" className="btn btn-pcbo rounded-pill px-4 py-2 mt-2">
              {t.home.seeMore}
            </Link>
          </div>
          <div className="col-lg-6 text-center" data-reveal="right">
            <img
              src="/logo.jpg"
              alt={t.home.aboutImageAlt}
              width="512"
              height="512"
              loading="lazy"
              decoding="async"
              className={`${styles.image} img-fluid rounded-4 shadow`}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
