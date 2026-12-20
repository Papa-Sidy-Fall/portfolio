import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();

  return (
    <section id="apropos" className="section about-section" aria-labelledby="about-title">
      <div className="shell about-grid" data-reveal>
        <div className="section-heading">
          <h2 id="about-title">{t('nav.about')}<span className="section-period">.</span></h2>
          <p>{t('about.background')}</p>
          <p>{t('about.experience')}</p>
        </div>
        <div className="about-panel">
          <h3>{t('about.education')}</h3>
          <dl className="education">
            <div>
              <dt>{t('about.masters')}</dt>
              <dd>Université numérique Cheikh Hamidou Kane · 2025–2026</dd>
            </div>
            <div>
              <dt>{t('about.training')}</dt>
              <dd>Orange Digital Center · Sonatel Academy</dd>
            </div>
            <div>
              <dt>{t('about.bachelors')}</dt>
              <dd>Université numérique Cheikh Hamidou Kane</dd>
            </div>
          </dl>
          <h3>{t('about.languages')}</h3>
          <p>{t('about.languageLevels')}</p>
        </div>
      </div>
    </section>
  );
}
