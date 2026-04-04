type quebec_sd_backstage_alert_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Alerte Backstage Quebec",
}: quebec_sd_backstage_alert_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>wrapper</p>
          <h1 id="page-title">{title}</h1>
          <p>Normaliser les alertes contextuelles et systeme avec style Quebec et severites claires.</p>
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
