import React, { useState } from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import styles from './Contact.module.css';
import { useLanguage, withYear } from '../../i18n/LanguageContext';

const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const { t } = useLanguage();
  const c = t.contact;

  const update = (field) => (event) => setForm((value) => ({ ...value, [field]: event.target.value }));
  const sendMessage = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(form.subject || c.mailSubjectDefault);
    const body = encodeURIComponent(
      `${c.mailNameLabel}: ${form.name}\n${c.mailEmailLabel}: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:pcbo.ngoworld@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <header className={`${styles.header} text-center px-3`}>
        <h1>{c.title}</h1>
        <p>{c.subtitle}</p>
      </header>

      {/* Contact Main Section */}
      <section className="container pb-5">
        <div className="row g-4 g-lg-5" data-reveal>
          {/* Info column */}
          <div className="col-lg-5">
            <h2>{c.getInTouch}</h2>

            <div className={`${styles.infoBox} card border-0 shadow-sm p-4 mb-3`}>
              <h3>{c.addressHeading}</h3>
              <p>
                {c.orgLine} <br />
                {c.addressLine1} <br />
                {c.addressLine2}
              </p>
            </div>

            <div className={`${styles.infoBox} card border-0 shadow-sm p-4 mb-3`}>
              <h3>{c.phoneHeading}</h3>
              <p dir="ltr" className={styles.ltrValue}>+93 (0) 779 561 367</p>
              <p dir="ltr" className={styles.ltrValue}>+93 (0) 770 929 904</p>
            </div>

            <div className={`${styles.infoBox} card border-0 shadow-sm p-4 mb-3`}>
              <h3>{c.emailHeading}</h3>
              <p dir="ltr" className={styles.ltrValue}>pcbo.ngoworld@gmail.com</p>
            </div>

            <div className={styles.socials}>
              <h3>{t.common.followUs}</h3>
              <div className={`d-flex gap-3 ${styles.icons}`}>
                <a href="https://www.facebook.com" aria-label="Facebook"><FaFacebook /></a>
                <a href="https://twitter.com" aria-label="Twitter"><FaTwitter /></a>
                <a href="https://www.instagram.com" aria-label="Instagram"><FaInstagram /></a>
                <a href="https://www.youtube.com" aria-label="YouTube"><FaYoutube /></a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <h2>{c.sendHeading}</h2>
            <form className={`${styles.form} card border-0 shadow-sm p-4`} onSubmit={sendMessage}>
              <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="contact-name">{c.nameLabel}</label>
                <input id="contact-name" className="form-control" type="text" placeholder={c.namePlaceholder} value={form.name} onChange={update('name')} required />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="contact-email">{c.emailLabel}</label>
                <input id="contact-email" className="form-control" type="email" dir="ltr" placeholder={c.emailPlaceholder} value={form.email} onChange={update('email')} required />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="contact-subject">{c.subjectLabel}</label>
                <input id="contact-subject" className="form-control" type="text" placeholder={c.subjectPlaceholder} value={form.subject} onChange={update('subject')} />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold" htmlFor="contact-message">{c.messageLabel}</label>
                <textarea id="contact-message" className="form-control" rows="5" placeholder={c.messagePlaceholder} value={form.message} onChange={update('message')} required />
              </div>

              <button type="submit" className={`btn w-100 py-3 ${styles.sendBtn}`}>{c.sendButton}</button>
              <p className="form-text mt-2 mb-0">{c.formNote}</p>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className={`${styles.mapSection} container pb-5`} data-reveal>
        <h2>{c.mapHeading}</h2>
        <div className={`ratio ratio-16x9 ${styles.mapContainer}`}>
          <iframe
            title={t.common.mapTitle}
            src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d305.825991176977!2d69.9138717971299!3d33.337814154578595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2s!4v1765174446762!5m2!1sen!2s"
            width="800"
            height="650"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>{withYear(t.common.copyright)}</footer>
    </div>
  );
};

export default ContactPage;
