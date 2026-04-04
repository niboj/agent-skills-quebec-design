type quebec_sd_backstage_page_container_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Page Container Backstage Quebec",
}: quebec_sd_backstage_page_container_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>conteneur</p>
          <h1 id="page-title">{title}</h1>
          <p>Fournir un conteneur de page compatible pour plugins tiers et pages internes.</p>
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
