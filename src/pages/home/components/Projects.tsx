import { ArrowUpRight, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { featuredProjects, otherProjects, profile } from '../data';
import { resetTilt, updateTilt } from './tilt';

export default function Projects() {
  const { t } = useTranslation();

  return (
    <section id="projets" className="section work-section" aria-labelledby="projects-title">
      <div className="shell">
        <div className="section-heading work-heading" data-reveal>
          <h2 id="projects-title">{t('work.heading')}<span className="section-period">.</span></h2>
          <p>{t('work.introduction')}</p>
        </div>
        <div className="work-grid">
          {featuredProjects.map(({ slug, technologies, link }) => {
            const title = t(`featured.${slug}.title`);
            return (
              <article className={`project-card project-${slug}`} key={slug} data-reveal>
                <div className="project-media" onPointerMove={updateTilt} onPointerLeave={resetTilt}>
                  <img
                    src={`${import.meta.env.BASE_URL}projects/${slug}.webp`}
                    alt={t(`featured.${slug}.imageAlt`)}
                    width="960"
                    height="590"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="project-content">
                  <p className="eyebrow project-category">{t(`featured.${slug}.category`)}</p>
                  <h3>{title}</h3>
                  <p className="project-description">{t(`featured.${slug}.description`)}</p>
                  <ul className="chips" aria-label={t('work.technologies', { title })}>
                    {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  <a className="text-link project-link" href={link} target="_blank" rel="noopener noreferrer"
                    aria-label={t('work.visitLabel', { title })}>
                    {t('work.visit')} <ArrowUpRight size={18} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <details className="other-projects">
          <summary>
            <span>{t('work.other')}</span>
            <Plus className="projects-toggle-icon" size={22} aria-hidden="true" />
          </summary>
          <ul className="other-grid">
            {otherProjects.map(({ key, repository }) => {
              const title = t(`otherProjects.${key}.title`);
              return (
                <li key={key}>
                  <a href={`${profile.github}/${repository}`} target="_blank" rel="noopener noreferrer"
                    aria-label={t('work.githubLabel', { title })}>
                    <span>
                      <strong>{title}</strong>
                      <span className="other-description">{t(`otherProjects.${key}.description`)}</span>
                    </span>
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </details>
      </div>
    </section>
  );
}
