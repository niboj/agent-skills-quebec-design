type quebec_sd_backstage_link_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Lien Backstage Quebec",
}: quebec_sd_backstage_link_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>wrapper</p>
          <h1 id="page-title">{title}</h1>
          <p>Encadrer un wrapper de lien Quebec pour Backstage avec styles, etats et usages surs.</p>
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
