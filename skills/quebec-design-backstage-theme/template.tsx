type quebec_sd_backstage_theme_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Theme Backstage Quebec",
}: quebec_sd_backstage_theme_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>theme</p>
          <h1 id="page-title">{title}</h1>
          <p>Definir le theme global Quebec pour Backstage sans remplacer le shell applicatif.</p>
        </header>

        <section aria-labelledby="compatibility-title">
          <h2 id="compatibility-title">Compatibilite Backstage</h2>
          <p>Statut principal : safe for plugins.</p>
          <p>Ce gabarit illustre une surcouche Quebec compatible avec le squelette Backstage.</p>
        </section>
      </article>
    </main>
  );
}
