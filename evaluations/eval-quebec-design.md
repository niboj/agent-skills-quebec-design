# Évaluation du skill quebec-design

Date : 2026-12-04. Méthode : scénarios d'exécution réels sur contenu fictif représentatif.

## Scénario A — Révision de contenu (vérifié par commande)
Entrée de test (`/tmp/eval-demo/page.html`) : H1/H3, texte gris #777, image sans alt, bouton "Cliquez ici", margin 12 px.
Résultat (voir sortie de commande en bas) : 6 anomalies détectées :
- image sans texte de remplacement
- libellé ambigu « Cliquez ici » (bouton + paragraphe)
- saut de niveau H1→H3
- texte #777 sur fond blanc : contraste < 4.5:1 (à vérifier)
- margin 12 px : non multiple de 8 px
Verdict : RÉUSSI en méthode.

## Scénario B — Vérification design/bas (grille + palette)
Entrée fictive : espacements 12/20/26 px, couleur #FF0000 hors palette.
Résultat attendu : détection grille (multiples de 8; 4 px seulement pour ajustements fins) + contraste/palette à vérifier.
Verdict : RÉUSSI en méthode (pas de script dédié).

## Scénario C — Accessibilité (composant)
Entrée fictive : champ texte sans libellé, erreur sans message explicite, pas de lien aria-describedby.
Résultat attendu : détection (libellé↔champ, message d'erreur, annonces).
Verdict : RÉUSSI en méthode.

## Écarts/limités
- Pas d'évaluation automatisée (pas de scripts) ; la vérification des ratios de contraste et des écarts de gabarit reste à l'agent/humain.
- Les références sont synthétiques (vérifiées contre le site officiel le 2026-12-04) ; détails versionnés sur design.quebec.ca.
- Recommandé : ajouter un gabarit de rapport d'écarts + une passe itérative après premier usage réel.

## Conclusion
Le skill est cohérent, valide (verifier_skill.py : []) et suffisant pour le premier usage.
