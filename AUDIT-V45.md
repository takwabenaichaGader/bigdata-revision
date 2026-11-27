# Audit pédagogique et technique V4.5

Base inspectée : archive V4.4.1, scripts effectivement chargés dans release-445 et banque locale. Pas de nouvelle validation exhaustive des PDF, aucune nouvelle notion scientifique ajoutée.

| Constat | Décision appliquée |
|---|---|
| L'indicateur deux réussites consécutives pouvait récompenser une répétition immédiate. | Calendrier séparé pour les réponses objectives, et indicateur d'échéances consolidées. |
| Le feedback ne listait pas explicitement les choix incorrects et oubliés. | Analyse des choix, comparaison de réponse pour les calculs et fragments. |
| Pas de mesure de confiance. | Choix facultatif à trois niveaux, avant validation, sans incidence sur le score. |
| Le bilan mélangeait autoévaluation et correction objective. | Bilan séparé, liste des thèmes à consolider et reprise ciblée des erreurs de la série. |
| L'export ne proposait pas d'import. | Sauvegarde JSON validée, restauration après confirmation, aucune donnée envoyée. |
| Démarrer une autre série pouvait remplacer la session. | Mise en pause d'une série, avertissement si une autre est déjà conservée. |
| Certaines données de questions sont uniquement textuelles. | Trois figures supplémentaires neutres pour q039, q083, q351, en mode entraînement. |
| Risque de mélange des ressources lors du déploiement. | Dossier release-450 distinct, version inscrite dans le HTML. |

Préservés : 358 questions et leurs identifiants, moteur de correction, cartographie, 34 fiches, 16 ateliers, 12 dossiers, ressources visuelles, portrait, logos, stockage local avec la clé existante. Les fichiers bank.js et engine.js sont identiques à ceux de la V4.4.1.

Tests : 15 tests Node (9 existants + 6 nouveaux) ; parcours Chromium avec stockage simulé : confiance élevée + réponse incorrecte, choix écarté, calendrier, bilan 1/2, reprise des erreurs, pause/reprise, export et import, démarrage/remise d'un examen blanc, quatre largeurs 390/768/1024/1440. Aucun message d'erreur JavaScript pendant ce parcours. Les tests du moteur ne remplacent pas une relecture scientifique complète. Pas de vérification de publication réelle ni de persistance après fermeture sur GitHub Pages.

Priorités futures : annotations spécifiques aux distracteurs après relecture du cours ; nouveaux problèmes de diagnostic à partir de schémas, pas de simples variantes numériques ; validation empirique du calendrier avec des étudiants. Éviter d'ajouter un tableau de bord enseignant ou des comptes dans cette version autonome afin de conserver la simplicité et la confidentialité.
