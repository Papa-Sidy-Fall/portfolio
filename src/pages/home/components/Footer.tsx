import { ArrowUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>© {new Date().getFullYear()} Papa Sidy Fall</p>
        <a className="text-link" href="#hero">{t('footer.backToTop')} <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
