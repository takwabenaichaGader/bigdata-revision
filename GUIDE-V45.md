# ISIMa Big Data — version 4.5

## Mise à jour sur GitHub Pages
1. Télécharger une sauvegarde du dépôt actuel (Code > Download ZIP).
2. Décompresser l'archive V4.5 et importer tous les éléments à la racine de la branche main du dépôt `bigdata-revision` (Add file > Upload files). Ne pas importer l'archive elle-même.
3. Vérifier `index.html`, le dossier `release-450/` (11 fichiers, dont `consolidation.js` et `consolidation-core.js`), et `assets/`. Les anciens dossiers peuvent rester dans le dépôt : la nouvelle page ne les charge pas.
4. Commit changes. Dans Actions, vérifier le succès du nouveau workflow GitHub Pages.
5. Ouvrir https://takwabenaichagader.github.io/bigdata-revision/?v=450 et actualiser avec Ctrl+F5. Vérifier la version 4.5 en pied de page, 358 questions et « Mes révisions à venir ».

L'adresse habituelle reste identique. Ne pas effacer le stockage local. Aucun changement à Render, Neon ou ISIMa Exam.

## Utilisation
- L'accueil propose les questions arrivées à échéance, par séries d'au plus 10. Le calendrier se trouve aussi dans Erreurs et favoris et Progression.
- Le degré de confiance est facultatif et ne modifie pas le score. Les questions ouvertes restent autoévaluées.
- Les intervalles de révision sont indicatifs (1, 3, 7, 14, 30 jours) ; une erreur ramène à une échéance courte. Une répétition avant échéance n'augmente pas le niveau. Les anciennes réponses objectives sont prises en compte de manière prudente ; aucune date historique de consolidation n'est inventée.
- Une série peut être mise en pause lors du lancement d'une autre activité. Une seule série supplémentaire est conservée ; une confirmation avertit avant de la remplacer. Quitter volontairement une série peut abandonner ses brouillons, mais pas les réponses évaluées.
- Progression > Télécharger ma sauvegarde / Restaurer une sauvegarde. La sauvegarde contient résultats, favoris, historique des examens blancs et échéances ; pas les brouillons ni les séries en cours. La restauration validée remplace les données locales, après confirmation. Aucun transfert vers un serveur.

## Limites
Le calendrier n'est pas un modèle validé de prédiction de la maîtrise. Il n'envoie pas de notifications. Les explications spécifiques à chaque distracteur restent un chantier futur ; les choix erronés/oubliés sont désormais explicités avec le corrigé existant. Les trois nouvelles figures reprennent seulement les données de questions existantes. Les essais navigateur ont été réalisés sur le HTML autonome avec stockage simulé ; déploiement en ligne et persistance en conditions réelles à confirmer.
