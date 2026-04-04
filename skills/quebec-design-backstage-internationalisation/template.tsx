type quebec_sd_backstage_internationalisation_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Internationalisation Backstage Quebec",
}: quebec_sd_backstage_internationalisation_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>patron d usage</p>
          <h1 id="page-title">{title}</h1>
          <p>Encadrer la langue, les traductions et les wrappers i18n Backstage pour le contexte Quebec.</p>
        </header>

        <section aria-labelledby="compatibility-title">
          <h2 id="compatibility-title">Compatibilite Backstage</h2>
          <p>Statut principal : safe for plugins et reserved for owned pages selon le cas.</p>
          <p>Ce gabarit illustre une surcouche Quebec compatible avec le squelette Backstage.</p>
        </section>
      </article>
    </main>
  );
}
