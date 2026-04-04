type SkillTemplateProps = {
  sections?: Array<{ href: string; label: string }>;
  title?: string;
};

export function SkillTemplate({
  sections = [
    { href: "#intention", label: "Intention" },
    { href: "#structure", label: "Structure attendue" },
    { href: "#points-vigilance", label: "Points de vigilance" }
  ],
  title = "Menu de navigation principale"
}: SkillTemplateProps) {
  return (
    <main>
      <article aria-labelledby="page-title">
        <header>
          <p>Design</p>
          <h1 id="page-title">{title}</h1>
          <p>Adapter cette structure pour documenter le regroupement et ses sous-elements.</p>
        </header>

        <nav aria-labelledby="sections-title">
          <h2 id="sections-title">Sommaire</h2>
          <ul>
            {sections.map((section) => (
              <li key={section.href}>
                <a href={section.href}>{section.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="intention">
          <h2>Intention</h2>
          <p>Precis decrire la portee, les sous-pages et les decisions de conception.</p>
        </section>

        <section id="structure">
          <h2>Structure attendue</h2>
          <p>Presenter les liens, la hierarchie et les contraintes reutilisables.</p>
        </section>

        <section id="points-vigilance">
          <h2>Points de vigilance</h2>
          <p>Documenter les ecarts, anti-patterns et regles d'accessibilite.</p>
        </section>
      </article>
    </main>
  );
}
