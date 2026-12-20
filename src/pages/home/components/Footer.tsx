import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>© {new Date().getFullYear()} Papa Sidy Fall</p>
        <a className="text-link" href="#hero">Retour en haut <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
