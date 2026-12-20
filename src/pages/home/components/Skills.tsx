import { Braces, Layers3, Smartphone, Terminal } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Skills() {
  const { t } = useTranslation();
  const skillGroups = [
    { title: 'skills.web', icon: Layers3, tools: ['React', 'Next.js', 'Angular', 'TypeScript', 'Tailwind CSS', 'Motion', 'Figma'] },
    { title: 'skills.data', icon: Braces, tools: ['Node.js', 'NestJS', 'Express', 'PHP', 'Laravel', 'Prisma', 'PostgreSQL', 'MySQL'] },
    { title: 'skills.mobile', icon: Smartphone, tools: ['Flutter', 'Dart', 'PWA', t('skills.rest')] },
    { title: 'skills.delivery', icon: Terminal, tools: ['Git', 'GitHub', 'Docker', 'Kubernetes', t('skills.ci'), 'Azure DevOps Boards'] },
  ] as const;

  return (
    <section id="competences" className="section skills-section" aria-labelledby="skills-title">
      <div className="shell">
        <div className="section-heading" data-reveal>
          <h2 id="skills-title">{t('nav.skills')}<span className="section-period">.</span></h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map(({ title, icon: Icon, tools }) => (
            <article className="skill-card" key={title} data-reveal>
              <Icon size={23} aria-hidden="true" />
              <h3>{t(title)}</h3>
              <ul className="chips">
                {tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
