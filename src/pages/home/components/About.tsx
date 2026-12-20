export default function About() {
  return (
    <section id="apropos" className="section about-section" aria-labelledby="about-title">
      <div className="shell about-grid" data-reveal>
        <div className="section-heading">
          <h2 id="about-title">À propos<span className="section-period">.</span></h2>
          <p>
            Développeur basé à Dakar, je travaille sur des applications métier et des sites destinés au public.
            Je m’intéresse autant au parcours de l’utilisateur qu’à la structure de l’API et des données.
          </p>
          <p>
            Mes projets m’ont amené à travailler sur la gestion de communautés, la vente en ligne et la logistique,
            de la conception de l’interface à la mise en ligne.
          </p>
        </div>
        <div className="about-panel">
          <h3>Formation</h3>
          <dl className="education">
            <div>
              <dt>Master 2 Full-Stack</dt>
              <dd>Université numérique Cheikh Hamidou Kane · 2025–2026</dd>
            </div>
            <div>
              <dt>Développement web et mobile</dt>
              <dd>Orange Digital Center · Sonatel Academy</dd>
            </div>
            <div>
              <dt>Licence Informatique</dt>
              <dd>Université numérique Cheikh Hamidou Kane</dd>
            </div>
          </dl>
          <h3>Langues</h3>
          <p>Français courant · Anglais intermédiaire · Wolof langue maternelle</p>
        </div>
      </div>
    </section>
  );
}
