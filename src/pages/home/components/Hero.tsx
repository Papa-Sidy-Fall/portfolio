import { useRef, useState } from 'react';
import { ArrowDown, Download, MapPin, Menu, X } from 'lucide-react';
import profileImage from '../../../assets-papa-sidy-fall.webp';
import cvUrl from '../../../../cv/CV_Papa_Sidy_Fall_Developpeur_Web.pdf?url';
import { resetTilt, updateTilt } from './tilt';

const navItems = [
  { id: 'projets', label: 'Projets' },
  { id: 'apropos', label: 'À propos' },
  { id: 'competences', label: 'Compétences' },
  { id: 'contact', label: 'Contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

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
        <a className="brand" href="#hero" onClick={() => setMenuOpen(false)} aria-label="Papa Sidy Fall, accueil">
          <span className="brand-mark" aria-hidden="true">PS<span>.</span></span>
          <span>Papa Sidy Fall</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          ref={menuButton}
          aria-controls="site-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="site-navigation" className="site-nav" data-open={menuOpen} aria-label="Navigation principale">
          {navItems.map(({ id, label }) => (
            <a href={`#${id}`} key={id} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a href={cvUrl} className="button button-small button-outline" download>
            CV <Download size={15} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="shell hero-grid">
        <div className="hero-content">
          <p className="eyebrow"><span className="signal-dot" aria-hidden="true" /> Développeur full-stack web & mobile</p>
          <h1 id="hero-title">Papa Sidy<br /><span>Fall<span className="hero-period">.</span></span></h1>
          <p className="hero-description">
            Je conçois et développe des applications web et mobiles, de l’interface à l’API.
            Mes projets vont de l’e-commerce aux plateformes communautaires et aux sites B2B.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projets">Voir mes projets <ArrowDown size={19} aria-hidden="true" /></a>
            <a className="button button-outline" href={cvUrl} download><Download size={18} aria-hidden="true" /> Télécharger le CV</a>
          </div>
        </div>

        <div className="portrait-stage" onPointerMove={updateTilt} onPointerLeave={resetTilt}>
          <div className="portrait-grid" aria-hidden="true" />
          <div className="portrait-orbit portrait-orbit-one" aria-hidden="true" />
          <div className="portrait-orbit portrait-orbit-two" aria-hidden="true" />
          <div className="portrait-orbit portrait-orbit-three" aria-hidden="true" />
          <div className="portrait-plane">
            <figure className="portrait-frame">
              <img src={profileImage} alt="Portrait de Papa Sidy Fall" width="760" height="1140" fetchPriority="high" />
            </figure>
            <span className="portrait-location"><MapPin size={16} aria-hidden="true" /> Dakar, Sénégal</span>
          </div>
        </div>
      </div>
    </section>
  );
}
