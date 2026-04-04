type quebec_sd_backstage_breadcrumb_header_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Breadcrumb Header Backstage Quebec",
}: quebec_sd_backstage_breadcrumb_header_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>wrapper</p>
          <h1 id="page-title">{title}</h1>
          <p>Encadrer un en tete leger avec fil d Ariane compatible avec les pages Backstage.</p>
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
