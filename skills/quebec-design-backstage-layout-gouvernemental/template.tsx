type quebec_sd_backstage_layout_gouvernemental_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Layout gouvernemental Backstage Quebec",
}: quebec_sd_backstage_layout_gouvernemental_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>layout</p>
          <h1 id="page-title">{title}</h1>
          <p>Maintenir le skill legacy de layout gouvernemental Backstage comme alias documente vers le layout Quebec maitrise.</p>
        </header>

        <section aria-labelledby="compatibility-title">
          <h2 id="compatibility-title">Compatibilite Backstage</h2>
          <p>Statut principal : reserved for owned pages.</p>
          <p>Ce gabarit illustre une surcouche Quebec compatible avec le squelette Backstage.</p>
        </section>
      </article>
    </main>
  );
}
