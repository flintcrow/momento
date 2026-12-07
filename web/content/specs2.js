/* Autres spécialités de terminale générale : HLP, LLCER anglais, SI, arts plastiques, LLCA latin, EPPCS */
(window.COURSES = window.COURSES || []).push(
{
  id: "hlp", name: "Humanités, littérature et philosophie", short: "HLP", icon: "📜", color: "#B45309", cat: "spe",
  units: [
    {
      t: "L'épreuve et la méthode", d: "Méthode",
      f: [
        "! Épreuve écrite de **4 heures**, coefficient 16. Un **texte** support et **deux questions** : une **interprétation** (littéraire ou philosophique) et un **essai** (dans l'autre discipline).",
        "- **Interprétation littéraire** : dégager le sens du texte à partir de ses procédés (énonciation, images, rythme, registre). On cite précisément et on analyse.",
        "- **Interprétation philosophique** : dégager la thèse, les concepts, l'argumentation.",
        "- **Essai** : réponse argumentée et personnelle à une question qui prolonge le texte, appuyée sur des références (œuvres, auteurs, exemples).",
        "- Le programme de terminale a deux semestres : **« La recherche de soi »** et **« L'humanité en question »**.",
        "? Toujours relier les deux disciplines : une œuvre littéraire peut illustrer une idée philosophique, et inversement."
      ],
      q: [
        ["m", "Combien de questions comporte l'épreuve écrite d'HLP ?", ["Deux", "Une", "Trois", "Quatre"], 0, "Une interprétation et un essai."],
        ["t", "Le premier semestre s'intitule « La recherche de ___ ».", ["soi", "vérité", "bonheur"], 0, "Le second : « L'humanité en question »."],
        ["v", "L'essai est une réponse argumentée et personnelle.", true, "Il s'appuie sur des références précises."],
        ["m", "L'interprétation littéraire s'appuie surtout sur :", ["Les procédés d'écriture", "La biographie de l'auteur seule", "Un résumé", "Des statistiques"], 0, "Énonciation, images, rythme, registre…"],
        ["m", "Quelle est la durée de l'épreuve écrite d'HLP ?", ["4 heures", "2 heures", "3 heures", "6 heures"], 0, "Coefficient 16, comme toute spécialité."]
      ]
    },
    {
      t: "Éducation, transmission, émancipation", d: "La recherche de soi",
      f: [
        "- **Montaigne** (_Essais_, « De l'institution des enfants ») : mieux vaut « une tête bien faite que bien pleine » ; former le **jugement** plutôt que remplir la mémoire.",
        "- **Rousseau** (_Émile ou De l'éducation_, 1762) : une éducation qui suit la **nature** de l'enfant et ses étapes, loin des préjugés de la société.",
        "- **Kant** (_Qu'est-ce que les Lumières ?_, 1784) : sortir de la **minorité** dont on est soi-même responsable : penser par soi-même.",
        "- **Condorcet** défend l'**instruction publique** pour tous, condition de la liberté des citoyens.",
        "- Le **roman d'apprentissage** (Bildungsroman) raconte la formation d'un jeune héros. Ex. : _L'Éducation sentimentale_ de Flaubert (1869).",
        "! L'éducation peut transmettre des normes… ou émanciper. C'est la tension de ce chapitre."
      ],
      q: [
        ["m", "Qui préfère « une tête bien faite que bien pleine » ?", ["Montaigne", "Rousseau", "Kant", "Condorcet"], 0, "_Essais_, « De l'institution des enfants »."],
        ["t", "Rousseau expose sa pensée de l'éducation dans ___.", ["Émile", "Candide", "Les Essais"], 0, "_Émile ou De l'éducation_ (1762)."],
        ["v", "Pour Kant, les Lumières consistent à penser par soi-même.", true, "Sortir de l'état de minorité."],
        ["m", "Un roman d'apprentissage raconte :", ["La formation d'un jeune héros", "Une enquête policière", "Un voyage dans l'espace", "La vie d'un roi"], 0, "Ex. : _L'Éducation sentimentale_ (Flaubert)."],
        ["p", "Associe l'auteur à son idée.", [["Montaigne", "Former le jugement"], ["Rousseau", "Suivre la nature de l'enfant"], ["Condorcet", "Instruction publique"], ["Kant", "Sortir de la minorité"]], "Repères sur l'éducation."]
      ]
    },
    {
      t: "Expressions de la sensibilité et métamorphoses du moi", d: "La recherche de soi",
      f: [
        "- Le **romantisme** (début XIXᵉ siècle) valorise l'expression des sentiments, la nature, la mélancolie. Ex. : Lamartine, « Le Lac » (1820) ; Musset.",
        "- **Rousseau**, _Les Confessions_ et _Les Rêveries du promeneur solitaire_ : naissance de l'**autobiographie** moderne, sincérité et introspection.",
        "- **Saint Augustin**, _Confessions_ (IVᵉ siècle) : l'examen de soi devant Dieu.",
        "- **Proust**, _À la recherche du temps perdu_ : la **mémoire involontaire** (la madeleine) fait ressurgir le passé.",
        "- **Freud** : le moi n'est pas transparent à lui-même (inconscient). **Nietzsche** : « Deviens ce que tu es ».",
        "- Métamorphoses : le moi change, se construit, se fragmente. Ex. : Rimbaud, « Je est un autre » (lettre de 1871).",
        "! Retiens : l'écriture de soi est à la fois connaissance et construction de soi."
      ],
      q: [
        ["m", "Qui écrit « Je est un autre » ?", ["Rimbaud", "Lamartine", "Proust", "Montaigne"], 0, "Lettre dite « du voyant » (1871)."],
        ["t", "Chez Proust, la madeleine illustre la mémoire ___.", ["involontaire", "volontaire", "collective"], 0, "Une sensation fait ressurgir le passé."],
        ["v", "Rousseau est considéré comme un fondateur de l'autobiographie moderne.", true, "_Les Confessions_."],
        ["m", "Le romantisme valorise surtout :", ["L'expression des sentiments", "La raison pure", "Les règles classiques", "La science"], 0, "Lamartine, Musset, Hugo…"],
        ["p", "Associe l'œuvre à son auteur.", [["Les Confessions (IVᵉ s.)", "Saint Augustin"], ["Les Rêveries du promeneur solitaire", "Rousseau"], ["À la recherche du temps perdu", "Proust"]], "Écritures de soi."]
      ]
    },
    {
      t: "Création, continuités et ruptures", d: "L'humanité en question",
      f: [
        "- La **création** artistique et scientifique : invention ou héritage ? Toute œuvre s'inscrit dans une **tradition** qu'elle prolonge ou rompt.",
        "- **Querelle des Anciens et des Modernes** (fin XVIIᵉ siècle) : faut-il imiter les Anciens ou les dépasser ?",
        "- **Valéry** : « Nous autres, civilisations, nous savons maintenant que nous sommes mortelles » (1919) : la crise de l'esprit après la Grande Guerre.",
        "- Ruptures artistiques : le **surréalisme** (Breton, _Manifeste_, 1924), le ready-made (Duchamp).",
        "- Ruptures techniques : la **révolution industrielle**, le numérique. Ex. : la photographie qui transforme la peinture.",
        "! Une rupture n'efface pas le passé : elle se définit souvent contre lui."
      ],
      q: [
        ["m", "Qui écrit que les civilisations sont mortelles (1919) ?", ["Paul Valéry", "André Breton", "Victor Hugo", "Albert Camus"], 0, "_La Crise de l'esprit_."],
        ["t", "Le Manifeste du surréalisme est écrit par André ___ en 1924.", ["Breton", "Gide", "Malraux"], 0, "Le surréalisme veut libérer l'inconscient dans l'art."],
        ["v", "La querelle des Anciens et des Modernes date du XXᵉ siècle.", false, "Elle date de la fin du **XVIIᵉ siècle**."],
        ["m", "Une rupture artistique :", ["Se définit souvent contre une tradition", "Efface tout le passé", "N'existe pas", "Est toujours technique"], 0, "Elle dialogue avec ce qu'elle refuse."],
        ["p", "Associe le mouvement ou la querelle à son époque.", [["Querelle des Anciens et des Modernes", "XVIIᵉ siècle"], ["Romantisme", "XIXᵉ siècle"], ["Surréalisme", "XXᵉ siècle"]], "Repères chronologiques."]
      ]
    },
    {
      t: "Histoire et violence", d: "L'humanité en question",
      f: [
        "- Le XXᵉ siècle confronte l'humanité à des violences extrêmes : guerres mondiales, génocides, totalitarismes.",
        "- **Primo Levi**, _Si c'est un homme_ (1947) : le témoignage d'un déporté à Auschwitz et la déshumanisation.",
        "- **Hannah Arendt**, _Eichmann à Jérusalem_ (1963) : la « **banalité du mal** », le mal commis par des individus ordinaires qui cessent de penser.",
        "- **Hobbes** : à l'état de nature, la guerre de chacun contre chacun ; la violence fonde-t-elle l'État ?",
        "- **Camus**, _Les Justes_ (1949) : la violence peut-elle être juste ? Le terroriste Kaliayev renonce à tuer des enfants.",
        "- Littérature de guerre : Ex. : Remarque, _À l'Ouest rien de nouveau_ (1929) ; Céline, _Voyage au bout de la nuit_ (1932).",
        "! Témoigner, c'est lutter contre l'oubli et la négation des crimes."
      ],
      q: [
        ["m", "Qui forge l'expression « banalité du mal » ?", ["Hannah Arendt", "Primo Levi", "Albert Camus", "Thomas Hobbes"], 0, "_Eichmann à Jérusalem_ (1963)."],
        ["t", "Primo Levi raconte sa déportation dans « Si c'est un ___ ».", ["homme", "monde", "rêve"], 0, "Publié en 1947."],
        ["v", "Dans Les Justes, Camus interroge la légitimité de la violence politique.", true, "Kaliayev refuse de tuer des enfants."],
        ["m", "_À l'Ouest rien de nouveau_ évoque :", ["La Première Guerre mondiale", "La Révolution française", "La guerre froide", "La conquête spatiale"], 0, "Roman d'Erich Maria Remarque (1929)."],
        ["p", "Associe l'œuvre à son auteur.", [["Si c'est un homme", "Primo Levi"], ["Les Justes", "Albert Camus"], ["Eichmann à Jérusalem", "Hannah Arendt"]], "Références sur la violence."]
      ]
    },
    {
      t: "L'humain et ses limites", d: "L'humanité en question",
      f: [
        "- Jusqu'où l'humain peut-il se transformer ? Progrès techniques, biotechnologies, intelligence artificielle, **transhumanisme**.",
        "- **Mary Shelley**, _Frankenstein_ (1818) : le savant crée la vie puis abandonne sa créature : la démesure (_hubris_) et la responsabilité.",
        "- **Aldous Huxley**, _Le Meilleur des mondes_ (1932) : une société qui fabrique des humains conditionnés et « heureux ».",
        "- **Pic de la Mirandole** (_De la dignité de l'homme_, 1486) : l'homme n'a pas de place fixe ; il peut se façonner lui-même.",
        "- **Hans Jonas** (_Le Principe responsabilité_, 1979) : agir de façon que les effets de nos actes soient compatibles avec la permanence d'une vie humaine authentique.",
        "- Limites aussi face à la nature : l'animal (Montaigne, « Apologie de Raymond Sebond »), la mort, la finitude.",
        "! Repère : ce qui est techniquement possible n'est pas forcément moralement souhaitable."
      ],
      q: [
        ["m", "_Le Meilleur des mondes_ est écrit par :", ["Aldous Huxley", "George Orwell", "Mary Shelley", "Jules Verne"], 0, "1932, une dystopie du bonheur programmé."],
        ["t", "La démesure, chez les Grecs, se dit ___.", ["hubris", "logos", "catharsis"], 0, "Frankenstein en est une figure moderne."],
        ["v", "Pour Pic de la Mirandole, l'homme peut se façonner lui-même.", true, "Il n'a pas de nature fixée d'avance."],
        ["m", "Le transhumanisme vise à :", ["Dépasser les limites biologiques de l'humain par la technique", "Revenir à l'état de nature", "Abolir la science", "Protéger les animaux"], 0, "Allonger la vie, augmenter les capacités…"],
        ["p", "Associe l'œuvre à l'idée.", [["Frankenstein", "Responsabilité du créateur"], ["Le Principe responsabilité", "Générations futures"], ["De la dignité de l'homme", "L'homme se façonne lui-même"]], "L'humain et ses limites."]
      ]
    }
  ]
},
{
  id: "llcer", name: "LLCER anglais", short: "LLCER", icon: "📚", color: "#1D4ED8", cat: "spe",
  units: [
    {
      t: "L'épreuve et la méthode", d: "Method",
      f: [
        "! Écrit de **3 h 30** (coef. 16 avec l'oral) : une **synthèse** en anglais d'un dossier de documents, puis une **traduction** ou une **transposition**. Un **oral** de 20 minutes porte sur un dossier personnel.",
        "- Trois thématiques en terminale : **Arts et débats d'idées**, **Expression et construction de soi**, **Voyages, territoires, frontières**.",
        "- **Synthèse** : confronter les documents (points communs, différences) autour d'une problématique, sans donner son avis personnel. Connecteurs : _both… and_, _whereas_, _similarly_, _unlike_.",
        "- **Traduction** : respecter le sens, le registre, les temps ; éviter le mot à mot et les faux amis.",
        "? Pour l'oral : choisis des documents variés (texte, image, chanson, extrait de film) et présente-les avec une problématique claire."
      ],
      q: [
        ["m", "Dans la synthèse, on doit :", ["Confronter les documents autour d'une problématique", "Donner uniquement son avis", "Résumer un seul document", "Traduire mot à mot"], 0, "C'est une mise en relation organisée."],
        ["t", "« Whereas » sert à exprimer une ___.", ["opposition", "cause", "addition"], 0, "Ex. : _Document A is optimistic whereas document B is critical._"],
        ["v", "La traduction mot à mot est conseillée.", false, "Il faut traduire le **sens** et respecter le registre."],
        ["m", "Laquelle est une thématique de terminale LLCER ?", ["Voyages, territoires, frontières", "Le corps et la santé", "L'économie mondiale", "La musique baroque"], 0, "Avec « Arts et débats d'idées » et « Expression et construction de soi »."],
        ["p", "Associe le connecteur à sa fonction.", [["Similarly", "Ressemblance"], ["Unlike", "Différence"], ["Moreover", "Ajout"]], "Connecteurs de la synthèse."]
      ]
    },
    {
      t: "Arts et débats d'idées", d: "Thématique 1",
      f: [
        "- Axes : **art et contestation**, **l'art qui fait débat**, **l'art du débat**.",
        "- **Protest songs** : Ex. : Billie Holiday, « Strange Fruit » (1939), contre les lynchages ; Bob Dylan, « The Times They Are a-Changin' » (1964).",
        "- **Satire** : Ex. : George Orwell, _Animal Farm_ (1945), fable contre le totalitarisme stalinien ; Jonathan Swift, _A Modest Proposal_ (1729).",
        "- **Harlem Renaissance** (années 1920) : affirmation de la culture afro-américaine (Langston Hughes, Zora Neale Hurston).",
        "- L'art du débat : rhétorique, discours politiques. Ex. : Martin Luther King, « I Have a Dream » (1963).",
        "- Vocabulaire : _to challenge_, _to denounce_, _censorship_, _controversial_, _propaganda_, _to raise awareness_ (sensibiliser)."
      ],
      q: [
        ["m", "_Animal Farm_ (1945) est une satire :", ["Du totalitarisme stalinien", "De la monarchie anglaise", "Du capitalisme américain uniquement", "Du Moyen Âge"], 0, "Fable d'Orwell."],
        ["t", "« Strange Fruit » est chanté par Billie ___.", ["Holiday", "Smith", "Jones"], 0, "Chanson de 1939 contre les lynchages."],
        ["v", "La Harlem Renaissance date des années 1920.", true, "Langston Hughes en est une figure majeure."],
        ["m", "« To raise awareness » signifie :", ["Sensibiliser", "Augmenter les prix", "Se réveiller", "Élever un enfant"], 0, "Ex. : _to raise awareness of racism_."],
        ["p", "Associe l'œuvre à son auteur.", [["Animal Farm", "George Orwell"], ["A Modest Proposal", "Jonathan Swift"], ["I Have a Dream", "Martin Luther King"]], "Repères culturels."]
      ]
    },
    {
      t: "Expression et construction de soi", d: "Thématique 2",
      f: [
        "- Axes : **mise en scène de soi**, **le passage à l'âge adulte**, **initiation et apprentissage**.",
        "- **Coming-of-age novel** (roman d'apprentissage). Ex. : J. D. Salinger, _The Catcher in the Rye_ (1951) ; Harper Lee, _To Kill a Mockingbird_ (1960).",
        "- **Bildungsroman** victorien. Ex. : Charlotte Brontë, _Jane Eyre_ (1847) ; Charles Dickens, _Great Expectations_ (1861).",
        "- Mise en scène de soi : autobiographie, autoportraits, réseaux sociaux (_selfies_, _personal branding_).",
        "- Vocabulaire : _to grow up_, _teenager_, _rite of passage_, _identity_, _self-esteem_, _to come of age_."
      ],
      q: [
        ["m", "_The Catcher in the Rye_ est écrit par :", ["J. D. Salinger", "Harper Lee", "Charles Dickens", "Jack Kerouac"], 0, "Publié en 1951."],
        ["t", "Un rite de passage se dit « rite of ___ ».", ["passage", "growth", "age"], 0, "Étape qui marque l'entrée dans l'âge adulte."],
        ["v", "_Jane Eyre_ est un roman de Charlotte Brontë.", true, "Publié en 1847."],
        ["m", "« Self-esteem » signifie :", ["L'estime de soi", "L'égoïsme", "La timidité", "La solitude"], 0, "Notion clé de la construction de soi."],
        ["p", "Associe le roman à sa date.", [["Jane Eyre", "1847"], ["The Catcher in the Rye", "1951"], ["To Kill a Mockingbird", "1960"]], "Repères de lecture."]
      ]
    },
    {
      t: "Voyages, territoires, frontières", d: "Thématique 3",
      f: [
        "- Axes : **exploration et aventure**, **frontières et conflits**, **migration et exil**.",
        "- Voyage et liberté : Ex. : Jack Kerouac, _On the Road_ (1957), la Beat Generation.",
        "- Migration : Ex. : John Steinbeck, _The Grapes of Wrath_ (1939), l'exode des fermiers du Dust Bowl vers la Californie.",
        "- Frontières et conflits : la **frontière** (_the Frontier_) dans l'histoire américaine ; les **Troubles** en Irlande du Nord (fin des années 1960 – accord du Vendredi saint en 1998) ; le mur à la frontière américano-mexicaine.",
        "- Exil : Ex. : la Grande Famine irlandaise (1845-1849) et l'émigration vers les États-Unis.",
        "- Vocabulaire : _border_, _to cross_, _exile_, _refugee_, _asylum seeker_, _wanderlust_ (envie de voyager)."
      ],
      q: [
        ["m", "_On the Road_ (1957) est associé à :", ["La Beat Generation", "La Harlem Renaissance", "Le romantisme anglais", "La période victorienne"], 0, "Roman de Jack Kerouac."],
        ["t", "Un demandeur d'asile se dit « asylum ___ ».", ["seeker", "maker", "keeper"], 0, "_Refugee_ désigne un réfugié."],
        ["v", "_The Grapes of Wrath_ raconte l'exode de fermiers vers la Californie.", true, "Steinbeck, 1939, la crise du Dust Bowl."],
        ["m", "L'accord du Vendredi saint (1998) concerne :", ["L'Irlande du Nord", "L'Inde", "L'Australie", "Le Canada"], 0, "Il met fin aux Troubles."],
        ["p", "Associe le mot à sa traduction.", [["Border", "Frontière"], ["Wanderlust", "Envie de voyager"], ["Refugee", "Réfugié"]], "Vocabulaire du thème."]
      ]
    }
  ]
},
{
  id: "si", name: "Sciences de l'ingénieur", short: "SI", icon: "⚙️", color: "#475569", cat: "spe",
  units: [
    {
      t: "Analyser un système : besoins et architecture", d: "Analyse",
      f: [
        "- Un **système** répond à un **besoin**. On le décrit avec le langage **SysML** : diagramme des **exigences**, des **cas d'utilisation**, de **définition de blocs**, d'**états**…",
        "- **Chaîne d'information** : **acquérir** (capteurs), **traiter** (microcontrôleur), **communiquer**.",
        "- **Chaîne de puissance** : **alimenter**, **distribuer** (variateur, relais), **convertir** (moteur), **transmettre** (engrenages, poulies). Ex. : un vélo électrique.",
        "- On compare trois performances : **attendues** (cahier des charges), **mesurées** (sur le réel), **simulées** (modèle). Les **écarts** entre elles guident l'amélioration.",
        "! Démarche de l'ingénieur : analyser, modéliser, expérimenter, comparer, conclure."
      ],
      q: [
        ["m", "La chaîne d'information comporte :", ["Acquérir, traiter, communiquer", "Alimenter, distribuer, convertir", "Mesurer, peser, compter", "Dessiner, usiner, vendre"], 0, "La chaîne de puissance : alimenter, distribuer, convertir, transmettre."],
        ["t", "Le langage de modélisation des systèmes s'appelle ___.", ["SysML", "SQL", "HTML"], 0, "Il décrit exigences, structure et comportement."],
        ["v", "Un capteur appartient à la chaîne d'information.", true, "Il acquiert une grandeur physique."],
        ["p", "Associe chaque fonction à un composant.", [["Convertir", "Moteur électrique"], ["Transmettre", "Engrenage"], ["Acquérir", "Capteur"], ["Traiter", "Microcontrôleur"]], "Composants typiques."],
        ["m", "Un écart entre performance attendue et mesurée sert à :", ["Améliorer le système ou le modèle", "Rien", "Changer de cahier des charges toujours", "Arrêter le projet"], 0, "C'est le cœur de la démarche d'ingénieur."]
      ]
    },
    {
      t: "Mécanique : statique et dynamique", d: "Modéliser",
      f: [
        "- On modélise les liaisons entre pièces (pivot, glissière, rotule, encastrement…) et les **actions mécaniques** (forces, moments).",
        "= Principe fondamental de la statique : ΣF = 0 et ΣM = 0\nPrincipe fondamental de la dynamique : ΣF = m·a (translation), ΣM = J·α (rotation)",
        "- Moment d'une force : M = F × d (d : bras de levier). Ex. : une clé plus longue serre plus facilement.",
        "- Énergie cinétique : Ec = ½·m·v² (translation), Ec = ½·J·ω² (rotation).",
        "! Puissance mécanique : P = F·v (translation) ou P = C·ω (rotation, C couple en N·m, ω en rad/s)."
      ],
      q: [
        ["m", "En statique, un système à l'équilibre vérifie :", ["ΣF = 0 et ΣM = 0", "ΣF = m·a", "P = U·I", "Ec = 0"], 0, "Principe fondamental de la statique."],
        ["t", "La puissance mécanique en rotation vaut P = C × ___.", ["ω", "v", "J"], 0, "Couple × vitesse angulaire."],
        ["m", "Un moteur fournit 2 N·m à 100 rad/s. Sa puissance est :", ["200 W", "50 W", "102 W", "20 W"], 0, "P = C·ω = 2 × 100."],
        ["v", "Plus le bras de levier est grand, plus le moment est grand pour une même force.", true, "M = F × d."],
        ["p", "Associe la formule à la grandeur.", [["½·m·v²", "Énergie cinétique"], ["F × d", "Moment"], ["C·ω", "Puissance en rotation"]], "Formules de mécanique."]
      ]
    },
    {
      t: "Énergie et rendement", d: "Modéliser",
      f: [
        "= Puissance électrique : P = U × I\nÉnergie : E = P × t (J ou W·h)\nRendement : η = P utile / P absorbée  (< 1)",
        "- Dans une chaîne de composants en série, le **rendement global** est le **produit** des rendements. Ex. : 0,9 × 0,8 = 0,72.",
        "- Les pertes se font surtout sous forme de **chaleur** (effet Joule, frottements).",
        "- Stockage : batteries (capacité en A·h), supercondensateurs, volants d'inertie.",
        "! 1 kW·h = 3,6 × 10⁶ J."
      ],
      q: [
        ["m", "Deux éléments de rendement 0,9 et 0,8 en série ont un rendement global de :", ["0,72", "1,7", "0,85", "0,1"], 0, "On multiplie les rendements."],
        ["t", "La puissance électrique vaut P = U × ___.", ["I", "R", "t"], 0, "Tension × intensité."],
        ["v", "Un rendement peut être supérieur à 1.", false, "Il est toujours **inférieur à 1** à cause des pertes."],
        ["m", "1 kW·h vaut :", ["3,6 × 10⁶ J", "1 000 J", "3 600 J", "60 J"], 0, "1 000 W × 3 600 s."],
        ["m", "Les pertes d'énergie se font surtout sous forme de :", ["Chaleur", "Lumière", "Son", "Masse"], 0, "Effet Joule, frottements."]
      ]
    },
    {
      t: "Information et commande", d: "Communiquer et commander",
      f: [
        "- Un **capteur** transforme une grandeur physique en signal. Signal **analogique** (continu) ou **numérique** (valeurs discrètes).",
        "- Un **convertisseur analogique-numérique** (CAN) sur n bits donne 2ⁿ valeurs possibles. Ex. : 10 bits → 1024 niveaux.",
        "- Codage : binaire (base 2), hexadécimal (base 16). Ex. : 1010₂ = 10 = A₁₆.",
        "- **Asservissement** (boucle fermée) : on **mesure** la sortie, on la **compare** à la **consigne**, un **correcteur** agit pour réduire l'écart. Ex. : le régulateur de vitesse d'une voiture.",
        "- Performances d'un asservissement : **stabilité**, **précision** (écart final), **rapidité** (temps de réponse).",
        "! Boucle ouverte : pas de mesure de la sortie. Boucle fermée : retour d'information."
      ],
      q: [
        ["m", "Un CAN sur 8 bits offre :", ["256 valeurs", "8 valeurs", "64 valeurs", "1024 valeurs"], 0, "2⁸ = 256."],
        ["t", "Dans un asservissement, la sortie est comparée à la ___.", ["consigne", "puissance", "masse"], 0, "Le correcteur réduit l'écart."],
        ["m", "1010 en binaire vaut en décimal :", ["10", "5", "12", "1010"], 0, "8 + 2 = 10."],
        ["v", "Un système en boucle ouverte mesure sa sortie pour se corriger.", false, "C'est la **boucle fermée** qui utilise un retour."],
        ["p", "Associe la performance à sa définition.", [["Précision", "Écart final avec la consigne"], ["Rapidité", "Temps de réponse"], ["Stabilité", "Pas d'oscillations divergentes"]], "Critères d'un asservissement."]
      ]
    }
  ]
},
{
  id: "arts", name: "Arts plastiques", short: "Arts plastiques", icon: "🎨", color: "#C026D3", cat: "spe",
  units: [
    {
      t: "La représentation et la figuration", d: "Questions plastiques",
      f: [
        "- **Représenter** : rendre présent par des moyens plastiques (dessin, peinture, photo…) ; ressemblance, interprétation, écart.",
        "- **Figuration** / **abstraction** : l'abstraction renonce à représenter le visible. Ex. : Kandinsky, premières œuvres abstraites vers 1910 ; Malevitch, _Carré noir_ (1915).",
        "- Le statut de l'image : image fixe ou animée, reproductible, numérique ; rapport au réel et à la fiction.",
        "- **Magritte**, _La Trahison des images_ (« Ceci n'est pas une pipe », 1929) : l'image n'est pas la chose.",
        "! Vocabulaire à maîtriser : cadrage, point de vue, échelle, composition, mimésis, stylisation."
      ],
      q: [
        ["m", "« Ceci n'est pas une pipe » est une œuvre de :", ["Magritte", "Picasso", "Duchamp", "Kandinsky"], 0, "_La Trahison des images_ (1929)."],
        ["t", "Renoncer à représenter le visible, c'est l'___.", ["abstraction", "figuration", "imitation"], 0, "Kandinsky, Malevitch, Mondrian."],
        ["v", "Le _Carré noir_ de Malevitch date de 1915.", true, "Une icône de l'abstraction."],
        ["m", "La mimésis désigne :", ["L'imitation du réel", "Une couleur", "Un format", "Une sculpture"], 0, "Notion héritée de Platon et d'Aristote."],
        ["p", "Associe l'artiste à sa démarche.", [["Kandinsky", "Abstraction lyrique"], ["Magritte", "Surréalisme"], ["Malevitch", "Suprématisme"]], "Repères d'histoire de l'art."]
      ]
    },
    {
      t: "La matérialité de l'œuvre", d: "Questions plastiques",
      f: [
        "- La **matière** et les **matériaux** font sens : pigments, supports, objets trouvés, matériaux pauvres ou industriels.",
        "- **Soulages** et l'**outrenoir** (à partir de 1979) : la lumière réfléchie par les reliefs de la peinture noire.",
        "- **Arte povera** (Italie, fin des années 1960) : matériaux pauvres et naturels.",
        "- Le **geste** et la **trace** : Ex. : Pollock et le _dripping_ (fin des années 1940).",
        "- L'œuvre peut être éphémère, se dégrader, évoluer dans le temps.",
        "! Matériau (ce qu'on utilise) ≠ matérialité (la présence physique de l'œuvre perçue)."
      ],
      q: [
        ["m", "L'« outrenoir » est associé à :", ["Pierre Soulages", "Yves Klein", "Jackson Pollock", "Andy Warhol"], 0, "Peintures noires travaillant la lumière."],
        ["t", "Pollock projette la peinture : c'est le ___.", ["dripping", "collage", "pochoir"], 0, "Peinture gestuelle."],
        ["v", "L'arte povera utilise des matériaux pauvres et naturels.", true, "Mouvement italien de la fin des années 1960."],
        ["m", "Une œuvre éphémère :", ["Est destinée à disparaître", "Est toujours en bronze", "Est interdite", "Est une copie"], 0, "Ex. : certaines œuvres de land art."],
        ["p", "Associe le mot à sa définition.", [["Pigment", "Matière colorante"], ["Support", "Ce qui reçoit l'œuvre"], ["Geste", "Trace de l'action de l'artiste"]], "Vocabulaire de la matérialité."]
      ]
    },
    {
      t: "L'œuvre, l'espace et le spectateur", d: "Questions plastiques",
      f: [
        "- **In situ** : œuvre conçue pour un lieu précis. Ex. : Daniel Buren, _Les Deux Plateaux_ (Palais-Royal, 1986).",
        "- **Installation** : œuvre qui occupe l'espace et que le spectateur parcourt.",
        "- **Land art** : œuvre dans le paysage. Ex. : Robert Smithson, _Spiral Jetty_ (1970).",
        "- **Ready-made** : objet manufacturé choisi et exposé comme œuvre. Ex. : Duchamp, _Fontaine_ (1917).",
        "- La **performance** : l'action de l'artiste devant un public est l'œuvre.",
        "- Le spectateur devient parfois **acteur** (œuvres interactives, participatives).",
        "! Présentation de l'œuvre : socle, cadre, éclairage, « white cube » du musée : tout cela fait partie du sens."
      ],
      q: [
        ["m", "_Spiral Jetty_ (1970) est une œuvre de :", ["Land art", "Pop art", "Impressionnisme", "Cubisme"], 0, "Robert Smithson, au Grand Lac Salé."],
        ["t", "Une œuvre conçue pour un lieu précis est dite in ___.", ["situ", "vitro", "extenso"], 0, "Ex. : les colonnes de Buren."],
        ["v", "Un ready-made est un objet manufacturé exposé comme œuvre.", true, "Duchamp en est l'inventeur."],
        ["m", "Dans une performance, l'œuvre est :", ["L'action de l'artiste", "Un tableau encadré", "Une sculpture en marbre", "Un catalogue"], 0, "Elle existe dans un temps donné, devant un public."],
        ["p", "Associe l'œuvre à son artiste.", [["Les Deux Plateaux", "Daniel Buren"], ["Fontaine", "Marcel Duchamp"], ["Spiral Jetty", "Robert Smithson"]], "Repères."]
      ]
    }
  ]
},
{
  id: "llca", name: "LLCA latin", short: "Latin", icon: "🏛️", color: "#92400E", cat: "spe",
  units: [
    {
      t: "Grammaire latine essentielle", d: "Langue",
      f: [
        "- Le latin est une langue à **déclinaisons** : la terminaison d'un nom indique sa **fonction**. Il y a **5 déclinaisons** et **6 cas**.",
        "= Nominatif : sujet, attribut du sujet\nVocatif : apostrophe\nAccusatif : COD, direction\nGénitif : complément du nom\nDatif : COI, attribution\nAblatif : compléments circonstanciels",
        "- **Ablatif absolu** : groupe nom + participe à l'ablatif, indépendant du reste de la phrase. Ex. : _Urbe capta_, « la ville ayant été prise ».",
        "- **Proposition infinitive** : sujet à l'accusatif + verbe à l'infinitif après un verbe de parole ou de pensée. Ex. : _Dico te venire_, « je dis que tu viens ».",
        "! L'ordre des mots est libre : c'est la terminaison qui compte, pas la place."
      ],
      q: [
        ["m", "Le COD se met au cas :", ["Accusatif", "Nominatif", "Génitif", "Datif"], 0, "L'accusatif marque le COD."],
        ["t", "Le complément du nom se met au ___.", ["génitif", "datif", "vocatif"], 0, "Ex. : _rosa puellae_, la rose de la jeune fille."],
        ["v", "En latin, la place des mots indique leur fonction.", false, "C'est la **terminaison** (le cas)."],
        ["m", "Combien de cas compte le latin ?", ["6", "4", "5", "8"], 0, "Nominatif, vocatif, accusatif, génitif, datif, ablatif."],
        ["p", "Associe la construction à sa traduction.", [["Urbe capta", "La ville ayant été prise"], ["Dico te venire", "Je dis que tu viens"]], "Ablatif absolu et proposition infinitive."]
      ]
    },
    {
      t: "Grands auteurs latins", d: "Littérature",
      f: [
        "- **Virgile**, _Énéide_ : épopée d'Énée, ancêtre légendaire des Romains, écrite sous Auguste.",
        "- **Ovide**, _Métamorphoses_ : récits mythologiques de transformations (Apollon et Daphné, Narcisse…).",
        "- **Cicéron** : orateur et homme politique de la fin de la République (_Catilinaires_, 63 av. J.-C.).",
        "- **Sénèque** : philosophe stoïcien, _Lettres à Lucilius_.",
        "- **Tacite** : historien de l'Empire (_Annales_). **Pline l'Ancien** : _Histoire naturelle_ ; il meurt lors de l'éruption du Vésuve (79 apr. J.-C.).",
        "! Retiens un auteur par genre : épopée (Virgile), poésie mythologique (Ovide), éloquence (Cicéron), philosophie (Sénèque), histoire (Tacite)."
      ],
      q: [
        ["m", "L'_Énéide_ est écrite par :", ["Virgile", "Ovide", "Cicéron", "Sénèque"], 0, "Épopée composée sous Auguste."],
        ["t", "Les _Métamorphoses_ sont l'œuvre d'___.", ["Ovide", "Tacite", "Horace"], 0, "Récits mythologiques de transformations."],
        ["v", "Sénèque est un philosophe stoïcien.", true, "_Lettres à Lucilius_."],
        ["m", "Pline l'Ancien meurt lors :", ["De l'éruption du Vésuve", "De la chute de Rome", "D'une bataille navale", "Du sac de Carthage"], 0, "En 79 apr. J.-C."],
        ["p", "Associe l'auteur au genre.", [["Cicéron", "Éloquence"], ["Tacite", "Histoire"], ["Virgile", "Épopée"]], "Les genres latins."]
      ]
    },
    {
      t: "Rome : histoire et civilisation", d: "Civilisation",
      f: [
        "- Repères : fondation légendaire de Rome en **753 av. J.-C.** ; **République** (509 av. J.-C.) ; **Empire** à partir d'**Auguste** (27 av. J.-C.) ; fin de l'Empire d'Occident en **476**.",
        "- Institutions de la République : deux **consuls** élus pour un an, le **Sénat**, les assemblées du peuple ; le **cursus honorum** (questeur, édile, préteur, consul).",
        "- **Jules César** : conquête de la Gaule (_La Guerre des Gaules_), assassiné aux ides de mars **44 av. J.-C.**",
        "- Religion : polythéisme (Jupiter, Junon, Minerve…), culte domestique (Lares, Pénates), puis christianisation (édit de Milan, 313).",
        "- Héritages : droit romain, langues romanes, architecture (aqueducs, amphithéâtres)."
      ],
      q: [
        ["m", "Le premier empereur romain est :", ["Auguste", "Jules César", "Néron", "Romulus"], 0, "En 27 av. J.-C."],
        ["t", "César est assassiné aux ides de ___ 44 av. J.-C.", ["mars", "mai", "juin"], 0, "Le 15 mars."],
        ["v", "Sous la République, deux consuls étaient élus pour un an.", true, "Le pouvoir était partagé et limité dans le temps."],
        ["m", "La fondation légendaire de Rome date de :", ["753 av. J.-C.", "476 apr. J.-C.", "27 av. J.-C.", "1000 av. J.-C."], 0, "Romulus et Rémus."],
        ["p", "Associe la date à l'événement.", [["509 av. J.-C.", "Début de la République"], ["27 av. J.-C.", "Auguste empereur"], ["476", "Fin de l'Empire d'Occident"]], "Chronologie romaine."]
      ]
    }
  ]
},
{
  id: "eppcs", name: "Éducation physique, pratiques et culture sportives", short: "EPPCS", icon: "🏃", color: "#DC2626", cat: "spe",
  units: [
    {
      t: "Physiologie de l'effort", d: "Le corps en action",
      f: [
        "- Trois **filières énergétiques** régénèrent l'ATP : **anaérobie alactique** (efforts très courts et intenses, ex. : un 100 m), **anaérobie lactique** (efforts intenses de quelques dizaines de secondes à 2 minutes, ex. : un 400 m), **aérobie** (efforts longs, ex. : un marathon).",
        "- **VO₂max** : consommation maximale d'oxygène ; indicateur de l'endurance.",
        "- **Fréquence cardiaque maximale** : estimée par la formule approximative 220 − âge.",
        "- Adaptations à l'entraînement : cœur plus efficace, plus de mitochondries, meilleure récupération.",
        "! Toutes les filières fonctionnent en même temps ; c'est leur part relative qui change selon l'effort."
      ],
      q: [
        ["m", "Un marathon sollicite surtout la filière :", ["Aérobie", "Anaérobie alactique", "Anaérobie lactique", "Aucune"], 0, "Effort long, avec oxygène."],
        ["t", "La consommation maximale d'oxygène se note ___.", ["VO₂max", "FCmax", "IMC"], 0, "Indicateur d'endurance."],
        ["m", "FC max estimée d'un sportif de 20 ans :", ["200 bpm", "220 bpm", "180 bpm", "160 bpm"], 0, "220 − 20 (estimation approximative)."],
        ["v", "Les filières énergétiques fonctionnent toujours de façon totalement séparée.", false, "Elles se chevauchent ; seule leur part varie."],
        ["p", "Associe l'effort à la filière dominante.", [["100 m", "Anaérobie alactique"], ["400 m", "Anaérobie lactique"], ["Marathon", "Aérobie"]], "Filières énergétiques."]
      ]
    },
    {
      t: "Entraînement, santé et prévention", d: "Se préparer",
      f: [
        "- **Surcompensation** : après un effort et une récupération suffisante, l'organisme dépasse son niveau initial. Sans récupération : **surentraînement**.",
        "- **Échauffement** : élève la température du corps, prépare les articulations et le cœur, réduit le risque de blessure.",
        "- L'**OMS** recommande aux adultes au moins **150 minutes** d'activité physique modérée par semaine (et, pour les 5-17 ans, 60 minutes par jour en moyenne).",
        "- **Dopage** : utilisation de substances ou méthodes interdites ; l'**Agence mondiale antidopage** (AMA) est créée en 1999.",
        "- Sédentarité et santé : maladies cardiovasculaires, obésité ; le sport comme prévention."
      ],
      q: [
        ["t", "Le dépassement du niveau initial après récupération s'appelle la ___.", ["surcompensation", "fatigue", "déshydratation"], 0, "Base de la planification de l'entraînement."],
        ["m", "L'OMS recommande aux adultes au moins :", ["150 min d'activité modérée par semaine", "10 min par semaine", "5 h par jour", "1 h par mois"], 0, "Et 60 min par jour en moyenne pour les 5-17 ans."],
        ["v", "L'échauffement réduit le risque de blessure.", true, "Il prépare muscles, articulations et cœur."],
        ["m", "L'Agence mondiale antidopage est créée en :", ["1999", "1896", "1968", "2012"], 0, "Après l'affaire Festina (1998)."],
        ["m", "Sans récupération suffisante, on risque :", ["Le surentraînement", "La surcompensation", "Une meilleure forme", "Rien"], 0, "Fatigue chronique, blessures."]
      ]
    },
    {
      t: "Sport et société", d: "Culture sportive",
      f: [
        "- **Pierre de Coubertin** rénove les **Jeux olympiques** : premiers JO modernes à **Athènes en 1896**.",
        "- Le sport est un enjeu politique : Ex. : Jesse Owens aux JO de Berlin (1936) ; le poing levé de Tommie Smith et John Carlos à Mexico (1968).",
        "- Le sport est aussi un enjeu économique (droits TV, sponsoring) et social (intégration, mixité, handisport : Jeux paralympiques).",
        "- Paris a accueilli les JO en 1900, 1924 et **2024**.",
        "! Le sport véhicule des valeurs (respect, dépassement de soi) mais aussi des dérives (dopage, violence, argent)."
      ],
      q: [
        ["m", "Les premiers JO modernes ont lieu à :", ["Athènes en 1896", "Paris en 1900", "Londres en 1908", "Berlin en 1936"], 0, "Rénovés par Pierre de Coubertin."],
        ["t", "Le poing levé de Smith et Carlos a lieu aux JO de ___ en 1968.", ["Mexico", "Rome", "Tokyo"], 0, "Geste contre la ségrégation raciale."],
        ["v", "Paris a accueilli les Jeux olympiques en 2024.", true, "Après 1900 et 1924."],
        ["m", "Jesse Owens s'illustre aux JO de :", ["Berlin 1936", "Athènes 1896", "Moscou 1980", "Sydney 2000"], 0, "Quatre médailles d'or sous le régime nazi."],
        ["p", "Associe la date au lieu des JO.", [["1896", "Athènes"], ["1936", "Berlin"], ["2024", "Paris"]], "Repères olympiques."]
      ]
    }
  ]
}
);
