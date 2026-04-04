type quebec_sd_backstage_checkbox_radio_switch_props = {
  title?: string;
};

export function ExampleTemplate({
  title = "Checkbox Radio Switch Backstage Quebec",
}: quebec_sd_backstage_checkbox_radio_switch_props) {
  return (
    <main aria-labelledby="page-title">
      <article>
        <header>
          <p>wrapper</p>
          <h1 id="page-title">{title}</h1>
          <p>Adapter cases a cocher, boutons radio et commutateurs avec comportement accessible.</p>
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
