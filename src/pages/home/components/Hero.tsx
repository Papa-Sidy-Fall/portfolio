import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Download, Globe, MapPin, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import profileImage from '../../../assets-papa-sidy-fall.webp';
import frenchCv from '../../../../cv/CV_Papa_Sidy_Fall_Developpeur_Web.pdf?url';
import englishCv from '../../../../cv/en/CV_Papa_Sidy_Fall_Web_Developer.pdf?url';
import { resetTilt, updateTilt } from './tilt';

const cvUrls = { fr: frenchCv, en: englishCv };

const navItems = [
  { id: 'projets', label: 'nav.projects' },
  { id: 'apropos', label: 'nav.about' },
  { id: 'competences', label: 'nav.skills' },
  { id: 'contact', label: 'nav.contact' },
] as const;

export function Header() {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage === 'en' ? 'en' : 'fr';
  const nextLanguage = language === 'en' ? 'fr' : 'en';
  const languageCode = nextLanguage.toUpperCase();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    if (menuOpen) navigation.current?.querySelector('a')?.focus();
  }, [menuOpen]);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="shell header-inner">
        <a className="brand" href="#hero" onClick={() => setMenuOpen(false)} aria-label={t('nav.home')}>
          <span className="brand-mark" aria-hidden="true">PS<span>.</span></span>
          <span>Papa Sidy Fall</span>
        </a>
        <div className="header-actions">
          <nav
            id="site-navigation"
            className="site-nav"
            ref={navigation}
            data-open={menuOpen}
            aria-label={t('nav.label')}
          >
            {navItems.map(({ id, label }) => (
              <a href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}>{t(label)}</a>
            ))}
            <a href={cvUrls[language]} className="button button-small button-outline" download
              hrefLang={language} aria-label={t('nav.download')}>
              CV <Download size={15} aria-hidden="true" />
            </a>
          </nav>
          <button
            className="button button-small button-outline language-toggle"
            type="button"
            aria-label={`${languageCode} — ${t('nav.changeLanguage')}`}
            onClick={() => void i18n.changeLanguage(nextLanguage)}
          >
            <Globe size={16} aria-hidden="true" />
            <span lang={nextLanguage}>{languageCode}</span>
          </button>
          <button
            className="menu-toggle"
            type="button"
            ref={menuButton}
            aria-controls="site-navigation"
            aria-expanded={menuOpen}
            aria-label={t(menuOpen ? 'nav.closeMenu' : 'nav.openMenu')}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default function Hero() {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage === 'en' ? 'en' : 'fr';

  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-content">
          <p className="eyebrow"><span className="signal-dot" aria-hidden="true" /> {t('hero.role')}</p>
          <h1 id="hero-title">Papa Sidy<br /><span>Fall<span className="hero-period">.</span></span></h1>
          <p className="hero-description">{t('hero.description')}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projets">{t('hero.projects')} <ArrowDown size={19} aria-hidden="true" /></a>
            <a className="button button-outline" href={cvUrls[language]} hrefLang={language} download>
              <Download size={18} aria-hidden="true" /> {t('nav.download')}
            </a>
          </div>
        </div>

        <div className="portrait-stage" onPointerMove={updateTilt} onPointerLeave={resetTilt}>
          <div className="portrait-grid" aria-hidden="true" />
          <div className="portrait-orbit portrait-orbit-one" aria-hidden="true" />
          <div className="portrait-orbit portrait-orbit-two" aria-hidden="true" />
          <div className="portrait-orbit portrait-orbit-three" aria-hidden="true" />
          <div className="portrait-plane">
            <figure className="portrait-frame">
              <img src={profileImage} alt={t('hero.portrait')} width="760" height="1140" fetchPriority="high" />
            </figure>
            <span className="portrait-location"><MapPin size={16} aria-hidden="true" /> {t('hero.location')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
