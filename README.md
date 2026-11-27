# ISIMa Big Data Learning Studio — V3

Plateforme formative, indépendante de l'examen officiel. 210 questions, 34 thèmes, 4 dossiers intégratifs et 8 ateliers (6 simulations + 2 activités guidées). Dr. Ing. Takwa BEN AÏCHA GADER — https://www.doyoubuzz.com/takwa-ben-aicha-gder.

## Installation ou mise à jour

1. Décompresser l'archive. Tester la version HTML autonome dans Chrome ou Firefox.
2. Si un dépôt `bigdata-revision` existe déjà, sauvegarder sa version actuelle, puis ouvrir ce dépôt (et non `isima-exam`). Sinon créer un dépôt public `bigdata-revision`, si la diffusion publique des contenus et du portrait est autorisée.
3. Importer **le contenu** du ZIP à la racine du dépôt : `index.html`, `style.css`, `app.js`, `engine.js`, `bank.js`, `assets/`, `tests/`, `couverture.csv`, `README.md`, `.nojekyll`. Conserver la structure des dossiers et accepter le remplacement des fichiers existants. Vérifier que `assets/enseignante.jpg` est présent.
4. Commit changes. Pour une première publication : Settings → Pages → Deploy from a branch → main → /(root) → Save. Pour une mise à jour, GitHub Pages doit déjà être activé ; suivre la publication dans Actions.
5. Ouvrir l'URL indiquée dans Settings → Pages, actualiser avec Ctrl+F5. Tester les fonctionnalités avant diffusion. Aucune configuration Render ou Neon.

## Test de recette

- Accueil : vérifier les deux logos, le portrait, le nom et son lien vers le CV.
- Fiches : ouvrir une fiche, vérifier l'objectif, le résumé, l'exemple et le piège ; lancer une question de rappel.
- Entraînement : sélectionner un QCM, demander un indice, répondre, vérifier la correction, refaire la question et ouvrir une autre question du thème.
- Réponse ouverte : écrire une réponse, consulter le corrigé, cocher les critères et enregistrer l'autoévaluation.
- Diagnostic : 12 questions objectives (3 par parcours). Séance guidée : jusqu'à 8 questions choisies selon les résultats locaux.
- Cas : lancer chacun des quatre dossiers ; trois questions indépendantes par dossier.
- Ateliers : tester les paramètres numériques et les activités HDFS/YARN.
- Examen blanc : choisir la durée, répondre, recharger la page, vérifier le chronomètre, remettre, lire le bilan par parcours.
- Progression : vérifier le résultat au premier essai, les réponses reprises et l'historique des simulations.
- Smartphone : vérifier le menu, la lecture des commandes et les boutons.

## Données et limites

La clé localStorage V1 est conservée pour maintenir les données sur la même origine et le même navigateur ; les 164 identifiants historiques sont conservés. La première note d'une question déjà évaluée en V1 n'est pas reconstituée. Une origine différente (autre domaine, fichier local) dispose d'un stockage distinct. Aucune donnée n'est envoyée à un serveur. Le site public et ses corrections sont inspectables ; ne pas y déposer d'examen officiel ni de secrets. Le portrait et le CV sont publics après mise en ligne. Les réponses ouvertes sont autoévaluées ; les réponses courtes reposent sur des variantes explicites et ne constituent pas une correction sémantique. Les indices sont surtout thématiques et certains peuvent aider fortement sur les questions de rappel. Deux réussites consécutives constituent un indicateur local, pas une preuve de maîtrise durable. Les ateliers sont simplifiés. Les durées du test blanc sont locales et modifiables ; aucune sécurité d'examen officiel.

## Structure et contrôle qualité

`bank.js` contient les questions, fiches et cas ; `engine.js` calcule les résultats ; `app.js` affiche les parcours et gère la progression. `couverture.csv` relie chaque thème aux diapositives et identifiants des questions. Les références sont celles des supports transmis. Les 34 thèmes existants ont été enrichis ; les 46 nouvelles questions sont des exercices de rappel et d'application, pas des notions supplémentaires. Les deux PDF Hadoop partagent une partie commune. Agrégation MongoDB exclue.

Tests : `node --test tests/engine.test.js` (Node.js >= 18), `node --check app.js`, `node --check bank.js`. Neuf tests passent, dont la correction de toutes les questions objectives et 100 tirages de simulation. La navigation vers une URL est bloquée par l’environnement de test ; Chromium a néanmoins rendu le HTML autonome injecté directement en mémoire. Les interactions essentielles et les quatre largeurs 390, 768, 1024 et 1440 px ont été testées sans erreur JavaScript. La persistance a été testée avec une simulation de l’API localStorage en mémoire, et non après fermeture réelle du navigateur. Aucun déploiement effectué sur votre compte.

## Nouveautés V3

Refonte graphique de tous les écrans, navigation en trois groupes, accueil éditorial, portrait agrandi (150 × 200 px sur ordinateur, 110 × 146 px sur smartphone), lien CV, illustrations vectorielles des parcours, nouveaux styles des fiches, formulaires, corrections et tableaux. Les fichiers `bank.js`, `engine.js` et `couverture.csv` sont identiques à la V2. Aucun nouveau concept n’est ajouté. Une consigne de réponse courte a été clarifiée.
