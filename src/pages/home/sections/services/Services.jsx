import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Services.module.css';
import { useLanguage } from '../../../../i18n/LanguageContext';

// Pictures stay the same in both languages; the words come from
// src/i18n/en.js and src/i18n/ps.js (home.services, same order).
const serviceImages = [
  { img: '/images/education.webp', width: 800, height: 400 },
  { img: '/images/agriculture-card.webp', width: 626, height: 351 },
  { img: '/images/health.webp', width: 800, height: 587 },
  { img: '/images/protection.webp', width: 474, height: 266 },
];

const ServicesSection = () => {
  const { t } = useLanguage();

  return (
    <section className={`${styles.servicesSection} py-5 position-relative overflow-hidden`}>
      <Link to="/services" className={styles.floatingMoreBtn}>{t.home.moreServices}</Link>
      <div className="container py-lg-4">
        <div className={styles.topLine} data-reveal="zoom" />
        <h2 className={`${styles.heading} display-6 fw-bold text-center mb-5`} data-reveal>
          {t.home.servicesHeading}
        </h2>
        <div className="row row-cols-1 row-cols-md-2 row-cols-xl-4 g-4">
          {t.home.services.map((service, index) => (
            <div className="col" key={service.title} data-reveal style={{ '--reveal-delay': `${index * 0.1}s` }}>
              <article className={`card h-100 border-0 shadow-sm hover-lift ${styles.card}`}>
                <div className={styles.imageWrap}>
                  <img
                    src={serviceImages[index].img}
                    alt={service.alt}
                    width={serviceImages[index].width}
                    height={serviceImages[index].height}
                    loading="lazy"
                    decoding="async"
                    className={`card-img-top ${styles.cardImg}`}
                  />
                </div>
                <div className="card-body p-4">
                  <h3 className="card-title h5 fw-bold">{service.title}</h3>
                  <p className="card-text text-secondary lh-lg mb-0">{service.text}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
