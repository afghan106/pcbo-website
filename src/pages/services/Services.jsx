import React, { useState } from 'react';
import styles from './Services.module.css';
import { useLanguage, withYear } from '../../i18n/LanguageContext';

const ServicesPage = () => {
  const [expanded, setExpanded] = useState(false);
  const { t } = useLanguage();
  const s = t.servicesPage;
  const alts = s.imageAlts;

  return (
    <div className={styles.container}>
      {/* Page Header */}
      <header className={`${styles.header} text-center px-3`}>
        <h1 className={styles.title}>{s.title}</h1>
        <p className={styles.subtitle}>{s.subtitle}</p>
      </header>
      <div className="container pb-5">
        {/* BASIC EDUCATION SECTION */}
        <section className={`row align-items-center g-4 g-lg-5 ${styles.section}`} data-reveal>
          <div className={`col-md-6 ${styles.textBlock}`}>
            <h2>{s.basicHeading}</h2>
            <p>{s.basicText1}</p>

            {!expanded && (
              <button
                className={`btn btn-pcbo rounded-pill px-4 ${styles.moreBtn}`}
                onClick={() => setExpanded(true)}
              >
                {s.showMore}
              </button>
            )}

            {expanded && (
              <div className={`${styles.moreText} mt-3 pt-3`}>
                <p>{s.basicMoreText1}</p>
                <p>{s.basicMoreText2}</p>

                <button
                  className={`btn btn-pcbo rounded-pill px-4 ${styles.moreBtn}`}
                  onClick={() => setExpanded(false)}
                >
                  {s.showLess}
                </button>
              </div>
            )}
          </div>

          <img
            src="/images/basic-education.webp" width="474" height="355" loading="lazy" decoding="async"
            alt={alts.basicEducation}
            className={`col-md-6 img-fluid rounded-4 shadow ${styles.image}`}
          />
        </section>

        {/* CAPACITY BUILDING */}
        <section className={`row align-items-center g-4 g-lg-5 ${styles.section} flex-md-row-reverse`} data-reveal>
          <img
            src="/images/vocational-training.webp" width="650" height="433" loading="lazy" decoding="async"
            alt={alts.capacityBuilding}
            className={`col-md-6 img-fluid rounded-4 shadow ${styles.image}`}
          />

          <div className={`col-md-6 ${styles.textBlock}`}>
            <h2>{s.capacityHeading}</h2>
            <p>{s.capacityText}</p>
          </div>
        </section>

        {/* TRAINING COURSES */}
        <section className={`row align-items-center g-4 g-lg-5 ${styles.section}`} data-reveal>
          <div className={`col-md-6 ${styles.textBlock}`}>
            <h2>{s.trainingHeading}</h2>
            <p>{s.trainingText1}</p>
            <p>{s.trainingText2}</p>
          </div>

          <img
            src="/images/training-programs.webp" width="900" height="541" loading="lazy" decoding="async"
            alt={alts.training}
            className={`col-md-6 img-fluid rounded-4 shadow ${styles.image}`}
          />
        </section>

        {/* AGRICULTURE */}
        <section className={`row align-items-center g-4 g-lg-5 ${styles.section} flex-md-row-reverse`} data-reveal>
          <img
            src="/images/agriculture.webp" width="1000" height="562" loading="lazy" decoding="async"
            alt={alts.agriculture}
            className={`col-md-6 img-fluid rounded-4 shadow ${styles.image}`}
          />

          <div className={`col-md-6 ${styles.textBlock}`}>
            <h2>{s.agricultureHeading}</h2>
            <p>{s.agricultureText}</p>
          </div>
        </section>

        {/* ADVOCACY */}
        <section className={`row align-items-center g-4 g-lg-5 ${styles.section}`} data-reveal>
          <div className={`col-md-6 ${styles.textBlock}`}>
            <h2>{s.advocacyHeading}</h2>
            <p>{s.advocacyText}</p>
          </div>

          <img
            src="/images/advocacy.webp" width="900" height="562" loading="lazy" decoding="async"
            alt={alts.advocacy}
            className={`col-md-6 img-fluid rounded-4 shadow ${styles.image}`}
          />
        </section>

        {/* DISABILITY SUPPORT */}
        <section className={`row align-items-center g-4 g-lg-5 ${styles.section} flex-md-row-reverse`} data-reveal>
          <img
            src="/images/inclusion-support.webp" width="600" height="400" loading="lazy" decoding="async"
            alt={alts.disability}
            className={`col-md-6 img-fluid rounded-4 shadow ${styles.image}`}
          />

          <div className={`col-md-6 ${styles.textBlock}`}>
            <h2>{s.disabilityHeading}</h2>
            <p>{s.disabilityText}</p>
          </div>
        </section>
      </div>
      <footer className={styles.footer}>{withYear(s.footerLine)}</footer>
    </div>
  );
};

export default ServicesPage;
