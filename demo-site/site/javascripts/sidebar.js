/* Menu secondaire (sous-menu) des pages Composants — design.quebec.ca */
(function () {
  var GROUPS = [
    { type: 'flat', label: 'Accordéon', href: '/design/composants/accordeon' },
    { type: 'flat', label: 'Afficher/Masquer', href: '/design/composants/afficher-masquer' },
    { type: 'flat', label: 'Alerte générale', href: '/design/composants/alerte-generale' },
    { type: 'flat', label: 'Avis', href: '/design/composants/avis' },
    { type: 'flat', label: 'Bannière de témoins de navigation', href: '/design/composants/banniere-temoins' },
    { type: 'flat', label: 'Barre de recherche', href: '/design/composants/barre-recherche' },
    { type: 'flat', label: 'Boutons', href: '/design/composants/boutons' },
    { type: 'flat', label: 'Changement de langue', href: '/design/composants/changement-langue' },
    { type: 'flat', label: 'Coordonnées', href: '/design/composants/coordonnees' },
    { type: 'flat', label: 'Date de mise à jour', href: '/design/composants/date-mise-a-jour' },
    { type: 'flat', label: 'Dialogue modal', href: '/design/composants/dialogue-modal' },
    { type: 'flat', label: 'Feuille', href: '/design/composants/feuille' },
    {
      type: 'group', label: 'Formulaire', items: [
        { label: 'Bouton de sélection', href: '/design/composants/bouton-selection' },
        { label: 'Bouton radio', href: '/design/composants/bouton-radio' },
        { label: 'Case à cocher', href: '/design/composants/case-a-cocher' },
        { label: 'Champ texte', href: '/design/composants/champ-texte' },
        { label: 'Commutateur', href: '/design/composants/commutateur' },
        { label: 'Curseur', href: '/design/composants/curseur' },
        { label: 'Indicateur de champ obligatoire', href: '/design/composants/indicateur-obligatoire' },
        { label: 'Liste déroulante', href: '/design/composants/liste-deroulante' },
        { label: 'Message d\u2019erreur', href: '/design/composants/message-erreur' },
      ],
    },
    { type: 'flat', label: 'Haut de page', href: '/design/composants/haut-de-page' },
    { type: 'flat', label: 'Infobulle', href: '/design/composants/infobulle' },
    { type: 'flat', label: 'Liste structurée', href: '/design/composants/liste-structuree' },
    {
      type: 'group', label: 'Navigation', items: [
        { label: 'À consulter aussi', href: '/design/composants/a-consulter-aussi' },
        { label: 'Étiquettes', href: '/design/composants/etiquette' },
        { label: 'Fil d\u2019Ariane', href: '/design/composants/fil-d-ariane' },
        { label: 'Les plus consultés', href: '/design/composants/plus-consultes' },
        { label: 'Liens de navigation', href: '/design/composants/liens-navigation' },
        { label: 'Liens séquentiels', href: '/design/composants/liens-sequentiels' },
        { label: 'Liste de liens-blocs', href: '/design/composants/liste-liens-blocs' },
        { label: 'Menu d\u2019ancres', href: '/design/composants/menu-ancres' },
        { label: 'Pagination', href: '/design/composants/pagination' },
        { label: 'Tuiles cliquables', href: '/design/composants/tuiles-cliquables' },
      ],
    },
    { type: 'flat', label: 'Notes', href: '/design/composants/notes' },
    { type: 'flat', label: 'Notification contextuelle', href: '/design/composants/notification-contextuelle' },
    { type: 'flat', label: 'Pastille', href: '/design/composants/pastille' },
    { type: 'flat', label: 'Onglets', href: '/design/composants/onglets' },
    { type: 'flat', label: 'Tableau de données', href: '/design/composants/tableau-donnees' },
  ];

  function currentPath() {
    return location.pathname.replace(/\/$/, '') || '/';
  }
  function isActive(href) {
    var cur = currentPath();
    var norm = href.replace(/\/$/, '') || '/';
    return cur === norm || cur.indexOf(norm + '/') === 0;
  }

  function buildItem(item) {
    var li = document.createElement('li');
    li.className = 'demo-side-item';
    var a = document.createElement('a');
    a.className = 'demo-side-link';
    a.href = item.href;
    a.textContent = item.label;
    if (isActive(item.href)) {
      a.classList.add('demo-side-link--active');
      a.setAttribute('aria-current', 'page');
    }
    li.appendChild(a);
    return li;
  }

  function buildGroup(group) {
    var li = document.createElement('li');
    li.className = 'demo-side-group';
    var btn = document.createElement('button');
    btn.className = 'demo-side-group-btn';
    var hasActive = group.items.some(function (i) { return isActive(i.href); });
    btn.setAttribute('aria-expanded', hasActive ? 'true' : 'false');
    btn.innerHTML = '<span class="demo-side-group-label">' + group.label + '</span><span class="demo-side-chevron" aria-hidden="true"></span>';
    var ul = document.createElement('ul');
    ul.className = 'demo-side-submenu';
    ul.style.display = hasActive ? 'block' : 'none';
    group.items.forEach(function (item) { ul.appendChild(buildItem(item)); });
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      ul.style.display = expanded ? 'none' : 'block';
    });
    li.appendChild(btn);
    li.appendChild(ul);
    return li;
  }

  function inject() {
    if (document.querySelector('.demo-side')) return;
    var path = currentPath();
    if (path.indexOf('/design/composants') !== 0) return;
    var side = document.createElement('aside');
    side.className = 'demo-side';
    side.setAttribute('aria-label', 'Menu secondaire - Composants');
    var title = document.createElement('div');
    title.className = 'demo-side-title';
    title.textContent = 'Composants';
    side.appendChild(title);
    var ul = document.createElement('ul');
    ul.className = 'demo-side-list';
    GROUPS.forEach(function (g) {
      ul.appendChild(g.type === 'group' ? buildGroup(g) : buildItem(g));
    });
    side.appendChild(ul);
    var header = document.querySelector('.md-header');
    var nav = document.querySelector('.demo-mainnav');
    var crumb = document.querySelector('.demo-breadcrumb');
    var top = 0;
    if (header) top += header.getBoundingClientRect().height;
    if (nav) top += nav.getBoundingClientRect().height;
    if (crumb) top += crumb.getBoundingClientRect().height;
    side.style.top = top + 'px';
    document.body.appendChild(side);
    document.body.classList.add('demo-side-open');
  }

  inject();
  document.addEventListener('astro:page-load', inject);
})();
