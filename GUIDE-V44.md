# Mise à jour V4.4 — Espace de révision Big Data

La V4.4 remplace l'accueil à slogan et les menus latéraux par une présentation éditoriale de cours, un sommaire en trois parties, une navigation horizontale et un espace enseignante. La V4.3 est la base, même si la capture utilisateur montrait une version antérieure (350 questions).

## Déploiement
1. Télécharger et décompresser l'archive V4.4.
2. Sur GitHub, ouvrir le dépôt existant `bigdata-revision`, branche `main`. Sauvegarder l'ancienne version via Code > Download ZIP.
3. Add file > Upload files ; glisser les fichiers et dossiers **contenus** dans l'archive, pas l'archive ni son dossier parent. Conserver les chemins relatifs.
4. Vérifier notamment `editorial.js` (nouveau), `index.html` et `style.css` (modifiés). Si la version publiée est antérieure à V4.3, importer impérativement tous les fichiers, y compris `v43.js` et `bank.js`.
5. Commit changes directement sur `main`. Dans Actions, vérifier la réussite de `pages build and deployment`.
6. Ouvrir l'adresse habituelle du site et effectuer Ctrl+F5. Ne pas effacer le stockage local.

La clé localStorage et les identifiants sont inchangés. L'adresse du site reste la même si vous utilisez le même dépôt et la même configuration Pages. Ne rien modifier sur Render, Neon ou le dépôt d'examen.

## Vérifications
- Neuf tests unitaires du projet réussis.
- Les fichiers bank.js, engine.js, app.js, v4.js, visuals.js, v42.js, v43.js et couverture.csv sont inchangés.
- Chromium, version HTML chargée en mémoire : huit vues accessibles, 12 dossiers, ouverture du premier dossier (6 activités), 16 laboratoires présents, sélection HDFS et correction d'un QCM, reprise de série, thème sombre, mode concentration, menu mobile, absence de débordement sur l'accueil à 390, 768, 1024 et 1440 px. Aucune exception JavaScript lors du parcours final.
- Stockage simulé : la persistance après fermeture et la publication réelle restent à vérifier. Le serveur local est bloqué par l'environnement. L'HTML autonome intègre les ressources et conserve les noms originaux des illustrations pour les recherches par identifiant.

Le design et le texte de bienvenue sont des propositions éditoriales. Aucun nouveau contenu de cours, aucune nouvelle question ou illustration n'a été ajouté.
