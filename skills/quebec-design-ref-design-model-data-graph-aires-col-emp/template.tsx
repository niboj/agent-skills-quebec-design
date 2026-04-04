type SkillTemplateProps = {
  description?: string;
  title?: string;
};

export function SkillTemplate({
  description = "Adapter ce gabarit pour illustrer le sujet, ses variantes et ses exigences.",
  title = "Graphique à aires empilées ou à colonnes empilées"
}: SkillTemplateProps) {
  return (
    <main>
      <article aria-labelledby="page-title">
        <header>
          <p>Design</p>
          <h1 id="page-title">{title}</h1>
          <p>{description}</p>
        </header>

        <section aria-labelledby="structure-title">
          <h2 id="structure-title">Structure attendue</h2>
          <p>Documenter l'intention, la composition et les cas limites.</p>
        </section>

        <section aria-labelledby="states-title">
          <h2 id="states-title">Variantes et etats</h2>
          <ul>
            <li>version minimale ;</li>
            <li>version avancee ;</li>
            <li>etat actif, erreur ou indisponible si pertinent.</li>
          </ul>
        </section>

        <section aria-labelledby="a11y-title">
          <h2 id="a11y-title">Accessibilite</h2>
          <p>Verifier la semantique, le focus visible et la navigation clavier.</p>
        </section>
      </article>
    </main>
  );
}
