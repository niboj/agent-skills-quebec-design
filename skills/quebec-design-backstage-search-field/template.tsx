type quebec_sd_backstage_search_field_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Champ de recherche Backstage Quebec",
}: quebec_sd_backstage_search_field_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>wrapper</p>
          <h1 id="page-title">{title}</h1>
          <p>Fournir un champ de recherche Quebec compatible avec les usages courants de Backstage.</p>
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
