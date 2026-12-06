/* Changement de langue — sélecteur global dans le bandeau PIV */
(function () {
    var LANGUAGES = [
    { label: 'Français', href: null, selected: true },
    { label: 'English', href: null, selected: false },
  ];

  function buildSwitcher() {
    var header = document.querySelector('.md-header');
    if (!header || header.querySelector('.demo-lang-switch')) return;
    var wrap = document.createElement('div');
    wrap.className = 'demo-lang-switch';

    var btn = document.createElement('button');
    btn.className = 'demo-lang-switch__btn';
    btn.type = 'button';
    btn.setAttribute('aria-haspopup', 'true');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Changement de langue');
    btn.innerHTML =
      '<svg class="demo-lang-switch__icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="12" cy="12" r="10"></circle>' +
      '<path d="M2 12h20"></path>' +
      '<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>' +
      '</svg>';

    var menu = document.createElement('div');
    menu.className = 'demo-lang-switch__menu';
    menu.setAttribute('role', 'menu');
    menu.setAttribute('aria-label', 'Changement de langue');
    menu.innerHTML = LANGUAGES.map(function (l) {
      if (l.selected) {
        return '<span class="demo-lang-switch__item demo-lang-switch__item--selected" role="menuitemradio" aria-checked="true">' + l.label + '</span>';
      }
      return '<span class="demo-lang-switch__item demo-lang-switch__item--unavailable" role="menuitem" aria-disabled="true" title="Non disponible">' + l.label + '</span>';
    }).join('');

    wrap.appendChild(btn);
    wrap.appendChild(menu);
    var nousJoindre = header.querySelector('.demo-nous-joindre');
    if (nousJoindre) nousJoindre.parentNode.appendChild(wrap);
    else header.querySelector('.md-header__inner').appendChild(wrap);

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      menu.classList.toggle('is-open', !open);
    });
    document.addEventListener('click', function () {
      btn.setAttribute('aria-expanded', 'false');
      menu.classList.remove('is-open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { btn.setAttribute('aria-expanded', 'false'); menu.classList.remove('is-open'); btn.focus(); }
    });
  }

  function removeContextual() {
    var old = document.querySelector('.demo-lang');
    if (old) old.remove();
    var headerLang = document.querySelector('.demo-header-lang');
    if (headerLang) headerLang.remove();
  }

  function init() { removeContextual(); buildSwitcher(); }
  init();
  document.addEventListener('astro:page-load', init);
})();
