import React from 'react';
import styles from './About.module.css';
import { useLanguage } from '../../i18n/LanguageContext';

// Small helper so every bullet list is written the same way.
const BulletList = ({ items, className }) => (
  <ul className={className}>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const AboutPage = () => {
  const { t } = useLanguage();
  const a = t.about;
  const alts = a.imageAlts;

  return (
    <section className={`${styles.pageWrapper} py-5`}>
      <div className="container">
        <h1 className={styles.title}>{a.title}</h1>
        <p className={styles.subtitle}>{a.subtitle}</p>

        {/* SECTION 1 - PHILOSOPHY */}
        <div className={styles.section} data-reveal>
          <img
            src="/images/humanitarian.webp" width="800" height="450" loading="lazy" decoding="async"
            alt={alts.humanitarian}
            className={`${styles.floatRight} img-fluid rounded-3 shadow`}
          />
          <h2 className={styles.heading}>{a.philosophyHeading}</h2>
          <p className={styles.text}>{a.philosophyText1}</p>
          <p className={styles.text}>{a.philosophyText2}</p>
        </div>

        {/* SECTION 2 - ORGANIZATION TYPE */}
        <div className={styles.section} data-reveal>
          <img
            src="/images/community-development.webp" width="900" height="616" loading="lazy" decoding="async"
            alt={alts.communityDevelopment}
            className={`${styles.floatLeft} img-fluid rounded-3 shadow`}
          />
          <h2 className={styles.heading}>{a.orgTypeHeading}</h2>
          <BulletList items={a.orgTypes} className={styles.list} />
        </div>

        {/* SECTION 3 - VISION */}
        <div className={styles.section} data-reveal>
          <h2 className={styles.heading}>{a.visionHeading}</h2>
          <p className={styles.text}>{a.visionText}</p>
        </div>

        {/* SECTION 4 - MISSION */}
        <div className={styles.section} data-reveal>
          <img
            src="/images/mission.webp" width="900" height="507" loading="lazy" decoding="async"
            alt={alts.mission}
            className={`${styles.floatRight} img-fluid rounded-3 shadow`}
          />
          <h2 className={styles.heading}>{a.missionHeading}</h2>
          <p className={styles.text}>{a.missionText}</p>
        </div>

        {/* SECTION 5 - GOALS */}
        <div className={styles.section} data-reveal>
          <h2 className={styles.heading}>{a.goalsHeading}</h2>
          <BulletList items={a.goals} className={styles.list} />
        </div>

        {/* SECTION 6 - CORE VALUES */}
        <div className={styles.section} data-reveal>
          <h2 className={styles.heading}>{a.valuesHeading}</h2>
          <BulletList items={a.values} className={`${styles.listGrid} row row-cols-1 row-cols-md-2`} />
        </div>

        {/* SECTION 7 - IMPLEMENTATION STRATEGY */}
        <div className={styles.section} data-reveal>
          <img
            src="/images/strategy.webp" width="900" height="541" loading="lazy" decoding="async"
            alt={alts.strategy}
            className={`${styles.floatLeft} img-fluid rounded-3 shadow`}
          />
          <h2 className={styles.heading}>{a.strategyHeading}</h2>
          <p className={styles.text}>{a.strategyText}</p>
        </div>

        {/* SECTION 8 - PRIMARY FOCUS AREAS */}
        <div className={styles.section} data-reveal>
          <h2 className={styles.heading}>{a.focusHeading}</h2>
          <BulletList items={a.focusAreas} className={styles.list} />
        </div>

        {/* SECTION 9 - GOVERNANCE */}
        <div className={styles.section} data-reveal>
          <img
            src="/images/good-governance.webp" width="900" height="620" loading="lazy" decoding="async"
            alt={alts.governance}
            className={`${styles.floatRight} img-fluid rounded-3 shadow`}
          />
          <h2 className={styles.heading}>{a.governanceHeading}</h2>
          <p className={styles.text}>{a.governanceText}</p>
          <BulletList items={a.governanceList} className={styles.list} />
        </div>

        {/* SECTION 10 - MANAGEMENT STAFF */}
        <div className={styles.section} data-reveal>
          <img
            src="/images/community-development.webp" width="900" height="616" loading="lazy" decoding="async"
            alt={alts.staff}
            className={`${styles.floatLeft} img-fluid rounded-3 shadow`}
          />
          <h2 className={styles.heading}>{a.staffHeading}</h2>
          <p className={styles.text}>{a.staffText1}</p>
          <p className={styles.text}>{a.staffText2}</p>
        </div>

        {/* SECTION 11 - COMMUNITY ORGANIZATION */}
        <div className={styles.section} data-reveal>
          <h2 className={styles.heading}>{a.communityHeading}</h2>
          <p className={styles.text}>{a.communityText}</p>
          <BulletList items={a.communityList} className={styles.list} />
        </div>

        {/* SECTION 12 - WOMEN'S RESOURCE CENTERS */}
        <div className={styles.section} data-reveal>
          <img
            src="/images/community-meeting.webp" width="474" height="355" loading="lazy" decoding="async"
            alt={alts.wrc}
            className={`${styles.floatRight} img-fluid rounded-3 shadow`}
          />
          <h2 className={styles.heading}>{a.wrcHeading}</h2>
          <p className={styles.text}>{a.wrcText}</p>
          <BulletList items={a.wrcList} className={styles.list} />
        </div>

        {/* SECTION 13 - SELF-HELP GROUPS */}
        <div className={styles.section} data-reveal>
          <h2 className={styles.heading}>{a.shgHeading}</h2>
          <p className={styles.text}>{a.shgText}</p>
          <BulletList items={a.shgList} className={styles.list} />
        </div>

        {/* SECTION 14 - PRODUCER ASSOCIATIONS */}
        <div className={styles.section} data-reveal>
          <img
            src="/images/producer-association.webp" width="900" height="564" loading="lazy" decoding="async"
            alt={alts.producer}
            className={`${styles.floatLeft} img-fluid rounded-3 shadow`}
          />
          <h2 className={styles.heading}>{a.producerHeading}</h2>
          <p className={styles.text}>{a.producerText1}</p>
          <p className={styles.text}>{a.producerText2}</p>
        </div>

        {/* SECTION 15 - EMERGENCY RESPONSE */}
        <div className={styles.section} data-reveal>
          <h2 className={styles.heading}>{a.emergencyHeading}</h2>
          <p className={styles.text}>{a.emergencyText}</p>
        </div>

        {/* SECTION 16 - ENVIRONMENTAL PROTECTION */}
        <div className={styles.section} data-reveal>
          <img
            src="/images/rural-afghanistan.webp" width="900" height="589" loading="lazy" decoding="async"
            alt={alts.environment}
            className={`${styles.floatRight} img-fluid rounded-3 shadow`}
          />
          <h2 className={styles.heading}>{a.environmentHeading}</h2>
          <p className={styles.text}>{a.environmentText}</p>
        </div>

        {/* SECTION 17 - FINAL STATEMENT */}
        <div className={styles.section} data-reveal>
          <h2 className={styles.heading}>{a.commitmentHeading}</h2>
          <p className={styles.text}>{a.commitmentText}</p>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
