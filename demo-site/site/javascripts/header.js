/* En-tête conforme au bandeau PIV (design.quebec.ca) */
(function () {
  var links = [
    { label: 'À propos', href: '/a-propos' },
    { label: 'Contenu', href: '/contenu' },
    { label: 'Design', href: '/design' },
    { label: 'Ressources', href: '/ressources' },
  ];

  function currentPath() {
    return location.pathname.replace(/\/$/, '') || '/';
  }
  function isActive(href) {
    var cur = currentPath();
    var norm = href.replace(/\/$/, '') || '/';
    return cur === norm || cur.indexOf(norm + '/') === 0;
  }

  function injectLogo() {
    var logo = document.querySelector('.md-logo');
    if (logo && !logo.querySelector('img.demo-logo-img')) {
      logo.innerHTML = '<a href="https://www.quebec.ca" target="_blank" rel="noopener noreferrer" class="demo-logo-sig" aria-label="Québec — Accueil du gouvernement du Québec"><img src="/images/QUEBEC_blanc.svg" alt="" class="demo-logo-img" width="140" height="28"></a><a href="/" class="demo-logo-title">Système de design gouvernemental</a>';
      logo.setAttribute('aria-label', 'Système de design gouvernemental');
    }
  }

  function injectNousJoindre() {
    var header = document.querySelector('.md-header');
    if (!header || header.querySelector('.demo-nous-joindre')) return;
    var btn = document.createElement('a');
    btn.className = 'demo-nous-joindre';
    btn.href = '/nous-joindre';
    btn.textContent = 'Nous joindre';
    header.querySelector('.md-header__inner').appendChild(btn);
  }

  function injectNav() {
    if (document.querySelector('.demo-mainnav')) return;
    var header = document.querySelector('.md-header');
    if (!header) return;
    var nav = document.createElement('nav');
    nav.className = 'demo-mainnav';
    nav.setAttribute('aria-label', 'Navigation principale');
    nav.innerHTML = links.map(function (l) {
      var active = isActive(l.href);
      return '<a href="' + l.href + '"' + (active ? ' class="demo-mainnav__link--active" aria-current="page"' : '') + '>' + l.label + '</a>';
    }).join('');
    header.parentNode.insertBefore(nav, header.nextSibling);
  }

  function applyActive() {
    var nav = document.querySelector('.demo-mainnav');
    if (!nav) return;
    nav.querySelectorAll('a').forEach(function (a) {
      var active = isActive(a.getAttribute('href'));
      a.classList.toggle('demo-mainnav__link--active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function injectCrumb() {
    if (document.querySelector('.demo-breadcrumb')) return;
    var header = document.querySelector('.md-header');
    if (!header) return;
    var nav = document.querySelector('.demo-mainnav');
    var crumb = document.createElement('nav');
    crumb.className = 'demo-breadcrumb';
    crumb.setAttribute('aria-label', 'Fil d\u2019Ariane');
    var path = currentPath().replace(/^\//, '');
    var parts = path.split('/').filter(Boolean);
    var labels = {
      'a-propos': 'À propos', 'contenu': 'Contenu', 'design': 'Design', 'ressources': 'Ressources',
      'bases': 'Bases', 'composants': 'Composants', 'modeles': 'Modèles',
      'demo': 'Démonstration', 'nous-joindre': 'Nous joindre',
      'bases': 'Bases'
    };
    var pretty = function (slug, isLast) {
      if (labels[slug]) return labels[slug];
      return slug.split('-').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' ');
    };
    var items = [];
    items.push('<a href="/">Accueil</a>');
    for (var i = 0; i < parts.length; i++) {
      var isLast = i === parts.length - 1;
      var href = '/' + parts.slice(0, i + 1).join('/');
      var label = pretty(parts[i], isLast);
      if (isLast) items.push('<span aria-current="page">' + label + '</span>');
      else items.push('<a href="' + href + '">' + label + '</a>');
    }
    crumb.innerHTML = items.join('<span class="demo-breadcrumb__sep" aria-hidden="true">›</span>');
    if (nav) nav.parentNode.insertBefore(crumb, nav.nextSibling);
  }

  injectLogo();
  injectNousJoindre();
  injectNav();
  injectCrumb();
  applyActive();

  document.addEventListener('astro:page-load', function () { injectLogo(); injectNousJoindre(); injectNav(); injectCrumb(); applyActive(); });
  window.addEventListener('popstate', applyActive);
  window.addEventListener('hashchange', applyActive);
})();
