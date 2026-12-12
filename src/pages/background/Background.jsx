import React from 'react';
import styles from './Background.module.css';
import { useLanguage } from '../../i18n/LanguageContext';

const Background = () => {
  const { t } = useLanguage();
  const p = t.background.paragraphs;
  const alts = t.background.imageAlts;

  return (
    <section className={`${styles.paper} py-5`}>
      <div className="container">
        <h1 className={styles.title}>{t.background.title}</h1>
        <h3 className={styles.subtitle}>{t.background.subtitle}</h3>

        <div className={styles.article} data-reveal>
          <p className={styles.text}>
            <img
              src="/images/rural-afghanistan.webp" width="900" height="589" loading="lazy" decoding="async"
              alt={alts.rural}
              className={`${styles.floatLeft} img-fluid rounded-3 shadow`}
            />
            {p[0]}
          </p>

          <p className={styles.text}>{p[1]}</p>

          <p className={styles.text}>
            <img
              src="/images/vocational-training.webp" width="650" height="433" loading="lazy" decoding="async"
              alt={alts.training}
              className={`${styles.floatRight} img-fluid rounded-3 shadow`}
            />
            {p[2]}
          </p>

          <p className={styles.text}>{p[3]}</p>

          <p className={styles.text}>
            <img
              src="/images/community-meeting.webp" width="474" height="355" loading="lazy" decoding="async"
              alt={alts.meeting}
              className={`${styles.floatLeft} img-fluid rounded-3 shadow`}
            />
            {p[4]}
          </p>

          <p className={styles.text}>{p[5]}</p>

          <p className={styles.text}>{p[6]}</p>

          <p className={styles.text}>
            <img
              src="/images/team-work.webp" width="568" height="426" loading="lazy" decoding="async"
              alt={alts.team}
              className={`${styles.floatRight} img-fluid rounded-3 shadow`}
            />
            {p[7]}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Background;
