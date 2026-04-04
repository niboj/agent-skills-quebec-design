type quebec_sd_layout_page_tableau_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Layout page tableau Quebec",
}: quebec_sd_layout_page_tableau_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>layout</p>
          <h1 id="page-title">{title}</h1>
          <p>Structurer une page Quebec centree sur un tableau ou une grille de donnees.</p>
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
