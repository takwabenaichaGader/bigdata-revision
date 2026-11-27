# Recette V3 — résultats réels

- 9 tests unitaires Node.js réussis (banque de 210 questions, 34 thèmes, correction, sélection, progression et fichiers).
- Comparaison binaire des fichiers pédagogiques bank.js, engine.js et couverture.csv avec V2 : identiques.
- Chromium headless : HTML autonome chargé via set_content en mémoire, 4 cartes de parcours, 4 dossiers, 8 ateliers.
- Affichage sans débordement horizontal pour les huit vues principales aux largeurs 390, 768, 1024 et 1440 px.
- Interaction testée : ouvrir une fiche, choisir un QCM, valider une réponse, ajouter aux favoris, accéder aux erreurs/favoris, changer la taille du fichier HDFS, démarrer un examen blanc de 20 questions, quitter puis revenir à la simulation, remettre, consulter la progression, ouvrir/fermer le menu mobile.
- Aucun événement pageerror dans ce parcours.
- Stockage : simulation de localStorage dans le harnais, avec écriture et lecture de l’historique. La persistance réelle après fermeture/rechargement sur GitHub Pages n’a pas été testée.
- Navigation externe interdite dans l’environnement : le déploiement et l’ouverture du CV n’ont pas été testés en ligne. L’adresse du lien et target=_blank sont présents dans le code.
- Les captures sont de vrais rendus Chromium avec données de démonstration initiales et stockage simulé.
