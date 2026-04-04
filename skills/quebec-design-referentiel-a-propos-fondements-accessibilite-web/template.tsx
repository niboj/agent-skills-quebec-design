type SkillTemplateProps = {
  title?: string;
};

export function SkillTemplate({ title = "Standard et bonnes pratiques en accessibilité Web" }: SkillTemplateProps) {
  return (
    <main>
      <article aria-labelledby="page-title">
        <header>
          <p>{title}</p>
          <h1 id="page-title">{title}</h1>
          <p>Adapter cette structure au sujet du referentiel et a ses contraintes locales.</p>
        </header>

        <section id="intention">
          <h2>Intention</h2>
          <p>Documenter la portee et les decisions principales.</p>
        </section>

        <section id="structure">
          <h2>Structure attendue</h2>
          <p>Presenter les regles, exemples et ecarts reutilisables.</p>
        </section>

        <section id="vigilance">
          <h2>Points de vigilance</h2>
          <p>Verifier la clarte, la semantique et l accessibilite des exemples.</p>
        </section>
      </article>
    </main>
  );
}
