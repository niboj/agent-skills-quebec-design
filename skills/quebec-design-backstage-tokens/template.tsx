type quebec_sd_backstage_tokens_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Tokens Backstage Quebec",
}: quebec_sd_backstage_tokens_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>tokens</p>
          <h1 id="page-title">{title}</h1>
          <p>Definir les tokens semantiques et les variables CSS Quebec reutilisables dans Backstage.</p>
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
