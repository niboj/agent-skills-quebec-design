type quebec_sd_backstage_table_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Tableau Backstage Quebec",
}: quebec_sd_backstage_table_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>wrapper</p>
          <h1 id="page-title">{title}</h1>
          <p>Normaliser les tableaux Backstage selon les contraintes Quebec de lisibilite et de focus.</p>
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
