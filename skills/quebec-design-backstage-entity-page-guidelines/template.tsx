type quebec_sd_backstage_entity_page_guidelines_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Entity Page Guidelines Backstage Quebec",
}: quebec_sd_backstage_entity_page_guidelines_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>patron d usage</p>
          <h1 id="page-title">{title}</h1>
          <p>Encadrer les adaptations Quebec des entity pages Backstage sans casser les extensions.</p>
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
