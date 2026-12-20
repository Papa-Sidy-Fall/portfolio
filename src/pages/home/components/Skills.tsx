import { Braces, Layers3, Smartphone, Terminal } from 'lucide-react';

const skillGroups = [
  { title: 'Interfaces web', icon: Layers3, tools: ['React', 'Next.js', 'Angular', 'TypeScript', 'Tailwind CSS', 'Motion', 'Figma'] },
  { title: 'API et données', icon: Braces, tools: ['Node.js', 'NestJS', 'Express', 'PHP', 'Laravel', 'Prisma', 'PostgreSQL', 'MySQL'] },
  { title: 'Mobile', icon: Smartphone, tools: ['Flutter', 'Dart', 'PWA', 'Intégration d’API REST'] },
  { title: 'Livraison', icon: Terminal, tools: ['Git', 'GitHub', 'Docker', 'Kubernetes', 'Intégration continue', 'Azure DevOps Boards'] },
];

export default function Skills() {
  return (
    <section id="competences" className="section skills-section" aria-labelledby="skills-title">
      <div className="shell">
        <div className="section-heading" data-reveal>
          <h2 id="skills-title">Compétences<span className="section-period">.</span></h2>
        </div>
        <div className="skills-grid">
          {skillGroups.map(({ title, icon: Icon, tools }) => (
            <article className="skill-card" key={title} data-reveal>
              <Icon size={23} aria-hidden="true" />
              <h3>{title}</h3>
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
