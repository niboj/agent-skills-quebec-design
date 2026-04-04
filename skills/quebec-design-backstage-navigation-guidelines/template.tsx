type quebec_sd_backstage_navigation_guidelines_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Navigation Guidelines Backstage Quebec",
}: quebec_sd_backstage_navigation_guidelines_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>patron d usage</p>
          <h1 id="page-title">{title}</h1>
          <p>Definir les regles de navigation Backstage Quebec sans remplacer le shell global.</p>
        </header>

        <section aria-labelledby="compatibility-title">
          <h2 id="compatibility-title">Compatibilite Backstage</h2>
          <p>Statut principal : safe for plugins avec garde-fous.</p>
          <p>Ce gabarit illustre une surcouche Quebec compatible avec le squelette Backstage.</p>
        </section>
      </article>
    </main>
  );
}
