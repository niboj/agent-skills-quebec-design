type quebec_sd_backstage_owned_page_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Owned Page Backstage Quebec",
}: quebec_sd_backstage_owned_page_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>patron d usage</p>
          <h1 id="page-title">{title}</h1>
          <p>Documenter le mode B pour pages internes et plugins maitrises.</p>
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
