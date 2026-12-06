/* Pied de page conforme (design.quebec.ca) */
(function () {
  if (document.querySelector('.demo-footer')) return;
  var main = document.querySelector('.md-main');
  if (!main) return;
  var container = main.parentNode;
  var footer = document.createElement('footer');
  footer.className = 'demo-footer';
  footer.innerHTML = [
    '<div class="demo-footer__band">',
    '  <div class="demo-footer__brand">Système de design gouvernemental</div>',
    '  <nav class="demo-footer__nav" aria-label="Sections du site">',
    '    <a href="/a-propos">À propos</a><a href="/contenu">Contenu</a><a href="/design">Design</a><a href="/ressources">Ressources</a>',
    '  </nav>',
    '</div>',
    '<div class="demo-footer__links">',
    '  <a href="/accessibilite">Accessibilité</a>',
    '  <a href="/politique-confidentialite">Politique de confidentialité</a>',
    '</div>',
    '<a href="#top" class="demo-footer__top">Retour en haut</a>'
  ].join('');
  container.parentNode.insertBefore(footer, container.nextSibling);
})();
