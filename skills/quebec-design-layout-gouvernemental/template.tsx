type quebec_sd_layout_gouvernemental_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Layout gouvernemental Quebec",
}: quebec_sd_layout_gouvernemental_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>layout</p>
          <h1 id="page-title">{title}</h1>
          <p>Definir un layout Quebec complet reserve aux routes internes et pages maitrisees.</p>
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
