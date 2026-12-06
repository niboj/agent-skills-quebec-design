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
    '<div class="demo-footer__logo"><img src="/images/QUEBEC_couleur.svg" alt="Québec" width="140" height="28"></div>',
    '<div class="demo-footer__copy">© Gouvernement du Québec, 2026</div>'
  ].join('');
  container.parentNode.insertBefore(footer, container.nextSibling);
  var toTop = document.createElement('button');
  toTop.className = 'demo-to-top';
  toTop.setAttribute('aria-label', 'Retour en haut');
  toTop.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.body.appendChild(toTop);
})();
