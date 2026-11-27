window.BIGDATA = {
  "chapters": [
    {
      "id": "intro",
      "part": "I",
      "title": "Introduction au Big Data",
      "short": "Introduction",
      "desc": "Mesurer, comprendre et défendre une architecture.",
      "file": "Chapitre 1 — Introduction au Big Data",
      "source": "diapositives"
    },
    {
      "id": "hdfs",
      "part": "II",
      "title": "Hadoop & HDFS",
      "short": "Hadoop / HDFS",
      "desc": "Stocker et distribuer les données, résister aux pannes.",
      "file": "Chapitre 2 — Hadoop HDFS",
      "source": "diapositives"
    },
    {
      "id": "mr",
      "part": "II",
      "title": "MapReduce & YARN",
      "short": "MapReduce / YARN",
      "desc": "Raisonner sur les calculs distribués et leurs ressources.",
      "file": "Chapitre 2 — Hadoop MapReduce",
      "source": "diapositives"
    },
    {
      "id": "nosql",
      "part": "III",
      "title": "NoSQL & MongoDB",
      "short": "NoSQL",
      "desc": "Choisir un modèle, raisonner sur les garanties et lire les requêtes.",
      "file": "Chapitre 4 — NOSQLS2",
      "source": "diapositives"
    }
  ],
  "themes": [
    {
      "chapter": "intro",
      "id": "decision",
      "title": "Données, décision et chaîne de valeur",
      "source": "2–9, 16, 26–27",
      "summary": "Une donnée brute devient une information contextualisée, puis une décision et une action. La valeur se mesure par l'effet obtenu. Une alerte n'est pas une panne confirmée. La donnée utile doit être correcte, fraîche, disponible, rapide, interprétable et exploitable. Collecte, transport, ingestion, stockage, analyse et service peuvent tous ajouter un délai.",
      "objective": "Relier une mesure à une décision justifiée.",
      "example": "Un opérateur reçoit une température ancienne : il vérifie l'heure de mesure avant de décider.",
      "pitfall": "Une anomalie n'est pas une panne certaine.",
      "hint": "Quel est le besoin de décision et quelle preuve manque ?"
    },
    {
      "chapter": "intro",
      "id": "dimension",
      "title": "Débit, latence et dimensionnement",
      "source": "10–14",
      "summary": "Débit = quantité par unité de temps ; latence = durée de bout en bout. Le p95 signifie que 95 % des durées sont inférieures ou égales à cette valeur. Pour dimensionner, multiplier débit par durée, facteur de réplication et marge. Les exercices en Mo et To utilisent ici les unités décimales du cours.",
      "objective": "Quantifier les contraintes de débit, stockage et délai séparément.",
      "example": "20 Mo/s × 86 400 s = 1,728 To par jour en unités décimales.",
      "pitfall": "Un bon débit ne garantit pas un p95 acceptable.",
      "hint": "Identifiez la grandeur cherchée, ses unités et la durée concernée."
    },
    {
      "chapter": "intro",
      "id": "qualite",
      "title": "Les 5 V et la qualité des données",
      "source": "15, 17–18",
      "summary": "Volume : quantité ; vélocité : rythme et délai ; variété : diversité des sources ; véracité : fiabilité, absence, dérive et retard ; valeur : effet sur la décision. Une absence, un zéro et une mesure ancienne ont des significations distinctes.",
      "objective": "Identifier les 5 V à partir de contraintes mesurables.",
      "example": "Un capteur muet doit être signalé comme absent et non remplacé arbitrairement par 0.",
      "pitfall": "Une valeur ancienne exacte peut être inutile pour une alerte.",
      "hint": "Distinguez le sens, la fraîcheur et la complétude des mesures."
    },
    {
      "chapter": "intro",
      "id": "echelle",
      "title": "Scalabilité, distribution et résilience",
      "source": "19–21, 25",
      "summary": "Le scale-up renforce un serveur ; le scale-out ajoute des nœuds et répartit la charge, au prix de réseau, coordination et pannes partielles. Partitionner répartit des données différentes ; répliquer crée des copies. Une réplication ne remplace pas une sauvegarde protégée.",
      "objective": "Distinguer capacité, distribution et redondance.",
      "example": "Deux nœuds contiennent des partitions différentes ; copier chaque partition ailleurs améliore la résilience.",
      "pitfall": "La réplication n'est pas une sauvegarde historique.",
      "hint": "Les nœuds contiennent-ils des données différentes ou des copies ?"
    },
    {
      "chapter": "intro",
      "id": "modes",
      "title": "Batch, streaming et plateforme de données",
      "source": "22–24, 28",
      "summary": "Le batch traite des lots ; le streaming traite les événements en continu avec gestion des retards, doublons et reprises. Les responsabilités durables sont collecter, stocker, traiter, gérer les ressources, servir et surveiller. Les modèles IA dépendent de données fiables et traçables.",
      "objective": "Choisir un mode de traitement selon le délai.",
      "example": "Un bilan hebdomadaire utilise le batch ; une alerte en quelques secondes utilise un flux continu.",
      "pitfall": "Le streaming ne remplace pas tous les traitements batch.",
      "hint": "Quel résultat doit être disponible, et à quel moment ?"
    },
    {
      "chapter": "hdfs",
      "id": "hadoop",
      "title": "Architecture Hadoop et calcul distribué",
      "source": "2–10",
      "summary": "Hadoop est un ensemble open source. HDFS stocke, YARN arbitre CPU et mémoire, MapReduce traite en batch. Des nœuds autonomes communiquent par réseau sans mémoire commune. Défis : hétérogénéité, concurrence, scalabilité, sécurité, transparence et tolérance aux pannes. Hive, HBase, Sqoop, Flume, Oozie et ZooKeeper appartiennent à l'écosystème historique.",
      "objective": "Associer chaque responsabilité au composant Hadoop.",
      "example": "Un fichier existe dans HDFS, mais le job attend des ressources : le stockage n'est pas la cause immédiate.",
      "pitfall": "HDFS ne planifie pas les tâches MapReduce.",
      "hint": "Séparez stockage, ressources et calcul."
    },
    {
      "chapter": "hdfs",
      "id": "blocs",
      "title": "HDFS, blocs et modèle d'accès",
      "source": "12–15",
      "summary": "HDFS favorise grands fichiers, accès séquentiels et débit plutôt que mises à jour aléatoires. Write Once, Read Many permet les ajouts en fin de fichier. Les blocs sont configurables (128 MiB couramment) ; le dernier n'occupe que sa taille utile. Distribution et réplication répondent à des objectifs différents.",
      "objective": "Calculer les blocs logiques et le volume utile répliqué.",
      "example": "Un fichier de 260 MiB en blocs de 128 MiB donne 128 + 128 + 4 MiB.",
      "pitfall": "Le dernier bloc ne réserve pas nécessairement 128 MiB de données utiles.",
      "hint": "Calculez d'abord le nombre de blocs en arrondissant au supérieur."
    },
    {
      "chapter": "hdfs",
      "id": "roles",
      "title": "NameNode, DataNodes et surveillance",
      "source": "16–18",
      "summary": "Le NameNode gère l'espace de noms, les métadonnées, la localisation et coordonne la réplication. Les DataNodes stockent et servent les blocs, envoient heartbeats et block reports. Les données utilisateur circulent directement entre client et DataNodes.",
      "objective": "Distinguer chemin des métadonnées et chemin des données.",
      "example": "Le client consulte le NameNode puis ouvre un flux vers le DataNode.",
      "pitfall": "Le NameNode ne transporte pas les blocs utilisateur.",
      "hint": "Qui connaît les emplacements et qui héberge les octets ?"
    },
    {
      "chapter": "hdfs",
      "id": "pannes",
      "title": "Réplication, racks et pannes",
      "source": "19–20",
      "summary": "Le rack awareness répartit les copies selon la topologie pour limiter les pertes corrélées et favoriser la proximité. En cas de panne, HDFS restaure la réplication cible à partir des réplicas disponibles, si les ressources le permettent.",
      "objective": "Évaluer la disponibilité d'un fichier après perte de copies.",
      "example": "B1 est sur N1 et N2 ; B2 sur N2 et N3. La perte de N2 laisse les deux blocs disponibles.",
      "pitfall": "Deux copies sur un même rack ne protègent pas de toutes les pannes de rack.",
      "hint": "Vérifiez chaque bloc et pas seulement le nombre de machines actives."
    },
    {
      "chapter": "hdfs",
      "id": "meta",
      "title": "FsImage, EditLog, checkpoints et HA",
      "source": "21–23",
      "summary": "FsImage contient l'image persistante de l'espace de noms, EditLog journalise les modifications. Un checkpoint fusionne les edits et l'image. Secondary NameNode produit des checkpoints et n'est pas un secours automatique. HA : Active, Standby, JournalNodes/QJM et ZooKeeper/ZKFC pour le basculement.",
      "objective": "Expliquer la persistance et la haute disponibilité des métadonnées.",
      "example": "FsImage fournit un état de référence ; EditLog décrit les changements à rejouer.",
      "pitfall": "Secondary NameNode et Standby NameNode ne sont pas synonymes.",
      "hint": "Distinguez checkpoint et basculement."
    },
    {
      "chapter": "hdfs",
      "id": "lecture",
      "title": "Lecture HDFS et proximité",
      "source": "24–25, 24a–24b",
      "summary": "Le client appelle open() de DistributedFileSystem ; un RPC récupère les emplacements au NameNode. FSDataInputStream et read() lisent auprès des DataNodes, de préférence proches. close() termine le flux ; les blocs sont assemblés dans l'ordre logique.",
      "objective": "Reconstituer le chemin de lecture HDFS.",
      "example": "open() obtient les emplacements, read() lit les blocs depuis les DataNodes, close() termine le flux.",
      "pitfall": "Les blocs ne transitent pas par le NameNode.",
      "hint": "Séparez le RPC de métadonnées du flux de lecture."
    },
    {
      "chapter": "hdfs",
      "id": "ecriture",
      "title": "Écriture HDFS, pipeline et accusés",
      "source": "26–27, 26a–26c",
      "summary": "create() et RPC vérifient nom et permissions. FSDataOutputStream/DFSOutputStream mettent les paquets dans DataQueue. DataStreamer demande des blocs et forme le pipeline. Les DataNodes transmettent en chaîne. Ack Queue garde les paquets non acquittés. close() attend les confirmations, puis le client signale la fin au NameNode.",
      "objective": "Expliquer le pipeline et les accusés de réception.",
      "example": "Un paquet envoyé à N1 est transmis à N2 puis N3 ; il reste en attente tant que les confirmations manquent.",
      "pitfall": "Un paquet transmis n'est pas nécessairement confirmé.",
      "hint": "Suivez l'envoi, puis les accusés en sens inverse."
    },
    {
      "chapter": "hdfs",
      "id": "locality",
      "title": "Data locality, modes Hadoop et Docker",
      "source": "28–30, 34",
      "summary": "La data locality rapproche le calcul du bloc ou du rack. Mode local : une JVM et système local ; pseudo-distribué : une machine, plusieurs daemons ; totalement distribué : plusieurs machines. Docker permet de simuler les services et leur réseau sur un poste.",
      "objective": "Choisir le placement du calcul et le mode de déploiement.",
      "example": "Un programme de 100 Ko peut être envoyé au nœud qui héberge 2 Go de données.",
      "pitfall": "Un cluster Docker sur un poste ne représente pas plusieurs machines physiques.",
      "hint": "Comparez le volume déplacé et le mode d'exécution."
    },
    {
      "chapter": "hdfs",
      "id": "config",
      "title": "Configuration et commandes HDFS",
      "source": "31–33, C1–C5",
      "summary": "core-site.xml : fs.defaultFS définit l'URI par défaut. hdfs-site.xml : dfs.replication fixe la cible des nouveaux fichiers. hdfs dfs (ou hadoop fs) manipule les chemins HDFS. -put envoie, -get récupère, -ls liste, -mkdir crée, -cat lit, -tail affiche la fin, -du mesure, -count compte, -cp copie, -mv déplace, -rm supprime, -chmod et -chown gèrent les droits, -setrep ajuste la réplication.",
      "objective": "Interpréter les commandes et paramètres HDFS.",
      "example": "hdfs dfs -get /data/a.txt ./ copie le fichier vers le dossier local.",
      "pitfall": "-put et -get ont des directions inverses.",
      "hint": "Repérez d'abord si la source et la destination sont locales ou HDFS."
    },
    {
      "chapter": "mr",
      "id": "pipeline",
      "title": "MapReduce, paires et pipeline",
      "source": "36–42, 65–67",
      "summary": "MapReduce distribue un calcul batch. Le développeur décrit Map et Reduce ; le framework organise les splits, le placement, les transferts, le tri et la reprise. Map transforme indépendamment les enregistrements en paires clé-valeur. Shuffle/Sort regroupe les valeurs par clé ; Reduce combine ces valeurs. En Python, map() transforme et functools.reduce() combine.",
      "objective": "Suivre la transformation d'enregistrements en résultats par clé.",
      "example": "Une ligne de vente devient (ville, prix), puis les valeurs de chaque ville sont additionnées.",
      "pitfall": "Map ne calcule pas forcément le résultat global.",
      "hint": "Quelle est la clé de regroupement et quelle valeur transporter ?"
    },
    {
      "chapter": "mr",
      "id": "splits",
      "title": "InputSplit, blocs et parallélisme",
      "source": "43–44, R11–R13",
      "summary": "Un bloc est une unité physique de stockage répliquée ; un InputSplit est une unité logique de travail et alimente généralement une tâche Map. Les calculs simplifiés supposent des fichiers splittables et des splits de taille fixée, sans exception d'InputFormat. La capacité simultanée ne crée pas de tâches supplémentaires.",
      "objective": "Distinguer unité de stockage, tâche et capacité simultanée.",
      "example": "Un fichier splittable de 300 MiB avec splits de 128 MiB donne 3 tâches Map selon l'hypothèse simplifiée.",
      "pitfall": "Le facteur de réplication ne multiplie pas le nombre de Mappers.",
      "hint": "Comptez les splits, pas les réplicas ni les ressources libres."
    },
    {
      "chapter": "mr",
      "id": "shuffle",
      "title": "Shuffle, Sort, Reduce et Combiner",
      "source": "45–48",
      "summary": "Les sorties Map sont partitionnées par clé, transférées, triées et fusionnées ; une même clé converge vers un Reducer. Les sorties intermédiaires sont locales jusqu'au Shuffle. Un Combiner optionnel pré-agrège localement pour économiser le réseau si l'opération le permet (somme, compte, min, max).",
      "objective": "Expliquer le regroupement et le coût du transfert.",
      "example": "Des paires (A,2) et (A,5) provenant de deux Maps convergent vers le même Reducer.",
      "pitfall": "Le Combiner est optionnel et doit préserver le résultat.",
      "hint": "Suivez les clés identiques à travers les sorties Map."
    },
    {
      "chapter": "mr",
      "id": "cas",
      "title": "Exercices MapReduce : mots, ventes et logs",
      "source": "55–64",
      "summary": "Word Count émet (mot,1), groupe puis somme. Total par ville : clé ville, valeur prix, filtre éventuel sur l'année. Visites par URL : clé URL et valeur 1. Modifier la clé modifie l'axe du résultat.",
      "objective": "Choisir des couples adaptés à l'objectif métier.",
      "example": "Pour compter les visites par URL, émettre (URL,1) ; pour sommer des ventes, émettre (ville,prix).",
      "pitfall": "La valeur 1 compte des événements, pas des montants.",
      "hint": "Que doit représenter le résultat pour chaque clé ?"
    },
    {
      "chapter": "mr",
      "id": "yarn",
      "title": "MRv1, YARN et ressources",
      "source": "49–54",
      "summary": "MRv1 centralise planification, suivi et ressources dans JobTracker ; TaskTrackers exécutent les tâches selon des slots Map/Reduce rigides. YARN sépare ResourceManager global, NodeManager local et ApplicationMaster par application. Un container YARN alloue des ressources ; Docker fournit un environnement isolé.",
      "objective": "Associer les responsabilités de MRv1 et YARN.",
      "example": "Le ResourceManager arbitre ; l'ApplicationMaster négocie et suit son application ; le NodeManager exécute localement.",
      "pitfall": "Un conteneur YARN est une allocation de ressources, pas nécessairement un conteneur Docker.",
      "hint": "Le rôle est-il global, local au nœud ou propre à l'application ?"
    },
    {
      "chapter": "mr",
      "id": "limites",
      "title": "Limites du traitement batch MapReduce",
      "source": "65–67",
      "summary": "MapReduce a des coûts de démarrage, d'ordonnancement et de matérialisation sur disque ; les calculs itératifs et interactifs sont moins naturels. Spark est évoqué comme moteur plus flexible pour les pipelines multi-étapes, sans approfondissement hors du support.",
      "objective": "Identifier les workloads mal adaptés à MapReduce.",
      "example": "Un algorithme itératif répète des étapes et matérialise des résultats intermédiaires.",
      "pitfall": "Le calcul batch distribué ne garantit pas une faible latence.",
      "hint": "Comparez le délai attendu avec les coûts de démarrage et d'E/S."
    },
    {
      "chapter": "nosql",
      "id": "choix",
      "title": "SQL, NoSQL et propriétés ACID",
      "source": "242–245a, 267–268",
      "summary": "Le choix repose sur la structure, les accès, le rythme, les garanties et le coût. SQL reste pertinent pour contraintes, jointures et transactions. ACID : atomicité (tout ou rien), cohérence (intégrité), isolation (concurrence selon le niveau), durabilité (changements validés conservés). NoSQL n'implique ni absence de structure ni absence de transactions. La persistance polyglotte combine des moteurs, au prix d'intégration et de synchronisation.",
      "objective": "Comparer SQL et NoSQL et distinguer ACID.",
      "example": "Une commande et une baisse de stock doivent réussir ensemble ou être annulées ensemble.",
      "pitfall": "NoSQL ne signifie pas absence de transactions ni de schéma.",
      "hint": "Identifiez la garantie exacte attendue de l'opération."
    },
    {
      "chapter": "nosql",
      "id": "distribution",
      "title": "Scalabilité, points chauds et partitions",
      "source": "246–247b",
      "summary": "Renforcer ou distribuer selon le goulot mesuré. Un point chaud concentre les accès sur un nœud. Les partitions sont logiques ; les réplicas en sont des copies. La disponibilité des opérations après panne dépend aussi des seuils et garanties du moteur.",
      "objective": "Analyser la charge, les partitions et leurs copies.",
      "example": "Un nœud limité à 1 200 requêtes/s reçoit 60 % des accès : plafond théorique global de 2 000 requêtes/s.",
      "pitfall": "Un cluster ne multiplie pas automatiquement le débit par le nombre de nœuds.",
      "hint": "Repérez le nœud qui sature en premier."
    },
    {
      "chapter": "nosql",
      "id": "cap",
      "title": "Théorème CAP et garanties",
      "source": "248–250",
      "summary": "CAP porte sur la coupure de communication entre nœuds vivants. C : comportement comme une copie unique à jour (linéarisabilité). A : chaque requête à un nœud non défaillant obtient finalement une réponse valide. P : fonctionnement malgré partition réseau. En présence de partition, C et A peuvent être incompatibles pour les opérations concernées. C de CAP est distinct de C d'ACID.",
      "objective": "Justifier le compromis C/A pendant une coupure réseau.",
      "example": "A confirme une écriture, B ne reçoit pas la modification et répond avec une valeur ancienne.",
      "pitfall": "CAP n'est pas une règle permanente « deux lettres sur trois ».",
      "hint": "Les nœuds communiquent-ils et la réponse est-elle à jour après l'écriture confirmée ?"
    },
    {
      "chapter": "nosql",
      "id": "familles",
      "title": "Les quatre familles et les modèles d'accès",
      "source": "244, 244a, 251, 264–266",
      "summary": "Clé–valeur : accès direct par identifiant (Redis). Document : objet complet et attributs variables (MongoDB). Colonnes larges : partitions et intervalles prévisibles (Cassandra). Graphe : relations et chemins (Neo4j). Choisir selon la requête dominante et vérifier la charge réelle.",
      "objective": "Choisir le modèle selon l'accès dominant.",
      "example": "Une session lue par identifiant, une fiche variable, des mesures par intervalle et des parcours de liens conduisent à des modèles différents.",
      "pitfall": "Un modèle adapté à une requête n'est pas universellement supérieur.",
      "hint": "Identifiez si la requête porte sur une clé, un objet, une plage ou un chemin."
    },
    {
      "chapter": "nosql",
      "id": "redis",
      "title": "Redis, sessions et expiration",
      "source": "252–255",
      "summary": "SET clé valeur EX secondes écrit avec expiration ; GET lit, TTL indique la durée restante et DEL supprime. Le navigateur conserve un identifiant de session et le serveur retrouve l'état associé. La lecture ne renouvelle pas automatiquement la durée. Recherche par attribut moins naturelle dans le modèle minimal.",
      "objective": "Comprendre les sessions, la lecture par clé et l'expiration.",
      "example": "SET session:Z \"actif\" EX 120 fixe une durée de vie de deux minutes.",
      "pitfall": "GET ne prolonge pas automatiquement le TTL.",
      "hint": "Distinguez stockage, lecture, durée restante et suppression."
    },
    {
      "chapter": "nosql",
      "id": "cassandra",
      "title": "Cassandra : partition et clustering",
      "source": "259–261",
      "summary": "La clé de partition détermine le groupe logique et influence les nœuds responsables. La clé de clustering ordonne les lignes dans ce groupe. Regrouper par machine et jour évite une partition contenant des années de mesures. Wide-column ne signifie pas une colonne physique par serveur.",
      "objective": "Déterminer les clés de partition et de clustering.",
      "example": "PRIMARY KEY ((serre,jour),ts) regroupe une serre et un jour, puis ordonne les mesures par ts.",
      "pitfall": "Wide-column ne signifie pas une colonne par serveur.",
      "hint": "Quelle clé identifie le groupe et laquelle ordonne ses lignes ?"
    },
    {
      "chapter": "nosql",
      "id": "graphe",
      "title": "Neo4j, graphe et lecture de motifs",
      "source": "262–263",
      "summary": "Un graphe contient des nœuds (entités) et des relations (liens), tous deux pouvant porter des propriétés. Un parcours suit les relations pour trouver des voisins et chemins. Cypher exprime un motif ; le sens des liens est significatif.",
      "objective": "Interpréter les nœuds, les relations et les motifs.",
      "example": "Un trajet suit plusieurs relations RELIE_À entre des gares.",
      "pitfall": "Une relation peut porter des propriétés ; elle n'est pas seulement un identifiant.",
      "hint": "Quel est le point de départ et quelles relations suivent les chemins ?"
    },
    {
      "chapter": "nosql",
      "id": "document",
      "title": "Documents, JSON, BSON et identifiants",
      "source": "256–258, 269–271",
      "summary": "MongoDB : base → collection → document → champs. BSON est une représentation binaire avec des types supplémentaires (Date, ObjectId). JSON est textuel ; ObjectId(...) dans mongosh n'est pas du JSON strict. _id est unique dans une collection et sa valeur et son type comptent. Les documents peuvent contenir objets et tableaux.",
      "objective": "Lire un document BSON et ses champs imbriqués.",
      "example": "{_id:9,specs:{ram:16}} contient un sous-document specs.",
      "pitfall": "Un identifiant numérique 9 n'est pas la chaîne \"9\".",
      "hint": "Vérifiez la hiérarchie, le chemin du champ et le type."
    },
    {
      "chapter": "nosql",
      "id": "validation",
      "title": "Validation des documents",
      "source": "272",
      "summary": "$jsonSchema permet de définir des champs requis, des types BSON et des contraintes. required impose la présence ; bsonType contrôle le type ; minimum fixe une borne inclusive. La validation complète les règles métier de l'application.",
      "objective": "Distinguer présence, type et contrainte de valeur.",
      "example": "required:[\"price\"] impose sa présence ; minimum:0 impose une borne sur sa valeur numérique.",
      "pitfall": "Un schéma flexible peut tout de même imposer des règles.",
      "hint": "Distinguez champ absent, mauvais type et valeur hors limite."
    },
    {
      "chapter": "nosql",
      "id": "modelisation",
      "title": "Embedding et Referencing",
      "source": "274–276",
      "summary": "Embedding intègre les données petites, bornées et lues ensemble ; facilite la lecture et l'atomicité d'une modification sur un document. Referencing relie des documents autonomes, utiles pour listes croissantes, pagination ou entités partagées. MongoDB n'impose pas automatiquement de clé étrangère entre collections.",
      "objective": "Choisir entre imbrication et référence selon les accès.",
      "example": "De petites dimensions consultées avec leur produit sont imbriquées ; des avis nombreux et paginés sont référencés.",
      "pitfall": "Une référence MongoDB n'impose pas automatiquement une clé étrangère.",
      "hint": "Évaluez croissance, fréquence de lecture conjointe et partage."
    },
    {
      "chapter": "nosql",
      "id": "crud",
      "title": "CRUD, recherche et projection",
      "source": "279–280",
      "summary": "insertOne ajoute un document ; insertMany en ajoute plusieurs. findOne renvoie un document ou null ; find renvoie un curseur. Le premier argument est le filtre, le second la projection. Conditions au même niveau : ET implicite. $gte signifie supérieur ou égal. La projection inclut les champs à 1 et peut exclure _id avec 0.",
      "objective": "Interpréter les filtres et les projections.",
      "example": "find({price:{$gte:30}},{_id:0,name:1}) filtre puis ne retourne que le nom.",
      "pitfall": "Le deuxième argument de find est une projection, pas un autre filtre.",
      "hint": "Séparez critères de sélection et champs affichés."
    },
    {
      "chapter": "nosql",
      "id": "modif",
      "title": "Mises à jour, suppression et résultats",
      "source": "281",
      "summary": "updateOne applique une modification au document ciblé ; $set affecte une nouvelle valeur ; $inc applique une variation relative positive ou négative. deleteOne supprime au maximum un document. matchedCount, modifiedCount et deletedCount contrôlent les effets.",
      "objective": "Prévoir l'effet d'une mise à jour et lire son résultat.",
      "example": "Un stock de 10 modifié par $inc:{stock:-3} devient 7.",
      "pitfall": "matchedCount et modifiedCount peuvent différer.",
      "hint": "Distinguez remplacement de valeur, variation et effet mesuré."
    },
    {
      "chapter": "nosql",
      "id": "pages",
      "title": "Tri, pagination et ordre stable",
      "source": "280, 282",
      "summary": "sort({champ:1}) trie en ordre croissant, -1 décroissant. limit(n) borne le nombre de résultats ; skip(n) saute des entrées. Un ordre stable comme _id rend les pages reproductibles ; de grands décalages ont un coût. La pagination par clé reprend après le dernier _id.",
      "objective": "Construire une pagination stable et interpréter le tri.",
      "example": "Avec trois résultats par page, la troisième page ignore six résultats.",
      "pitfall": "Sans ordre stable, les pages peuvent être incohérentes.",
      "hint": "Déterminez l'ordre puis le nombre de résultats précédents."
    },
    {
      "chapter": "nosql",
      "id": "index",
      "title": "Index simples, plans et index composés",
      "source": "283–284",
      "summary": "createIndex({champ:1}) crée un index. explain(\"executionStats\") permet d'observer le plan : IXSCAN parcourt un index, COLLSCAN parcourt la collection. Un index consomme de l'espace et doit être maintenu en écriture. Un index composé suit l'ordre des champs ; le préfixe est important. Le moteur peut sélectionner un autre plan.",
      "objective": "Choisir un index à partir d'un filtre et d'un tri.",
      "example": "Un index {brand:1,price:-1} peut servir à filtrer une marque et trier ses prix.",
      "pitfall": "Un index n'est ni gratuit en écriture ni garanti d'être utilisé.",
      "hint": "Repérez le premier champ de l'index et les opérations dominantes."
    }
  ],
  "questions": [
    {
      "id": "q001",
      "theme": "decision",
      "chapter": "intro",
      "level": 1,
      "type": "qcm",
      "prompt": "Un capteur de pression signale une valeur inhabituelle. Quelle action traduit le mieux la distinction entre anomalie et panne ?",
      "options": [
        "Ignorer le signal jusqu'à la prochaine panne",
        "Déclarer immédiatement une panne certaine",
        "Arrêter automatiquement chaque machine",
        "Vérifier le contexte avant de choisir l'action"
      ],
      "correct": [
        3
      ],
      "explanation": "L'anomalie est un écart au comportement attendu ; l'alerte demande une vérification. La panne correspond à une fonction non assurée."
    },
    {
      "id": "q002",
      "theme": "decision",
      "chapter": "intro",
      "level": 2,
      "type": "qcm",
      "prompt": "Un tableau de bord affiche des mesures exactes avec 25 minutes de retard, alors que l'opérateur doit agir en 10 secondes. Quelle propriété manque principalement ?",
      "options": [
        "La précision du capteur",
        "La capacité de stockage",
        "La fraîcheur des données",
        "La variété des formats"
      ],
      "correct": [
        2
      ],
      "explanation": "Une mesure correcte mais périmée ne peut pas éclairer cette décision en temps utile."
    },
    {
      "id": "q003",
      "theme": "decision",
      "chapter": "intro",
      "level": 2,
      "type": "multi",
      "prompt": "Quels éléments permettent de vérifier qu'une plateforme d'alertes crée réellement de la valeur ?",
      "options": [
        "Compter uniquement les octets stockés",
        "Mesurer les alertes pertinentes et les faux positifs",
        "Observer l'effet des interventions",
        "Choisir le moteur le plus récent",
        "Mesurer le délai de bout en bout"
      ],
      "correct": [
        1,
        2,
        4
      ],
      "explanation": "La boucle data-driven relie mesure, détection, décision, action et évaluation. Le volume stocké ou la nouveauté d'un outil ne prouvent pas la valeur."
    },
    {
      "id": "q004",
      "theme": "decision",
      "chapter": "intro",
      "level": 3,
      "type": "open",
      "prompt": "Une usine veut arrêter un convoyeur dès qu'une vibration anormale apparaît. Discutez cette règle et proposez une décision mieux fondée.",
      "explanation": "Une anomalie signale un écart, pas nécessairement une panne. Vérifier la fraîcheur, la tendance, la charge et les autres mesures. Arrêter si le risque est confirmé ; surveiller si l'incertitude subsiste. Mesurer ensuite les effets de l'action.",
      "criteria": [
        "Distinguer anomalie, alerte et panne",
        "Mobiliser contexte et qualité",
        "Justifier une décision et son évaluation"
      ]
    },
    {
      "id": "q005",
      "theme": "decision",
      "chapter": "intro",
      "level": 2,
      "type": "bool",
      "prompt": "Une alerte prouve à elle seule que la machine ne remplit plus sa fonction.",
      "options": [
        "Vrai",
        "Faux"
      ],
      "correct": [
        1
      ],
      "explanation": "Une alerte est une demande de vérification ; seule une analyse du contexte permet de confirmer une panne."
    },
    {
      "id": "q006",
      "theme": "dimension",
      "chapter": "intro",
      "level": 2,
      "type": "number",
      "prompt": "2 500 capteurs transmettent chacun 8 messages de 400 octets par seconde. Quel est le débit en Mo/s (unités décimales) ?",
      "answer": 8.0,
      "explanation": "2500 × 8 × 400 = 8 000 000 octets/s, soit 8 Mo/s."
    },
    {
      "id": "q007",
      "theme": "dimension",
      "chapter": "intro",
      "level": 2,
      "type": "number",
      "prompt": "Un flux constant de 25 Mo/s doit être conservé pendant 10 jours, sans réplication. Quel volume brut en To ?",
      "answer": 21.6,
      "explanation": "25 × 86 400 × 10 / 1 000 000 = 21,6 To."
    },
    {
      "id": "q008",
      "theme": "dimension",
      "chapter": "intro",
      "level": 3,
      "type": "number",
      "prompt": "Le volume brut est de 12 To. On conserve trois exemplaires et on prévoit une marge de 20 % sur ce stockage. Quel volume planifier en To ?",
      "answer": 43.2,
      "explanation": "12 × 3 × 1,20 = 43,2 To. La marge s'applique au stockage répliqué."
    },
    {
      "id": "q009",
      "theme": "dimension",
      "chapter": "intro",
      "level": 2,
      "type": "qcm",
      "prompt": "Le p95 des temps de réponse d'une API vaut 4 s. Quelle interprétation est correcte ?",
      "options": [
        "Toutes les requêtes se terminent en 4 s",
        "La moyenne vaut nécessairement 4 s",
        "95 % des requêtes durent exactement 4 s",
        "Au moins 95 % des temps mesurés sont au plus de 4 s"
      ],
      "correct": [
        3
      ],
      "explanation": "Le p95 est un percentile et non une moyenne, un maximum ou une durée identique pour tous."
    },
    {
      "id": "q010",
      "theme": "dimension",
      "chapter": "intro",
      "level": 3,
      "type": "qcm",
      "prompt": "Un serveur absorbe 90 Mo/s pour un besoin de 70 Mo/s, mais ne dispose que de 10 To pour 60 To requis. Quel verdict est défendable ?",
      "options": [
        "Le serveur est validé si son CPU est puissant",
        "La capacité n'a aucun effet si le débit est élevé",
        "Le candidat est insuffisant malgré son débit satisfaisant",
        "Le débit suffit à valider l'architecture"
      ],
      "correct": [
        2
      ],
      "explanation": "Une seule contrainte critique non satisfaite suffit à rejeter le candidat. La latence et la résilience doivent aussi être testées."
    },
    {
      "id": "q011",
      "theme": "qualite",
      "chapter": "intro",
      "level": 1,
      "type": "qcm",
      "prompt": "Une application combine des images, des journaux et des mesures numériques. Quel V décrit directement cette situation ?",
      "options": [
        "Variété",
        "Véracité",
        "Valeur",
        "Volume"
      ],
      "correct": [
        0
      ],
      "explanation": "La variété concerne les structures et formats hétérogènes, indépendamment de leur volume."
    },
    {
      "id": "q012",
      "theme": "qualite",
      "chapter": "intro",
      "level": 2,
      "type": "qcm",
      "prompt": "Une température absente est remplacée par zéro sans contrôle. Quel risque apparaît ?",
      "options": [
        "Une fausse alerte due à une confusion entre absence et mesure",
        "Une augmentation de la réplication",
        "Une diminution certaine du stockage",
        "Une hausse automatique du débit"
      ],
      "correct": [
        0
      ],
      "explanation": "Le zéro peut être une valeur réelle ; l'absence signale une donnée manquante. Les confondre dégrade la véracité."
    },
    {
      "id": "q013",
      "theme": "qualite",
      "chapter": "intro",
      "level": 2,
      "type": "multi",
      "prompt": "Quelles observations relèvent d'un problème de véracité ?",
      "options": [
        "La coexistence de textes et d'images",
        "Un historique de 80 To",
        "Une dérive non détectée",
        "Un capteur silencieux",
        "Un horodatage périmé"
      ],
      "correct": [
        2,
        3,
        4
      ],
      "explanation": "La véracité concerne la qualité et la fiabilité. Le volume et la variété sont d'autres dimensions."
    },
    {
      "id": "q014",
      "theme": "qualite",
      "chapter": "intro",
      "level": 3,
      "type": "open",
      "prompt": "Une équipe affirme que son système est Big Data car il reçoit un million d'événements par jour. Discutez cette affirmation.",
      "explanation": "Le nombre seul ne suffit pas. Mesurer le débit, la taille des messages, la rétention, le délai, la qualité et la valeur attendue. Comparer ensuite les exigences à la capacité d'une solution simple et tester les risques.",
      "criteria": [
        "Refuser le seuil universel",
        "Identifier des mesures concrètes",
        "Relier mesures et choix d'architecture"
      ]
    },
    {
      "id": "q015",
      "theme": "echelle",
      "chapter": "intro",
      "level": 1,
      "type": "qcm",
      "prompt": "Une machine passe de 16 à 64 cœurs sans ajout de serveur. Quelle stratégie est utilisée ?",
      "options": [
        "Partitionnement",
        "Scale-up",
        "Scale-out",
        "Réplication"
      ],
      "correct": [
        1
      ],
      "explanation": "Les ressources augmentent sur la même machine : scalabilité verticale."
    },
    {
      "id": "q016",
      "theme": "echelle",
      "chapter": "intro",
      "level": 2,
      "type": "qcm",
      "prompt": "Après avoir ajouté des serveurs, la majorité des opérations reste sur un seul nœud. Pourquoi le gain est-il limité ?",
      "options": [
        "Le nombre de machines fixe la latence",
        "La charge n'est pas réellement répartie",
        "Le volume logique a nécessairement augmenté",
        "La réplication interdit le parallélisme"
      ],
      "correct": [
        1
      ],
      "explanation": "Le scale-out exige une répartition effective des données ou des traitements. Un goulot local peut limiter le gain."
    },
    {
      "id": "q017",
      "theme": "echelle",
      "chapter": "intro",
      "level": 2,
      "type": "qcm",
      "prompt": "Une suppression accidentelle est propagée à toutes les copies. Quelle distinction explique ce résultat ?",
      "options": [
        "Le scale-up rend la suppression impossible",
        "Une copie sur un autre serveur est toujours indépendante",
        "Le partitionnement protège toujours les anciennes versions",
        "La réplication n'est pas une sauvegarde historique"
      ],
      "correct": [
        3
      ],
      "explanation": "La réplication préserve surtout la disponibilité face aux pannes ; elle peut propager une modification erronée."
    },
    {
      "id": "q018",
      "theme": "echelle",
      "chapter": "intro",
      "level": 3,
      "type": "open",
      "prompt": "Un service fonctionne sur un nœud unique. Sa capacité suffit aujourd'hui, mais il doit continuer après la perte d'une machine. Proposez une évolution et les tests nécessaires.",
      "explanation": "Un scale-up seul ne résout pas le point de panne. Une architecture distribuée avec copies et mécanismes de reprise est candidate. Tester la perte d'un nœud, le délai, le débit sous charge et le coût avant validation.",
      "criteria": [
        "Identifier le point de panne",
        "Justifier distribution et redondance",
        "Proposer des tests reproductibles"
      ]
    },
    {
      "id": "q019",
      "theme": "modes",
      "chapter": "intro",
      "level": 1,
      "type": "qcm",
      "prompt": "Un rapport de consommation est recalculé chaque nuit sur les relevés de la journée. Quel mode est naturel ?",
      "options": [
        "Batch",
        "Réplication seule",
        "Streaming obligatoire",
        "Accès clé–valeur uniquement"
      ],
      "correct": [
        0
      ],
      "explanation": "Le délai quotidien autorise un traitement complet par lot."
    },
    {
      "id": "q020",
      "theme": "modes",
      "chapter": "intro",
      "level": 2,
      "type": "qcm",
      "prompt": "Un paiement suspect doit être détecté en quelques secondes ; un bilan est établi chaque fin de mois. Quel choix est adapté ?",
      "options": [
        "Réplication à la place des traitements",
        "Batch mensuel pour les deux",
        "Streaming pour le bilan uniquement",
        "Streaming pour l'alerte et batch pour le bilan"
      ],
      "correct": [
        3
      ],
      "explanation": "Les deux modes peuvent coexister selon les délais et les objectifs."
    },
    {
      "id": "q021",
      "theme": "modes",
      "chapter": "intro",
      "level": 2,
      "type": "multi",
      "prompt": "Dans un pipeline IA industriel, quels éléments doivent être suivis après déploiement ?",
      "options": [
        "Latence et effet réel",
        "Uniquement la taille du code",
        "Dérive du modèle",
        "Qualité des données",
        "Uniquement le nombre de serveurs"
      ],
      "correct": [
        0,
        2,
        3
      ],
      "explanation": "Le cours relie monitoring des données, du modèle, du temps de réponse et de l'effet sur la décision."
    },
    {
      "id": "q022",
      "theme": "modes",
      "chapter": "intro",
      "level": 3,
      "type": "open",
      "prompt": "Une équipe dispose d'un modèle précis mais ses prédictions arrivent trop tard. Expliquez pourquoi améliorer uniquement le modèle ne suffit pas.",
      "explanation": "La latence peut provenir de la collecte, du transport, de l'attente, du calcul ou du service. Mesurer chaque étape, vérifier qualité et fraîcheur, puis corriger le goulot et mesurer l'effet réel.",
      "criteria": [
        "Identifier plusieurs étapes",
        "Distinguer modèle et infrastructure",
        "Proposer une mesure de bout en bout"
      ]
    },
    {
      "id": "q023",
      "theme": "hadoop",
      "chapter": "hdfs",
      "level": 1,
      "type": "qcm",
      "prompt": "Un job attend de la mémoire disponible alors que ses fichiers sont déjà stockés. Quel composant est directement concerné par l'allocation ?",
      "options": [
        "YARN",
        "HDFS",
        "FsImage",
        "Le Reducer uniquement"
      ],
      "correct": [
        0
      ],
      "explanation": "YARN gère les ressources du cluster ; HDFS conserve les données."
    },
    {
      "id": "q024",
      "theme": "hadoop",
      "chapter": "hdfs",
      "level": 2,
      "type": "multi",
      "prompt": "Quels défis sont propres à la conception d'un cluster distribué dans le cours ?",
      "options": [
        "Une mémoire physique unique partagée par tous",
        "Coordination par réseau",
        "Hétérogénéité et concurrence",
        "Pannes partielles",
        "L'absence de toute sécurité"
      ],
      "correct": [
        1,
        2,
        3
      ],
      "explanation": "Les machines autonomes doivent coopérer malgré les différences et les pannes ; elles ne partagent pas une mémoire centrale."
    },
    {
      "id": "q025",
      "theme": "hadoop",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Un ingénieur annonce que Hadoop et HDFS sont deux noms du même outil. Quelle correction apporter ?",
      "options": [
        "Hadoop est uniquement un format de fichier",
        "Hadoop est uniquement une base NoSQL",
        "HDFS planifie toutes les ressources",
        "HDFS est le composant de stockage de l'écosystème Hadoop"
      ],
      "correct": [
        3
      ],
      "explanation": "Hadoop regroupe des responsabilités distinctes : stockage, ressources et traitement."
    },
    {
      "id": "q026",
      "theme": "hadoop",
      "chapter": "hdfs",
      "level": 2,
      "type": "number",
      "prompt": "Lire 900 Mo à 30 Mo/s sur un disque prend combien de secondes, sans surcoût ?",
      "answer": 30.0,
      "explanation": "900 / 30 = 30 s. Les unités doivent être cohérentes."
    },
    {
      "id": "q027",
      "theme": "hadoop",
      "chapter": "hdfs",
      "level": 3,
      "type": "number",
      "prompt": "Un fichier de 900 Mo est réparti équitablement sur 3 disques lisant chacun 30 Mo/s simultanément. Durée idéale en secondes ?",
      "answer": 10.0,
      "explanation": "900 / (3 × 30) = 10 s. Ce gain suppose une parallélisation parfaite, sans réseau ni coordination supplémentaire."
    },
    {
      "id": "q028",
      "theme": "blocs",
      "chapter": "hdfs",
      "level": 1,
      "type": "qcm",
      "prompt": "Quel usage est le plus cohérent avec HDFS ?",
      "options": [
        "Modifier aléatoirement des champs à la milliseconde",
        "Garantir une transaction bancaire entre lignes",
        "Relire de grands fichiers de logs pour des bilans",
        "Gérer des sessions interactives par clé"
      ],
      "correct": [
        2
      ],
      "explanation": "HDFS privilégie les grands flux séquentiels et le débit global, pas les petites modifications interactives."
    },
    {
      "id": "q029",
      "theme": "blocs",
      "chapter": "hdfs",
      "level": 2,
      "type": "number",
      "prompt": "Un fichier de 350 MiB est découpé en blocs de 128 MiB. Combien de blocs logiques ?",
      "answer": 3.0,
      "explanation": "Plafond de 350/128 = 3. Tailles : 128, 128 et 94 MiB."
    },
    {
      "id": "q030",
      "theme": "blocs",
      "chapter": "hdfs",
      "level": 2,
      "type": "number",
      "prompt": "Un fichier de 350 MiB est découpé en blocs de 128 MiB. Quelle taille utile du dernier bloc en MiB ?",
      "answer": 94.0,
      "explanation": "350 − 2 × 128 = 94 MiB ; le dernier bloc n'est pas rempli artificiellement."
    },
    {
      "id": "q031",
      "theme": "blocs",
      "chapter": "hdfs",
      "level": 3,
      "type": "number",
      "prompt": "Deux fichiers de 129 et 255 MiB, blocs de 128 MiB, facteur 3. Combien d'exemplaires de blocs au total ?",
      "answer": 12.0,
      "explanation": "Chaque fichier possède 2 blocs. (2 + 2) × 3 = 12 exemplaires ; ne pas fusionner les fins de fichiers."
    },
    {
      "id": "q032",
      "theme": "blocs",
      "chapter": "hdfs",
      "level": 3,
      "type": "number",
      "prompt": "Un fichier de 350 MiB est complètement répliqué avec un facteur 3. Quel volume utile total des copies en MiB, hors métadonnées ?",
      "answer": 1050.0,
      "explanation": "350 × 3 = 1050 MiB. Le dernier bloc n'occupe que les octets utiles."
    },
    {
      "id": "q033",
      "theme": "blocs",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Pourquoi HDFS préfère-t-il de grands blocs ?",
      "options": [
        "Fixer un nombre identique de blocs par fichier",
        "Supprimer le besoin de réplication",
        "Garantir une latence minimale pour une modification ponctuelle",
        "Réduire le coût des métadonnées et favoriser la lecture séquentielle"
      ],
      "correct": [
        3
      ],
      "explanation": "De grands blocs réduisent le nombre de métadonnées à gérer pour un même volume."
    },
    {
      "id": "q034",
      "theme": "blocs",
      "chapter": "hdfs",
      "level": 2,
      "type": "bool",
      "prompt": "Le dernier bloc HDFS d’un fichier occupe toujours la taille maximale configurée.",
      "options": [
        "Vrai",
        "Faux"
      ],
      "correct": [
        1
      ],
      "explanation": "Il n’occupe que l’espace réellement utilisé."
    },
    {
      "id": "q035",
      "theme": "roles",
      "chapter": "hdfs",
      "level": 1,
      "type": "qcm",
      "prompt": "Un client connaît le nom d'un fichier mais ignore les emplacements de ses blocs. À qui s'adresse-t-il d'abord ?",
      "options": [
        "NameNode",
        "Un Reducer",
        "ApplicationMaster",
        "JournalNode"
      ],
      "correct": [
        0
      ],
      "explanation": "Le NameNode fournit les métadonnées fichier → blocs → DataNodes."
    },
    {
      "id": "q036",
      "theme": "roles",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Un DataNode envoie la liste des blocs qu'il conserve. Quel mécanisme est utilisé ?",
      "options": [
        "Block report",
        "Shuffle",
        "Checkpoint",
        "Heartbeat uniquement"
      ],
      "correct": [
        0
      ],
      "explanation": "Le block report décrit les blocs hébergés ; le heartbeat indique périodiquement que le nœud est vivant."
    },
    {
      "id": "q037",
      "theme": "roles",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Quel risque le transfert de toutes les données à travers le NameNode introduirait-il ?",
      "options": [
        "Un goulot d'étranglement central",
        "Un facteur de réplication nul",
        "Une réduction obligatoire du nombre de blocs",
        "Une disparition des métadonnées à chaque lecture"
      ],
      "correct": [
        0
      ],
      "explanation": "Le découplage entre métadonnées et données évite de centraliser le trafic utilisateur."
    },
    {
      "id": "q038",
      "theme": "roles",
      "chapter": "hdfs",
      "level": 3,
      "type": "open",
      "prompt": "Un DataNode ne transmet plus de heartbeat. Expliquez comment le système réagit, du diagnostic à la restauration de la redondance.",
      "explanation": "Le NameNode détecte l'indisponibilité, cesse de confier de nouvelles E/S au nœud, retire ses copies de celles disponibles et programme la re-réplication des blocs sous-répliqués à partir des copies restantes.",
      "criteria": [
        "Détection et exclusion",
        "Identification des blocs sous-répliqués",
        "Reconstitution des copies ailleurs"
      ]
    },
    {
      "id": "q039",
      "theme": "pannes",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Trois copies d'un bloc sont sur trois machines du même rack. Quelle faiblesse subsiste ?",
      "options": [
        "Une panne de disque efface nécessairement toutes les métadonnées",
        "Le fichier est forcément découpé en trois blocs",
        "Le facteur logique devient un",
        "Une panne de rack peut rendre toutes les copies indisponibles"
      ],
      "correct": [
        3
      ],
      "explanation": "La diversité des machines ne suffit pas face à un domaine de panne commun."
    },
    {
      "id": "q040",
      "theme": "pannes",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Un bloc est disponible sur le rack local et sur un rack distant. Quelle copie privilégier normalement pour la lecture ?",
      "options": [
        "Celle dont le nom est le plus court",
        "Les deux obligatoirement",
        "La plus proche",
        "La plus éloignée"
      ],
      "correct": [
        2
      ],
      "explanation": "La proximité réduit les échanges réseau, la latence et favorise le débit utile."
    },
    {
      "id": "q041",
      "theme": "pannes",
      "chapter": "hdfs",
      "level": 2,
      "type": "number",
      "prompt": "Bloc X : N1, N2, N3 ; bloc Y : N2, N3, N4. N2 et N3 tombent. Combien d'exemplaires de X restent disponibles ?",
      "answer": 1.0,
      "explanation": "Seul N1 conserve X ; N4 ne conserve que Y."
    },
    {
      "id": "q042",
      "theme": "pannes",
      "chapter": "hdfs",
      "level": 3,
      "type": "open",
      "prompt": "Dans un cluster à deux racks, toutes les copies des blocs d'un fichier sont sur le premier rack. Proposez une correction et expliquez son coût.",
      "explanation": "Répartir les réplicas sur des racks distincts selon la politique de placement. Cela réduit le risque de perte simultanée, mais les écritures inter-racks utilisent de la bande passante. Tester la panne d'un rack et le débit.",
      "criteria": [
        "Identifier la panne corrélée",
        "Proposer un placement réparti",
        "Expliquer le compromis réseau"
      ]
    },
    {
      "id": "q043",
      "theme": "meta",
      "chapter": "hdfs",
      "level": 1,
      "type": "qcm",
      "prompt": "Quel fichier décrit les changements de métadonnées depuis la dernière image cohérente ?",
      "options": [
        "Un bloc de données utilisateur",
        "EditLog",
        "FsImage uniquement",
        "Un fichier de sortie Reduce"
      ],
      "correct": [
        1
      ],
      "explanation": "EditLog enregistre les modifications ; FsImage représente un état persistant."
    },
    {
      "id": "q044",
      "theme": "meta",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Un administrateur possède un Secondary NameNode et pense disposer d'un basculement automatique. Pourquoi est-ce faux ?",
      "options": [
        "Le Secondary stocke tous les blocs",
        "Le Secondary sert seulement à exécuter Map",
        "Le Secondary produit des checkpoints, pas une relève automatique",
        "Le Secondary remplace les DataNodes"
      ],
      "correct": [
        2
      ],
      "explanation": "La haute disponibilité moderne s'appuie sur un Standby NameNode suffisamment synchronisé."
    },
    {
      "id": "q045",
      "theme": "meta",
      "chapter": "hdfs",
      "level": 2,
      "type": "multi",
      "prompt": "Quels composants appartiennent au mécanisme HA présenté ?",
      "options": [
        "Des slots Map pour stocker les métadonnées",
        "Un Reducer de secours",
        "JournalNodes partageant les edits",
        "ZooKeeper/ZKFC pour automatiser le basculement",
        "Active et Standby NameNodes"
      ],
      "correct": [
        2,
        3,
        4
      ],
      "explanation": "HA sépare la relève des métadonnées du traitement MapReduce."
    },
    {
      "id": "q046",
      "theme": "meta",
      "chapter": "hdfs",
      "level": 3,
      "type": "open",
      "prompt": "Comparez les objectifs d'un checkpoint et d'une architecture Active/Standby.",
      "explanation": "Le checkpoint maintient une image cohérente en fusionnant FsImage et EditLog. Active/Standby vise la continuité de service du NameNode ; le Standby suit les edits partagés et peut prendre la relève. Le checkpoint seul n'assure pas le failover.",
      "criteria": [
        "Expliquer checkpoint",
        "Expliquer HA et edits partagés",
        "Distinguer les deux garanties"
      ]
    },
    {
      "id": "q047",
      "theme": "lecture",
      "chapter": "hdfs",
      "level": 2,
      "type": "order",
      "prompt": "Remettez dans l'ordre les étapes de lecture d'un fichier HDFS.",
      "steps": [
        "open() et RPC vers le NameNode",
        "Réception des métadonnées de localisation",
        "read() auprès des DataNodes",
        "close() après la lecture"
      ],
      "explanation": "On obtient d'abord les métadonnées, puis on lit les données sans faire transiter les blocs par le NameNode."
    },
    {
      "id": "q048",
      "theme": "lecture",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Dans la lecture HDFS, que fournit FSDataInputStream ?",
      "options": [
        "Le planning de ressources",
        "Le journal des modifications du namespace",
        "Le facteur de réplication par défaut",
        "Un flux de données des blocs"
      ],
      "correct": [
        3
      ],
      "explanation": "FSDataInputStream permet de lire les blocs en flux continu."
    },
    {
      "id": "q049",
      "theme": "lecture",
      "chapter": "hdfs",
      "level": 1,
      "type": "qcm",
      "prompt": "Quel est le sens d'un RPC dans ce contexte ?",
      "options": [
        "Appel d'une méthode à distance",
        "Réplication par trois",
        "Tri des paires intermédiaires",
        "Copie physique d'un bloc"
      ],
      "correct": [
        0
      ],
      "explanation": "Le client contacte le NameNode via un appel de procédure à distance."
    },
    {
      "id": "q050",
      "theme": "lecture",
      "chapter": "hdfs",
      "level": 3,
      "type": "open",
      "prompt": "Expliquez le chemin suivi par les métadonnées et celui suivi par les octets lors d'une lecture HDFS, puis justifiez la différence.",
      "explanation": "Le client demande les métadonnées au NameNode par RPC. Les octets sont lus directement depuis les DataNodes proches par le flux d'entrée. Séparer ces chemins évite de saturer le NameNode et réduit le trafic réseau.",
      "criteria": [
        "Chemin des métadonnées",
        "Chemin des données",
        "Justification en termes de débit et proximité"
      ]
    },
    {
      "id": "q051",
      "theme": "ecriture",
      "chapter": "hdfs",
      "level": 2,
      "type": "order",
      "prompt": "Ordonnez les étapes principales d'une écriture HDFS.",
      "steps": [
        "Demander create() au NameNode",
        "Obtenir les DataNodes cibles et former le pipeline",
        "Transmettre les paquets en chaîne",
        "Recevoir les accusés de réception",
        "Fermer le flux et signaler la fin"
      ],
      "explanation": "Le NameNode valide la création et coordonne les emplacements ; les données et les accusés circulent dans le pipeline."
    },
    {
      "id": "q052",
      "theme": "ecriture",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Avec un facteur de réplication 3, quel chemin représente le pipeline de données normal ?",
      "options": [
        "Client → DN1 → DN2 → DN3",
        "Client → NameNode → DN1 uniquement",
        "DN3 → NameNode → client",
        "Client → trois Reducers"
      ],
      "correct": [
        0
      ],
      "explanation": "Le premier DataNode reçoit les paquets et les transmet au suivant ; le NameNode ne transporte pas les octets."
    },
    {
      "id": "q053",
      "theme": "ecriture",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Quel rôle joue Ack Queue ?",
      "options": [
        "Choisir le Reducer d'une clé",
        "Conserver les paquets en attente de confirmation",
        "Définir le nombre de racks",
        "Conserver les noms de tous les fichiers"
      ],
      "correct": [
        1
      ],
      "explanation": "Les paquets restent connus tant que leurs accusés ne sont pas reçus."
    },
    {
      "id": "q054",
      "theme": "ecriture",
      "chapter": "hdfs",
      "level": 3,
      "type": "qcm",
      "prompt": "Le deuxième DataNode du pipeline échoue avant confirmation complète. Quelle réaction est attendue ?",
      "options": [
        "Reconfigurer le pipeline et reprendre les paquets non acquittés",
        "Supprimer le facteur de réplication",
        "Transférer le fichier entier au NameNode",
        "Considérer tous les paquets comme définitivement écrits"
      ],
      "correct": [
        0
      ],
      "explanation": "Le protocole permet une reprise grâce aux paquets non acquittés et restaure ensuite la réplication cible."
    },
    {
      "id": "q055",
      "theme": "ecriture",
      "chapter": "hdfs",
      "level": 3,
      "type": "open",
      "prompt": "Pourquoi la réplication seule ne suffit-elle pas à expliquer la fiabilité de l'écriture HDFS ?",
      "explanation": "Le pipeline, les accusés et les files d'attente permettent de connaître les paquets réellement confirmés. En cas de panne, le pipeline est reconfiguré et les paquets en attente sont repris. La réplication cible est ensuite restaurée.",
      "criteria": [
        "Rôle des accusés",
        "Rôle du pipeline et de la reprise",
        "Rôle complémentaire de la réplication"
      ]
    },
    {
      "id": "q056",
      "theme": "locality",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Le code d'un traitement pèse 100 Ko et l'entrée 6 Go sur N4. Quelle stratégie économise le plus de réseau si N4 dispose des ressources ?",
      "options": [
        "Exécuter le code sur N4",
        "Transférer les 6 Go vers le programme",
        "Transférer chaque bloc vers le NameNode",
        "Désactiver tous les réplicas"
      ],
      "correct": [
        0
      ],
      "explanation": "La data locality déplace le petit programme vers les données lourdes, lorsque les ressources le permettent."
    },
    {
      "id": "q057",
      "theme": "locality",
      "chapter": "hdfs",
      "level": 1,
      "type": "qcm",
      "prompt": "Sur un seul ordinateur, plusieurs daemons Hadoop et HDFS fonctionnent séparément. Quel mode est illustré ?",
      "options": [
        "Totalement distribué physiquement",
        "Streaming exclusivement",
        "Pseudo-distribué",
        "Local standalone à une JVM"
      ],
      "correct": [
        2
      ],
      "explanation": "Le pseudo-distribué reproduit plusieurs services sur une seule machine."
    },
    {
      "id": "q058",
      "theme": "locality",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Un TP lance NameNode et DataNodes dans des conteneurs Docker sur le même ordinateur. Que peut-on conclure ?",
      "options": [
        "Chaque conteneur est une machine physique",
        "Le réseau n'existe pas entre conteneurs",
        "On simule des services distincts, pas des pannes physiques indépendantes",
        "Les données sont toujours répliquées hors de l'ordinateur"
      ],
      "correct": [
        2
      ],
      "explanation": "Docker aide à comprendre les rôles et les communications, mais le poste physique reste commun."
    },
    {
      "id": "q059",
      "theme": "config",
      "chapter": "hdfs",
      "level": 1,
      "type": "qcm",
      "prompt": "Quel paramètre indique au client le système de fichiers par défaut ?",
      "options": [
        "dfs.replication",
        "fs.default.name comme nom recommandé",
        "map.reduce",
        "fs.defaultFS"
      ],
      "correct": [
        3
      ],
      "explanation": "fs.defaultFS est défini dans core-site.xml ; fs.default.name est déprécié selon le support."
    },
    {
      "id": "q060",
      "theme": "config",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Un cluster pédagogique dispose de deux DataNodes mais demande trois copies. Quel ajustement est cohérent pour les nouveaux fichiers ?",
      "options": [
        "Modifier fs.defaultFS en 2",
        "Configurer dfs.replication à 2 dans hdfs-site.xml",
        "Augmenter le nombre de Reducers",
        "Modifier le nom de FsImage"
      ],
      "correct": [
        1
      ],
      "explanation": "La cible doit être compatible avec les nœuds disponibles."
    },
    {
      "id": "q061",
      "theme": "config",
      "chapter": "hdfs",
      "level": 1,
      "type": "short",
      "prompt": "Complétez : envoyer un fichier local mesures.csv vers HDFS.\nhdfs dfs ____ mesures.csv /data/",
      "answers": [
        "-put"
      ],
      "explanation": "La commande -put transfère du local vers HDFS."
    },
    {
      "id": "q062",
      "theme": "config",
      "chapter": "hdfs",
      "level": 1,
      "type": "short",
      "prompt": "Complétez : récupérer un fichier HDFS dans le dossier local courant.\nhdfs dfs ____ /data/mesures.csv ./",
      "answers": [
        "-get"
      ],
      "explanation": "La commande -get transfère de HDFS vers le système local."
    },
    {
      "id": "q063",
      "theme": "config",
      "chapter": "hdfs",
      "level": 1,
      "type": "short",
      "prompt": "Complétez : créer les répertoires parents manquants.\nhdfs dfs -mkdir ____ /data/2027/janvier",
      "answers": [
        "-p"
      ],
      "explanation": "L'option -p crée les parents manquants."
    },
    {
      "id": "q064",
      "theme": "config",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Que fait hdfs dfs -put -f rapport.csv /data/ ?",
      "options": [
        "Autorise l'écrasement de la destination existante",
        "Supprime tous les fichiers du dossier",
        "Télécharge un fichier HDFS vers le local",
        "Force un facteur de réplication de 1"
      ],
      "correct": [
        0
      ],
      "explanation": "Le cours indique que -put échoue normalement si la destination existe ; -f permet l'écrasement."
    },
    {
      "id": "q065",
      "theme": "config",
      "chapter": "hdfs",
      "level": 2,
      "type": "multi",
      "prompt": "Quelles commandes permettent d'inspecter le contenu ou la taille sans modifier les fichiers ?",
      "options": [
        "-tail",
        "-count",
        "-mv",
        "-cat",
        "-du",
        "-rm"
      ],
      "correct": [
        0,
        1,
        3,
        4
      ],
      "explanation": "cat et tail lisent ; du et count mesurent. rm et mv changent les entrées du système."
    },
    {
      "id": "q066",
      "theme": "config",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Que signifie hdfs dfs -du -s -h /data/ ?",
      "options": [
        "Afficher un résumé de l'espace avec des unités lisibles",
        "Supprimer récursivement les fichiers",
        "Changer le propriétaire du dossier",
        "Afficher le contenu de chaque fichier"
      ],
      "correct": [
        0
      ],
      "explanation": "Les options -s et -h produisent un résumé en unités lisibles."
    },
    {
      "id": "q067",
      "theme": "config",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Quelle commande déplace un fichier à l'intérieur de HDFS sans créer une deuxième entrée voulue ?",
      "options": [
        "hdfs dfs -cat /data/a.csv",
        "hdfs dfs -get /data/a.csv ./",
        "hdfs dfs -cp /data/a.csv /archive/a.csv",
        "hdfs dfs -mv /data/a.csv /archive/a.csv"
      ],
      "correct": [
        3
      ],
      "explanation": "-mv déplace ou renomme ; -cp copie et conserve la source."
    },
    {
      "id": "q068",
      "theme": "config",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Que fait hdfs dfs -rm -r /data/tmp/ ?",
      "options": [
        "Copie les fichiers vers le local",
        "Supprime le dossier et son contenu récursivement",
        "Réinitialise les droits",
        "Affiche le dossier dans l'ordre inverse"
      ],
      "correct": [
        1
      ],
      "explanation": "-r rend la suppression récursive ; il faut vérifier le chemin. Le cours signale aussi que la corbeille est désactivée par défaut."
    },
    {
      "id": "q069",
      "theme": "config",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Quel effet a hdfs dfs -chmod 640 /data/a.csv ?",
      "options": [
        "Tous les utilisateurs peuvent écrire",
        "Propriétaire lecture/écriture, groupe lecture, autres aucun droit",
        "Seul le groupe peut lire et écrire",
        "Propriétaire lecture, groupe écriture, autres lecture"
      ],
      "correct": [
        1
      ],
      "explanation": "640 correspond à rw-, r--, ---."
    },
    {
      "id": "q070",
      "theme": "config",
      "chapter": "hdfs",
      "level": 2,
      "type": "qcm",
      "prompt": "Quelle commande modifie le propriétaire et le groupe ?",
      "options": [
        "hdfs dfs -count /data/a.csv",
        "hdfs dfs -chmod 640 /data/a.csv",
        "hdfs dfs -setrep 3 /data/a.csv",
        "hdfs dfs -chown etudiant:analyse /data/a.csv"
      ],
      "correct": [
        3
      ],
      "explanation": "-chown modifie le propriétaire/groupe et exige les droits de superutilisateur dans le cours."
    },
    {
      "id": "q071",
      "theme": "config",
      "chapter": "hdfs",
      "level": 2,
      "type": "short",
      "prompt": "Complétez : demander trois réplicas et attendre la fin.\nhdfs dfs -setrep ____ 3 /data/a.csv",
      "answers": [
        "-w"
      ],
      "explanation": "-w attend la fin de la réplication demandée. Cette commande ne change pas les fichiers à codage d'effacement."
    },
    {
      "id": "q072",
      "theme": "pipeline",
      "chapter": "mr",
      "level": 1,
      "type": "order",
      "prompt": "Replacez les phases d'un job MapReduce dans l'ordre.",
      "steps": [
        "Input et Splits",
        "Map",
        "Shuffle + Sort",
        "Reduce",
        "Sortie HDFS"
      ],
      "explanation": "La transformation locale précède le regroupement global puis la réduction et la sortie."
    },
    {
      "id": "q073",
      "theme": "pipeline",
      "chapter": "mr",
      "level": 1,
      "type": "qcm",
      "prompt": "Quel est le résultat de list(map(lambda x: x*3, [2,4,5])) ?",
      "options": [
        "[2,4,5,3]",
        "[120]",
        "[6,12,15]",
        "[11]"
      ],
      "correct": [
        2
      ],
      "explanation": "map applique la même transformation à chaque élément indépendamment."
    },
    {
      "id": "q074",
      "theme": "pipeline",
      "chapter": "mr",
      "level": 1,
      "type": "number",
      "prompt": "En Python, reduce(lambda a,b: a+b, [4,7,2]) donne quel entier ?",
      "answer": 13.0,
      "explanation": "La réduction combine successivement 4+7 puis +2 = 13."
    },
    {
      "id": "q075",
      "theme": "pipeline",
      "chapter": "mr",
      "level": 2,
      "type": "qcm",
      "prompt": "Pour obtenir la quantité totale vendue par catégorie, quelle paire Map est adaptée ?",
      "options": [
        "(catégorie, 1)",
        "(catégorie, quantité)",
        "(ville, quantité)",
        "(quantité, catégorie)"
      ],
      "correct": [
        1
      ],
      "explanation": "La clé fixe le regroupement ; la valeur est la quantité à additionner, et non le nombre de lignes."
    },
    {
      "id": "q076",
      "theme": "pipeline",
      "chapter": "mr",
      "level": 2,
      "type": "multi",
      "prompt": "Quelles responsabilités sont automatisées par le framework MapReduce ?",
      "options": [
        "Choix métier de la clé à agréger",
        "Planification des tâches",
        "Regroupement et transfert des valeurs",
        "Relance de certaines tâches échouées",
        "Choix du résultat scientifique attendu"
      ],
      "correct": [
        1,
        2,
        3
      ],
      "explanation": "Le framework gère l'exécution distribuée ; le développeur définit la transformation et la réduction adaptées au besoin."
    },
    {
      "id": "q077",
      "theme": "splits",
      "chapter": "mr",
      "level": 2,
      "type": "qcm",
      "prompt": "Un fichier possède trois splits et six exemplaires de blocs. Combien de tâches Map sont normalement créées pour ces splits ?",
      "options": [
        "Une par DataNode",
        "Neuf",
        "Six",
        "Trois"
      ],
      "correct": [
        3
      ],
      "explanation": "Une tâche Map par split ; les réplicas sont des copies pour le stockage, pas des tâches supplémentaires."
    },
    {
      "id": "q078",
      "theme": "splits",
      "chapter": "mr",
      "level": 2,
      "type": "number",
      "prompt": "Deux fichiers splittables de 280 et 140 MiB. On suppose des splits de 128 MiB (plafond par fichier). Combien de tâches Map ?",
      "answer": 5.0,
      "explanation": "Plafond(280/128)=3 et plafond(140/128)=2, soit 5 tâches."
    },
    {
      "id": "q079",
      "theme": "splits",
      "chapter": "mr",
      "level": 3,
      "type": "number",
      "prompt": "Un job comporte 11 tâches Map, avec au plus 4 tâches simultanées. Combien de vagues idéales sont nécessaires si toutes ont la même durée ?",
      "answer": 3.0,
      "explanation": "Plafond(11/4)=3 vagues : 4, 4 puis 3. Le nombre de tâches reste 11."
    },
    {
      "id": "q080",
      "theme": "splits",
      "chapter": "mr",
      "level": 3,
      "type": "qcm",
      "prompt": "Un collègue veut doubler le nombre de Mappers en doublant uniquement le facteur de réplication. Quelle objection est correcte ?",
      "options": [
        "Le nombre de Mappers est égal au nombre de Reducers",
        "La réplication double la taille logique du fichier",
        "Le nombre de tâches dépend des splits, pas du nombre de copies",
        "Chaque copie déclenche forcément un Mapper"
      ],
      "correct": [
        2
      ],
      "explanation": "Le facteur de réplication augmente les possibilités de placement, mais ne détermine pas directement le nombre de splits."
    },
    {
      "id": "q081",
      "theme": "shuffle",
      "chapter": "mr",
      "level": 2,
      "type": "qcm",
      "prompt": "Deux Mappers produisent chacun des paires dont la clé vaut Sousse. Que garantit le Shuffle ?",
      "options": [
        "Toutes les clés du job doivent aller vers un unique Reducer",
        "Chaque Mapper garde sa propre clé Sousse sans regroupement",
        "Les valeurs sont supprimées en cas de doublon",
        "Les valeurs de cette clé convergent vers le même Reducer"
      ],
      "correct": [
        3
      ],
      "explanation": "Le regroupement global par clé est nécessaire pour une réduction correcte."
    },
    {
      "id": "q082",
      "theme": "shuffle",
      "chapter": "mr",
      "level": 2,
      "type": "qcm",
      "prompt": "Un Mapper émet 120 paires (x,1). Un Combiner de somme est exécuté. Quelle sortie locale suffit ?",
      "options": [
        "(120,x)",
        "(x,0)",
        "(x,1)",
        "(x,120)"
      ],
      "correct": [
        3
      ],
      "explanation": "La somme locale préserve le total et réduit les échanges avant le Shuffle."
    },
    {
      "id": "q083",
      "theme": "shuffle",
      "chapter": "mr",
      "level": 3,
      "type": "qcm",
      "prompt": "Deux lots de valeurs sont [2,4] et [10]. Pourquoi ne pas utiliser directement leur moyenne locale comme valeur à moyenner ensuite ?",
      "options": [
        "Les lots n'ont pas la même taille ; la moyenne des moyennes peut être fausse",
        "Le Shuffle change toutes les valeurs",
        "La moyenne locale crée des réplicas",
        "Le Combiner ne peut effectuer aucune opération numérique"
      ],
      "correct": [
        0
      ],
      "explanation": "Les moyennes locales sont 3 et 10 ; leur moyenne vaut 6,5 au lieu de 16/3. Pour une moyenne exacte, transmettre somme et effectif si on construit une pré-agrégation."
    },
    {
      "id": "q084",
      "theme": "shuffle",
      "chapter": "mr",
      "level": 2,
      "type": "qcm",
      "prompt": "Pourquoi le Shuffle peut-il être coûteux malgré la data locality des Mappers ?",
      "options": [
        "Il redistribue les résultats intermédiaires sur le réseau et implique des E/S",
        "Les données sont toujours recopiées trois fois vers chaque Reducer",
        "Il oblige à convertir tous les fichiers en JSON",
        "Le NameNode exécute chaque calcul de somme"
      ],
      "correct": [
        0
      ],
      "explanation": "La localité économise surtout les lectures d'entrée ; la redistribution globale reste nécessaire."
    },
    {
      "id": "q085",
      "theme": "shuffle",
      "chapter": "mr",
      "level": 3,
      "type": "open",
      "prompt": "Expliquez dans quelles conditions un Combiner est utile et pourquoi il ne doit jamais changer la signification du résultat.",
      "explanation": "Il pré-agrège les paires locales lorsque l'opération autorise une combinaison correcte des résultats partiels (somme, comptage, min, max). Il est optionnel et économise le réseau. La réduction finale doit rester exacte même sans Combiner.",
      "criteria": [
        "Pré-agrégation locale",
        "Économie de réseau",
        "Validité de l'opération et caractère optionnel"
      ]
    },
    {
      "id": "q086",
      "theme": "shuffle",
      "chapter": "mr",
      "level": 2,
      "type": "bool",
      "prompt": "Le Combiner doit être exécuté pour que le résultat de Word Count soit correct.",
      "options": [
        "Vrai",
        "Faux"
      ],
      "correct": [
        1
      ],
      "explanation": "Le Combiner est une optimisation optionnelle ; la réduction finale doit rester correcte sans lui."
    },
    {
      "id": "q087",
      "theme": "cas",
      "chapter": "mr",
      "level": 1,
      "type": "number",
      "prompt": "Word Count, sans normalisation supplémentaire : « mer ciel mer » puis « ciel mer ». Quel total pour mer ?",
      "answer": 3.0,
      "explanation": "Map émet trois fois (mer,1), Shuffle groupe les trois 1, Reduce donne 3."
    },
    {
      "id": "q088",
      "theme": "cas",
      "chapter": "mr",
      "level": 2,
      "type": "qcm",
      "prompt": "Entrées : (Nabeul,30), (Tunis,8), (Nabeul,12). Quelle est la sortie du Shuffle ?",
      "options": [
        "(Nabeul,[1,1]), (Tunis,[1])",
        "(Nabeul,[30,12]), (Tunis,[8])",
        "(30,[Nabeul]), (12,[Nabeul]), (8,[Tunis])",
        "(Nabeul,42), (Tunis,8)"
      ],
      "correct": [
        1
      ],
      "explanation": "Shuffle regroupe les valeurs sans encore les additionner. Reduce effectue ensuite la somme."
    },
    {
      "id": "q089",
      "theme": "cas",
      "chapter": "mr",
      "level": 2,
      "type": "number",
      "prompt": "Ventes : 2026 Sousse 40 ; 2027 Sousse 75 ; 2027 Sousse 25 ; 2027 Tunis 90. Pour le total Sousse en 2027, quel résultat ?",
      "answer": 100.0,
      "explanation": "Le Mapper filtre l'année 2027, émet (ville,prix), puis le Reducer somme 75+25 = 100."
    },
    {
      "id": "q090",
      "theme": "cas",
      "chapter": "mr",
      "level": 2,
      "type": "short",
      "prompt": "Complétez le Mapper pour compter les visites par URL.\nurl = line.split()[0]\nemit(url, ____)",
      "answers": [
        "1"
      ],
      "explanation": "Chaque ligne de log représente une visite : émettre 1 permet de compter les occurrences de chaque URL."
    },
    {
      "id": "q091",
      "theme": "cas",
      "chapter": "mr",
      "level": 2,
      "type": "qcm",
      "prompt": "Dans Word Count, quel changement compterait les mots par document plutôt que globalement ?",
      "options": [
        "Utiliser une clé qui identifie le document et le mot",
        "Remplacer le Shuffle par une copie HDFS",
        "Augmenter uniquement le facteur de réplication",
        "Émettre le mot comme valeur et garder une clé constante"
      ],
      "correct": [
        0
      ],
      "explanation": "Le regroupement doit distinguer les documents en plus des mots ; le choix de la clé détermine le résultat."
    },
    {
      "id": "q092",
      "theme": "cas",
      "chapter": "mr",
      "level": 3,
      "type": "open",
      "prompt": "Une chaîne de magasins souhaite connaître le nombre de ventes par type de produit, puis le montant total par type. Décrivez Map, Shuffle et Reduce pour les deux besoins.",
      "explanation": "Pour le nombre : Map émet (type,1), Shuffle regroupe par type, Reduce somme les 1. Pour le montant : Map émet (type,prix), Shuffle conserve le même axe, Reduce somme les prix. Les deux besoins diffèrent par la valeur transportée.",
      "criteria": [
        "Clé type de produit dans les deux cas",
        "Valeurs distinctes 1 et prix",
        "Regroupement et somme par type"
      ]
    },
    {
      "id": "q093",
      "theme": "yarn",
      "chapter": "mr",
      "level": 1,
      "type": "qcm",
      "prompt": "Dans MRv1, quel composant reçoit et planifie le job ?",
      "options": [
        "JobTracker",
        "NameNode",
        "NodeManager",
        "JournalNode"
      ],
      "correct": [
        0
      ],
      "explanation": "JobTracker centralise la gestion des jobs et des ressources MapReduce ; les TaskTrackers exécutent."
    },
    {
      "id": "q094",
      "theme": "yarn",
      "chapter": "mr",
      "level": 2,
      "type": "order",
      "prompt": "Ordonnez les grandes étapes de soumission MRv1.",
      "steps": [
        "Placer l'entrée dans HDFS",
        "Soumettre le job au JobTracker",
        "Consulter les métadonnées et choisir les TaskTrackers",
        "Exécuter les tâches et remonter leur état"
      ],
      "explanation": "Le JobTracker planifie notamment selon la proximité des données ; les tâches échouées peuvent être relancées."
    },
    {
      "id": "q095",
      "theme": "yarn",
      "chapter": "mr",
      "level": 2,
      "type": "qcm",
      "prompt": "Pourquoi YARN remplace-t-il la logique des slots fixes ?",
      "options": [
        "Pour supprimer HDFS",
        "Pour interdire plusieurs frameworks",
        "Pour remplacer toutes les tâches par des copies de blocs",
        "Pour séparer la gestion globale et allouer des ressources plus dynamiquement"
      ],
      "correct": [
        3
      ],
      "explanation": "Les slots rigides et la centralisation du JobTracker limitent la flexibilité. YARN permet plusieurs moteurs."
    },
    {
      "id": "q096",
      "theme": "yarn",
      "chapter": "mr",
      "level": 2,
      "type": "qcm",
      "prompt": "Deux applications demandent de la mémoire au même cluster. Qui arbitre globalement les ressources ?",
      "options": [
        "DataNode",
        "Secondary NameNode",
        "ApplicationMaster d'une seule application",
        "ResourceManager"
      ],
      "correct": [
        3
      ],
      "explanation": "Le ResourceManager arbitre au niveau du cluster ; chaque ApplicationMaster négocie pour son application."
    },
    {
      "id": "q097",
      "theme": "yarn",
      "chapter": "mr",
      "level": 2,
      "type": "qcm",
      "prompt": "Quel composant YARN lance et surveille les allocations sur une machine ?",
      "options": [
        "FsImage",
        "NodeManager",
        "JobTracker",
        "NameNode"
      ],
      "correct": [
        1
      ],
      "explanation": "Le NodeManager agit sur chaque nœud, contrairement au ResourceManager global."
    },
    {
      "id": "q098",
      "theme": "yarn",
      "chapter": "mr",
      "level": 2,
      "type": "qcm",
      "prompt": "Un container YARN réserve 2 Go de RAM. Cela implique-t-il obligatoirement un container Docker ?",
      "options": [
        "Oui, les deux notions sont synonymes",
        "Oui, Docker gère les métadonnées HDFS",
        "Non, YARN n'alloue jamais de mémoire",
        "Non, YARN décrit une allocation logique de ressources"
      ],
      "correct": [
        3
      ],
      "explanation": "Docker isole un environnement d'exécution. YARN peut l'utiliser selon la configuration, sans équivalence systématique."
    },
    {
      "id": "q099",
      "theme": "yarn",
      "chapter": "mr",
      "level": 3,
      "type": "open",
      "prompt": "Expliquez la différence entre les rôles du JobTracker historique et ceux de ResourceManager, NodeManager et ApplicationMaster.",
      "explanation": "MRv1 concentre ressources, ordonnancement et suivi dans JobTracker. YARN confie l'arbitrage global au ResourceManager, le lancement/suivi local au NodeManager et la négociation et le suivi de chaque application à son ApplicationMaster.",
      "criteria": [
        "Décrire JobTracker",
        "Identifier les trois responsabilités YARN",
        "Expliquer le gain de flexibilité"
      ]
    },
    {
      "id": "q100",
      "theme": "limites",
      "chapter": "mr",
      "level": 2,
      "type": "qcm",
      "prompt": "Un calcul itératif relit et réécrit des résultats intermédiaires à chaque passage. Quelle limite du modèle apparaît ?",
      "options": [
        "L'absence de regroupement des clés",
        "L'impossibilité de lire HDFS",
        "Le coût répété des E/S et du démarrage des tâches",
        "L'absence de parallélisme dans Map"
      ],
      "correct": [
        2
      ],
      "explanation": "Les matérialisations et coûts d'ordonnancement rendent les itérations moins naturelles."
    },
    {
      "id": "q101",
      "theme": "limites",
      "chapter": "mr",
      "level": 3,
      "type": "open",
      "prompt": "Une équipe veut utiliser MapReduce pour une alerte en quelques millisecondes. Discutez ce choix en vous limitant aux notions du cours.",
      "explanation": "MapReduce est adapté au batch à grand débit mais le démarrage, l'ordonnancement, le Shuffle et le disque ajoutent du délai. Un traitement continu est plus naturel pour une alerte immédiate. Il faut mesurer la latence et le débit sous charge.",
      "criteria": [
        "Identifier la vocation batch",
        "Expliquer les sources de délai",
        "Relier le choix aux contraintes mesurées"
      ]
    },
    {
      "id": "q102",
      "theme": "choix",
      "chapter": "nosql",
      "level": 1,
      "type": "qcm",
      "prompt": "Une transaction validée doit rester conservée après une panne, selon les garanties du moteur. Quelle propriété est concernée ?",
      "options": [
        "Isolation",
        "Variété",
        "Durabilité",
        "Atomicité"
      ],
      "correct": [
        2
      ],
      "explanation": "La durabilité protège les modifications déjà validées ; l'atomicité concerne le tout ou rien."
    },
    {
      "id": "q103",
      "theme": "choix",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Deux transactions concurrentes modifient un compte. Quelle propriété traite directement leurs interactions ?",
      "options": [
        "Isolation",
        "Durabilité",
        "Réplication",
        "Volume"
      ],
      "correct": [
        0
      ],
      "explanation": "L'isolation définit les garanties entre transactions simultanées selon le niveau configuré."
    },
    {
      "id": "q104",
      "theme": "choix",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Une transaction se termine en laissant une contrainte d'intégrité violée. Quelle propriété ACID est en cause ?",
      "options": [
        "Isolation uniquement",
        "Cohérence",
        "Disponibilité CAP",
        "Durabilité"
      ],
      "correct": [
        1
      ],
      "explanation": "La cohérence ACID exige le respect des contraintes après validation ; elle ne se confond pas avec la cohérence forte CAP."
    },
    {
      "id": "q105",
      "theme": "choix",
      "chapter": "nosql",
      "level": 2,
      "type": "multi",
      "prompt": "Quelles affirmations sont défendables ?",
      "options": [
        "Le coût dépend des requêtes et de la configuration",
        "MongoDB peut prendre en charge des transactions ACID",
        "Une base SQL peut être distribuée",
        "Toutes les bases NoSQL sont sans structure",
        "NoSQL est toujours plus rapide que SQL"
      ],
      "correct": [
        0,
        1,
        2
      ],
      "explanation": "Les familles de moteurs ont des organisations et garanties variées. Il faut examiner les usages et les mesures."
    },
    {
      "id": "q106",
      "theme": "choix",
      "chapter": "nosql",
      "level": 3,
      "type": "open",
      "prompt": "Une application de livraison utilise un moteur unique pour facturation, suivi de trajets et sessions temporaires. Proposez une architecture polyglotte et discutez un coût supplémentaire.",
      "explanation": "Une base relationnelle convient aux transactions de facturation, un graphe aux parcours de relations si c'est l'accès dominant, Redis aux sessions par identifiant avec TTL. Plusieurs moteurs introduisent des coûts d'intégration, de synchronisation et d'exploitation ; valider les usages par mesure.",
      "criteria": [
        "Justifier les modèles par leurs accès",
        "Mobiliser les garanties transactionnelles",
        "Discuter le coût de la persistance polyglotte"
      ]
    },
    {
      "id": "q107",
      "theme": "distribution",
      "chapter": "nosql",
      "level": 2,
      "type": "number",
      "prompt": "Quatre serveurs absorbent chacun 1500 requêtes/s. Quel débit théorique global (requêtes/s) si la charge est parfaitement équilibrée sans surcoût ?",
      "answer": 6000.0,
      "explanation": "4 × 1500 = 6000 requêtes/s, maximum idéalisé à confronter aux mesures."
    },
    {
      "id": "q108",
      "theme": "distribution",
      "chapter": "nosql",
      "level": 3,
      "type": "number",
      "prompt": "Un nœud peut servir 1000 requêtes/s et reçoit exactement 50 % de toute la charge. Quel débit global maximal idéal avant saturation de ce nœud, les autres n'étant pas limitants ?",
      "answer": 2000.0,
      "explanation": "0,5 × débit global ≤ 1000, donc débit global ≤ 2000. La répartition limite le gain."
    },
    {
      "id": "q109",
      "theme": "distribution",
      "chapter": "nosql",
      "level": 2,
      "type": "number",
      "prompt": "Sept partitions distinctes sont chacune stockées trois fois. Combien de copies de partitions au total ?",
      "answer": 21.0,
      "explanation": "7 × 3 = 21 exemplaires ; le nombre de partitions logiques demeure 7."
    },
    {
      "id": "q110",
      "theme": "distribution",
      "chapter": "nosql",
      "level": 3,
      "type": "qcm",
      "prompt": "Après la perte d'un nœud, toutes les partitions existent encore sur les autres. Quelle conclusion est rigoureuse ?",
      "options": [
        "Toutes les écritures sont forcément possibles",
        "La cohérence forte est automatiquement garantie",
        "Les données subsistent, mais certaines opérations peuvent rester indisponibles",
        "La réplication cible est forcément intacte"
      ],
      "correct": [
        2
      ],
      "explanation": "Le nombre de copies survivantes et les seuils de lecture/écriture conditionnent les opérations possibles."
    },
    {
      "id": "q111",
      "theme": "distribution",
      "chapter": "nosql",
      "level": 3,
      "type": "open",
      "prompt": "Un site reçoit 80 % de ses consultations sur une seule catégorie. Le cluster a été partitionné par catégorie et plusieurs nœuds sont peu utilisés. Proposez un diagnostic et une amélioration à évaluer.",
      "explanation": "Le point chaud concentre les requêtes sur une partition. Mesurer la charge par nœud et envisager une clé qui répartit mieux les accès tout en respectant les requêtes dominantes. Comparer débit, latence et coûts après modification.",
      "criteria": [
        "Diagnostiquer la concentration",
        "Discuter le choix de clé",
        "Proposer des mesures avant/après"
      ]
    },
    {
      "id": "q112",
      "theme": "cap",
      "chapter": "nosql",
      "level": 1,
      "type": "qcm",
      "prompt": "Deux nœuds sont en fonctionnement mais ne peuvent plus échanger de messages. Quelle situation est directement illustrée ?",
      "options": [
        "Checkpoint",
        "Panne certaine des deux disques",
        "Scale-up",
        "Partition réseau"
      ],
      "correct": [
        3
      ],
      "explanation": "Une partition réseau coupe la communication entre parties du cluster sans nécessairement arrêter les machines."
    },
    {
      "id": "q113",
      "theme": "cap",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Après une écriture confirmée sur A pendant une coupure, B renvoie une ancienne valeur. Quelle garantie n'est pas satisfaite dans ce scénario ?",
      "options": [
        "Cohérence forte au sens CAP",
        "Variété",
        "Vélocité",
        "Atomicité de toute transaction nécessairement"
      ],
      "correct": [
        0
      ],
      "explanation": "Après une écriture terminée, une lecture ultérieure qui renvoie une ancienne valeur contredit la linéarisabilité."
    },
    {
      "id": "q114",
      "theme": "cap",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Un étudiant dit : « CAP oblige toujours à choisir deux lettres sur trois ». Quelle correction est la plus précise ?",
      "options": [
        "Le choix concerne uniquement le stockage disque",
        "Le compromis C/A apparaît lors d'une partition réseau pour les opérations concernées",
        "CAP impose toujours de sacrifier la cohérence",
        "CAP est synonyme d'ACID"
      ],
      "correct": [
        1
      ],
      "explanation": "CAP décrit un compromis sous partition et non un classement permanent en deux lettres."
    },
    {
      "id": "q115",
      "theme": "cap",
      "chapter": "nosql",
      "level": 3,
      "type": "open",
      "prompt": "Deux agences de location partagent l'état de disponibilité d'une voiture. Une coupure empêche leur synchronisation. L'une confirme une location ; l'autre reçoit une demande de lecture. Comparez les deux politiques possibles.",
      "explanation": "Répondre avec l'ancien état privilégie la disponibilité mais peut contredire la cohérence forte. Retarder ou refuser l'opération peut préserver la cohérence au prix de la disponibilité. Pour confirmer une location unique, privilégier une garantie évitant une double attribution.",
      "criteria": [
        "Identifier la partition",
        "Expliquer les deux politiques",
        "Justifier la garantie selon le risque métier"
      ]
    },
    {
      "id": "q116",
      "theme": "cap",
      "chapter": "nosql",
      "level": 2,
      "type": "bool",
      "prompt": "La cohérence au sens ACID et celle au sens CAP désignent deux garanties différentes.",
      "options": [
        "Vrai",
        "Faux"
      ],
      "correct": [
        0
      ],
      "explanation": "ACID concerne les contraintes d’intégrité ; CAP concerne la cohérence forte des opérations distribuées."
    },
    {
      "id": "q117",
      "theme": "familles",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Une médiathèque veut lire les mesures horaires d'un compteur donné sur une semaine, avec beaucoup d'écritures. Quel modèle constitue un candidat naturel ?",
      "options": [
        "Clé–valeur minimal sans organisation temporelle",
        "Graphe",
        "Fichier unique mis à jour aléatoirement",
        "Colonnes larges"
      ],
      "correct": [
        3
      ],
      "explanation": "Cassandra permet des accès ciblés par partition et intervalle temporel."
    },
    {
      "id": "q118",
      "theme": "familles",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Une boutique de matériel sportif doit afficher des fiches aux caractéristiques différentes selon le sport. Quel modèle est naturellement adapté ?",
      "options": [
        "Graphe uniquement",
        "Colonnes larges avec une seule partition globale",
        "Document",
        "Clé–valeur pour recherche par relations"
      ],
      "correct": [
        2
      ],
      "explanation": "Un document regroupe des champs communs, spécifiques et imbriqués."
    },
    {
      "id": "q119",
      "theme": "familles",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Un réseau de transports veut rechercher des correspondances en suivant les liaisons entre arrêts. Quel modèle est naturel ?",
      "options": [
        "Document sans liens",
        "Colonnes larges pour séries temporelles",
        "Graphe",
        "Clé–valeur minimal"
      ],
      "correct": [
        2
      ],
      "explanation": "Le graphe représente les nœuds et les relations, adaptés aux chemins."
    },
    {
      "id": "q120",
      "theme": "familles",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Un service connaît un identifiant de panier et doit relire l'état associé en une opération directe. Quel modèle est le plus naturel ?",
      "options": [
        "Colonnes larges exclusivement",
        "Clé–valeur",
        "Document avec parcours de chemins",
        "Graphe"
      ],
      "correct": [
        1
      ],
      "explanation": "L'accès par clé connue correspond au modèle minimal clé → valeur."
    },
    {
      "id": "q121",
      "theme": "redis",
      "chapter": "nosql",
      "level": 1,
      "type": "number",
      "prompt": "SET panier:42 \"actif\" EX 900 : combien de minutes dure la clé si elle n'est pas modifiée ?",
      "answer": 15.0,
      "explanation": "EX fixe la durée en secondes : 900/60 = 15 minutes."
    },
    {
      "id": "q122",
      "theme": "redis",
      "chapter": "nosql",
      "level": 1,
      "type": "short",
      "prompt": "Complétez la commande qui interroge la durée restante.\n____ session:AB",
      "answers": [
        "TTL"
      ],
      "explanation": "TTL indique la durée de vie restante de la clé."
    },
    {
      "id": "q123",
      "theme": "redis",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Après un GET de la clé session:AB, que devient sa durée de vie dans l'exemple minimal du cours ?",
      "options": [
        "Elle passe automatiquement à zéro",
        "Elle continue de diminuer sans renouvellement automatique",
        "Elle revient toujours à sa valeur initiale",
        "Elle devient infinie"
      ],
      "correct": [
        1
      ],
      "explanation": "Prolonger la durée exige une action explicite ; une lecture seule ne renouvelle pas le TTL."
    },
    {
      "id": "q124",
      "theme": "redis",
      "chapter": "nosql",
      "level": 1,
      "type": "short",
      "prompt": "Complétez : retirer explicitement une clé avant expiration.\n____ session:AB",
      "answers": [
        "DEL"
      ],
      "explanation": "DEL supprime la clé indiquée."
    },
    {
      "id": "q125",
      "theme": "redis",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Quel élément le navigateur transmet-il normalement pour retrouver une session côté serveur ?",
      "options": [
        "Le mot de passe de la base",
        "La liste de toutes les sessions",
        "Toutes les valeurs de la base Redis",
        "Un identifiant difficile à deviner"
      ],
      "correct": [
        3
      ],
      "explanation": "Le serveur associe l'identifiant reçu à une clé permettant l'accès ciblé."
    },
    {
      "id": "q126",
      "theme": "redis",
      "chapter": "nosql",
      "level": 3,
      "type": "open",
      "prompt": "Un service de cache retrouve vite un profil par identifiant, puis doit lister tous les profils d'une profession donnée. Expliquez pourquoi la seconde requête pose un autre problème.",
      "explanation": "L'accès direct fonctionne avec une clé connue ; la seconde requête porte sur un attribut des valeurs et n'est pas naturelle dans le modèle minimal. Il faut examiner les structures ou index disponibles et le coût réel de cette recherche.",
      "criteria": [
        "Distinguer clé et attribut",
        "Expliquer la limite du modèle minimal",
        "Éviter d'affirmer une impossibilité absolue"
      ]
    },
    {
      "id": "q127",
      "theme": "cassandra",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Avec PRIMARY KEY ((parcelle, jour), ts), quelles mesures appartiennent au même groupe logique ?",
      "options": [
        "Celles ayant le même ts quelle que soit la parcelle",
        "Celles dont la température est identique",
        "Toutes celles du même jour sans distinction de parcelle",
        "Celles ayant la même parcelle et le même jour"
      ],
      "correct": [
        3
      ],
      "explanation": "La clé de partition est composée de parcelle et jour ; ts ordonne les mesures du groupe."
    },
    {
      "id": "q128",
      "theme": "cassandra",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Pourquoi ajouter le jour à une clé de partition qui ne contient que machine_id ?",
      "options": [
        "Interdire les requêtes par machine",
        "Répliquer automatiquement chaque mesure trois fois",
        "Transformer les valeurs en colonnes analytiques",
        "Limiter la croissance de chaque partition temporelle"
      ],
      "correct": [
        3
      ],
      "explanation": "Une fenêtre temporelle évite de regrouper tout l'historique d'une machine dans une partition unique."
    },
    {
      "id": "q129",
      "theme": "cassandra",
      "chapter": "nosql",
      "level": 1,
      "type": "qcm",
      "prompt": "Que signifie Wide-column dans ce cours ?",
      "options": [
        "Organisation des lignes en partitions et clés",
        "Un index sur chaque attribut",
        "Une colonne stockée sur chaque serveur différent",
        "Un fichier CSV par mesure"
      ],
      "correct": [
        0
      ],
      "explanation": "Le modèle privilégie les partitions et les accès prévisibles, pas le stockage analytique colonne par colonne."
    },
    {
      "id": "q130",
      "theme": "cassandra",
      "chapter": "nosql",
      "level": 3,
      "type": "open",
      "prompt": "Pour lire les relevés d'humidité d'une serre sur un intervalle horaire, proposez une clé de partition et une clé de clustering, et justifiez-les.",
      "explanation": "Partition (serre_id, jour), clustering horodatage. Le groupe cible une serre et une journée ; l'ordre temporel facilite la sélection d'un intervalle, et la fenêtre limite la croissance des partitions.",
      "criteria": [
        "Clé de partition adaptée",
        "Clé de clustering temporelle",
        "Justification par requête et croissance"
      ]
    },
    {
      "id": "q131",
      "theme": "graphe",
      "chapter": "nosql",
      "level": 1,
      "type": "qcm",
      "prompt": "Dans un graphe de transport, que représente naturellement une relation RELIE_À entre deux gares ?",
      "options": [
        "Une transaction ACID complète",
        "Une liaison entre les entités",
        "Un TTL",
        "Une partition HDFS"
      ],
      "correct": [
        1
      ],
      "explanation": "Les relations représentent les connexions explicites et peuvent porter des propriétés, comme une durée."
    },
    {
      "id": "q132",
      "theme": "graphe",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Un motif part d'une personne, suit AMI_DE puis AIME. Quel résultat décrit-il ?",
      "options": [
        "Les amis des objets appréciés par la personne elle-même",
        "Des objets appréciés par les connaissances accessibles via ces liens",
        "Uniquement les propriétés numériques des personnes",
        "Tous les objets de la base sans distinction"
      ],
      "correct": [
        1
      ],
      "explanation": "Cypher décrit des chemins : le point de départ, les types et le sens des relations déterminent les résultats."
    },
    {
      "id": "q133",
      "theme": "graphe",
      "chapter": "nosql",
      "level": 3,
      "type": "open",
      "prompt": "Un réseau professionnel recherche les personnes accessibles en suivant deux relations CONNAÎT. Décrivez le modèle et la requête, sans écrire de code Cypher.",
      "explanation": "Représenter les personnes comme nœuds et CONNAÎT comme relations orientées selon le modèle. Partir du nœud identifié et suivre deux liens de ce type, puis retourner les personnes atteintes. Le graphe répond naturellement aux parcours de relations.",
      "criteria": [
        "Identifier nœuds et relations",
        "Décrire le chemin de longueur deux",
        "Respecter le sens du motif"
      ]
    },
    {
      "id": "q134",
      "theme": "document",
      "chapter": "nosql",
      "level": 1,
      "type": "qcm",
      "prompt": "Dans db.products, à quoi correspond products ?",
      "options": [
        "Une collection",
        "Un bloc HDFS",
        "Un champ d'un document",
        "Un type BSON"
      ],
      "correct": [
        0
      ],
      "explanation": "Une collection regroupe des documents ; plusieurs collections appartiennent à une base."
    },
    {
      "id": "q135",
      "theme": "document",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Que signifie ObjectId(...) écrit dans mongosh ?",
      "options": [
        "Une expression JavaScript/BSON et non du JSON strict",
        "Un nom de collection",
        "Une chaîne JSON ordinaire sans type spécifique",
        "Une contrainte de clé étrangère"
      ],
      "correct": [
        0
      ],
      "explanation": "Le support distingue le format textuel JSON et la représentation BSON enrichie."
    },
    {
      "id": "q136",
      "theme": "document",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Une recherche findOne({_id:\"44\"}) porte sur une collection contenant seulement {_id:44}. Quel résultat ?",
      "options": [
        "Deux documents",
        "Une conversion obligatoire de l'identifiant",
        "null",
        "Le document numérique 44"
      ],
      "correct": [
        2
      ],
      "explanation": "La valeur et son type comptent ; une chaîne et un nombre ne sont pas équivalents."
    },
    {
      "id": "q137",
      "theme": "document",
      "chapter": "nosql",
      "level": 1,
      "type": "short",
      "prompt": "Dans un document {specs:{ssd:512}}, quel chemin pointé permet de désigner le champ ssd ?",
      "answers": [
        "specs.ssd",
        "\"specs.ssd\"",
        "'specs.ssd'"
      ],
      "explanation": "La notation pointée traverse le sous-document specs."
    },
    {
      "id": "q138",
      "theme": "document",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Dans une collection, deux documents possèdent des propriétés spécifiques différentes. Quelle affirmation est exacte ?",
      "options": [
        "La collection devient automatiquement une base graphe",
        "Aucun document ne peut contenir de tableau",
        "Ils peuvent coexister tout en respectant des contraintes communes",
        "Tous les documents doivent posséder les mêmes champs"
      ],
      "correct": [
        2
      ],
      "explanation": "Le modèle documentaire admet des structures variables avec des règles de validation."
    },
    {
      "id": "q139",
      "theme": "validation",
      "chapter": "nosql",
      "level": 2,
      "type": "multi",
      "prompt": "Le schéma impose required:[\"label\",\"cost\"] et cost:{bsonType:\"number\",minimum:0}. Quels documents respectent ces deux contraintes ?",
      "options": [
        "{label:\"E\",cost:-1}",
        "{label:\"B\",cost:12,detail:\"x\"}",
        "{label:\"D\"}",
        "{label:\"A\",cost:0}",
        "{label:\"C\",cost:\"12\"}"
      ],
      "correct": [
        1,
        3
      ],
      "explanation": "Le prix doit être présent, numérique et non négatif. Le champ supplémentaire n'est pas interdit par les contraintes données."
    },
    {
      "id": "q140",
      "theme": "validation",
      "chapter": "nosql",
      "level": 1,
      "type": "short",
      "prompt": "Complétez la règle imposant la présence du champ label.\n____: [\"label\"]",
      "answers": [
        "required"
      ],
      "explanation": "required définit la liste des champs obligatoires."
    },
    {
      "id": "q141",
      "theme": "validation",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Une règle impose cost:{bsonType:\"number\",minimum:0}. Un document contient cost:-4. Quelle règle n'est pas respectée ?",
      "options": [
        "L'unicité de _id nécessairement",
        "La structure en collection",
        "minimum",
        "Le type numérique"
      ],
      "correct": [
        2
      ],
      "explanation": "Le type est numérique, mais la valeur est inférieure à zéro."
    },
    {
      "id": "q142",
      "theme": "modelisation",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Une fiche de véhicule contient un petit objet dimensions, consulté à chaque lecture. Quel choix est naturel ?",
      "options": [
        "Supprimer les champs de dimensions",
        "Répliquer toute la collection pour chaque dimension",
        "Intégrer dimensions au document véhicule",
        "Créer un document indépendant par chiffre sans justification"
      ],
      "correct": [
        2
      ],
      "explanation": "Les données petites et étroitement liées peuvent être embarquées dans le document parent."
    },
    {
      "id": "q143",
      "theme": "modelisation",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Plusieurs catalogues partagent la même fiche fournisseur, modifiée régulièrement. Quel intérêt présente une référence ?",
      "options": [
        "Rendre toutes les lectures atomiques sur un document",
        "Éviter de dupliquer les mises à jour de la fiche partagée",
        "Éliminer toute lecture supplémentaire",
        "Garantir automatiquement toutes les clés étrangères"
      ],
      "correct": [
        1
      ],
      "explanation": "Une entité partagée peut être stockée indépendamment, mais la cohérence des références reste à gérer."
    },
    {
      "id": "q144",
      "theme": "modelisation",
      "chapter": "nosql",
      "level": 3,
      "type": "open",
      "prompt": "Un service de location stocke la description d'un vélo et des milliers d'événements de maintenance consultés séparément. Proposez une modélisation et ses compromis.",
      "explanation": "Intégrer les caractéristiques stables dans la fiche du vélo. Stocker les événements de maintenance dans une collection distincte avec référence au vélo ; cela évite la croissance non bornée et facilite le filtrage. Les références impliquent des accès supplémentaires et la cohérence doit être maintenue.",
      "criteria": [
        "Justifier l'Embedding",
        "Justifier le Referencing",
        "Expliquer le coût et la cohérence du lien"
      ]
    },
    {
      "id": "q145",
      "theme": "crud",
      "chapter": "nosql",
      "level": 1,
      "type": "qcm",
      "prompt": "Quelle méthode ajoute plusieurs documents en une commande ?",
      "options": [
        "updateOne()",
        "insertMany()",
        "find()",
        "insertOne()"
      ],
      "correct": [
        1
      ],
      "explanation": "insertMany permet d'insérer un ensemble de documents ; insertOne en ajoute un seul."
    },
    {
      "id": "q146",
      "theme": "crud",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Quelle différence distingue find() de findOne() ?",
      "options": [
        "find exige toujours une projection",
        "findOne supprime le premier document",
        "Les deux renvoient toujours exactement un document",
        "find renvoie un curseur ; findOne renvoie un document ou null"
      ],
      "correct": [
        3
      ],
      "explanation": "find permet de parcourir les résultats ; findOne renvoie au plus un document."
    },
    {
      "id": "q147",
      "theme": "crud",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Que signifie le filtre {type:\"livre\",cost:{$gte:40}} ?",
      "options": [
        "Coût strictement supérieur à 40 uniquement",
        "Type livre OU coût supérieur ou égal à 40",
        "Type livre ET coût supérieur ou égal à 40",
        "Tous les documents sauf les livres"
      ],
      "correct": [
        2
      ],
      "explanation": "Deux conditions au même niveau représentent un ET implicite ; $gte inclut la borne."
    },
    {
      "id": "q148",
      "theme": "crud",
      "chapter": "nosql",
      "level": 1,
      "type": "short",
      "prompt": "Complétez pour inclure le champ title dans la projection.\ndb.items.find({}, {_id:0,title:____})",
      "answers": [
        "1"
      ],
      "explanation": "1 inclut title ; _id:0 masque l'identifiant."
    },
    {
      "id": "q149",
      "theme": "crud",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Données : {title:\"A\",cost:30,type:\"livre\"}, {title:\"B\",cost:50,type:\"livre\"}, {title:\"C\",cost:60,type:\"jeu\"}. Que renvoie db.items.find({type:\"livre\",cost:{$gte:40}}, {_id:0,title:1}) ?",
      "options": [
        "{title:\"B\"}",
        "{title:\"C\"}",
        "{title:\"A\"}, {title:\"B\"}",
        "{title:\"B\",cost:50}"
      ],
      "correct": [
        0
      ],
      "explanation": "Le filtre retient uniquement B ; la projection ne retourne que title, sans _id."
    },
    {
      "id": "q150",
      "theme": "modif",
      "chapter": "nosql",
      "level": 2,
      "type": "number",
      "prompt": "Un document a stock:11. L'instruction updateOne(...,{$inc:{stock:4}}) réussit. Valeur finale ?",
      "answer": 15.0,
      "explanation": "$inc ajoute 4 à la valeur existante, soit 15."
    },
    {
      "id": "q151",
      "theme": "modif",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Un document contient cost:80. Que fait $set:{cost:20} ?",
      "options": [
        "Le coût devient 20",
        "Le document est supprimé",
        "Le coût devient 60",
        "Le coût devient 100"
      ],
      "correct": [
        0
      ],
      "explanation": "$set remplace la valeur du champ, à la différence de $inc."
    },
    {
      "id": "q152",
      "theme": "modif",
      "chapter": "nosql",
      "level": 2,
      "type": "short",
      "prompt": "Complétez pour augmenter la quantité de 5 relativement à la valeur existante.\ndb.items.updateOne({_id:9},{____:{quantity:5}})",
      "answers": [
        "$inc"
      ],
      "explanation": "$inc réalise une modification relative ; $set affecterait directement 5."
    },
    {
      "id": "q153",
      "theme": "modif",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Une mise à jour renvoie matchedCount:0 et modifiedCount:0. Quelle interprétation convient ?",
      "options": [
        "Tous les documents ont été supprimés",
        "Aucun document ne correspond au filtre",
        "Un document a été modifié deux fois",
        "Un document correspond mais est déjà à la valeur cible"
      ],
      "correct": [
        1
      ],
      "explanation": "matchedCount indique combien de documents ont satisfait le filtre ; ici aucun."
    },
    {
      "id": "q154",
      "theme": "modif",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Un filtre de deleteOne correspond à trois documents. Combien cette opération peut-elle supprimer au maximum ?",
      "options": [
        "Aucun dans tous les cas",
        "Autant que le facteur de réplication",
        "Trois",
        "Un"
      ],
      "correct": [
        3
      ],
      "explanation": "deleteOne retire au plus un document satisfaisant le filtre."
    },
    {
      "id": "q155",
      "theme": "pages",
      "chapter": "nosql",
      "level": 2,
      "type": "number",
      "prompt": "Une interface présente 5 documents par page. Avec un ordre stable et des pages numérotées à partir de 1, quelle valeur donner à skip pour la quatrième page ?",
      "answer": 15.0,
      "explanation": "(4−1) × 5 = 15 documents à ignorer."
    },
    {
      "id": "q156",
      "theme": "pages",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Pour les coûts 12, 45, 18 et 70, quelle séquence produit un tri cost:1 suivi de limit(2) ?",
      "options": [
        "70, 45",
        "18, 70",
        "12, 45",
        "12, 18"
      ],
      "correct": [
        3
      ],
      "explanation": "1 signifie croissant ; limit retient les deux premières valeurs triées."
    },
    {
      "id": "q157",
      "theme": "pages",
      "chapter": "nosql",
      "level": 1,
      "type": "short",
      "prompt": "Complétez pour trier du coût le plus élevé au plus faible.\n.sort({cost:____})",
      "answers": [
        "-1"
      ],
      "explanation": "-1 signifie ordre décroissant."
    },
    {
      "id": "q158",
      "theme": "pages",
      "chapter": "nosql",
      "level": 3,
      "type": "open",
      "prompt": "Un catalogue de millions de fiches ralentit lorsque skip devient très grand. Expliquez ce comportement et proposez l'alternative vue en cours.",
      "explanation": "Un grand skip peut nécessiter de parcourir beaucoup d'entrées avant de retourner la page. Utiliser un ordre stable et reprendre après la dernière valeur _id reçue (pagination par clé). Mesurer la performance sur le volume réel.",
      "criteria": [
        "Identifier le coût du décalage",
        "Décrire la pagination par clé",
        "Justifier l'ordre stable"
      ]
    },
    {
      "id": "q159",
      "theme": "index",
      "chapter": "nosql",
      "level": 1,
      "type": "qcm",
      "prompt": "Quel indicateur du plan signale un parcours de collection ?",
      "options": [
        "deletedCount",
        "IXSCAN",
        "COLLSCAN",
        "matchedCount"
      ],
      "correct": [
        2
      ],
      "explanation": "COLLSCAN examine la collection ; IXSCAN parcourt des clés d'index."
    },
    {
      "id": "q160",
      "theme": "index",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Un index {genre:1,cost:-1} convient particulièrement à quel accès ?",
      "options": [
        "Trier toutes les fiches par date de création",
        "Rechercher uniquement un stock sans utiliser genre ni cost",
        "Écrire plus vite toutes les fiches sans exception",
        "Filtrer un genre précis puis trier par coût décroissant"
      ],
      "correct": [
        3
      ],
      "explanation": "L'ordre de l'index correspond au filtre sur le premier champ et au tri sur le second."
    },
    {
      "id": "q161",
      "theme": "index",
      "chapter": "nosql",
      "level": 1,
      "type": "short",
      "prompt": "Complétez pour créer un index ascendant sur category.\ndb.items.____({category:1})",
      "answers": [
        "createIndex"
      ],
      "explanation": "createIndex crée la structure d'index ; les accolades définissent les clés et l'ordre."
    },
    {
      "id": "q162",
      "theme": "index",
      "chapter": "nosql",
      "level": 2,
      "type": "qcm",
      "prompt": "Après avoir ajouté un index, explain indique encore COLLSCAN. Quelle conclusion est correcte ?",
      "options": [
        "La collection ne peut plus être lue",
        "L'index a forcément été supprimé",
        "Le moteur peut choisir un autre plan ; il faut examiner les statistiques",
        "Toutes les requêtes utilisent automatiquement le nouvel index"
      ],
      "correct": [
        2
      ],
      "explanation": "Un index est un candidat ; le moteur choisit un plan selon la requête et le coût."
    },
    {
      "id": "q163",
      "theme": "index",
      "chapter": "nosql",
      "level": 3,
      "type": "open",
      "prompt": "Une collection est très fréquemment modifiée et rarement consultée. Un collègue propose d'indexer chacun de ses champs. Discutez cette décision.",
      "explanation": "Les index accélèrent certains accès mais occupent de l'espace et doivent être maintenus lors des écritures. Identifier les filtres et tris réels, créer des index ciblés, comparer les plans et mesurer lectures et écritures avant/après.",
      "criteria": [
        "Identifier le coût de maintenance",
        "Choisir selon les requêtes",
        "Proposer une vérification par mesures"
      ]
    },
    {
      "id": "q164",
      "theme": "index",
      "chapter": "nosql",
      "level": 2,
      "type": "bool",
      "prompt": "La création d’un index ne garantit pas que le moteur l’utilisera pour chaque requête.",
      "options": [
        "Vrai",
        "Faux"
      ],
      "correct": [
        0
      ],
      "explanation": "Le moteur choisit le plan selon le coût et les caractéristiques de la requête."
    },
    {
      "id": "q165",
      "theme": "decision",
      "chapter": "intro",
      "level": 3,
      "prompt": "Un responsable reçoit un signal anormal mais ne connaît pas la charge de la machine. Quelle étape doit précéder une décision d'arrêt ?",
      "explanation": "Une alerte déclenche une vérification. Une décision d'arrêt doit être justifiée par le risque confirmé.",
      "type": "open",
      "criteria": [
        "Vérifier la charge et le contexte",
        "Distinguer anomalie et panne",
        "Justifier la décision par le risque"
      ],
      "hint": "Quelles informations permettraient de distinguer un signal inhabituel d’une panne réelle ?"
    },
    {
      "id": "q166",
      "theme": "dimension",
      "chapter": "intro",
      "level": 2,
      "prompt": "Un service reçoit 15 Mo/s pendant 2 jours. Calculez le volume brut en To décimaux.",
      "explanation": "15 × 172 800 / 1 000 000 = 2,592 To ; la réplication et la marge ne sont pas incluses.",
      "type": "number",
      "answer": 2.592
    },
    {
      "id": "q167",
      "theme": "qualite",
      "chapter": "intro",
      "level": 1,
      "prompt": "Un fichier contient des mesures valides mais datées de la veille. Quel V est notamment concerné par leur fraîcheur ?",
      "explanation": "La véracité inclut la qualité et la fraîcheur ; la vélocité décrit le rythme et les délais.",
      "type": "short",
      "answers": [
        "Véracité",
        "veracite"
      ]
    },
    {
      "id": "q168",
      "theme": "echelle",
      "chapter": "intro",
      "level": 1,
      "prompt": "Un serveur reçoit deux fois plus de RAM sans autre modification. Nommez la stratégie.",
      "explanation": "Les ressources d'une même machine augmentent : montée verticale.",
      "type": "short",
      "answers": [
        "scale-up",
        "scale up",
        "verticale",
        "scalabilité verticale"
      ],
      "hint": "Le nombre de machines a-t-il changé ?"
    },
    {
      "id": "q169",
      "theme": "modes",
      "chapter": "intro",
      "level": 1,
      "prompt": "Une application doit recalculer un bilan complet chaque nuit. Quel mode de traitement privilégier ?",
      "explanation": "Un lot complet peut être relu et recalculé sans exigence de réponse immédiate.",
      "type": "short",
      "answers": [
        "batch",
        "traitement batch"
      ]
    },
    {
      "id": "q170",
      "theme": "hadoop",
      "chapter": "hdfs",
      "level": 1,
      "prompt": "Quel composant arbitre l'allocation CPU et mémoire du cluster Hadoop ?",
      "explanation": "YARN sépare la gestion globale des ressources du stockage HDFS et du calcul MapReduce.",
      "type": "short",
      "answers": [
        "YARN",
        "yarn"
      ],
      "hint": "Quel élément de Hadoop ne stocke pas de blocs et ne réalise pas lui-même la transformation Map ?"
    },
    {
      "id": "q171",
      "theme": "blocs",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Un fichier de 385 MiB utilise des blocs de 128 MiB. Quelle est la taille utile du dernier bloc en MiB ?",
      "explanation": "Trois blocs pleins contiennent 384 MiB ; le quatrième contient 1 MiB.",
      "type": "number",
      "answer": 1.0
    },
    {
      "id": "q172",
      "theme": "roles",
      "chapter": "hdfs",
      "level": 1,
      "prompt": "Quel message périodique informe principalement le NameNode qu'un DataNode est vivant ?",
      "explanation": "Le heartbeat renseigne la présence du nœud ; le block report décrit ses blocs.",
      "type": "short",
      "answers": [
        "heartbeat",
        "heartbeats"
      ],
      "hint": "Distinguez une preuve de présence d’un inventaire des blocs."
    },
    {
      "id": "q173",
      "theme": "pannes",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "B1 a des copies sur N1 et N3 ; B2 sur N2 et N3. N3 tombe. Combien de blocs logiques restent accessibles ?",
      "explanation": "B1 reste sur N1 et B2 sur N2, sous réserve que les copies soient lisibles.",
      "type": "number",
      "answer": 2.0
    },
    {
      "id": "q174",
      "theme": "meta",
      "chapter": "hdfs",
      "level": 1,
      "prompt": "Quel composant HA maintient un état prêt à reprendre le rôle du NameNode actif ?",
      "explanation": "Le Standby est prévu pour la relève ; le Secondary NameNode effectue historiquement des checkpoints.",
      "type": "short",
      "answers": [
        "Standby NameNode",
        "standby",
        "namenode standby"
      ]
    },
    {
      "id": "q175",
      "theme": "lecture",
      "chapter": "hdfs",
      "level": 1,
      "prompt": "Quel objet du cours fournit le flux de lecture des blocs au client ?",
      "explanation": "Après obtention des emplacements, ce flux lit les blocs auprès des DataNodes.",
      "type": "short",
      "answers": [
        "FSDataInputStream"
      ],
      "hint": "Quel objet est renvoyé à la suite de l’ouverture en lecture ?"
    },
    {
      "id": "q176",
      "theme": "ecriture",
      "chapter": "hdfs",
      "level": 1,
      "prompt": "Dans quelle file le client garde-t-il les paquets en attente de confirmation ?",
      "explanation": "DFSOutputStream garde les paquets non acquittés dans cette file afin de permettre la reprise.",
      "type": "short",
      "answers": [
        "Ack Queue",
        "ack queue",
        "AckQueue"
      ],
      "hint": "Quel état des paquets doit rester mémorisé jusqu’à confirmation ?"
    },
    {
      "id": "q177",
      "theme": "locality",
      "chapter": "hdfs",
      "level": 1,
      "prompt": "Quel mode Hadoop utilise plusieurs daemons sur une seule machine ?",
      "explanation": "Le mode pseudo-distribué simule les services séparés sur une machine.",
      "type": "short",
      "answers": [
        "pseudo-distribué",
        "pseudo distribué",
        "pseudo-distribue"
      ]
    },
    {
      "id": "q178",
      "theme": "config",
      "chapter": "hdfs",
      "level": 1,
      "prompt": "Complétez le paramètre qui définit le système de fichiers par défaut dans core-site.xml.",
      "explanation": "Ce paramètre contient l'URI par défaut ; dfs.replication est un autre paramètre.",
      "type": "short",
      "answers": [
        "fs.defaultFS"
      ]
    },
    {
      "id": "q179",
      "theme": "pipeline",
      "chapter": "mr",
      "level": 1,
      "prompt": "Quelle phase produit les premières paires intermédiaires clé-valeur ?",
      "explanation": "Map transforme les enregistrements indépendamment et émet les paires.",
      "type": "short",
      "answers": [
        "Map",
        "map"
      ]
    },
    {
      "id": "q180",
      "theme": "splits",
      "chapter": "mr",
      "level": 2,
      "prompt": "Deux fichiers splittables de 200 et 300 MiB sont découpés indépendamment en splits de 128 MiB (hypothèse simplifiée). Combien de Maps ?",
      "explanation": "⌈200/128⌉ + ⌈300/128⌉ = 2 + 3 = 5.",
      "type": "number",
      "answer": 5.0
    },
    {
      "id": "q181",
      "theme": "shuffle",
      "chapter": "mr",
      "level": 1,
      "prompt": "Quel mécanisme facultatif permet de sommer localement avant le transfert réseau ?",
      "explanation": "Il pré-agrège les sorties locales si l'opération le permet.",
      "type": "short",
      "answers": [
        "Combiner",
        "combiner"
      ]
    },
    {
      "id": "q182",
      "theme": "cas",
      "chapter": "mr",
      "level": 2,
      "prompt": "Un Mapper émet (A,12), (B,9), (A,7). Après somme par clé, quelle valeur obtient A ?",
      "explanation": "Le Shuffle rassemble [12,7] sous A, puis Reduce calcule 19.",
      "type": "number",
      "answer": 19.0
    },
    {
      "id": "q183",
      "theme": "yarn",
      "chapter": "mr",
      "level": 1,
      "prompt": "Quel composant YARN suit les tâches d'une application particulière ?",
      "explanation": "L'ApplicationMaster négocie les ressources et suit les tâches de son application.",
      "type": "short",
      "answers": [
        "ApplicationMaster",
        "applicationmaster",
        "Application Master"
      ]
    },
    {
      "id": "q184",
      "theme": "limites",
      "chapter": "mr",
      "level": 1,
      "prompt": "Un traitement doit répondre en quelques millisecondes. Le principal problème de MapReduce est-il la latence ou le nombre de champs ?",
      "explanation": "Le démarrage, l'ordonnancement et les E/S du batch rendent ce modèle peu naturel pour l'interactivité.",
      "type": "short",
      "answers": [
        "latence",
        "la latence"
      ]
    },
    {
      "id": "q185",
      "theme": "choix",
      "chapter": "nosql",
      "level": 1,
      "prompt": "Quelle propriété ACID garantit le tout ou rien d'une transaction ?",
      "explanation": "L'atomicité exige que toutes les modifications liées réussissent ou soient annulées.",
      "type": "short",
      "answers": [
        "atomicité",
        "atomicite",
        "Atomicité"
      ]
    },
    {
      "id": "q186",
      "theme": "distribution",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Six partitions ont chacune deux exemplaires. Combien de partitions logiques existent ?",
      "explanation": "Les 12 exemplaires physiques représentent toujours six partitions distinctes.",
      "type": "number",
      "answer": 6.0
    },
    {
      "id": "q187",
      "theme": "cap",
      "chapter": "nosql",
      "level": 1,
      "prompt": "Quel événement déclenche le compromis étudié dans CAP ?",
      "explanation": "La perte de communication entre parties du système rend incompatible la garantie simultanée de C et A pour les opérations concernées.",
      "type": "short",
      "answers": [
        "partition réseau",
        "partition reseau",
        "coupure réseau",
        "coupure reseau"
      ]
    },
    {
      "id": "q188",
      "theme": "familles",
      "chapter": "nosql",
      "level": 1,
      "prompt": "Quel modèle est naturellement adapté à la recherche d'itinéraires par parcours de relations ?",
      "explanation": "Les nœuds et relations représentent directement les connexions à explorer.",
      "type": "short",
      "answers": [
        "graphe",
        "graph",
        "modèle graphe"
      ]
    },
    {
      "id": "q189",
      "theme": "redis",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Une clé est créée avec EX 420. Quelle durée initiale en minutes ?",
      "explanation": "420 secondes / 60 = 7 minutes.",
      "type": "number",
      "answer": 7.0,
      "hint": "Convertissez la durée exprimée en secondes dans l’unité demandée."
    },
    {
      "id": "q190",
      "theme": "cassandra",
      "chapter": "nosql",
      "level": 1,
      "prompt": "Dans PRIMARY KEY ((machine_id,jour),ts), quel champ constitue la clé de clustering ?",
      "explanation": "ts ordonne les mesures à l'intérieur de la partition (machine_id,jour).",
      "type": "short",
      "answers": [
        "ts"
      ]
    },
    {
      "id": "q191",
      "theme": "graphe",
      "chapter": "nosql",
      "level": 1,
      "prompt": "Dans un graphe de transport, quel élément représente une gare ?",
      "explanation": "Les nœuds représentent les entités ; les relations représentent les liaisons.",
      "type": "short",
      "answers": [
        "nœud",
        "noeud",
        "Nœud"
      ]
    },
    {
      "id": "q192",
      "theme": "document",
      "chapter": "nosql",
      "level": 1,
      "prompt": "Quel format binaire MongoDB utilise-t-il pour représenter les documents ?",
      "explanation": "BSON représente les documents avec des types supplémentaires par rapport au JSON.",
      "type": "short",
      "answers": [
        "BSON",
        "bson"
      ]
    },
    {
      "id": "q193",
      "theme": "validation",
      "chapter": "nosql",
      "level": 1,
      "prompt": "Quel mot-clé de $jsonSchema impose la présence d'un champ ?",
      "explanation": "required contient la liste des champs obligatoires ; properties décrit leurs contraintes.",
      "type": "short",
      "answers": [
        "required"
      ]
    },
    {
      "id": "q194",
      "theme": "modelisation",
      "chapter": "nosql",
      "level": 1,
      "prompt": "Quel mécanisme convient à une liste d'avis très volumineuse et lue séparément du produit ?",
      "explanation": "Une collection distincte évite une croissance non bornée du document parent.",
      "type": "short",
      "answers": [
        "referencing",
        "référence",
        "reference",
        "référencement"
      ]
    },
    {
      "id": "q195",
      "theme": "crud",
      "chapter": "nosql",
      "level": 1,
      "prompt": "Complétez l'opérateur pour sélectionner les prix supérieurs ou égaux à 90 : {price:{____:90}}.",
      "explanation": "$gte signifie supérieur ou égal ; le filtre inclut donc 90.",
      "type": "short",
      "answers": [
        "$gte"
      ],
      "hint": "Cherchez un opérateur inclusif plutôt qu’une comparaison stricte."
    },
    {
      "id": "q196",
      "theme": "modif",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Un stock vaut 14. Après $inc:{stock:-5}, quelle est sa valeur ?",
      "explanation": "L'opérateur ajoute la variation -5 à la valeur initiale : 14 - 5 = 9.",
      "type": "number",
      "answer": 9.0
    },
    {
      "id": "q197",
      "theme": "pages",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Avec 4 documents par page, quelle valeur de skip permet d'afficher la cinquième page (numérotation à partir de 1) ?",
      "explanation": "(5 - 1) × 4 = 16, dans un ordre stable.",
      "type": "number",
      "answer": 16.0
    },
    {
      "id": "q198",
      "theme": "index",
      "chapter": "nosql",
      "level": 1,
      "prompt": "Quel indicateur de plan signale un parcours d'index ?",
      "explanation": "IXSCAN parcourt des clés d'index ; COLLSCAN parcourt la collection.",
      "type": "short",
      "answers": [
        "IXSCAN"
      ]
    },
    {
      "id": "q199",
      "theme": "dimension",
      "chapter": "intro",
      "level": 3,
      "prompt": "Une usine dispose de 600 capteurs émettant 5 messages/s de 200 octets. Quel débit en Mo/s décimaux ?",
      "explanation": "600 × 5 × 200 = 600 000 octets/s = 0,6 Mo/s.",
      "case": 1,
      "type": "number",
      "answer": 0.6
    },
    {
      "id": "q200",
      "theme": "modes",
      "chapter": "intro",
      "level": 3,
      "prompt": "Dans cette usine, le délai maximal d’une alerte est de 3 secondes. Quel mode est le plus naturel ?",
      "explanation": "Le flux continu correspond au délai demandé, à valider par des mesures.",
      "case": 1,
      "type": "short",
      "answers": [
        "streaming",
        "stream processing",
        "traitement continu"
      ]
    },
    {
      "id": "q201",
      "theme": "cassandra",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Pour retrouver les mesures d’une machine sur une journée, proposez une clé de partition et une clé de clustering.",
      "explanation": "Une partition par machine et jour permet de cibler la journée ; ts ordonne les relevés et facilite les intervalles.",
      "case": 1,
      "type": "open",
      "criteria": [
        "Partition (machine_id, jour)",
        "Clustering par horodatage ts",
        "Justifier la lecture ciblée et les partitions bornées"
      ]
    },
    {
      "id": "q202",
      "theme": "blocs",
      "chapter": "hdfs",
      "level": 3,
      "prompt": "Un fichier de 600 MiB, des blocs de 256 MiB et un facteur de réplication de 3. Combien d’exemplaires de blocs au total ?",
      "explanation": "⌈600/256⌉ = 3 blocs ; 3 × 3 = 9 exemplaires.",
      "case": 2,
      "type": "number",
      "answer": 9
    },
    {
      "id": "q203",
      "theme": "pannes",
      "chapter": "hdfs",
      "level": 3,
      "prompt": "Le bloc B1 est sur N1 et N2 ; B2 sur N2 et N3. N1 et N3 sont en panne. Combien de blocs restent accessibles ?",
      "explanation": "N2 possède encore B1 et B2. Les copies doivent être lisibles.",
      "case": 2,
      "type": "number",
      "answer": 2
    },
    {
      "id": "q204",
      "theme": "cas",
      "chapter": "mr",
      "level": 3,
      "prompt": "Un journal contient trois visites /cours, une visite /notes et deux visites /aide. Quel total Reduce produit-il pour /cours ?",
      "explanation": "Chaque visite émet (URL,1), puis la somme pour /cours vaut 3.",
      "case": 2,
      "type": "number",
      "answer": 3
    },
    {
      "id": "q205",
      "theme": "choix",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Une commande et son débit de stock doivent être validés ensemble. Quelle propriété ACID est directement concernée ?",
      "explanation": "La transaction doit être tout ou rien.",
      "case": 3,
      "type": "short",
      "answers": [
        "atomicité",
        "atomicite",
        "Atomicité"
      ]
    },
    {
      "id": "q206",
      "theme": "modelisation",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Des produits ont des caractéristiques petites et toujours lues avec leur fiche. Quelle stratégie documentaire choisir ?",
      "explanation": "Les caractéristiques bornées et lues ensemble peuvent être imbriquées.",
      "case": 3,
      "type": "short",
      "answers": [
        "embedding",
        "imbrication",
        "Embedding"
      ]
    },
    {
      "id": "q207",
      "theme": "cap",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Deux agences isolées veulent confirmer la réservation du même dernier article. Analysez le compromis.",
      "explanation": "Pendant la coupure, confirmer dans les deux groupes risque une divergence. Pour une réservation critique, privilégier la cohérence peut nécessiter de refuser ou retarder une opération.",
      "case": 3,
      "type": "open",
      "criteria": [
        "Identifier la partition réseau",
        "Expliquer le risque de double confirmation",
        "Justifier le retard ou refus d’une opération critique"
      ]
    },
    {
      "id": "q208",
      "theme": "cas",
      "chapter": "mr",
      "level": 3,
      "prompt": "Ventes : (Sfax,45), (Tunis,25), (Sfax,15). Quel total pour Sfax ?",
      "explanation": "Regrouper les valeurs de Sfax [45,15] et les additionner.",
      "case": 4,
      "type": "number",
      "answer": 60
    },
    {
      "id": "q209",
      "theme": "splits",
      "chapter": "mr",
      "level": 3,
      "prompt": "Trois fichiers splittables de 150 MiB chacun sont découpés en splits de 128 MiB indépendamment. Combien de Maps dans ce modèle simplifié ?",
      "explanation": "Chaque fichier donne 2 splits, soit 6 tâches Map.",
      "case": 4,
      "type": "number",
      "answer": 6
    },
    {
      "id": "q210",
      "theme": "yarn",
      "chapter": "mr",
      "level": 3,
      "prompt": "Quel composant YARN arbitre les ressources globales pour plusieurs jobs concurrents ?",
      "explanation": "Le ResourceManager gère les ressources à l’échelle du cluster.",
      "case": 4,
      "type": "short",
      "answers": [
        "ResourceManager",
        "resource manager",
        "resourcemanager"
      ]
    }
  ],
  "cases": [
    {
      "id": 1,
      "title": "Usine connectée",
      "desc": "Supervision de capteurs industriels : dimensionner et décider."
    },
    {
      "id": 2,
      "title": "Archives universitaires",
      "desc": "Conservation et analyse batch des documents et journaux."
    },
    {
      "id": 3,
      "title": "Boutique en ligne",
      "desc": "Choisir les garanties et la représentation en fonction des opérations."
    },
    {
      "id": 4,
      "title": "Analyse des ventes",
      "desc": "Suivre le calcul distribué et ses ressources."
    }
  ]
};
