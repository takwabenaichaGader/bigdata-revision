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
      "hint": "Quel est le besoin de décision et quelle preuve manque ?",
      "method": "Identifier la mesure, contrôler sa fraîcheur et son contexte, formuler une décision, puis définir un indicateur pour en vérifier l’effet."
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
      "hint": "Identifiez la grandeur cherchée, ses unités et la durée concernée.",
      "method": "Calculer d’abord le débit (messages/s × octets/message), convertir les unités, multiplier par la durée, puis appliquer la réplication et la marge si demandées. Vérifier séparément le p95."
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
      "hint": "Distinguez le sens, la fraîcheur et la complétude des mesures.",
      "method": "Associer chaque difficulté à un V à partir d’un indice observable. Distinguer absence, zéro, retard et erreur de mesure."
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
      "hint": "Les nœuds contiennent-ils des données différentes ou des copies ?",
      "method": "Repérer la ressource saturée ; déterminer si la charge est répartissable ; comparer scale-up et scale-out ; vérifier la résilience par une panne simulée."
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
      "hint": "Quel résultat doit être disponible, et à quel moment ?",
      "method": "Partir du délai métier, distinguer le traitement d’un événement de celui d’un lot, puis justifier le mode choisi."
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
      "hint": "Séparez stockage, ressources et calcul.",
      "method": "Classer chaque opération : stocker (HDFS), allouer (YARN), traiter (MapReduce). Vérifier si elle implique données, ressources ou calcul."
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
      "hint": "Calculez d'abord le nombre de blocs en arrondissant au supérieur.",
      "method": "Calculer le plafond taille/bloc séparément pour chaque fichier. Calculer la taille utile du dernier bloc, puis multiplier les blocs ou le volume par le facteur selon la grandeur demandée."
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
      "hint": "Qui connaît les emplacements et qui héberge les octets ?",
      "method": "Suivre deux chemins : métadonnées entre client et NameNode ; blocs entre client et DataNodes. Séparer les heartbeats des rapports de blocs."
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
      "hint": "Vérifiez chaque bloc et pas seulement le nombre de machines actives.",
      "method": "Rayer les nœuds indisponibles, compter les copies survivantes bloc par bloc, vérifier l’accès à tous les blocs, puis comparer le nombre de copies au facteur cible."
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
      "hint": "Distinguez checkpoint et basculement.",
      "method": "Distinguer état de référence, journal de modifications, fusion en checkpoint et basculement HA. Demander ce qui reste disponible après une panne."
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
      "hint": "Séparez le RPC de métadonnées du flux de lecture.",
      "method": "Partir du nom du fichier, identifier le RPC de métadonnées, choisir une copie proche, suivre les lectures de blocs dans leur ordre logique et fermer le flux."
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
      "hint": "Suivez l'envoi, puis les accusés en sens inverse.",
      "method": "Séparer la création du fichier, la mise en file des paquets, la formation du pipeline, les accusés de réception et la clôture. Suivre ce qui reste en attente en cas de panne."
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
      "hint": "Comparez le volume déplacé et le mode d'exécution.",
      "method": "Comparer le coût du mouvement du programme et des données ; privilégier un emplacement proche du bloc ; distinguer machine physique et processus Hadoop."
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
      "hint": "Repérez d'abord si la source et la destination sont locales ou HDFS.",
      "method": "Repérer le sens du transfert et le chemin source/destination. Distinguer réglage du système de fichiers par défaut et facteur de réplication."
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
      "hint": "Quelle est la clé de regroupement et quelle valeur transporter ?",
      "method": "Définir la question métier, choisir clé et valeur, écrire quelques paires Map à la main, les regrouper par clé puis calculer la sortie Reduce."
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
      "hint": "Comptez les splits, pas les réplicas ni les ressources libres.",
      "method": "Compter les unités de travail par fichier sous les hypothèses fournies. Distinguer le nombre de Maps créées du nombre exécutable simultanément."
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
      "hint": "Suivez les clés identiques à travers les sorties Map.",
      "method": "Regrouper les valeurs par clé, évaluer la charge de chaque Reducer, vérifier que la pré-agrégation conserve le résultat. En cas de clé chaude, étudier le salting et la recomposition (partie 2, 119–120)."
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
      "hint": "Que doit représenter le résultat pour chaque clé ?",
      "method": "Définir le filtre puis la mesure : comptage, somme ou moyenne. Pour une moyenne, conserver somme et effectif ; pour un classement global, comparer les résultats agrégés (partie 2, 130–133)."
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
      "hint": "Le rôle est-il global, local au nœud ou propre à l'application ?",
      "method": "Attribuer chaque responsabilité à son échelle : cluster, nœud ou application. Comparer la gestion rigide des slots à une allocation de ressources."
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
      "hint": "Comparez le délai attendu avec les coûts de démarrage et d'E/S.",
      "method": "Identifier le coût dominant : démarrage, transferts, disque ou répétition des étapes. Relier la sortie agrégée à la décision métier."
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
      "hint": "Identifiez la garantie exacte attendue de l'opération.",
      "method": "Lister les opérations dominantes et les garanties attendues. Choisir un moteur pour chaque besoin et expliciter le coût d’une combinaison de moteurs."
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
      "hint": "Repérez le nœud qui sature en premier.",
      "method": "Distinguer partition logique, exemplaire physique et charge réelle. Repérer le nœud limitant avant de calculer un débit global."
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
      "hint": "Les nœuds communiquent-ils et la réponse est-elle à jour après l'écriture confirmée ?",
      "method": "Décrire la coupure, l’écriture confirmée et la lecture suivante. Vérifier séparément la réponse disponible et sa cohérence ; ne pas confondre avec ACID."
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
      "hint": "Identifiez si la requête porte sur une clé, un objet, une plage ou un chemin.",
      "method": "Partir du mode d’accès : clé connue, objet complet, intervalle dans une partition ou parcours de relations. Justifier le modèle selon cet accès."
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
      "hint": "Distinguez stockage, lecture, durée restante et suppression.",
      "method": "Identifier la clé, la valeur et la durée d’expiration. Convertir les secondes si nécessaire et distinguer lire, créer et supprimer."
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
      "hint": "Quelle clé identifie le groupe et laquelle ordonne ses lignes ?",
      "method": "Identifier la requête dominante, choisir le groupe via la clé de partition et l’ordre via le clustering. Examiner la taille de la partition."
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
      "hint": "Quel est le point de départ et quelles relations suivent les chemins ?",
      "method": "Identifier les entités, les liens, leurs propriétés et le chemin demandé. Lire le motif de gauche à droite sans assimiler une relation à un simple attribut."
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
      "hint": "Vérifiez la hiérarchie, le chemin du champ et le type.",
      "method": "Repérer champs, types, sous-documents et identifiant. Distinguer JSON textuel, représentation BSON et expression du shell."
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
      "hint": "Distinguez champ absent, mauvais type et valeur hors limite.",
      "method": "Identifier les champs obligatoires, leurs types et les contraintes de valeur. Tester mentalement chaque contrainte sur un document candidat."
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
      "hint": "Évaluez croissance, fréquence de lecture conjointe et partage.",
      "method": "Examiner lecture conjointe, taille, croissance et fréquence des modifications. Justifier imbrication ou référence selon ces contraintes."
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
      "hint": "Séparez critères de sélection et champs affichés.",
      "method": "Séparer filtre et projection ; appliquer le filtre à chaque document avant de retenir les champs. Ne compléter que le fragment demandé."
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
      "hint": "Distinguez remplacement de valeur, variation et effet mesuré.",
      "method": "Identifier les documents visés, l’opérateur et la nouvelle valeur. Distinguer documents trouvés, réellement modifiés et supprimés."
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
      "hint": "Déterminez l'ordre puis le nombre de résultats précédents.",
      "method": "Fixer un ordre stable, calculer skip = (page − 1) × taille et appliquer limit. Vérifier la numérotation des pages."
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
      "hint": "Repérez le premier champ de l'index et les opérations dominantes.",
      "method": "Lire l’ordre des champs de l’index, comparer au filtre et au tri, puis vérifier le plan et les statistiques. Considérer aussi le coût des écritures."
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
        "Le serveur peut être validé pour l’ensemble du besoin car son débit est suffisant",
        "La marge de débit peut être comptabilisée comme une marge de stockage",
        "Le candidat est insuffisant malgré son débit satisfaisant",
        "La validation dépend uniquement du p95, puisque le débit est satisfait"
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
        "Hadoop désigne HDFS avec un facteur de réplication supérieur à un",
        "Hadoop désigne le moteur MapReduce et HDFS en est un format de sortie",
        "HDFS est la couche d’allocation des ressources de Hadoop",
        "HDFS est le composant de stockage de l’écosystème Hadoop"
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
        "La copie du nœud qui possède le moins de fichiers, quelle que soit sa distance",
        "Les deux copies en parallèle pour chaque lecture",
        "La plus proche",
        "La copie du rack distant afin de répartir les lectures, quelle que soit la topologie"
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
        "Le nombre de Mappers dépend de la quantité de réplicas disponibles",
        "Le nombre de tâches doit être recalculé sur le volume physique répliqué",
        "Le nombre de tâches dépend des splits, pas du nombre de copies",
        "Le framework crée une Map par exemplaire physique mais n’en exécute qu’une"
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
        "Pour attribuer le même nombre de slots Map et Reduce à chaque machine",
        "Pour regrouper les ressources et le suivi de tous les jobs dans un seul JobTracker",
        "Pour réserver un ensemble permanent de ressources à chaque type de tâche",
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
        "C et A deviennent incompatibles dès que le système possède plusieurs réplicas",
        "Le compromis C/A apparaît lors d’une partition réseau pour les opérations concernées",
        "La cohérence doit toujours être sacrifiée en présence de réplication",
        "Un système CP ne peut jamais fournir de réponses, même sans partition"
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
        "COLLSCAN prouve que le filtre ne peut correspondre à aucun document",
        "La création d’un index oblige à reconstruire la collection avant utilisation",
        "Le moteur peut choisir un autre plan ; il faut examiner les statistiques",
        "Le moteur doit obligatoirement choisir l’index dès que son champ figure dans le filtre"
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
    },
    {
      "id": "q211",
      "theme": "dimension",
      "chapter": "intro",
      "level": 2,
      "prompt": "Un atelier de 2 400 capteurs émet 5 messages/s/capteur, chacun de 250 octets. Calculez le débit en Mo/s (unités décimales).",
      "explanation": "2 400 × 5 × 250 = 3 000 000 octets/s = 3 Mo/s. Le débit ne renseigne pas directement sur la latence.",
      "type": "number",
      "case": 1,
      "answer": 3
    },
    {
      "id": "q212",
      "theme": "qualite",
      "chapter": "intro",
      "level": 3,
      "prompt": "Des capteurs transmettent parfois deux fois la même mesure et parfois aucune mesure durant dix secondes. Expliquez le risque pour une alerte et deux vérifications utiles.",
      "explanation": "Les doublons peuvent fausser une fréquence ou un agrégat ; les absences peuvent masquer un incident. Contrôler les répétitions et la fraîcheur/complétude avant d’interpréter les mesures.",
      "type": "open",
      "case": 1,
      "criteria": [
        "Repérer doublons et absences",
        "Expliquer leur effet sur une décision",
        "Proposer des contrôles adaptés"
      ]
    },
    {
      "id": "q213",
      "theme": "modes",
      "chapter": "intro",
      "level": 2,
      "prompt": "Une usine exige une alerte en cinq secondes et un rapport de maintenance chaque nuit. Quelle organisation est la plus naturelle ?",
      "explanation": "La contrainte de délai motive le traitement continu ; le rapport historique peut être calculé en batch.",
      "type": "qcm",
      "case": 1,
      "options": [
        "Batch nocturne pour les deux",
        "Streaming pour le rapport mais batch pour l’alerte",
        "Stockage seul sans traitement",
        "Flux pour l’alerte et batch pour le rapport"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q214",
      "theme": "blocs",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Une archive de 780 MiB est écrite dans HDFS avec des blocs de 256 MiB. Quelle taille utile, en MiB, occupe le dernier bloc ?",
      "explanation": "Trois blocs complets occupent 768 MiB ; le quatrième contient 12 MiB. La taille de bloc n’est pas un espace réservé pour le dernier bloc.",
      "type": "number",
      "case": 2,
      "answer": 12
    },
    {
      "id": "q215",
      "theme": "meta",
      "chapter": "hdfs",
      "level": 3,
      "prompt": "Un administrateur restaure une ancienne FsImage sans rejouer les modifications récentes. Quel risque doit-il examiner ?",
      "explanation": "EditLog conserve les modifications depuis le dernier état de référence. Ne pas le rejouer peut faire perdre des modifications de métadonnées.",
      "type": "qcm",
      "case": 2,
      "options": [
        "Les blocs deviennent inutilisables même si leurs copies sont intactes",
        "Un état de l’espace de noms incomplet",
        "Les modifications depuis l’image sont récupérées intégralement par les heartbeats",
        "La localisation des blocs suffit à reconstituer toutes les opérations sur les noms de fichiers"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q216",
      "theme": "config",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "L’archive est sur HDFS et doit être récupérée sur le poste local. Complétez : hdfs dfs ___ /archives/a.txt ./",
      "explanation": "La source est dans HDFS et la destination est locale : -get, à distinguer de -put.",
      "type": "short",
      "case": 2,
      "answers": [
        " -get",
        "-get"
      ]
    },
    {
      "id": "q217",
      "theme": "redis",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Une session Redis est créée avec EX 900. Quelle durée de validité initiale représente cette valeur, en minutes ?",
      "explanation": "EX exprime des secondes. 900 / 60 = 15 minutes ; une lecture ne prolonge pas automatiquement le TTL.",
      "type": "number",
      "case": 3,
      "answer": 15
    },
    {
      "id": "q218",
      "theme": "choix",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Une commande est enregistrée mais la diminution du stock échoue. Expliquez quelle propriété ACID doit empêcher un état partiellement validé et pourquoi.",
      "explanation": "L’atomicité impose que la création de commande et la diminution du stock soient validées ensemble ou annulées ensemble. Il ne s’agit pas de la cohérence au sens CAP.",
      "type": "open",
      "case": 3,
      "criteria": [
        "Nommer l’atomicité",
        "Relier les deux modifications à une transaction",
        "Expliquer l’annulation de l’ensemble en cas d’échec"
      ]
    },
    {
      "id": "q219",
      "theme": "familles",
      "chapter": "nosql",
      "level": 2,
      "prompt": "La boutique connaît l’identifiant exact d’une session et veut seulement retrouver son panier temporaire. Quel accès est prioritaire ?",
      "explanation": "Une clé connue permet un accès direct et un TTL limite la durée de vie.",
      "type": "qcm",
      "case": 3,
      "options": [
        "Parcours de graphe des relations",
        "Clé–valeur avec expiration",
        "Lecture par plage de clustering",
        "Jointure de toutes les fiches produits"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q220",
      "theme": "pipeline",
      "chapter": "mr",
      "level": 2,
      "prompt": "On souhaite compter le nombre de ventes par catégorie, et non leur montant. Quelle paire doit émettre Map ?",
      "explanation": "La clé fixe le regroupement ; la valeur 1 permet un comptage par somme.",
      "type": "qcm",
      "case": 4,
      "options": [
        "(catégorie, 1)",
        "(catégorie, prix)",
        "(prix, catégorie)",
        "(ville, prix)"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q221",
      "theme": "shuffle",
      "chapter": "mr",
      "level": 3,
      "prompt": "Deux Mappers émettent chacun la clé textile. Que doit garantir la redistribution ?",
      "explanation": "Le partitionnement par clé permet au Reducer de recevoir toutes les valeurs de la même clé.",
      "type": "qcm",
      "case": 4,
      "options": [
        "Chaque Mapper conserve un Reducer privé",
        "Chaque occurrence est envoyée à un Reducer différent",
        "Le NameNode fusionne les valeurs",
        "Les valeurs de textile arrivent au même Reducer"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q222",
      "theme": "cas",
      "chapter": "mr",
      "level": 2,
      "prompt": "Trois ventes de Sousse valent 80, 35 et 105 DT ; une vente de Tunis vaut 60 DT. Pour un total par ville, quel résultat numérique obtient-on pour Sousse ?",
      "explanation": "80 + 35 + 105 = 220 DT. La vente de Tunis appartient à un autre groupe.",
      "type": "number",
      "case": 4,
      "answer": 220
    },
    {
      "id": "q223",
      "theme": "dimension",
      "chapter": "intro",
      "level": 2,
      "prompt": "Un service archive 8 000 images de 25 Mo par jour. Quel volume brut en To décimaux faut-il pour 10 jours ?",
      "explanation": "8 000 × 25 × 10 = 2 000 000 Mo = 2 To. Réplication et marge ne sont pas demandées.",
      "type": "number",
      "case": 5,
      "answer": 2
    },
    {
      "id": "q224",
      "theme": "blocs",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "L’hôpital conserve de grands fichiers d’imagerie, relus séquentiellement pour une analyse nocturne. Quel argument soutient HDFS ?",
      "explanation": "HDFS est conçu pour les grands volumes, les lectures séquentielles et les traitements batch, pas les petites mises à jour interactives.",
      "type": "qcm",
      "case": 5,
      "options": [
        "Il privilégie le débit sur de grands fichiers",
        "Il garantit une modification aléatoire de quelques octets à faible latence",
        "Il remplace la nécessité de métadonnées",
        "Il transforme les fichiers en documents BSON"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q225",
      "theme": "document",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Les fiches d’équipement ont des attributs différents selon le type d’appareil. On doit les rechercher par attribut et lire leurs caractéristiques ensemble. Quelle représentation étudiée est naturelle ?",
      "explanation": "Le document regroupe les attributs liés ; sa flexibilité permet des propriétés propres à la catégorie.",
      "type": "qcm",
      "case": 5,
      "options": [
        "Clé–valeur avec accès uniquement par identifiant, malgré les recherches par attribut",
        "Graphe centré sur les relations, même si les liens ne sont pas la requête dominante",
        "Colonnes larges avec une partition temporelle, même si aucun accès temporel n’est demandé",
        "Document avec champs communs et sous-documents spécifiques"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q226",
      "theme": "modelisation",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Chaque équipement possède trois caractéristiques stables, mais peut recevoir des milliers de comptes rendus. Proposez une organisation MongoDB et justifiez-la.",
      "explanation": "Embedding pour les caractéristiques consultées ensemble ; referencing pour une collection de comptes rendus autonome, reliée par identifiant. L’application maintient la cohérence du lien.",
      "type": "open",
      "case": 5,
      "criteria": [
        "Intégrer les caractéristiques bornées",
        "Référencer les comptes rendus à croissance forte",
        "Justifier selon lectures et évolution"
      ]
    },
    {
      "id": "q227",
      "theme": "dimension",
      "chapter": "intro",
      "level": 2,
      "prompt": "Un test révèle un débit satisfaisant mais un p95 de 9 s pour un objectif de 5 s. Quelle conclusion ?",
      "explanation": "Débit et latence sont distincts. Le p95 doit satisfaire la contrainte annoncée.",
      "type": "qcm",
      "case": 5,
      "options": [
        "Le débit valide tous les critères",
        "Le critère de latence est non satisfait",
        "La latence est satisfaisante si la moyenne est basse",
        "Le volume suffit à prouver la réactivité"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q228",
      "theme": "lecture",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Lors de la lecture d’un fichier d’imagerie dans HDFS, quel échange évite de saturer le NameNode ?",
      "explanation": "Le NameNode fournit les emplacements ; le flux utilisateur circule directement avec les DataNodes.",
      "type": "qcm",
      "case": 5,
      "options": [
        "Transférer les blocs directement des DataNodes au client",
        "Transférer tous les blocs au NameNode d’abord",
        "Faire du Secondary NameNode un relais de données",
        "Transférer les blocs via ResourceManager"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q229",
      "theme": "modes",
      "chapter": "intro",
      "level": 2,
      "prompt": "Un centre de transport veut détecter les ralentissements pendant leur apparition et produire un bilan mensuel. Quel choix répond aux deux besoins ?",
      "explanation": "Le streaming traite les événements au fil de leur arrivée ; le batch traite un ensemble accumulé.",
      "type": "qcm",
      "case": 6,
      "options": [
        "Batch mensuel uniquement",
        "Streaming pour le bilan uniquement et pas de détection",
        "HDFS seul pour décider des alertes",
        "Streaming pour la détection, batch pour le bilan"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q230",
      "theme": "cassandra",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Pour retrouver les mesures d’un bus par jour puis par intervalle horaire, complétez la clé de clustering dans PRIMARY KEY ((bus_id, jour), ___). Le champ d’horodatage est ts.",
      "explanation": "Le regroupement bus/jour identifie la partition et ts ordonne les lignes à l’intérieur.",
      "type": "short",
      "case": 6,
      "answers": [
        "ts"
      ]
    },
    {
      "id": "q231",
      "theme": "graphe",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Une application doit découvrir les correspondances possibles entre arrêts. Quelle structure facilite naturellement cette recherche ?",
      "explanation": "Un graphe représente les entités et leurs relations ; le parcours explore les connexions.",
      "type": "qcm",
      "case": 6,
      "options": [
        "Tableau de documents sans liens explicites",
        "Nœuds d’arrêts reliés par des relations",
        "Clé par session avec TTL",
        "Partition par date uniquement"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q232",
      "theme": "qualite",
      "chapter": "intro",
      "level": 3,
      "prompt": "Deux véhicules envoient des mesures correctes mais l’une arrive avec trois minutes de retard. Expliquez pourquoi la véracité seule ne garantit pas une décision utile.",
      "explanation": "Une mesure exacte mais tardive peut décrire un état dépassé. Contrôler l’horodatage et le délai d’arrivée avant de déclencher l’action.",
      "type": "open",
      "case": 6,
      "criteria": [
        "Distinguer exactitude et fraîcheur",
        "Relier retard à la décision",
        "Proposer un contrôle temporel"
      ]
    },
    {
      "id": "q233",
      "theme": "distribution",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Un seul bus très actif génère 60 % des accès d’une partition. Quel diagnostic est prioritaire ?",
      "explanation": "Une répartition déséquilibrée peut saturer un nœud alors que les autres sont peu utilisés.",
      "type": "qcm",
      "case": 6,
      "options": [
        "Absence certaine de réplication",
        "Trop grande cohérence ACID",
        "Nombre trop élevé de modèles de données",
        "Point chaud lié à la distribution des accès"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q234",
      "theme": "decision",
      "chapter": "intro",
      "level": 2,
      "prompt": "Remettez dans l’ordre les transformations qui conduisent d’une mesure de trafic à une intervention.",
      "explanation": "Le cours distingue données, information, décision et action. L’effet observé permet d’évaluer la valeur de la décision.",
      "type": "order",
      "case": 6,
      "steps": [
        "Collecter les mesures",
        "Interpréter les mesures dans leur contexte",
        "Choisir une action",
        "Observer l’effet de l’action"
      ]
    },
    {
      "id": "q235",
      "theme": "pannes",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "B1 est sur N1,N2,N3 ; B2 sur N2,N3,N4. N2 et N4 sont indisponibles. Combien d’exemplaires de B2 restent accessibles avant re-réplication ?",
      "explanation": "N3 seul possède encore B2. Le fichier reste reconstructible si B1 et B2 disposent de copies lisibles.",
      "type": "number",
      "case": 7,
      "answer": 1
    },
    {
      "id": "q236",
      "theme": "roles",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Le NameNode reçoit toujours les heartbeats d’un nœud mais a besoin de connaître les blocs hébergés. Quel message fournit cet inventaire ?",
      "explanation": "Les heartbeats signalent la présence ; les block reports décrivent les blocs du DataNode.",
      "type": "qcm",
      "case": 7,
      "options": [
        "Block report",
        "Heartbeat seul",
        "Accusé de réception du client",
        "Sortie du Reducer"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q237",
      "theme": "meta",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Un cluster HA a un NameNode actif et un Standby à jour. Quel composant est destiné à reprendre le rôle actif en cas de basculement ?",
      "explanation": "Le Standby assure la relève dans une architecture HA correctement configurée. Le Secondary historique produit des checkpoints.",
      "type": "qcm",
      "case": 7,
      "options": [
        "Secondary NameNode",
        "DataNode qui a le plus de blocs",
        "ApplicationMaster",
        "Standby NameNode"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q238",
      "theme": "ecriture",
      "chapter": "hdfs",
      "level": 3,
      "prompt": "Un paquet n’a pas été acquitté par l’ensemble du pipeline. Quelle information permet de reprendre l’envoi ?",
      "explanation": "Les paquets non acquittés restent connus du client. Le pipeline peut être reconfiguré puis l’envoi repris.",
      "type": "qcm",
      "case": 7,
      "options": [
        "La sortie Shuffle du job",
        "La seule FsImage",
        "Les paquets en attente dans Ack Queue",
        "La taille d’InputSplit"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q239",
      "theme": "pannes",
      "chapter": "hdfs",
      "level": 3,
      "prompt": "Toutes les copies d’un bloc sont sur des nœuds différents mais dans le même rack. Expliquez le risque et le rôle de la topologie.",
      "explanation": "Une panne commune du rack peut rendre toutes les copies indisponibles. Le rack awareness vise à limiter ce risque, avec un compromis de trafic réseau et d’écriture.",
      "type": "open",
      "case": 7,
      "criteria": [
        "Identifier la panne commune du rack",
        "Distinguer machines distinctes et racks distincts",
        "Relier placement et coût réseau"
      ]
    },
    {
      "id": "q240",
      "theme": "locality",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Le bloc nécessaire est accessible sur un nœud proche ; le nœud local est indisponible. Quel placement de Map est cohérent ?",
      "explanation": "La data locality réduit les transferts ; si le placement local est impossible, la proximité réseau reste utile.",
      "type": "qcm",
      "case": 7,
      "options": [
        "Privilégier un nœud proche des données si possible",
        "Toujours copier toutes les données au client",
        "Lancer exclusivement sur le NameNode",
        "Augmenter le nombre de Reducers pour retrouver le bloc"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q241",
      "theme": "cas",
      "chapter": "mr",
      "level": 2,
      "prompt": "Les traces contiennent /a, /b, /a, /c, /a, /b. Quel compteur final pour /a ?",
      "explanation": "Map émet (/a,1) à chaque occurrence ; Shuffle regroupe trois valeurs et Reduce les additionne.",
      "type": "number",
      "case": 8,
      "answer": 3
    },
    {
      "id": "q242",
      "theme": "pipeline",
      "chapter": "mr",
      "level": 2,
      "prompt": "On veut connaître le nombre de visites par URL. Chaque ligne décrit une visite. Quelle paire convient ?",
      "explanation": "La clé URL détermine le groupe et la valeur 1 encode une visite.",
      "type": "qcm",
      "case": 8,
      "options": [
        "(date, URL)",
        "(URL, ligne entière)",
        "(URL, 1)",
        "(1, date)"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q243",
      "theme": "shuffle",
      "chapter": "mr",
      "level": 2,
      "prompt": "Un Mapper émet 120 paires (même URL,1). Si un Combiner de somme s’applique à toutes ces paires, combien de paires produit-il pour cette URL ?",
      "explanation": "La pré-agrégation locale peut produire (URL,120). Le framework ne garantit pas l’exécution systématique du Combiner.",
      "type": "number",
      "case": 8,
      "answer": 1
    },
    {
      "id": "q244",
      "theme": "shuffle",
      "chapter": "mr",
      "level": 3,
      "prompt": "Un collègue pense que le Shuffle est inutile parce que chaque Mapper a déjà trié ses sorties. Expliquez ce qu’il manque.",
      "explanation": "Trier localement ne rapproche pas les occurrences d’une clé présentes sur d’autres nœuds. Shuffle/Sort redistribue et regroupe les valeurs par clé avant Reduce.",
      "type": "open",
      "case": 8,
      "criteria": [
        "Distinguer tri local et redistribution globale",
        "Expliquer la convergence des mêmes clés",
        "Relier au résultat complet du Reducer"
      ]
    },
    {
      "id": "q245",
      "theme": "limites",
      "chapter": "mr",
      "level": 2,
      "prompt": "Le rapport doit être actualisé après de nombreux calculs itératifs avec des échanges intermédiaires. Quel coût de MapReduce faut-il discuter ?",
      "explanation": "MapReduce peut matérialiser des intermédiaires sur disque ; le lancement de tâches et les étapes répétées ont un coût.",
      "type": "qcm",
      "case": 8,
      "options": [
        "Le coût de réplication des données d’entrée uniquement",
        "Le coût du calcul local seulement, indépendamment des intermédiaires",
        "Le coût d’une unique lecture initiale, sans nouveau transfert",
        "Matérialisation intermédiaire et ordonnancement"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q246",
      "theme": "splits",
      "chapter": "mr",
      "level": 2,
      "prompt": "Dans un modèle où chaque split crée une Map, un fichier splittable de 900 MiB est découpé en unités de 256 MiB. Combien de Maps ?",
      "explanation": "Dans ce modèle simplifié, plafond(900/256)=4. Un split est une unité logique de travail.",
      "type": "number",
      "case": 8,
      "answer": 4
    },
    {
      "id": "q247",
      "theme": "dimension",
      "chapter": "intro",
      "level": 2,
      "prompt": "Un système reçoit 12 Mo/s pendant 24 h. Quel volume brut en To décimaux, sans marge ni réplication ?",
      "explanation": "12 × 86 400 = 1 036 800 Mo = 1,0368 To.",
      "type": "number",
      "case": 9,
      "answer": 1.0368
    },
    {
      "id": "q248",
      "theme": "dimension",
      "chapter": "intro",
      "level": 3,
      "prompt": "Un candidat possède 100 To pour un besoin de 90 To, 45 Mo/s pour un besoin de 50 Mo/s, et une latence non testée. Quel verdict ?",
      "explanation": "Le débit est insuffisant ; la latence demeure inconnue. Une contrainte critique non satisfaite suffit à rejeter le candidat.",
      "type": "qcm",
      "case": 9,
      "options": [
        "Rejeter en l’état et mesurer la latence après correction du débit",
        "Valider car le stockage suffit",
        "Valider car les deux débits sont proches",
        "Rejeter uniquement à cause de la latence déjà mesurée"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q249",
      "theme": "echelle",
      "chapter": "intro",
      "level": 3,
      "prompt": "Quatre serveurs ont chacun une capacité de 1 500 requêtes/s. Expliquez pourquoi 6 000 requêtes/s n’est qu’un maximum théorique.",
      "explanation": "Le produit 4 × 1 500 suppose une charge parfaitement répartie et sans surcoût. Réseau, coordination et saturation d’une partition peuvent réduire la capacité réelle.",
      "type": "open",
      "case": 9,
      "criteria": [
        "Calculer la capacité idéale",
        "Identifier le coût de coordination ou réseau",
        "Discuter la répartition et les points chauds"
      ]
    },
    {
      "id": "q250",
      "theme": "qualite",
      "chapter": "intro",
      "level": 2,
      "prompt": "Le même service reçoit des images, des logs textuels et des mesures numériques. Quel V décrit principalement cette diversité ?",
      "explanation": "La variété concerne les formats et structures hétérogènes, non la vitesse ni la qualité.",
      "type": "qcm",
      "case": 9,
      "options": [
        "Vélocité",
        "Valeur",
        "Variété",
        "Véracité"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q251",
      "theme": "echelle",
      "chapter": "intro",
      "level": 2,
      "prompt": "Un serveur atteint la limite de mémoire et le service peut répartir ses données sur plusieurs nœuds. Quelle stratégie mérite d’être testée ?",
      "explanation": "Le scale-out ajoute des machines et répartit les traitements/données ; le bénéfice doit être mesuré.",
      "type": "qcm",
      "case": 9,
      "options": [
        "Scale-up sans tenir compte de la limite physique",
        "Scale-out, avec mesure du coût de coordination",
        "Réplication seule comme garantie d’accélération",
        "Suppression de la distribution"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q252",
      "theme": "decision",
      "chapter": "intro",
      "level": 2,
      "prompt": "Un service possède des données fiables mais aucune procédure d’intervention lorsqu’une alerte est émise. Pourquoi la chaîne de valeur reste-t-elle incomplète ?",
      "explanation": "L’information ne produit pas automatiquement de valeur : elle doit orienter une décision, une action puis l’observation de son effet.",
      "type": "open",
      "case": 9,
      "criteria": [
        "Distinguer information et décision",
        "Identifier l’action manquante",
        "Relier valeur et effet observable"
      ]
    },
    {
      "id": "q253",
      "theme": "yarn",
      "chapter": "mr",
      "level": 2,
      "prompt": "Une application doit négocier ses ressources puis suivre ses propres tâches. Quel rôle correspond à cette responsabilité ?",
      "explanation": "ApplicationMaster est propre à l’application ; ResourceManager arbitre globalement et NodeManager agit sur les nœuds.",
      "type": "qcm",
      "case": 10,
      "options": [
        "ResourceManager seul",
        "NameNode",
        "TaskTracker en architecture YARN",
        "ApplicationMaster"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q254",
      "theme": "yarn",
      "chapter": "mr",
      "level": 2,
      "prompt": "Un administrateur confond les slots Map/Reduce fixes et les allocations de CPU/mémoire. Quelle évolution distingue YARN de MRv1 ?",
      "explanation": "YARN sépare la gestion des ressources et le suivi des applications, avec des conteneurs de ressources plutôt que des slots rigides.",
      "type": "qcm",
      "case": 10,
      "options": [
        "Retour à un seul JobTracker pour tous les moteurs",
        "Remplacement des DataNodes par des slots",
        "Allocation dynamique de ressources et séparation du suivi applicatif",
        "Suppression des tâches Map"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q255",
      "theme": "splits",
      "chapter": "mr",
      "level": 2,
      "prompt": "Deux fichiers splittables de 300 et 500 MiB sont découpés séparément en splits de 128 MiB dans le modèle du cours. Combien de Maps ?",
      "explanation": "Plafond(300/128)=3 et plafond(500/128)=4 ; total 7. Ne pas découper la somme comme si les fichiers étaient un seul fichier.",
      "type": "number",
      "case": 10,
      "answer": 7
    },
    {
      "id": "q256",
      "theme": "splits",
      "chapter": "mr",
      "level": 3,
      "prompt": "Sept Maps existent et le cluster peut en exécuter trois simultanément. Quel est le nombre de tâches Map créées ?",
      "explanation": "La capacité simultanée ne détermine pas le nombre de tâches. Elle limite le parallélisme à un instant donné.",
      "type": "qcm",
      "case": 10,
      "options": [
        "7",
        "3",
        "9",
        "4"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q257",
      "theme": "yarn",
      "chapter": "mr",
      "level": 3,
      "prompt": "Un étudiant affirme que chaque conteneur YARN est obligatoirement une instance Docker. Corrigez cette affirmation.",
      "explanation": "YARN alloue des ressources nécessaires à l’exécution. Docker fournit un environnement isolé basé sur une image ; il peut servir de runtime dans certaines configurations, sans être obligatoire.",
      "type": "open",
      "case": 10,
      "criteria": [
        "Définir l’allocation YARN",
        "Définir l’environnement isolé Docker",
        "Expliquer qu’ils ne sont pas synonymes"
      ]
    },
    {
      "id": "q258",
      "theme": "hadoop",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Une plateforme doit conserver les fichiers et arbitrer les ressources de plusieurs applications. Quels composants assurent ces fonctions ?",
      "explanation": "HDFS stocke ; YARN gère les ressources ; MapReduce est un moteur de traitement batch.",
      "type": "qcm",
      "case": 10,
      "options": [
        "YARN pour les fichiers et HDFS pour les CPU",
        "MapReduce pour les métadonnées et Redis pour les slots",
        "HDFS pour le stockage et YARN pour les ressources",
        "NameNode pour tout le calcul et les ressources"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q259",
      "theme": "document",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Un produit possède _id: 42 (numérique). Une recherche utilise _id: \"42\". Que faut-il anticiper ?",
      "explanation": "Le type fait partie de la valeur. Une chaîne et un nombre ne sont pas identiques.",
      "type": "qcm",
      "case": 11,
      "options": [
        "MongoDB convertit toujours les deux automatiquement",
        "La valeur chaîne n’est pas équivalente à l’identifiant numérique",
        "La recherche modifie le document",
        "L’index rend les types identiques"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q260",
      "theme": "validation",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Dans une règle $jsonSchema, quel mot-clé permet d’imposer la présence des champs name et price ?",
      "explanation": "required énumère les champs obligatoires ; properties décrit les types et contraintes.",
      "type": "short",
      "case": 11,
      "answers": [
        "required"
      ]
    },
    {
      "id": "q261",
      "theme": "validation",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Un document contient name:\"Casque\", price:-5. Le prix doit être numérique et supérieur ou égal à zéro. Quelle conclusion ?",
      "explanation": "Le contrôle du type et la contrainte de domaine sont deux vérifications distinctes.",
      "type": "qcm",
      "case": 11,
      "options": [
        "Le type est invalide parce que le nombre est négatif",
        "La présence de name suffit à valider tout le document",
        "La flexibilité annule la règle de validation",
        "Le type est compatible mais la contrainte minimum est violée"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q262",
      "theme": "modelisation",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Un fournisseur est partagé par des milliers de produits et son adresse change régulièrement. Comparez duplication de l’adresse et référence.",
      "explanation": "Une référence évite de mettre à jour des milliers de copies de l’adresse, mais peut nécessiter une lecture supplémentaire et le maintien de la cohérence par l’application.",
      "type": "open",
      "case": 11,
      "criteria": [
        "Identifier la donnée partagée",
        "Expliquer le coût des mises à jour dupliquées",
        "Justifier une référence et son coût de lecture"
      ]
    },
    {
      "id": "q263",
      "theme": "crud",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Complétez la méthode qui retourne un document ou null : db.products.___({_id:42})",
      "explanation": "findOne retourne un document correspondant ou null ; find retourne un curseur.",
      "type": "short",
      "case": 11,
      "answers": [
        "findOne",
        "findOne()"
      ]
    },
    {
      "id": "q264",
      "theme": "modif",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Une commande updateOne renvoie matchedCount:1 et modifiedCount:0. Quelle interprétation est possible ?",
      "explanation": "matchedCount indique la correspondance, modifiedCount la modification effective. Un document déjà à la valeur demandée peut rester inchangé.",
      "type": "qcm",
      "case": 11,
      "options": [
        "Un document correspondait mais la valeur demandée était déjà présente",
        "Aucun document ne correspondait",
        "Deux documents ont été supprimés",
        "La mise à jour a forcément créé un nouveau document"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q265",
      "theme": "crud",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Une recherche filtre brand:\"A\" et projette {_id:0,name:1}. Quel effet ?",
      "explanation": "Le filtre sélectionne les documents et la projection choisit les champs à retourner.",
      "type": "qcm",
      "case": 12,
      "options": [
        "Tous les produits sont retournés avec leur marque",
        "Les documents de marque A sont supprimés",
        "Le filtre ne sélectionne que les documents sans identifiant",
        "Seuls les noms des documents de marque A sont retournés"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q266",
      "theme": "pages",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Les identifiants triés sont 11, 15, 20, 23, 30. Une requête applique skip(2).limit(2). Quel est le premier identifiant retourné ?",
      "explanation": "On ignore les deux premiers puis on prend deux éléments : 20 et 23.",
      "type": "number",
      "case": 12,
      "answer": 20
    },
    {
      "id": "q267",
      "theme": "pages",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Un catalogue propose une page très éloignée avec skip(200000). Expliquez le coût potentiel et l’intérêt d’une pagination par clé.",
      "explanation": "Un grand décalage peut obliger le moteur à parcourir beaucoup d’entrées. Une reprise après le dernier _id reçu évite ce décalage massif si l’accès est adapté et ordonné.",
      "type": "open",
      "case": 12,
      "criteria": [
        "Identifier le parcours des entrées ignorées",
        "Expliquer le point de reprise par dernière clé",
        "Mentionner un ordre stable"
      ]
    },
    {
      "id": "q268",
      "theme": "index",
      "chapter": "nosql",
      "level": 2,
      "prompt": "La requête filtre brand puis trie price décroissant. Quel index composé correspond le mieux à ce besoin ?",
      "explanation": "L’ordre brand puis price correspond au filtre d’égalité et au tri dans la marque. Il s’agit d’un candidat, à vérifier par explain.",
      "type": "qcm",
      "case": 12,
      "options": [
        "{brand:1,price:-1}",
        "{price:1} uniquement",
        "{name:1,brand:1}",
        "{_id:1} uniquement"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q269",
      "theme": "index",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Après création d’un index, les insertions deviennent plus coûteuses. Quelle explication est cohérente ?",
      "explanation": "Les index consomment de l’espace et nécessitent des mises à jour. Le gain de lecture doit justifier leur coût.",
      "type": "qcm",
      "case": 12,
      "options": [
        "L’index interdit toute insertion",
        "Les documents sont tous transférés au NameNode",
        "La projection augmente la taille des index automatiquement",
        "L’index doit aussi être maintenu lors des écritures"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q270",
      "theme": "modif",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Pour diminuer le stock de 3 unités sans remplacer le document, complétez : db.products.updateOne({_id:42},{___:{stock:-3}})",
      "explanation": "$inc applique une variation numérique, ici négative ; $set écraserait la valeur par -3.",
      "type": "short",
      "case": 12,
      "answers": [
        "$inc"
      ]
    },
    {
      "id": "q271",
      "theme": "dimension",
      "chapter": "intro",
      "level": 2,
      "prompt": "Un flux de 2 Mo/s est conservé un jour, avec deux copies et sans marge. Quel stockage en To décimaux ?",
      "explanation": "2 × 86400 × 2 / 1 000 000 = 0,3456 To.",
      "type": "number",
      "answer": 0.3456
    },
    {
      "id": "q272",
      "theme": "dimension",
      "chapter": "intro",
      "level": 3,
      "prompt": "Une architecture respecte capacité et débit, mais aucune panne n’a été simulée. Que peut-on affirmer ?",
      "explanation": "Le test de charge ne remplace pas un test de panne.",
      "type": "qcm",
      "options": [
        "La résilience reste à tester",
        "La réplication est nécessairement correcte",
        "La disponibilité est prouvée",
        "Le débit prouve la résistance aux pannes"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q273",
      "theme": "blocs",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Un fichier de 520 MiB utilise des blocs de 128 MiB et deux copies par bloc. Combien d’exemplaires de blocs ?",
      "explanation": "Plafond(520/128)=5 ; 5 × 2 = 10 exemplaires.",
      "type": "number",
      "answer": 10
    },
    {
      "id": "q274",
      "theme": "pannes",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Deux copies d’un bloc sont sur deux machines du même rack. Quel changement réduit le risque commun ?",
      "explanation": "La topologie peut réduire les pannes corrélées.",
      "type": "qcm",
      "options": [
        "Augmenter la taille de bloc seulement",
        "Déplacer le NameNode dans le rack",
        "Placer au moins une copie dans un autre rack",
        "Réduire à une copie"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q275",
      "theme": "roles",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Un DataNode n’envoie plus de heartbeat. Quel comportement est attendu après détection de son indisponibilité ?",
      "explanation": "Le NameNode surveille la disponibilité et coordonne la re-réplication si nécessaire.",
      "type": "qcm",
      "options": [
        "Effacer toutes les métadonnées",
        "Ne plus lui confier de nouvelles E/S et examiner la sous-réplication",
        "Relancer systématiquement tous les Reducers",
        "Convertir les blocs en documents"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q276",
      "theme": "lecture",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Ordonnez les grandes étapes de lecture HDFS.",
      "explanation": "Le client consulte les métadonnées puis lit les données directement.",
      "type": "order",
      "steps": [
        "Demander les métadonnées au NameNode",
        "Obtenir les emplacements",
        "Lire les blocs auprès des DataNodes",
        "Fermer le flux"
      ]
    },
    {
      "id": "q277",
      "theme": "ecriture",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Ordonnez les grandes étapes d’une écriture HDFS réussie.",
      "explanation": "Le pipeline transmet les paquets entre DataNodes ; les confirmations permettent de finaliser l’écriture.",
      "type": "order",
      "steps": [
        "Demander la création au NameNode",
        "Allouer les blocs et constituer le pipeline",
        "Transmettre les paquets",
        "Recevoir les accusés et fermer le flux"
      ]
    },
    {
      "id": "q278",
      "theme": "locality",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Un programme de 2 Mo doit filtrer un bloc de 400 Mo. Si les deux placements sont possibles, quel choix économise généralement le réseau ?",
      "explanation": "La data locality rapproche le calcul des données et évite un transfert massif.",
      "type": "qcm",
      "options": [
        "Déplacer le bloc vers le programme",
        "Répliquer le programme comme bloc de données",
        "Déplacer le programme vers le bloc",
        "Faire transiter le bloc par le NameNode"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q279",
      "theme": "cas",
      "chapter": "mr",
      "level": 2,
      "prompt": "Les fragments « bleu vert » et « bleu bleu » sont traités par Word Count. Quel compteur pour bleu ?",
      "explanation": "Les trois paires (bleu,1) sont regroupées puis additionnées.",
      "type": "number",
      "answer": 3
    },
    {
      "id": "q280",
      "theme": "pipeline",
      "chapter": "mr",
      "level": 2,
      "prompt": "Pour calculer le montant total par produit, quelle paire est appropriée ?",
      "explanation": "La clé est l’axe d’agrégation et la valeur est la quantité à sommer.",
      "type": "qcm",
      "options": [
        "(produit, montant)",
        "(ville, 1)",
        "(montant, produit)",
        "(produit, 1)"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q281",
      "theme": "splits",
      "chapter": "mr",
      "level": 2,
      "prompt": "Sous l’hypothèse un split de 128 MiB par Map, un fichier splittable de 260 MiB produit combien de Maps ?",
      "explanation": "Plafond(260/128)=3.",
      "type": "number",
      "answer": 3
    },
    {
      "id": "q282",
      "theme": "shuffle",
      "chapter": "mr",
      "level": 3,
      "prompt": "Quel calcul peut être pré-agrégé localement par un Combiner de même opération sans changer le résultat final ?",
      "explanation": "Le minimum des minima égale le minimum global ; une moyenne naïve de moyennes peut être erronée.",
      "type": "qcm",
      "options": [
        "Moyenne simple de moyennes de lots de tailles différentes",
        "Dernière valeur reçue sans ordre garanti",
        "Minimum des valeurs",
        "Choix d’une valeur arbitraire"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q283",
      "theme": "yarn",
      "chapter": "mr",
      "level": 2,
      "prompt": "Quel composant YARN lance et surveille les allocations sur chaque machine ?",
      "explanation": "NodeManager est l’agent local ; ResourceManager arbitre globalement.",
      "type": "short",
      "answers": [
        "NodeManager",
        "node manager",
        "nodemanager"
      ]
    },
    {
      "id": "q284",
      "theme": "cap",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Après une écriture confirmée sur A pendant une coupure, B renvoie l’ancienne valeur. Quelle garantie est compromise ?",
      "explanation": "La lecture ne reflète pas l’écriture déjà confirmée : la linéarisabilité n’est pas satisfaite.",
      "type": "qcm",
      "options": [
        "Cohérence forte au sens CAP",
        "Atomicité de toute transaction nécessairement",
        "Durabilité de toutes les données",
        "Existence de toute réplication"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q285",
      "theme": "familles",
      "chapter": "nosql",
      "level": 2,
      "prompt": "On souhaite lire les mesures d’une machine durant un intervalle précis, dans une partition bien définie. Quel modèle étudié convient naturellement ?",
      "explanation": "Cassandra organise les lignes par partition et clé de clustering pour un accès ciblé.",
      "type": "qcm",
      "options": [
        "Graphe seul",
        "Clé–valeur avec une clé aléatoire par mesure",
        "Document sans organisation des accès",
        "Colonnes larges"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q286",
      "theme": "crud",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Complétez l’opérateur « supérieur ou égal » : db.items.find({cost:{___:30}})",
      "explanation": "$gte inclut la borne 30, contrairement à $gt.",
      "type": "short",
      "answers": [
        "$gte"
      ]
    },
    {
      "id": "q287",
      "theme": "decision",
      "chapter": "intro",
      "level": 3,
      "prompt": "Une alerte est générée correctement mais aucun effet de l’intervention n’est mesuré. Quelle étape manque pour établir sa valeur ?",
      "explanation": "La chaîne de valeur se termine par l’effet observé ; la mesure seule ne prouve pas l’utilité de la décision.",
      "type": "qcm",
      "options": [
        "Augmenter le volume des données",
        "Observer le résultat de l’action",
        "Remplacer toutes les mesures par des logs",
        "Répliquer l’alerte trois fois"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q288",
      "theme": "dimension",
      "chapter": "intro",
      "level": 2,
      "prompt": "Un débit de 4 Mo/s doit être absorbé avec une marge de 25 %. Quel débit cible en Mo/s ?",
      "explanation": "4 × 1,25 = 5 Mo/s. La marge concerne ici le débit et non le stockage.",
      "type": "number",
      "answer": 5
    },
    {
      "id": "q289",
      "theme": "qualite",
      "chapter": "intro",
      "level": 2,
      "prompt": "Une base contient beaucoup de données mais leurs horodatages sont parfois incohérents. Quel V est directement concerné ?",
      "explanation": "La véracité décrit la qualité et la fiabilité ; un grand volume ne corrige pas les anomalies.",
      "type": "qcm",
      "options": [
        "Volume",
        "Variété",
        "Vélocité",
        "Véracité"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q290",
      "theme": "echelle",
      "chapter": "intro",
      "level": 3,
      "prompt": "Une opération ne peut être répartie entre les machines. Quelle prudence s’impose avant un scale-out ?",
      "explanation": "La parallélisation et la distribution effectives conditionnent le gain.",
      "type": "qcm",
      "options": [
        "Supposer un gain linéaire garanti",
        "Assimiler les copies aux tâches parallèles",
        "Mesurer le gain car l’opération peut rester limitée par un nœud",
        "Ignorer le réseau"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q291",
      "theme": "modes",
      "chapter": "intro",
      "level": 2,
      "prompt": "Une analyse des ventes de la semaine peut attendre la nuit. Quel choix est cohérent avec le délai ?",
      "explanation": "Le batch convient à un calcul sur des données accumulées sans exigence de réponse immédiate.",
      "type": "qcm",
      "options": [
        "Streaming obligatoire pour toute donnée volumineuse",
        "Batch sur les données accumulées",
        "Suppression de la rétention",
        "Traitement par le NameNode"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q292",
      "theme": "hadoop",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Une équipe veut simuler plusieurs daemons Hadoop sur une seule machine avec Docker. Que représente cette installation ?",
      "explanation": "Les conteneurs simulent les rôles distribués sans multiplier les machines physiques.",
      "type": "qcm",
      "options": [
        "Plusieurs services communicants sur un seul hôte physique",
        "Un cluster réellement réparti entre plusieurs hôtes physiques",
        "Une JVM unique sans HDFS",
        "Un remplacement de YARN par les images Docker"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q293",
      "theme": "blocs",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Un fichier de 130 MiB avec blocs de 128 MiB et facteur 3 occupe combien de MiB de données répliquées, hors surcoûts ?",
      "explanation": "130 × 3 = 390 MiB ; ne pas compter le dernier bloc comme plein.",
      "type": "number",
      "answer": 390
    },
    {
      "id": "q294",
      "theme": "roles",
      "chapter": "hdfs",
      "level": 3,
      "prompt": "Le NameNode répond rapidement aux demandes de métadonnées mais un DataNode est saturé en lecture. Pourquoi le premier indicateur ne suffit-il pas ?",
      "explanation": "Le débit réel dépend du transfert auprès des DataNodes. La réactivité du NameNode ne suffit pas à mesurer le flux utilisateur.",
      "type": "open",
      "criteria": [
        "Distinguer métadonnées et transfert des blocs",
        "Identifier le DataNode comme chemin des données",
        "Proposer de mesurer la lecture réelle"
      ]
    },
    {
      "id": "q295",
      "theme": "pannes",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Une copie de chaque bloc reste lisible après une panne, mais la cible est trois. Quel diagnostic ?",
      "explanation": "L’accessibilité et le respect du facteur de réplication sont deux propriétés distinctes.",
      "type": "qcm",
      "options": [
        "Fichier forcément perdu",
        "Données reconstructibles mais réplication insuffisante",
        "Facteur cible atteint",
        "Trois blocs supplémentaires ont été créés"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q296",
      "theme": "meta",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Dans HDFS HA avec QJM, quel rôle jouent les JournalNodes ?",
      "explanation": "Les JournalNodes partagent les edits pour maintenir le Standby à jour.",
      "type": "qcm",
      "options": [
        "Partager les modifications de métadonnées via un quorum",
        "Héberger tous les blocs utilisateurs",
        "Remplacer les Reducers",
        "Fournir les slots Map"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q297",
      "theme": "lecture",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Quelle méthode ferme le flux de lecture HDFS après récupération des blocs ?",
      "explanation": "Le client appelle close() à la fin de la lecture.",
      "type": "short",
      "answers": [
        "close",
        "close()"
      ]
    },
    {
      "id": "q298",
      "theme": "ecriture",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Quel objet du cours traite la DataQueue et demande l’allocation des blocs ?",
      "explanation": "DataStreamer traite la file des paquets et organise le pipeline avec les emplacements obtenus.",
      "type": "short",
      "answers": [
        "DataStreamer",
        "datastreamer"
      ]
    },
    {
      "id": "q299",
      "theme": "locality",
      "chapter": "hdfs",
      "level": 3,
      "prompt": "Une Map a besoin d’un bloc disponible localement mais produit des paires pour plusieurs clés. Quel transfert peut rester nécessaire ?",
      "explanation": "La locality économise les transferts d’entrée ; le Shuffle peut encore utiliser le réseau.",
      "type": "qcm",
      "options": [
        "Transfert obligatoire du bloc local via le NameNode",
        "Redistribution des sorties Map pendant le Shuffle",
        "Réplication de chaque paire comme un bloc HDFS",
        "Envoi de toutes les entrées vers un seul Mapper"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q300",
      "theme": "config",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Quel paramètre XML fixe le facteur de réplication par défaut des nouveaux fichiers HDFS ?",
      "explanation": "dfs.replication est un paramètre de hdfs-site.xml ; fs.defaultFS définit l’URI du système de fichiers.",
      "type": "short",
      "answers": [
        "dfs.replication"
      ]
    },
    {
      "id": "q301",
      "theme": "pipeline",
      "chapter": "mr",
      "level": 2,
      "prompt": "Pour compter les ventes par ville et par catégorie simultanément comme groupe, quelle clé est pertinente ?",
      "explanation": "Une clé peut représenter le groupe recherché ; les deux attributs définissent ici l’axe de regroupement.",
      "type": "qcm",
      "options": [
        "Le prix seul",
        "Le numéro de Mapper",
        "La valeur 1 seule",
        "Le couple (ville, catégorie)"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q302",
      "theme": "splits",
      "chapter": "mr",
      "level": 3,
      "prompt": "Un fichier possède quatre blocs logiques, répliqués trois fois. Sous l’hypothèse un split par bloc logique, combien de Maps ?",
      "explanation": "Les copies n’ajoutent pas de travail logique ; quatre splits créent quatre Maps dans l’hypothèse donnée.",
      "type": "qcm",
      "options": [
        "12",
        "3",
        "4",
        "1"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q303",
      "theme": "shuffle",
      "chapter": "mr",
      "level": 2,
      "prompt": "Un Combiner n’est pas lancé par le framework. Quel résultat doit rester correct ?",
      "explanation": "Le Combiner est optionnel ; l’algorithme ne doit pas dépendre de son exécution.",
      "type": "qcm",
      "options": [
        "Uniquement le nombre de blocs HDFS",
        "Le résultat final du Reduce",
        "Seulement le tri des sorties locales",
        "Aucun résultat final"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q304",
      "theme": "cas",
      "chapter": "mr",
      "level": 2,
      "prompt": "Les ventes de deux fragments sont (A,15),(B,20) et (A,25),(B,5). Quel total de A ?",
      "explanation": "Shuffle regroupe A:[15,25], Reduce somme 40.",
      "type": "number",
      "answer": 40
    },
    {
      "id": "q305",
      "theme": "yarn",
      "chapter": "mr",
      "level": 2,
      "prompt": "Quel composant a une vision globale des ressources disponibles dans YARN ?",
      "explanation": "ResourceManager arbitre le cluster ; les autres rôles ont une portée différente.",
      "type": "qcm",
      "options": [
        "ApplicationMaster d’une application",
        "NodeManager d’un nœud",
        "Secondary NameNode",
        "ResourceManager"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q306",
      "theme": "limites",
      "chapter": "mr",
      "level": 3,
      "prompt": "Pourquoi une succession de jobs MapReduce peut-elle être peu adaptée à une analyse interactive ?",
      "explanation": "Chaque étape peut nécessiter ordonnancement et matérialisation des résultats ; le modèle est adapté au batch mais ces coûts gênent l’interactivité.",
      "type": "open",
      "criteria": [
        "Identifier les coûts de démarrage",
        "Identifier les intermédiaires disque",
        "Relier ces coûts au délai interactif"
      ]
    },
    {
      "id": "q307",
      "theme": "choix",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Une application exige des transactions sur des entités liées et de nombreuses jointures. Quelle conclusion est la plus rigoureuse ?",
      "explanation": "Le modèle relationnel offre contraintes, jointures et transactions ; les choix dépendent des besoins.",
      "type": "qcm",
      "options": [
        "NoSQL est toujours plus performant",
        "Le relationnel est un candidat naturel à évaluer",
        "SQL ne peut jamais être distribué",
        "Les transactions sont exclusives à Redis"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q308",
      "theme": "distribution",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Cinq partitions distinctes sont chacune stockées deux fois. Combien de copies de partitions existent ?",
      "explanation": "5 × 2 = 10 copies ; il reste cinq partitions logiques.",
      "type": "number",
      "answer": 10
    },
    {
      "id": "q309",
      "theme": "cap",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Deux groupes de nœuds fonctionnent mais ne peuvent plus échanger de messages. Quel événement décrit cette situation ?",
      "explanation": "P concerne la perte de communication, même lorsque les nœuds fonctionnent.",
      "type": "qcm",
      "options": [
        "Défaillance de tous les disques",
        "Checkpoint",
        "Projection",
        "Partition réseau"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q310",
      "theme": "familles",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Une application utilise Redis pour les sessions et MongoDB pour les fiches. Quel avantage et quelle difficulté présente cette persistance polyglotte ?",
      "explanation": "Le modèle est adapté à chaque opération, mais les échanges et la cohérence entre moteurs ajoutent du travail.",
      "type": "open",
      "criteria": [
        "Associer chaque moteur à son accès dominant",
        "Expliquer le bénéfice du choix spécialisé",
        "Identifier les coûts d’intégration ou synchronisation"
      ]
    },
    {
      "id": "q311",
      "theme": "redis",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Quelle commande Redis permet de consulter la durée de vie restante d’une clé de session ?",
      "explanation": "TTL renseigne sur la durée restante, GET lit la valeur et DEL supprime la clé.",
      "type": "short",
      "answers": [
        "TTL",
        "ttl"
      ]
    },
    {
      "id": "q312",
      "theme": "cassandra",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Dans PRIMARY KEY ((machine_id, jour), ts), que détermine ts ?",
      "explanation": "ts est la clé de clustering ; (machine_id, jour) est la clé de partition.",
      "type": "qcm",
      "options": [
        "L’ordre des mesures dans la partition",
        "À lui seul le nœud responsable de toutes les mesures",
        "Le nombre de réplicas",
        "La durée de vie de la session"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q313",
      "theme": "graphe",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Dans un graphe de transport, une relation peut-elle posséder des propriétés ?",
      "explanation": "Le cours décrit des nœuds et relations explicites, pouvant chacun porter des propriétés.",
      "type": "qcm",
      "options": [
        "Non, seuls les nœuds peuvent en avoir",
        "Oui, mais seulement si elle devient un document BSON",
        "Non, les relations ne possèdent pas de type",
        "Oui, les relations peuvent porter des propriétés"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q314",
      "theme": "document",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Quel élément illustre un type BSON supplémentaire par rapport au JSON strict ?",
      "explanation": "BSON ajoute notamment Date et ObjectId ; ObjectId(...) n’est pas du JSON strict.",
      "type": "qcm",
      "options": [
        "Un tableau JSON",
        "Une chaîne de caractères",
        "ObjectId",
        "Un booléen"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q315",
      "theme": "validation",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Quel mot-clé définit le type d’un champ dans $jsonSchema du cours ?",
      "explanation": "bsonType fixe le type BSON ; required impose la présence.",
      "type": "short",
      "answers": [
        "bsonType"
      ]
    },
    {
      "id": "q316",
      "theme": "modelisation",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Les caractéristiques d’un objet sont petites, bornées et toujours lues avec lui. Quelle modélisation est naturelle ?",
      "explanation": "L’imbrication rapproche les informations souvent consultées ensemble et permet une mise à jour atomique du document.",
      "type": "qcm",
      "options": [
        "Embedding",
        "Référencement obligatoire de chaque valeur",
        "Graphe pour tous les attributs",
        "Partition par horodatage"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q317",
      "theme": "crud",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Complétez la méthode d’insertion de plusieurs documents en une commande : db.products.___([doc1,doc2])",
      "explanation": "insertMany crée plusieurs documents en une commande.",
      "type": "short",
      "answers": [
        "insertMany",
        "insertMany()"
      ]
    },
    {
      "id": "q318",
      "theme": "modif",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Un deleteOne avec un filtre qui correspond à trois documents peut supprimer au maximum combien de documents ?",
      "explanation": "deleteOne supprime au plus un document correspondant. Le filtre ne change pas cette limite.",
      "type": "number",
      "answer": 1
    },
    {
      "id": "q319",
      "theme": "pages",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Pourquoi trier par _id avant de paginer ?",
      "explanation": "Un ordre stable permet de définir des pages cohérentes à jeu de données inchangé.",
      "type": "qcm",
      "options": [
        "Pour masquer tous les identifiants",
        "Pour obtenir un ordre reproductible sur les données inchangées",
        "Pour garantir une nouvelle copie de chaque document",
        "Pour supprimer le coût de toute recherche"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q320",
      "theme": "index",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Un index composé {brand:1,price:-1} existe. Pourquoi une requête sur price seul n’en bénéficie-t-elle pas nécessairement comme d’un index price ?",
      "explanation": "L’ordre des champs structure les clés d’accès ; le préfixe conditionne les usages efficaces.",
      "type": "qcm",
      "options": [
        "Le premier champ est brand et le préfixe compte",
        "Le prix est obligatoirement absent de l’index",
        "MongoDB interdit les tris sur price",
        "Un index composé ne peut jamais servir à une recherche"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q321",
      "theme": "dimension",
      "chapter": "intro",
      "level": 3,
      "prompt": "Le service reçoit 18 Mo/s et annonce un objectif p95 de 4 s. Quelles mesures faut-il collecter pour évaluer séparément débit et réactivité ?",
      "explanation": "Mesurer la quantité traitée par seconde et la distribution des délais. La capacité et la réplication concernent d’autres contraintes.",
      "type": "multi",
      "correct": [
        0,
        1
      ],
      "options": [
        "Débit réellement absorbé lors d’une charge représentative",
        "Distribution des latences de bout en bout",
        "Taille du disque seule",
        "Nombre de réplicas sans test de lecture"
      ]
    },
    {
      "id": "q322",
      "theme": "qualite",
      "chapter": "intro",
      "level": 2,
      "prompt": "Une chaîne de mesures alimente des décisions de maintenance. Quelles anomalies relèvent de la qualité des données ?",
      "explanation": "Une unité incohérente et une valeur absente peuvent fausser l’interprétation. La croissance et l’ajout de capacité ne sont pas en eux-mêmes des défauts de qualité.",
      "type": "multi",
      "correct": [
        0,
        3
      ],
      "options": [
        "Événement manquant",
        "Croissance du nombre de capteurs à qualité inchangée",
        "Ajout d’un serveur de stockage",
        "Unité de mesure incohérente"
      ]
    },
    {
      "id": "q323",
      "theme": "echelle",
      "chapter": "intro",
      "level": 3,
      "prompt": "Une application est distribuée sur quatre nœuds. Quels phénomènes peuvent empêcher d’obtenir un débit quatre fois supérieur ?",
      "explanation": "Le gain dépend du travail parallélisable, du réseau, de la coordination et de la répartition effective de la charge.",
      "type": "multi",
      "correct": [
        0,
        2,
        3
      ],
      "options": [
        "Une partition concentre la charge",
        "Le nombre de nœuds est exactement quatre",
        "Une partie du travail reste séquentielle",
        "Des transferts et de la coordination entre nœuds"
      ]
    },
    {
      "id": "q324",
      "theme": "roles",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Parmi les opérations suivantes, lesquelles correspondent au rôle du NameNode ?",
      "explanation": "Le NameNode gère les métadonnées et coordonne le stockage ; les DataNodes transportent les données et les tâches Map relèvent du calcul.",
      "type": "multi",
      "correct": [
        1,
        2
      ],
      "options": [
        "Exécuter les fonctions Map",
        "Gérer l’espace de noms HDFS",
        "Indiquer où sont les blocs",
        "Servir directement le flux de tous les blocs au client"
      ]
    },
    {
      "id": "q325",
      "theme": "pannes",
      "chapter": "hdfs",
      "level": 3,
      "prompt": "Après une panne de DataNode, quelles conditions sont nécessaires pour pouvoir reconstituer un fichier complet à partir des copies ?",
      "explanation": "Il suffit, du point de vue des blocs, d’une copie lisible pour chaque bloc, avec un chemin d’accès et les métadonnées nécessaires. Une sous-réplication peut subsister.",
      "type": "multi",
      "correct": [
        0,
        1
      ],
      "options": [
        "Disposer d’au moins une copie lisible de chaque bloc",
        "Pouvoir localiser les copies via les métadonnées nécessaires",
        "Avoir restauré impérativement toutes les copies cibles avant toute lecture",
        "Disposer d’une Map active par réplica"
      ]
    },
    {
      "id": "q326",
      "theme": "meta",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Dans l’architecture HDFS HA présentée en cours, quelles affirmations sont correctes ?",
      "explanation": "Le basculement concerne les NameNodes Active et Standby ; QJM partage les edits, pas les données utilisateurs.",
      "type": "multi",
      "correct": [
        0,
        3
      ],
      "options": [
        "Les JournalNodes partagent les modifications de métadonnées",
        "Le Secondary NameNode est automatiquement le serveur de failover",
        "Les JournalNodes remplacent le stockage des blocs",
        "Le Standby peut prendre le rôle Active"
      ]
    },
    {
      "id": "q327",
      "theme": "config",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Quelles commandes manipulent des fichiers dans HDFS, sans transfert vers ou depuis le système de fichiers local ?",
      "explanation": "cp et mv concernent ici des chemins HDFS. put et get transfèrent entre le système local et HDFS.",
      "type": "multi",
      "correct": [
        2,
        3
      ],
      "options": [
        "hdfs dfs -put a.txt /b",
        "hdfs dfs -get /a ./",
        "hdfs dfs -cp /a /b",
        "hdfs dfs -mv /a /b"
      ]
    },
    {
      "id": "q328",
      "theme": "shuffle",
      "chapter": "mr",
      "level": 3,
      "prompt": "Quelles opérations sont adaptées à une pré-agrégation locale par Combiner de même nature que la réduction globale ?",
      "explanation": "Somme et maximum se combinent naturellement ; le comptage local peut être sommé. La moyenne naïve ne préserve pas les effectifs.",
      "type": "multi",
      "correct": [
        1,
        2,
        3
      ],
      "options": [
        "Moyenne simple de moyennes locales de tailles différentes",
        "Somme",
        "Maximum",
        "Comptage par somme de compteurs locaux"
      ]
    },
    {
      "id": "q329",
      "theme": "yarn",
      "chapter": "mr",
      "level": 2,
      "prompt": "Quelles responsabilités relèvent de YARN et de ses composants ?",
      "explanation": "YARN gère les ressources et la coordination des applications. HDFS gère les copies de blocs.",
      "type": "multi",
      "correct": [
        0,
        1,
        2
      ],
      "options": [
        "Arbitrer les ressources globales",
        "Lancer et surveiller les allocations sur les nœuds",
        "Suivre les tâches d’une application via son ApplicationMaster",
        "Gérer le facteur de réplication des blocs"
      ]
    },
    {
      "id": "q330",
      "theme": "cap",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Une coupure réseau isole deux groupes de réplicas. Quelles affirmations sont défendables ?",
      "explanation": "CAP concerne le comportement des opérations pendant la partition. La cohérence forte se distingue de la cohérence des contraintes ACID.",
      "type": "multi",
      "correct": [
        0,
        3
      ],
      "options": [
        "Une lecture ancienne après une écriture confirmée peut violer la cohérence forte",
        "C et A sont toujours compatibles pendant la coupure",
        "Le C de CAP désigne exactement les contraintes d’intégrité ACID",
        "Des nœuds peuvent rester actifs sans pouvoir communiquer"
      ]
    },
    {
      "id": "q331",
      "theme": "modelisation",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Quelles caractéristiques favorisent généralement le référencement plutôt que l’imbrication dans un seul document ?",
      "explanation": "Les références conviennent aux entités autonomes, partagées ou non bornées. Les petites informations lues ensemble favorisent l’imbrication.",
      "type": "multi",
      "correct": [
        0,
        2,
        3
      ],
      "options": [
        "Des éléments régulièrement filtrés ou paginés indépendamment",
        "Un petit objet stable toujours lu avec son parent",
        "Une liste susceptible de croître sans borne",
        "Une entité partagée entre plusieurs parents et modifiée souvent"
      ]
    },
    {
      "id": "q332",
      "theme": "index",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Après avoir créé un index, quelles vérifications et précautions sont pertinentes ?",
      "explanation": "Un index est une option d’accès et a un coût. Il faut vérifier la charge et le plan effectivement choisi.",
      "type": "multi",
      "correct": [
        1,
        2,
        3
      ],
      "options": [
        "Supposer que l’index sera toujours utilisé",
        "Consulter le plan et les statistiques d’exécution",
        "Mesurer le coût des écritures",
        "Vérifier que l’ordre des champs convient aux filtres et tris"
      ]
    },
    {
      "id": "q333",
      "theme": "decision",
      "chapter": "intro",
      "level": 3,
      "prompt": "Un capteur détecte une température élevée, mais le système déclenche une intervention sans vérifier le contexte ni la fraîcheur de la mesure. Expliquez comment améliorer cette chaîne de décision.",
      "explanation": "Interpréter la mesure dans son contexte et contrôler sa fiabilité avant de décider. Mesurer ensuite l’effet de l’action pour évaluer sa valeur.",
      "type": "open",
      "criteria": [
        "Distinguer mesure brute et information contextualisée",
        "Vérifier fraîcheur et qualité",
        "Relier décision à une action et un effet observable"
      ]
    },
    {
      "id": "q334",
      "theme": "dimension",
      "chapter": "intro",
      "level": 3,
      "prompt": "Deux architectures ont le même débit et la même capacité. La première a un p95 mesuré, la seconde n’a qu’une latence moyenne. Expliquez pourquoi la comparaison est insuffisante.",
      "explanation": "Une moyenne ne révèle pas les délais d’une fraction des requêtes. Il faut comparer le même indicateur de bout en bout, sous une charge représentative.",
      "type": "open",
      "criteria": [
        "Distinguer moyenne et p95",
        "Identifier le manque de mesure comparable",
        "Proposer un test de charge et de latence homogène"
      ]
    },
    {
      "id": "q335",
      "theme": "blocs",
      "chapter": "hdfs",
      "level": 3,
      "prompt": "Un collègue veut conserver une collection de très nombreux petits fichiers HDFS et pense que chaque fichier occupe nécessairement un bloc complet de 128 MiB. Corrigez ce raisonnement et identifiez le coût à examiner.",
      "explanation": "Le dernier bloc n’occupe que sa taille utile ; de nombreux petits fichiers peuvent toutefois multiplier les métadonnées. Les grands blocs réduisent cet overhead pour les grands fichiers.",
      "type": "open",
      "criteria": [
        "Distinguer taille de bloc et taille utile",
        "Expliquer que les métadonnées représentent fichiers et blocs",
        "Identifier le coût de nombreux objets de métadonnées"
      ]
    },
    {
      "id": "q336",
      "theme": "lecture",
      "chapter": "hdfs",
      "level": 3,
      "prompt": "Le client connaît plusieurs emplacements d’un bloc HDFS. Justifiez le choix d’une copie proche, sans supposer que toute lecture sera locale.",
      "explanation": "Le client privilégie les copies proches, voire locales. Une copie distante peut être nécessaire si les autres ne sont pas disponibles ; la proximité limite les transferts.",
      "type": "open",
      "criteria": [
        "Mentionner les réplicas disponibles",
        "Expliquer la préférence de proximité",
        "Relier au trafic réseau et au débit"
      ]
    },
    {
      "id": "q337",
      "theme": "ecriture",
      "chapter": "hdfs",
      "level": 3,
      "prompt": "Le client appelle close() alors qu’un paquet reste en attente d’accusé. Expliquez pourquoi la fin de l’écriture ne doit pas être annoncée immédiatement.",
      "explanation": "Les derniers paquets doivent être transmis et acquittés ; en cas de panne, la reprise est nécessaire. Le client signale ensuite la fin au NameNode.",
      "type": "open",
      "criteria": [
        "Identifier les paquets non acquittés",
        "Expliquer la nécessité de confirmation",
        "Relier la fin de l’écriture au signalement au NameNode"
      ]
    },
    {
      "id": "q338",
      "theme": "locality",
      "chapter": "hdfs",
      "level": 3,
      "prompt": "Une architecture place toutes les Maps sur une machine centrale car le programme y est déjà installé. Analysez ce choix pour des fichiers répartis sur des nœuds.",
      "explanation": "La centralisation peut déplacer beaucoup de données et créer un goulot. Le placement près des blocs économise le réseau, sous réserve des ressources disponibles.",
      "type": "open",
      "criteria": [
        "Identifier les transferts de blocs potentiels",
        "Expliquer le principe de data locality",
        "Mentionner les contraintes de placement ou de ressources"
      ]
    },
    {
      "id": "q339",
      "theme": "splits",
      "chapter": "mr",
      "level": 3,
      "prompt": "Deux fichiers ont la même taille mais l’un est découpé en plusieurs unités de travail et l’autre en une seule. Peut-on déduire le nombre de Maps uniquement de la taille HDFS ?",
      "explanation": "Le nombre de Maps dépend des unités logiques produites. Une taille de bloc identique ne garantit pas le même découpage pour toutes les entrées.",
      "type": "open",
      "criteria": [
        "Distinguer bloc et InputSplit",
        "Relier les Maps aux splits",
        "Préciser les hypothèses d’InputFormat et de découpage"
      ]
    },
    {
      "id": "q340",
      "theme": "choix",
      "chapter": "nosql",
      "level": 3,
      "prompt": "Une université veut gérer les inscriptions avec contraintes d’intégrité et consulter des fiches d’équipement à attributs variables. Justifiez pourquoi un seul type de base n’est pas une obligation.",
      "explanation": "Le relationnel convient naturellement aux inscriptions et le modèle documentaire aux fiches évolutives. Plusieurs moteurs peuvent coexister mais exigent coordination et maintenance.",
      "type": "open",
      "criteria": [
        "Identifier les besoins de contraintes et jointures",
        "Identifier le besoin documentaire",
        "Discuter le coût de combinaison de moteurs"
      ]
    },
    {
      "id": "q341",
      "theme": "roles",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Ordonnez les actions suivant l’indisponibilité détectée d’un DataNode, jusqu’au retour vers le facteur cible.",
      "explanation": "Le NameNode détecte la perte de communication, écarte le nœud et coordonne la restauration des copies nécessaires.",
      "type": "order",
      "steps": [
        "Constater l’absence prolongée de heartbeat",
        "Marquer le nœud indisponible",
        "Identifier les blocs sous-répliqués",
        "Organiser la re-réplication sur des nœuds disponibles"
      ]
    },
    {
      "id": "q342",
      "theme": "pipeline",
      "chapter": "mr",
      "level": 2,
      "prompt": "Ordonnez les transformations d’un job qui compte les événements par catégorie.",
      "explanation": "La fonction Map produit les paires ; Shuffle/Sort rassemble les valeurs d’une clé ; Reduce calcule le résultat.",
      "type": "order",
      "steps": [
        "Découper l’entrée en unités de travail",
        "Émettre des paires (catégorie, 1)",
        "Redistribuer et regrouper les valeurs par catégorie",
        "Additionner les valeurs pour chaque catégorie"
      ]
    },
    {
      "id": "q343",
      "theme": "yarn",
      "chapter": "mr",
      "level": 2,
      "prompt": "Dans le scénario MRv1 du cours, ordonnez les étapes d’un job.",
      "explanation": "Le JobTracker reçoit le job puis planifie et suit les tâches exécutées par les TaskTrackers.",
      "type": "order",
      "steps": [
        "Placer les données d’entrée dans HDFS",
        "Soumettre le job au JobTracker",
        "Choisir les TaskTrackers en tenant compte des données",
        "Exécuter les tâches et remonter leur état"
      ]
    },
    {
      "id": "q344",
      "theme": "redis",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Ordonnez les étapes d’une session Web qui utilise une clé Redis.",
      "explanation": "Le navigateur transporte l’identifiant ; le serveur récupère l’état en accédant à la clé Redis.",
      "type": "order",
      "steps": [
        "Créer un identifiant de session difficile à deviner",
        "Enregistrer l’état associé à la clé avec une durée de vie",
        "Recevoir l’identifiant lors d’une nouvelle requête",
        "Retrouver la valeur correspondant à la clé"
      ]
    },
    {
      "id": "q345",
      "theme": "config",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Complétez la commande pour consulter le nombre de répertoires, fichiers et octets dans /data : hdfs dfs ___ -h /data",
      "explanation": "count compte les répertoires, fichiers et octets ; -h utilise des unités lisibles.",
      "type": "short",
      "answers": [
        "-count"
      ]
    },
    {
      "id": "q346",
      "theme": "config",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Quel paramètre de core-site.xml indique le système de fichiers par défaut ?",
      "explanation": "fs.defaultFS définit l’URI du système de fichiers par défaut.",
      "type": "short",
      "answers": [
        "fs.defaultFS"
      ]
    },
    {
      "id": "q347",
      "theme": "ecriture",
      "chapter": "hdfs",
      "level": 2,
      "prompt": "Quel flux reçoit le client pour écrire des données dans HDFS après une création réussie ?",
      "explanation": "FSDataOutputStream fournit le flux d’écriture au client.",
      "type": "short",
      "answers": [
        "FSDataOutputStream"
      ]
    },
    {
      "id": "q348",
      "theme": "redis",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Complétez la commande pour supprimer une clé Redis avant son expiration : ___ session:A12",
      "explanation": "DEL retire explicitement la clé, indépendamment de son TTL.",
      "type": "short",
      "answers": [
        "DEL",
        "del"
      ]
    },
    {
      "id": "q349",
      "theme": "modif",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Quel champ de résultat indique combien de documents ont effectivement été modifiés par updateOne ?",
      "explanation": "matchedCount renseigne les correspondances, modifiedCount les modifications effectives.",
      "type": "short",
      "answers": [
        "modifiedCount"
      ]
    },
    {
      "id": "q350",
      "theme": "index",
      "chapter": "nosql",
      "level": 2,
      "prompt": "Le plan de recherche indique un parcours de la collection sans parcours d’index. Quel nom de plan présenté au cours correspond à cette situation ?",
      "explanation": "COLLSCAN parcourt la collection ; IXSCAN parcourt des clés d’index.",
      "type": "short",
      "answers": [
        "COLLSCAN",
        "collscan"
      ]
    },
    {
      "id": "q351",
      "chapter": "mr",
      "theme": "shuffle",
      "level": 3,
      "type": "qcm",
      "prompt": "Un traitement compte des trajets par zone. Une zone représente 72 % des paires Map ; les autres zones sont peu fréquentes. Un Reducer finit nettement plus tard que les autres. Quel diagnostic est le plus directement étayé ?",
      "explanation": "La distribution des clés est déséquilibrée : toutes les valeurs de la zone dominante convergent vers le même Reducer. Ajouter des Reducers sans changer le regroupement ne répartit pas cette clé.",
      "sourceOverride": "Chapitre 2 — Hadoop HDFS MapReduce, Partie 2 · diapositives 119",
      "options": [
        "Une réplication insuffisante des blocs HDFS",
        "Un déséquilibre des clés (data skew)",
        "Un nombre de splits nécessairement trop faible",
        "Une absence certaine de Data locality"
      ],
      "correct": [
        1
      ],
      "hint": "Comparez la charge portée par une clé à celle des autres clés."
    },
    {
      "id": "q352",
      "chapter": "mr",
      "theme": "shuffle",
      "level": 3,
      "type": "open",
      "prompt": "Les trajets de la zone A saturent un Reducer. Expliquez le principe du salting pour un comptage par zone et pourquoi une seconde agrégation est nécessaire.",
      "explanation": "On répartit temporairement A entre des sous-clés, par exemple A_1 et A_2. Chaque sous-clé produit un comptage partiel. Une seconde agrégation retire le suffixe et additionne les résultats pour retrouver le total de A. Le découpage améliore potentiellement la répartition mais ajoute une étape.",
      "sourceOverride": "Chapitre 2 — Hadoop HDFS MapReduce, Partie 2 · diapositives 119–120",
      "criteria": [
        "Identifier la clé dominante et la charge concentrée",
        "Décrire les sous-clés temporaires et les comptages partiels",
        "Expliquer la recomposition par clé initiale et le coût supplémentaire"
      ]
    },
    {
      "id": "q353",
      "chapter": "mr",
      "theme": "shuffle",
      "level": 2,
      "type": "number",
      "prompt": "Après une première agrégation avec salting, A_1 compte 120 trajets, A_2 en compte 80 et A_3 en compte 100. Quel total pour la zone A après la seconde agrégation ?",
      "explanation": "Les sous-clés représentent des groupes disjoints de la même zone : 120 + 80 + 100 = 300 trajets.",
      "sourceOverride": "Chapitre 2 — Hadoop HDFS MapReduce, Partie 2 · diapositives 120",
      "answer": 300
    },
    {
      "id": "q354",
      "chapter": "mr",
      "theme": "cas",
      "level": 3,
      "type": "number",
      "prompt": "Deux Mappers résument les distances des trajets d’une zone. Le premier a une somme de 18 km pour 3 trajets ; le second une somme de 10 km pour 2 trajets. Quelle distance moyenne globale en km ?",
      "explanation": "On transporte les sommes et les effectifs, puis on calcule (18 + 10)/(3 + 2) = 5,6 km. La moyenne des moyennes locales (6 et 5) donnerait 5,5 km, résultat incorrect.",
      "sourceOverride": "Chapitre 2 — Hadoop HDFS MapReduce, Partie 2 · diapositives 131",
      "answer": 5.6
    },
    {
      "id": "q355",
      "chapter": "mr",
      "theme": "cas",
      "level": 2,
      "type": "qcm",
      "prompt": "Pour étudier le nombre de trajets par heure de départ, quelle paire doit émettre le Mapper ?",
      "explanation": "La question porte sur l’activité horaire : la clé représente l’heure de départ et la valeur 1 représente un trajet à compter.",
      "sourceOverride": "Chapitre 2 — Hadoop HDFS MapReduce, Partie 2 · diapositives 130",
      "options": [
        "(zone, heure de départ)",
        "(heure de départ, montant facturé)",
        "(heure de départ, 1)",
        "(identifiant du trajet, heure de départ)"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q356",
      "chapter": "mr",
      "theme": "cas",
      "level": 3,
      "type": "qcm",
      "prompt": "Un premier job calcule le revenu total de chaque zone. Les Reducers produisent chacun des totaux pour des zones différentes. Comment garantir le Top-10 global des zones ?",
      "explanation": "Un classement global doit comparer les totaux de toutes les zones. Le cours propose un second job pour sélectionner les dix plus grands résultats ; les classements locaux seuls ne suffisent pas.",
      "sourceOverride": "Chapitre 2 — Hadoop HDFS MapReduce, Partie 2 · diapositives 132–133",
      "options": [
        "Comparer uniquement les zones du Reducer le plus lent",
        "Conserver les dix premiers enregistrements lus par chaque Mapper",
        "Trier les trajets bruts selon leur montant individuel",
        "Effectuer une sélection globale des dix plus grands totaux après le premier job"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q357",
      "chapter": "mr",
      "theme": "cas",
      "level": 3,
      "type": "open",
      "prompt": "Une équipe souhaite comparer la distance moyenne des trajets par zone entre 7 h et 10 h. Définissez le filtre, la clé, la valeur intermédiaire et l’opération finale de réduction.",
      "explanation": "Filtrer les départs dans [07:00, 10:00). Émettre (zone, (distance, 1)). Regrouper par zone, additionner les distances et les effectifs puis diviser la somme des distances par le nombre de trajets de la zone.",
      "sourceOverride": "Chapitre 2 — Hadoop HDFS MapReduce, Partie 2 · diapositives 130–133",
      "criteria": [
        "Filtrer sur l’heure de départ avec un intervalle explicite",
        "Choisir la zone comme clé",
        "Transporter distance et effectif, puis diviser leurs sommes"
      ]
    },
    {
      "id": "q358",
      "chapter": "mr",
      "theme": "limites",
      "level": 3,
      "type": "open",
      "prompt": "Le tableau final des trajets contient uniquement des identifiants de zone et des nombres de trajets. Pourquoi cette sortie ne suffit-elle pas encore à décider d’une redistribution des véhicules ?",
      "explanation": "Le résultat est une agrégation brute. Il faut associer les identifiants aux zones réelles, comparer les volumes, les replacer dans leur contexte et relier l’indicateur à la décision opérationnelle. Le volume seul ne garantit pas la pertinence de la décision.",
      "sourceOverride": "Chapitre 2 — Hadoop HDFS MapReduce, Partie 2 · diapositives 128–129",
      "criteria": [
        "Distinguer agrégation et décision",
        "Proposer l’association des identifiants à des zones réelles",
        "Relier la comparaison des volumes à une décision contextualisée"
      ]
    }
  ],
  "cases": [
    {
      "id": 1,
      "title": "Usine connectée",
      "desc": "Dimensionner la collecte et distinguer alerte immédiate et analyse historique.",
      "tags": "Flux IoT · Débit · Rétention",
      "art": "intro"
    },
    {
      "id": 2,
      "title": "Archives universitaires",
      "desc": "Conserver des fichiers massifs et anticiper les pertes de nœuds.",
      "tags": "HDFS · Blocs · Métadonnées",
      "art": "hdfs"
    },
    {
      "id": 3,
      "title": "Boutique en ligne",
      "desc": "Préserver les opérations critiques tout en assurant des accès adaptés.",
      "tags": "CAP · ACID · Modèles",
      "art": "nosql"
    },
    {
      "id": 4,
      "title": "Analyse des ventes",
      "desc": "Construire le calcul par clé et organiser son exécution.",
      "tags": "MapReduce · YARN",
      "art": "mr"
    },
    {
      "id": 5,
      "title": "Imagerie médicale",
      "desc": "Séparer les fichiers volumineux des fiches de consultation et évaluer les contraintes de service.",
      "tags": "Stockage · Documents · Latence",
      "art": "hdfs"
    },
    {
      "id": 6,
      "title": "Mobilité intelligente",
      "desc": "Organiser les mesures et les relations du réseau de transport.",
      "tags": "Streaming · Cassandra · Graphe",
      "art": "intro"
    },
    {
      "id": 7,
      "title": "Incident dans un cluster",
      "desc": "Diagnostiquer une panne de stockage sans confondre données et métadonnées.",
      "tags": "Réplication · HA · Pipeline",
      "art": "hdfs"
    },
    {
      "id": 8,
      "title": "Journaux d’accès Web",
      "desc": "Transformer des traces en statistiques par URL et raisonner sur le réseau.",
      "tags": "Map · Shuffle · Reduce",
      "art": "mr"
    },
    {
      "id": 9,
      "title": "Supervision d’infrastructure",
      "desc": "Évaluer des architectures candidates à partir de mesures reproductibles.",
      "tags": "5 V · Dimensionnement · Résilience",
      "art": "intro"
    },
    {
      "id": 10,
      "title": "Centre de calcul partagé",
      "desc": "Répartir les tâches, analyser les ressources et les limites du traitement.",
      "tags": "InputSplit · MRv1 · YARN",
      "art": "mr"
    },
    {
      "id": 11,
      "title": "Catalogue évolutif",
      "desc": "Organiser les produits et leurs avis puis vérifier les règles de qualité.",
      "tags": "BSON · Validation · CRUD",
      "art": "nosql"
    },
    {
      "id": 12,
      "title": "Accès au catalogue",
      "desc": "Réduire le coût des lectures tout en interprétant les résultats des commandes.",
      "tags": "Projection · Pagination · Index",
      "art": "nosql"
    }
  ]
};
