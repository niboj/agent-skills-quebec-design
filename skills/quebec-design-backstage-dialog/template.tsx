type quebec_sd_backstage_dialog_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Dialogue Backstage Quebec",
}: quebec_sd_backstage_dialog_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>wrapper</p>
          <h1 id="page-title">{title}</h1>
          <p>Encadrer les dialogues modaux Backstage avec focus, etiquettes et actions conformes.</p>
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
