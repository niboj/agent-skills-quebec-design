# Contenu

## Orientations générales
- Ton neutre et informatif.
- SEO : repérabilité, titres et métadonnées précis.
- URL : adresses simples, stables et significatives.
- Dénomination des services : nom officiel, cohérent.
- Langue et traduction : français, épicène, clairement identifié (fr-en).
  - Sélecteur de langue global : utilisé pour traduire des pages de contenus ou de services dans une langue autre que le français ou l'anglais. Français = langue officielle et de référence ; le contenu doit exister d'abord en français. La langue par défaut dans le bandeau d'en-tête et la navigation générale est toujours le français ; seules les pages ciblées sont traduites ; le chemin de navigation depuis la page d'accueil n'est pas traduit.
  - Positionnement : dans le bandeau d'en-tête PIV (non contextualisé), à droite de « Nous joindre ». Bouton icône de globe seule — sans bordure visible et sans libellé de langue affiché dans le bandeau. Anatomie : langue sélectionnée (en gras, coche rose), autres langues (« Français » en premier, « English » si la page existe en anglais), filet séparatrice entre les lignes ; le menu s'ouvre sous le bandeau et se superpose à la barre de navigation horizontale (z-index supérieur).
  - Contenus : libellés de langues écrits dans leur propre langue (alphabet utilisé, ex. Hangeul pour « Coréen »). Seules les langues supportées sont listées ; les langues non disponibles sont désactivées (non cliquables), sans lien inventé.
  - Interaction : clic ouvre le menu ; Tab pour naviguer ; Entrée/Espace pour ouvrir ; Échap pour fermer ; survol = changement de couleur. `aria-expanded`, `role="menu"` / `menuitemradio` / `menuitem`.
  - Le bandeau PIV ne contient pas de menu de traduction autre que ce sélecteur.

## Principes de rédaction
- Langage clair et simple ; éviter les redondances.
- Rédaction épicène et sans genre.
- Réécriture Web : vérifier message, structure, lisibilité.
- Références aux lois et règlements : précision et formulation correcte.

## Structure du contenu
- Pyramide inversée : l'essentiel d'abord.
- Titres parlants et hiérarchisés (H1 → H2 → H3).
- Listes à puces pour ventiler (pas de paragraphes interminables).
- Mise en forme : paragraphes courts, interlignes, contrastes suffisants.

## Types de contenus
- Images : texte de remplacement descriptif, taille et compression.
- Liens hypertextes : liens explicites et contextuels, pas de « cliquez ici ».
- Libellés de boutons : verbes d'action concrets.
- Renseignements personnels dans les formulaires : collecte minimale, consentement.
- Texte de remplacement / description longue : pour médias et contenus essentiels.
- Vidéos : transcription ou description, accessibilité.
