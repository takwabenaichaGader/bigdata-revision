# Audit et recette — ISIMa Big Data Learning Studio V4.2

## Périmètre
La page publique https://takwabenaichagader.github.io/bigdata-revision/ a été consultée : le HTML renvoyé identifie la version 4.1, les huit espaces et les identifiants institutionnels. Les comportements JavaScript ont été étudiés dans l'archive locale V4.1, puis testés sur la V4.2 autonome en mémoire dans Chromium. L'accès direct au site via le navigateur de test est indisponible ; il n'est pas établi que tous les fichiers distants sont identiques à l'archive locale.

## Audit priorisé
| Priorité | Constat dans les fichiers V4.1 | Intervention V4.2 |
|---|---|---|
| Haute | Questions essentiellement textuelles ; données noyées dans les énoncés | 24 cartes de données et 2 topologies de cluster exactes, sans solution préalable |
| Haute | Démarrage d'une série potentiellement de 350 questions | Choix 10, 20 ou toutes ; priorité aux questions non évaluées dans les séries courtes non mélangées |
| Haute | Le bilan ciblé calcule un taux même pour les parcours absents | Ignore les parcours sans question |
| Haute | Risque de révéler les réponses avec les schémas du cours | 30 contextes facultatifs choisis ; figures thématiques de correction après validation uniquement |
| Moyenne | Rôles et statuts visuels parfois peu explicites | Lettres des options et statuts textuels pour les bonnes réponses et sélections incorrectes |
| Moyenne | Certaines illustrations de laboratoire sont peu spécifiques | Réassociation des visuels aux 16 laboratoires ; contextes techniques neutres |
| Moyenne | Pas de zoom dédié aux questions | Dialogue natif, fermeture clavier et retour du focus |
| Moyenne | La consolidation par autre question peut remplacer la série en cours | Retour à la série précédente pendant la même session de navigation |
| Moyenne | Les calculs de blocs restent uniquement textuels | 8 découpages calculés après validation, dont splits par fichier |

## Provenance et limites
Les ressources graphiques sont les 46 illustrations WebP de la V4.1 issues des supports PDF ; aucune photographie originale n'a été générée. Voir provenance-visuels.csv. Les 30 associations contextuelles sont documentées dans v42.js (V42CONTEXT), les 24 cartes de données dans V42DATA, les 2 topologies dans V42TOPO et les 8 découpages dans V42BLOCKS. Les figures thématiques sont associées aux 34 thèmes : elles peuvent servir à plusieurs questions, et ne constituent pas 350 schémas de solution sur mesure. La vue de référence de l'imagerie médicale montre désormais le stockage, non un moniteur patient. Les simulations ne reproduisent pas des systèmes réels. Le retour à une série précédente est conservé en mémoire pendant la session, pas après rechargement.

## Vérifications réalisées
- Comparaison binaire de bank.js, engine.js et couverture.csv avec V4.1 : identiques.
- 9 tests Node du moteur réussis.
- Chromium sur le HTML autonome chargé en mémoire : série de 10, correction exacte et incorrecte, dialogue ouvert/fermé au clavier, données et topologies, découpage calculé, figures de correction masquées en examen blanc et visibles après remise, absence de NaN dans le bilan ciblé testé, toutes les références contextuelles présentes.
- 28 contrôles de largeur (7 vues aux quatre largeurs 390, 768, 1024, 1440 px) sans débordement détecté ; aucune erreur JavaScript durant le parcours testé.
- Stockage local simulé ; accès réel, performances réseau, audit WCAG exhaustif, et validation sur GitHub Pages à effectuer après publication.

## Priorités futures
Illustrations originales photoréalistes spécialement commandées pour les études de cas (sans indices) ; davantage de figures calculées question par question ; exercices de transfert plus nombreux ; amélioration ciblée des variantes de réponses syntaxiques ; audit d'accessibilité et de performance sur l'hébergement réel. Aucun service payant nécessaire.
