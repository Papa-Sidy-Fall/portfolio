import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Hero, { Header } from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PortfolioChat from './chat/PortfolioChat';

export default function HomePage() {
  const { t } = useTranslation();
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!main.current || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-entered', '');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });

    main.current.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#contenu">{t('nav.skip')}</a>
      <Header />
      <main id="contenu" ref={main} tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <PortfolioChat />
    </>
  );
}
