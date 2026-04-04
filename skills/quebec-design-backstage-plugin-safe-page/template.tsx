type quebec_sd_backstage_plugin_safe_page_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Plugin Safe Page Backstage Quebec",
}: quebec_sd_backstage_plugin_safe_page_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>patron d usage</p>
          <h1 id="page-title">{title}</h1>
          <p>Documenter le mode A pour pages de plugins tiers ou peu maitrisees.</p>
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
