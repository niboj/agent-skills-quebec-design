# Gestion d'erreurs

La gestion d'erreurs sert à prévenir et corriger les erreurs contenues dans un formulaire.

## Quand l'utiliser

La gestion d'erreurs doit systématiquement être appliquée dans un formulaire. On définit un formulaire par toutes interfaces qui contiennent des éléments de saisie, de sélection et/ou de contrôle actionnés par un utilisateur (page de connexion, formulaire d'inscription, panneau de filtres, etc.).

La gestion des erreurs s'effectue en amont et en aval de la validation d'un élément ou du formulaire en entier. La gestion en amont permet d'éviter les erreurs potentielles en mettant de l'avant des stratégies de prévention ; la gestion en aval aide l'utilisateur à identifier et à corriger les éléments de formulaire erronés. La gestion des erreurs doit être appliquée en entier et non en partie.

## Comment l'utiliser

La stratégie de gestion des erreurs se compose d'orientations et de composants.

### Prévention des erreurs

Avant même que l'utilisateur remplisse un formulaire, il faut l'informer des requis. La prévention des erreurs repose sur cinq orientations clés :

1. **Rédiger un titre et une description clairs du formulaire** — un titre explicite, clair et succinct renseigne sur la nature du formulaire. Une description sous le titre peut servir de complément informationnel mentionnant l'objectif du formulaire et pourquoi la personne doit (ou ne doit pas) le remplir.
2. **Indiquer les champs obligatoires** — repérer les champs obligatoires évite d'oublier la saisie ou la sélection d'un élément de formulaire. (Voir la fiche Indicateur de champ obligatoire.)
3. **Rédiger des libellés clairs et succincts** — chaque champ doit être accompagné d'un libellé rédigé dans un langage clair. Éviter les libellés trop génériques (« Numéro », « Date ») et les libellés trop longs ou jargonneux (« Adresse postale à laquelle vous désirez recevoir votre facture » vs « Adresse de facturation »).
4. **Utiliser les précisions et espaces réservés lorsque nécessaire** — une précision peut être apportée en complément au libellé ; un espace réservé est un texte renseignant sur la façon dont un champ textuel doit être rempli (format particulier comme une date, une dimension, etc.).
5. **Adapter la largeur des champs selon le contexte** — la largeur d'un élément de saisie oriente l'utilisateur sur la quantité d'information attendue.

### Correction des erreurs

1. **Notifier l'utilisateur des champs en erreur** — lorsque'un élément de formulaire est erroné, il faut notifier l'utilisateur. L'élément en erreur est identifié visuellement et textuellement ; un message sous le champ indique l'erreur en question. (Voir la fiche Message d'erreur.)
2. **Ajouter un avis d'erreur (facultatif)** — un avis d'erreur résume l'ensemble des erreurs contenues dans le formulaire sous la forme d'une liste cliquable. Sa présence augmente la visibilité et le repérage des erreurs, mais il n'est pas obligatoire. (Voir la fiche Avis.)
3. **Validation intégrée et validation à l'envoi** — la validation d'un élément de formulaire doit, idéalement, se faire dès que celui-ci est hors focus. La validation intégrée permet de signaler rapidement les erreurs avant même qu'un formulaire soit soumis ; les erreurs sont alors signalées uniquement à l'aide d'un message d'erreur. La validation peut également se produire à l'envoi du formulaire, mais cette pratique peut amener une charge mentale supplémentaire ; dans ce cas, les erreurs sont signalées à l'aide d'un message d'erreur et d'un avis d'erreur.

Dernière mise à jour : 5 juin 2024
