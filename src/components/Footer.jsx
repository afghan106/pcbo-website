import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import styles from './Footer.module.css';
import { useLanguage, withYear } from '../i18n/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className="row g-4 g-lg-5">
          {/* Quick Links */}
          <div className="col-md-6 col-lg-3" data-reveal>
            <h3 className={styles.heading}>{t.footer.quickLinks}</h3>
            <ul className="list-unstyled mb-0">
              <li className="mb-2"><Link className={styles.link} to="/">{t.footer.home}</Link></li>
              <li className="mb-2"><Link className={styles.link} to="/about">{t.footer.aboutUs}</Link></li>
              <li className="mb-2"><Link className={styles.link} to="/projects">{t.footer.projects}</Link></li>
              <li><Link className={styles.link} to="/contact">{t.footer.contact}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-6 col-lg-3" data-reveal style={{ '--reveal-delay': '.08s' }}>
            <h3 className={styles.heading}>{t.footer.contactUs}</h3>
            <p className="mb-2">{t.footer.orgLine}</p>
            <p className="mb-2">{t.footer.address}</p>
            <p className="mb-2">
              {t.common.phoneLabel}:{' '}
              <span dir="ltr">+93 (0) 779 561 367 / +93 (0) 770 929 904</span>
            </p>
            <p className="mb-0">
              {t.common.emailLabel}: <span dir="ltr">pcbo.ngoworld@gmail.com</span>
            </p>
          </div>

          {/* Social Media */}
          <div className="col-md-6 col-lg-2" data-reveal style={{ '--reveal-delay': '.16s' }}>
            <h3 className={styles.heading}>{t.common.followUs}</h3>
            <div className={`d-flex gap-3 ${styles.socialIcons}`}>
              <a href="https://www.facebook.com" aria-label="Facebook"><FaFacebook /></a>
              <a href="https://twitter.com" aria-label="Twitter"><FaTwitter /></a>
              <a href="https://www.instagram.com" aria-label="Instagram"><FaInstagram /></a>
              <a href="https://www.youtube.com" aria-label="YouTube"><FaYoutube /></a>
            </div>
          </div>

          <div className="col-md-6 col-lg-4" data-reveal style={{ '--reveal-delay': '.24s' }}>
            <div className={`ratio ratio-16x9 rounded overflow-hidden ${styles.map}`}>
              <iframe
                title={t.common.mapTitle}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d800.764577701264!2d69.91423598366387!3d33.33805384576539!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d7bb1b74f2bb5b%3A0x19ec973a40297bf3!2s8WQ7%2B5VF%2C%20Khowst%2C%20Afghanistan!5e1!3m2!1sen!2s!4v1763411651607!5m2!1sen!2s"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className={styles.bottom}>{withYear(t.common.copyright)}</div>
      </div>
    </footer>
  );
};

export default Footer;
