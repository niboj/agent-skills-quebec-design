# Page de connexion

La page de connexion permet à l’utilisateur de s’authentifier afin d’accéder à un service en ligne.

## Quand l’utiliser

La page de connexion est l’entrée principale d’un service en ligne. Elle s’utilise donc au moment où l’utilisateur a besoin de se connecter pour y accéder.

Il existe 3 types de parcours accessibles à partir de la page de connexion :

- **L’authentification (ou la connexion)** : l’utilisateur renseigne son identifiant et son mot de passe afin d’accéder au service.
- **La création de compte** : l’utilisateur se crée un compte s’il n’en possède pas. Le formulaire d’inscription pourrait exiger le renseignement de données telles que le nom, le courriel, la date de naissance ou toute autre information pertinente à la création d’un compte.
- **La récupération de mot de passe/identifiant** : utile lorsque l’utilisateur a oublié son identifiant ou son mot de passe.

## Anatomie

- Titre
- Création de compte (facultatif)
- Champs d’identification
- Mémorisation de l’identifiant (facultatif)
- Lien de récupération de mot de passe/identifiant
- Bouton de connexion
- Accès alternatif
- Boîte de contenu
- Arrière-plan

## Comment l’utiliser

La connexion à un service en ligne et ses parcours connexes doivent être simples à utiliser.

Les formulaires doivent :

- Être segmentés en petites étapes.
- Être rétroactifs une fois complétés (par exemple, notifier l’utilisateur que sa demande de récupération de mot de passe est en cours à l’aide d’avis ou de notifications contextuelles).
- Être placés dans des pages distinctes.

Les formulaires ne doivent pas :

- Contenir d’image.
- Contenir de contenu autre que ceux nécessaires à la réalisation de la tâche.
- Être inclus directement dans une page comme la page d’accueil, par exemple.

## Spécifications

### Composition

La section qui présente le formulaire de connexion est placée sur un arrière-plan de couleur #dae6f0.

- Elle est située 80 px sous le bandeau d’en-tête du PIV et à 72 px du pied de page.
- Il y a un dégagement de 40 px entre les éléments du formulaire et la boîte de contenu.
- La majorité des éléments du formulaire présents dans la section de connexion comportent des dégagements de 40 px entre eux.
- Lorsque l’élément Création de compte est présent, il se situe 24 px au-dessus du premier champ d’identification.
- Les éléments Mémorisation de l’identifiant ainsi que le Lien mot de passe/identifiant sont placés 8 px sous les champs auxquels ils sont rattachés.
- Dans le format mobile, les dégagements gauche et droit sont de 16 px entre l’arrière-plan et la boîte de contenu.
- Quand l’Accès alternatif est disponible, il est placé 40 px sous le cadre du formulaire.

### Comportements

**Authentification** : l’utilisateur saisit son identifiant et son mot de passe ; le système valide les informations transmises et autorise l’accès. En cas d’erreur, un message d’erreur clair et précis est affiché.

**Création de compte** : l’utilisateur peut accéder à un formulaire distinct pour créer un nouveau compte. Les champs obligatoires doivent être clairement indiqués et validés au moment de la soumission. Une confirmation est fournie lorsque la création est réussie.

**Récupération de l’identifiant ou du mot de passe** : le lien de récupération ouvre un parcours distinct permettant de réinitialiser ou retrouver ses informations. Un courriel ou une autre méthode de validation est utilisé pour confirmer l’identité de l’utilisateur. Le processus doit être rétroactif, informant l’utilisateur de l’état de sa demande (par exemple « Un courriel de réinitialisation a été envoyé »).

**Mémorisation de l’identifiant** : si la case est cochée, l’identifiant de l’utilisateur est conservé localement pour faciliter les prochaines connexions. Cette option doit être facultative et respecter les règles de confidentialité et de sécurité.

**Accès alternatif** : permet à l’utilisateur de se connecter via un fournisseur d’identité ou un mode d’authentification externe. L’utilisateur est redirigé vers le service d’authentification choisi puis ramené automatiquement au service initial.

### Interaction

**Souris**

- Cliquer dans les champs de saisie permet d’y entrer des données.
- Cliquer sur le bouton de connexion déclenche la validation du formulaire.
- Cliquer sur le lien « Mot de passe/identifiant oublié » ouvre le parcours de récupération.
- Cliquer sur le lien ou bouton « Créer un compte » redirige vers le formulaire d’inscription.
- Cliquer sur le bouton d’accès alternatif lance le processus de connexion externe.

**Clavier**

- La touche Tabulation permet de naviguer entre les champs, cases à cocher, liens et boutons dans un ordre logique.
- La touche Entrée dans un champ de saisie déclenche la soumission du formulaire si les champs requis sont complétés.
- Les touches flèche haut/bas permettent de se déplacer entre les options si un champ de sélection est présent.
- Les raccourcis clavier doivent respecter les standards d’accessibilité pour assurer l’utilisation sans souris.

## Démonstration

La démonstration ci-dessous présente une page de connexion conforme : arrière-plan #dae6f0, boîte de contenu blanche, 40 px de dégagement, hiérarchie titre → champs → bouton → accès alternatif.

<div class="demo-connexion">
  <div class="demo-connexion__form">
    <h2 class="demo-connexion__title">Connexion</h2>
    <a class="demo-connexion__create" href="#">Créer un compte</a>
    <form class="demo-connexion__fields" action="#" method="post">
      <div class="demo-connexion__field">
        <label for="demo-login">Identifiant</label>
        <input type="text" id="demo-login" name="identifiant" autocomplete="username" required>
        <a class="demo-connexion__remember" href="#"><input type="checkbox" id="demo-remember" name="remember"> Mémoriser mon identifiant</a>
      </div>
      <div class="demo-connexion__field">
        <label for="demo-password">Mot de passe</label>
        <input type="password" id="demo-password" name="password" autocomplete="current-password" required>
        <a class="demo-connexion__forgot" href="#">Mot de passe oublié ?</a>
      </div>
      <button type="submit" class="demo-connexion__submit">Se connecter</button>
    </form>
    <a class="demo-connexion__alt" href="#">Accès alternatif</a>
  </div>
</div>

## Mises à jour

Dernière mise à jour : 19 novembre 2026
