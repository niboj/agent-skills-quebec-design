type quebec_sd_backstage_plugin_compatibilite_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Compatibilite plugin Backstage Quebec",
}: quebec_sd_backstage_plugin_compatibilite_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>patron d usage</p>
          <h1 id="page-title">{title}</h1>
          <p>Documenter les garde fous qui preservent la compatibilite des plugins Backstage.</p>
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
