import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { profile } from '../data';

export default function Contact() {
  const { t } = useTranslation();
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = String(form.get('subject'));
    const body = [
      t('contact.greeting'),
      '',
      t('contact.draftName', { name: String(form.get('name')) }),
      t('contact.draftEmail', { email: String(form.get('email')) }),
      '',
      String(form.get('message')),
    ].join('\n');

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  }

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="shell contact-grid" data-reveal>
        <div>
          <div className="section-heading">
            <h2 id="contact-title">{t('contact.headingStart')}<br />{t('contact.headingEnd')}<span className="section-period">.</span></h2>
            <p>{t('contact.description')}</p>
          </div>
          <ul className="contact-links">
            <li><a href={`mailto:${profile.email}`}><Mail size={19} aria-hidden="true" /> {profile.email}</a></li>
            <li><a href={`tel:${profile.phone}`}><Phone size={19} aria-hidden="true" /> {profile.phoneLabel}</a></li>
          </ul>
          <div className="social-links">
            <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} aria-label={t('contact.form')}>
          <div className="form-row">
            <label htmlFor="contact-name">{t('contact.name')}
              <input id="contact-name" name="name" autoComplete="name" required />
            </label>
            <label htmlFor="contact-email">{t('contact.email')}
              <input id="contact-email" name="email" type="email" autoComplete="email" required />
            </label>
          </div>
          <label htmlFor="contact-subject">{t('contact.subject')}
            <input id="contact-subject" name="subject" required />
          </label>
          <label htmlFor="contact-message">{t('contact.message')}
            <textarea id="contact-message" name="message" rows={4} maxLength={600} required />
          </label>
          <button className="button button-primary" type="submit">
            {t('contact.openMail')} <ArrowUpRight size={18} aria-hidden="true" />
          </button>
          <p className="form-note" role="status">
            {t(prepared ? 'contact.draftReady' : 'contact.draftInfo')}
          </p>
        </form>
      </div>
    </section>
  );
}
