import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <main className="shell not-found">
      <h1>{t('notFound.title')}</h1>
      <Link className="text-link" to="/">{t('notFound.back')}</Link>
    </main>
  );
}
