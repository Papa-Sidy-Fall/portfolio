import { ArrowUpRight, Plus } from 'lucide-react';
import { featuredProjects, otherProjects, profile } from '../data';
import { resetTilt, updateTilt } from './tilt';

export default function Projects() {
  return (
    <section id="projets" className="section work-section" aria-labelledby="projects-title">
      <div className="shell">
        <div className="section-heading work-heading" data-reveal>
          <h2 id="projects-title">Projets sélectionnés<span className="section-period">.</span></h2>
          <p>Communauté sportive, e-commerce, logistique et santé.</p>
        </div>
        <div className="work-grid">
          {featuredProjects.map((project) => (
            <article className={`project-card project-${project.slug}`} key={project.slug} data-reveal>
              <div className="project-media" onPointerMove={updateTilt} onPointerLeave={resetTilt}>
                <img
                  src={`${import.meta.env.BASE_URL}projects/${project.slug}.webp`}
                  alt={project.imageAlt}
                  width="960"
                  height="590"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="project-content">
                <p className="eyebrow project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="chips" aria-label={`Technologies de ${project.title}`}>
                  {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                <a className="text-link project-link" href={project.link} target="_blank" rel="noopener noreferrer"
                  aria-label={`Voir le site de ${project.title} (nouvel onglet)`}>
                  Voir le site <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <details className="other-projects">
          <summary>
            <span>Autres réalisations</span>
            <Plus className="projects-toggle-icon" size={22} aria-hidden="true" />
          </summary>
          <ul className="other-grid">
            {otherProjects.map((project) => (
              <li key={project.repository}>
                <a href={`${profile.github}/${project.repository}`} target="_blank" rel="noopener noreferrer"
                  aria-label={`${project.title} sur GitHub (nouvel onglet)`}>
                  <span>
                    <strong>{project.title}</strong>
                    <span className="other-description">{project.description}</span>
                  </span>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
