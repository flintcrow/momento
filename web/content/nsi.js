/* NSI — spécialité, terminale générale */
(window.COURSES = window.COURSES || []).push({
  id: "nsi", name: "Numérique et sciences informatiques", short: "NSI", icon: "💻", color: "#0F766E", cat: "spe",
  units: [
    {
      t: "Structures de données : listes, piles, files", d: "Structures de données",
      f: [
        "- Une **structure de données** organise des valeurs pour les manipuler efficacement. On distingue l'**interface** (les opérations possibles) de l'**implémentation** (la façon de les coder).",
        "- **Liste chaînée** : chaque élément (maillon) contient une valeur et un lien vers le suivant. Ajout en tête en temps constant.",
        "- **Pile** (stack) : **dernier entré, premier sorti** (LIFO). Opérations : empiler, dépiler, est_vide. Ex. : le bouton « annuler » d'un logiciel, la pile d'appels d'une fonction récursive.",
        "- **File** (queue) : **premier entré, premier sorti** (FIFO). Opérations : enfiler, défiler. Ex. : la file d'impression, le parcours en largeur d'un graphe.",
        "- **Dictionnaire** (tableau associatif) : associe des **clés** à des **valeurs** ; accès rapide par la clé. En Python : `d = {\"nom\": \"Lina\"}`.",
        "! Pile = LIFO, file = FIFO. Choisir la bonne structure change la complexité d'un algorithme."
      ],
      q: [
        ["m", "Une pile fonctionne selon le principe :", ["LIFO (dernier entré, premier sorti)", "FIFO (premier entré, premier sorti)", "Aléatoire", "Par ordre alphabétique"], 0, "On retire toujours le **dernier** élément empilé."],
        ["m", "La file d'attente d'une imprimante est :", ["Une file", "Une pile", "Un arbre", "Un graphe"], 0, "Le premier document envoyé est imprimé en premier : **FIFO**."],
        ["t", "On distingue l'interface d'une structure de son ___.", ["implémentation", "algorithme", "nom"], 0, "L'interface dit **quoi**, l'implémentation dit **comment**."],
        ["v", "Dans un dictionnaire Python, on accède à une valeur grâce à sa clé.", true, "Ex. : d[\"nom\"] renvoie \"Lina\"."],
        ["p", "Associe la structure à son usage.", [["Pile", "Annuler la dernière action"], ["File", "Gérer une file d'attente"], ["Dictionnaire", "Annuaire nom → numéro"]], "Chaque structure a ses usages typiques."],
        ["m", "Lors d'appels récursifs, l'ordinateur utilise :", ["Une pile d'appels", "Une file d'appels", "Un dictionnaire", "Une base de données"], 0, "Le dernier appel lancé est le premier terminé."]
      ]
    },
    {
      t: "Arbres et graphes", d: "Structures de données",
      f: [
        "- Un **arbre** est une structure hiérarchique : une **racine**, des **nœuds**, des **feuilles** (nœuds sans enfant). Ex. : l'arborescence des dossiers d'un ordinateur.",
        "- **Arbre binaire** : chaque nœud a au plus deux enfants (gauche, droit). **Taille** = nombre de nœuds ; **hauteur** = longueur de la plus longue branche (la convention varie : arbre réduit à sa racine de hauteur 0 ou 1).",
        "- Parcours en profondeur : **préfixe** (racine, gauche, droite), **infixe** (gauche, racine, droite), **suffixe** (gauche, droite, racine). Parcours en **largeur** : niveau par niveau, avec une file.",
        "- **Arbre binaire de recherche (ABR)** : pour chaque nœud, les clés du sous-arbre gauche sont plus petites, celles du sous-arbre droit plus grandes. Le parcours **infixe** donne les clés **triées**.",
        "- Un **graphe** : des **sommets** reliés par des **arêtes** (ou des **arcs** s'il est orienté). Représentations : **matrice d'adjacence** ou **listes d'adjacence**. Ex. : un réseau social, une carte routière.",
        "- Parcours de graphe : en **largeur** (file) et en **profondeur** (pile ou récursivité). Recherche de chemin, détection de cycle.",
        "! Dans un ABR équilibré, la recherche d'une clé coûte environ log₂(n) comparaisons."
      ],
      q: [
        ["m", "Un nœud sans enfant s'appelle :", ["Une feuille", "Une racine", "Une arête", "Un sommet isolé"], 0, "Les **feuilles** terminent les branches."],
        ["m", "Le parcours infixe d'un ABR donne les clés :", ["Triées par ordre croissant", "Dans un ordre aléatoire", "Triées par ordre décroissant", "Par niveau"], 0, "Gauche (plus petit), racine, droite (plus grand)."],
        ["p", "Associe le parcours à son ordre.", [["Préfixe", "Racine, gauche, droite"], ["Infixe", "Gauche, racine, droite"], ["Suffixe", "Gauche, droite, racine"]], "Les trois parcours en profondeur."],
        ["t", "Le parcours en largeur d'un graphe utilise une ___.", ["file", "pile", "matrice"], 0, "On visite les voisins dans l'ordre de découverte."],
        ["v", "Un graphe orienté est composé d'arcs.", true, "Les arcs ont un sens (de A vers B)."],
        ["m", "Pour représenter un graphe, on peut utiliser :", ["Une matrice d'adjacence", "Un histogramme", "Une pile seule", "Un ABR"], 0, "Ou des listes d'adjacence."]
      ]
    },
    {
      t: "Bases de données et SQL", d: "Bases de données",
      f: [
        "- Le **modèle relationnel** organise les données en **relations** (tables). Chaque colonne est un **attribut** avec un **domaine** ; chaque ligne est un **enregistrement** (n-uplet).",
        "- **Clé primaire** : attribut qui identifie chaque ligne de façon **unique**. **Clé étrangère** : attribut qui fait référence à la clé primaire d'une autre table.",
        "- Contraintes d'**intégrité** : de domaine, de relation (clé primaire unique), de référence (clé étrangère valide).",
        "- Un **SGBD** (système de gestion de bases de données) gère l'accès concurrent, la sécurité, la persistance des données.",
        "= SELECT nom, age FROM eleve WHERE age >= 18 ORDER BY nom;\nSELECT COUNT(*) FROM eleve;\nSELECT e.nom, c.titre FROM eleve e JOIN cours c ON e.id_cours = c.id;\nINSERT INTO eleve VALUES (12, 'Lina', 17);\nUPDATE eleve SET age = 18 WHERE id = 12;\nDELETE FROM eleve WHERE id = 12;",
        "! JOIN … ON relie deux tables grâce à la clé étrangère."
      ],
      q: [
        ["m", "Une clé primaire :", ["Identifie chaque ligne de façon unique", "Relie toujours deux tables", "Est facultative", "Contient un texte"], 0, "Deux lignes ne peuvent pas avoir la même clé primaire."],
        ["t", "Pour filtrer les lignes en SQL, on utilise ___.", ["WHERE", "ORDER BY", "JOIN"], 0, "SELECT … FROM … WHERE condition."],
        ["m", "Quelle requête modifie une donnée existante ?", ["UPDATE", "SELECT", "INSERT", "COUNT"], 0, "UPDATE table SET attribut = valeur WHERE …"],
        ["v", "Une clé étrangère fait référence à la clé primaire d'une autre table.", true, "C'est le lien entre deux relations."],
        ["p", "Associe la commande à son effet.", [["SELECT", "Lire des données"], ["INSERT INTO", "Ajouter une ligne"], ["DELETE FROM", "Supprimer des lignes"], ["ORDER BY", "Trier le résultat"]], "Les commandes SQL de base."],
        ["m", "Le SGBD gère notamment :", ["L'accès simultané de plusieurs utilisateurs", "L'affichage du site web", "La compilation du code", "Le routage réseau"], 0, "Il assure aussi la sécurité et la persistance."]
      ]
    },
    {
      t: "Récursivité et programmation orientée objet", d: "Langages et programmation",
      f: [
        "- Une fonction **récursive** s'appelle elle-même. Elle doit avoir un **cas de base** (qui arrête les appels) et se rapprocher de ce cas à chaque appel.",
        "= def factorielle(n):\n    if n == 0:          # cas de base\n        return 1\n    return n * factorielle(n - 1)",
        "- Sans cas de base, on obtient un dépassement de la **pile d'appels** (RecursionError en Python).",
        "- **Programmation orientée objet** : une **classe** est un modèle ; un **objet** est une instance de cette classe. Elle a des **attributs** (données) et des **méthodes** (fonctions).",
        "= class Eleve:\n    def __init__(self, nom):\n        self.nom = nom\n        self.xp = 0\n    def gagner(self, n):\n        self.xp += n",
        "- `__init__` est le **constructeur** ; `self` désigne l'objet lui-même. Ex. : `e = Eleve(\"Lina\")` puis `e.gagner(10)`.",
        "- Paradigmes de programmation : **impératif**, **objet**, **fonctionnel** (fonctions sans effet de bord)."
      ],
      q: [
        ["t", "Une fonction récursive doit avoir un cas de ___.", ["base", "test", "retour"], 0, "Sinon elle ne s'arrête jamais."],
        ["m", "factorielle(3) avec la fonction du cours renvoie :", ["6", "3", "9", "1"], 0, "3 × 2 × 1 × 1 = 6."],
        ["m", "En POO, un objet est :", ["Une instance d'une classe", "Une variable globale", "Un module", "Une boucle"], 0, "La classe est le moule, l'objet est l'exemplaire."],
        ["v", "En Python, __init__ est le constructeur d'une classe.", true, "Il initialise les attributs à la création."],
        ["p", "Associe chaque terme à sa définition.", [["Attribut", "Donnée d'un objet"], ["Méthode", "Fonction d'un objet"], ["self", "L'objet lui-même"]], "Vocabulaire de la POO."],
        ["m", "Une récursion sans cas de base provoque :", ["Un dépassement de la pile d'appels", "Un résultat nul", "Une boucle for", "Rien"], 0, "RecursionError en Python."]
      ]
    },
    {
      t: "Algorithmique avancée", d: "Algorithmique",
      f: [
        "- **Diviser pour régner** : couper le problème en sous-problèmes, les résoudre (souvent récursivement), combiner. Ex. : le **tri fusion**, de complexité **n log n**, plus rapide que le tri par insertion (n²) sur de grandes listes.",
        "- **Programmation dynamique** : quand les sous-problèmes se répètent, on **mémorise** leurs résultats pour ne pas les recalculer (mémoïsation). Ex. : Fibonacci, rendu de monnaie optimal.",
        "- **Recherche textuelle** (Boyer-Moore, version Horspool) : on compare le motif au texte **de droite à gauche** et on utilise une **table de décalage** pour sauter des positions.",
        "- **Algorithme glouton** (rappel de première) : faire à chaque étape le meilleur choix local ; il ne donne pas toujours la solution optimale.",
        "- **Complexité** : mesure du nombre d'opérations selon la taille n des données : constante, logarithmique (log n), linéaire (n), quasi linéaire (n log n), quadratique (n²).",
        "! La recherche dichotomique dans une liste triée est en log₂(n)."
      ],
      q: [
        ["m", "Le tri fusion repose sur la méthode :", ["Diviser pour régner", "Gloutonne", "Force brute", "Aléatoire"], 0, "On coupe la liste en deux, on trie, on fusionne."],
        ["m", "La complexité du tri fusion est :", ["n log n", "n²", "n", "log n"], 0, "Meilleure que les tris quadratiques."],
        ["t", "Mémoriser les résultats des sous-problèmes s'appelle la ___.", ["mémoïsation", "récursion", "fusion"], 0, "Technique de la programmation dynamique."],
        ["v", "Boyer-Moore compare le motif au texte de droite à gauche.", true, "Et décale le motif grâce à une table pré-calculée."],
        ["v", "Un algorithme glouton donne toujours la solution optimale.", false, "Il donne une bonne solution, pas toujours la meilleure."],
        ["p", "Associe l'algorithme à sa complexité.", [["Recherche dichotomique", "log n"], ["Parcours d'une liste", "n"], ["Tri par insertion", "n²"]], "Ordres de grandeur."]
      ]
    },
    {
      t: "Architecture, réseaux et sécurité", d: "Architectures matérielles",
      f: [
        "- Un **processus** est un programme en cours d'exécution. États : **prêt**, **élu** (en exécution), **bloqué**. Le système d'exploitation l'**ordonnance**.",
        "- **Interblocage** (deadlock) : plusieurs processus s'attendent mutuellement pour des ressources ; aucun ne progresse.",
        "- **Système sur puce** (SoC) : processeur, mémoire, GPU, modem… réunis sur un seul circuit. Ex. : les smartphones.",
        "- **Routage** : les routeurs choisissent le chemin des paquets. **RIP** : minimise le **nombre de sauts** (au plus 15). **OSPF** : minimise un **coût** lié au débit des liaisons, calculé avec l'algorithme de **Dijkstra**.",
        "- **Chiffrement symétrique** : même clé pour chiffrer et déchiffrer (ex. : AES). Rapide, mais il faut échanger la clé.",
        "- **Chiffrement asymétrique** : une **clé publique** pour chiffrer, une **clé privée** pour déchiffrer (ex. : RSA).",
        "! HTTPS combine les deux : l'asymétrique pour échanger une clé, puis le symétrique pour la suite des échanges."
      ],
      q: [
        ["m", "Le protocole RIP choisit le chemin qui minimise :", ["Le nombre de sauts", "Le coût lié au débit", "La distance en km", "Le prix"], 0, "Au plus 15 sauts."],
        ["m", "OSPF utilise l'algorithme de :", ["Dijkstra", "Boyer-Moore", "Euclide", "Turing"], 0, "Il calcule le chemin de coût minimal."],
        ["t", "En chiffrement asymétrique, on chiffre avec la clé ___.", ["publique", "privée", "symétrique"], 0, "Seul le détenteur de la clé privée peut déchiffrer."],
        ["v", "Un interblocage se produit quand des processus s'attendent mutuellement.", true, "Aucun ne peut avancer."],
        ["p", "Associe l'état du processus à sa description.", [["Élu", "En cours d'exécution"], ["Prêt", "Attend le processeur"], ["Bloqué", "Attend une ressource"]], "Cycle de vie d'un processus."],
        ["m", "AES est un chiffrement :", ["Symétrique", "Asymétrique", "Sans clé", "Hachage seulement"], 0, "La même clé chiffre et déchiffre."]
      ]
    },
    {
      t: "Calculabilité et décidabilité", d: "Langages et programmation",
      f: [
        "- Un **programme est aussi une donnée** : un programme peut en lire, en analyser ou en exécuter un autre. Ex. : un compilateur, un interpréteur Python.",
        "- **Calculabilité** : une fonction est calculable s'il existe un algorithme qui la calcule. **Alan Turing** (1936) en donne un modèle, la **machine de Turing**.",
        "- Un problème est **décidable** s'il existe un algorithme qui répond oui/non pour toute entrée en un temps fini.",
        "- Le **problème de l'arrêt** (savoir si un programme quelconque s'arrête sur une entrée donnée) est **indécidable** : Turing a montré qu'aucun programme ne peut le résoudre dans tous les cas.",
        "- Idée de la preuve : par l'absurde, on construit un programme qui fait le contraire de ce que prédit l'hypothétique programme « arrêt » sur lui-même.",
        "! Tout problème n'est pas résoluble par ordinateur, même avec une puissance infinie."
      ],
      q: [
        ["m", "Qui a démontré l'indécidabilité du problème de l'arrêt ?", ["Alan Turing", "Ada Lovelace", "John von Neumann", "Edsger Dijkstra"], 0, "En 1936."],
        ["v", "Le problème de l'arrêt est décidable avec un ordinateur assez puissant.", false, "Il est **indécidable** : aucune puissance n'y change rien."],
        ["t", "Un programme peut être traité comme une ___ par un autre programme.", ["donnée", "boucle", "variable globale"], 0, "Ex. : un interpréteur exécute un programme."],
        ["m", "La preuve de Turing utilise un raisonnement :", ["Par l'absurde", "Par récurrence", "Graphique", "Statistique"], 0, "On suppose qu'un programme « arrêt » existe et on aboutit à une contradiction."],
        ["v", "Un problème décidable a un algorithme qui répond en temps fini pour toute entrée.", true, "Définition de la décidabilité."]
      ]
    }
  ]
});
