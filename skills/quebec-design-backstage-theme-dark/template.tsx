type quebec_sd_backstage_theme_dark_Props = {
  title?: string;
  summary?: string;
};

export function SkillTemplate({
  title = "Theme sombre Backstage Quebec",
  summary = "Adapter ce gabarit pour la variante sombre Quebec compatible avec Backstage en respectant le mode safe for plugins."
}: quebec_sd_backstage_theme_dark_Props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>theme</p>
          <h1 id="page-title">{title}</h1>
          <p>{summary}</p>
        </header>

        <section aria-labelledby="compat-title">
          <h2 id="compat-title">Compatibilite Backstage</h2>
          <p>Mode principal : safe for plugins.</p>
        </section>

        <section aria-labelledby="structure-title">
          <h2 id="structure-title">Structure attendue</h2>
          <p>Montrer les zones que le skill peut modifier sans casser les plugins.</p>
        </section>

        <section aria-labelledby="a11y-title">
          <h2 id="a11y-title">Accessibilite</h2>
          <p>Verifier semantique, focus visible, clavier, contraste et traduction des libelles.</p>
        </section>
      </article>
    </main>
  );
}
