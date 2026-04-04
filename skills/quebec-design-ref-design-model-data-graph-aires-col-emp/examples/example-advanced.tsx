type ExampleAdvancedProps = {
  state?: "default" | "active" | "warning";
};

export function ExampleAdvanced({ state = "default" }: ExampleAdvancedProps) {
  return (
    <main>
      <article aria-labelledby="example-title" data-state={state}>
        <h1 id="example-title">Graphique à aires empilées ou à colonnes empilées</h1>
        <p>Exemple avance avec variantes, cas limites et contenu contextualise.</p>

        <section aria-labelledby="usage-title">
          <h2 id="usage-title">Usage</h2>
          <p>Adapter les props, les libelles et la structure selon le contexte reel.</p>
        </section>
      </article>
    </main>
  );
}
