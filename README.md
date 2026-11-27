# ISIMa Big Data Learning Studio — V4.0

Plateforme statique de révision, année universitaire 2026–2027. Dr. Ing. Takwa BEN AÏCHA GADER. Conçue pour l'entraînement autonome, indépendamment d'ISIMa Exam.

## Contenu
- 350 questions (55 Introduction, 99 HDFS, 70 MapReduce/YARN, 126 NoSQL), dont les 210 de V3 inchangées ; 303 questions objectives et 47 ouvertes à autoévaluation.
- 34 fiches thématiques V3 conservées, avec une carte visuelle du parcours et les exercices associés.
- 12 dossiers fictifs, six activités indépendantes chacun, illustrations SVG originales.
- 16 ateliers : huit conservés, huit nouveaux, tous avec une activité indépendante associée. Deux exercices d'ordonnancement ouvrent le moteur d'entraînement.
- Diagnostic, correction formative, favoris, révision des erreurs, séances diversifiées par thème, mode concentration, thème sombre.
- Examen blanc de 20 questions objectives, global ou ciblé sur un parcours, durée 30/45/60/90 minutes. Aucune surveillance ni sécurité d'examen officiel.
- Progression locale uniquement, sans compte, sans serveur, sans API externe. Le nom et le portrait de l'enseignante ainsi que les corrigés sont publics après publication.

## Tester en local
Ouvrir `index.html` dans Chrome (ou le fichier HTML autonome livré séparément). Garder les fichiers et le dossier `assets` ensemble. Si le navigateur limite le stockage local pour les fichiers, tester via GitHub Pages ou un serveur local autorisé.

## Publier sur GitHub Pages
1. Télécharger et extraire l'archive V4. Ne pas importer le ZIP lui-même.
2. Créer ou réutiliser le dépôt public `bigdata-revision`, distinct de `isima-exam`.
3. Déposer à la racine tous les fichiers extraits, y compris `.nojekyll`, `assets/`, `tests/`, `index.html`, `style.css`, `bank.js`, `engine.js`, `app.js`, **`v4.js`**, `couverture.csv` et `README.md`. Remplacer les anciens fichiers portant les mêmes noms ; conserver les dossiers.
4. Valider le commit. Dans Settings > Pages : Source = Deploy from a branch ; Branch = main ; dossier = / (root) ; Save.
5. Vérifier Actions > pages build and deployment. Puis récupérer l'adresse réellement affichée dans Settings > Pages.
6. Ouvrir le lien, vérifier logos, portrait, CV, exercices, ateliers, simulation, mode sombre et smartphone. Faire une réponse puis actualiser et fermer/réouvrir pour vérifier la progression locale.

Si GitHub Pages était déjà activé, un nouveau commit sur la branche de publication suffit. Ne pas ajouter Render ou Neon. Ne pas publier de fichier `exam.private.json`, `.env`, données étudiantes ou clés secrètes.

## Architecture
- `bank.js` : données pédagogiques, 350 questions, 34 fiches et 12 dossiers.
- `engine.js` : moteur de correction, inchangé par rapport à V3.
- `app.js` : moteur UI V3, avec sélection de périmètre de simulation.
- `v4.js` : nouveaux ateliers et illustrations, dossiers, navigation, thèmes et concentration.
- `style.css` : design system V4 ; `assets/` : logos et portrait original.
- `couverture.csv` : matrice de couverture par thème et plages de diapositives, pas une citation individuelle vérifiée pour chaque question.

## Progression et confidentialité
La clé localStorage `isima-bigdata-revision-v1` et les 210 premiers identifiants sont préservés. Les données sont propres au navigateur et à l'origine du site. Aucune synchronisation ni remontée vers l'enseignante. Les résultats obtenus par autoévaluation ne sont pas des notes automatiques. Le site étant public, les corrections sont accessibles via le code source : ne pas utiliser cette plateforme comme examen officiel.

## Contrôle qualité
`node --test tests/engine.test.js` : neuf tests automatisés, tous réussis au moment de la livraison. Voir `tests/recette-v4.md` pour les limites et les contrôles de navigateur.


## V4.1 — Édition visuelle
Les illustrations 3D réutilisent exclusivement les images des supports PDF fournis. `provenance-visuels.csv` documente les fichiers, pages PDF et dimensions. Les 4 parcours, 12 dossiers, 34 fiches et 16 en-têtes de laboratoires utilisent les nouvelles ressources WebP ; les images sont contextuelles et ne constituent pas des mesures ou des photographies certifiées. Les schémas de rack, pipeline, blocs et comparaison Combiner sont améliorés sans modifier les calculs. La banque, le moteur et la clé de stockage sont inchangés.

### Mise à jour GitHub Pages
Importer tout le contenu de cette archive à la racine du dépôt de révision. Le nouveau fichier `visuals.js` et tous les WebP de `assets/` sont obligatoires. Ne pas modifier isima-exam.

## Version 4.2
Voir AUDIT-V42.md et GUIDE-V42.md. Charger v42.js après v4.js.
