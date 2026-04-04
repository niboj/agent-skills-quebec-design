type quebec_sd_backstage_wrappers_composants_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Wrappers composants Backstage Quebec",
}: quebec_sd_backstage_wrappers_composants_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>patron d usage</p>
          <h1 id="page-title">{title}</h1>
          <p>Documenter la bibliotheque de wrappers Quebec pour Backstage et leur niveau de risque.</p>
        </header>

        <section aria-labelledby="compatibility-title">
          <h2 id="compatibility-title">Compatibilite Backstage</h2>
          <p>Statut principal : safe for plugins et reserved for owned pages selon le wrapper.</p>
          <p>Ce gabarit illustre une surcouche Quebec compatible avec le squelette Backstage.</p>
        </section>
      </article>
    </main>
  );
}
