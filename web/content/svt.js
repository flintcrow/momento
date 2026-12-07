/* SVT — spécialité, terminale générale */
(window.COURSES = window.COURSES || []).push({
  id: "svt", name: "SVT", short: "SVT", icon: "🧬", color: "#2BB673", cat: "spe",
  units: [
    {
      t: "Méiose et brassages génétiques", d: "Génétique et évolution",
      f: [
        "- La **méiose** transforme une cellule **diploïde** (2n chromosomes) en **4 cellules haploïdes** (n), après deux divisions successives.",
        "- **Brassage interchromosomique** : en **anaphase I**, les chromosomes homologues de chaque paire se répartissent **au hasard**. Avec n paires : 2ⁿ combinaisons (2²³ chez l'humain, plus de 8 millions).",
        "- **Brassage intrachromosomique** : en **prophase I**, des **crossing-over** échangent des portions entre chromatides de chromosomes homologues, créant de nouvelles combinaisons d'allèles.",
        "- La **fécondation** réunit au hasard deux gamètes : elle **amplifie** la diversité.",
        "# Le test-cross",
        "- Croisement d'un individu hétérozygote avec un **homozygote récessif** : les phénotypes obtenus révèlent directement les gamètes de l'hétérozygote.",
        "- **4 phénotypes à 25 %** chacun → gènes **indépendants** (sur des chromosomes différents).",
        "- **Phénotypes parentaux majoritaires** + recombinés minoritaires → gènes **liés** (même chromosome), recombinés issus de crossing-over.",
        "# Anomalies et diversification",
        "- Une **non-disjonction** en méiose peut produire un gamète avec un chromosome en trop → **trisomie** (ex. : trisomie 21).",
        "- Un **crossing-over inégal** peut dupliquer un gène ; les copies mutent ensuite et forment une **famille multigénique** (ex. : gènes des globines).",
        "- Autres sources de diversité : **transferts horizontaux** de gènes (bactéries, virus), **endosymbioses** (origine des mitochondries et chloroplastes)."
      ],
      q: [
        ["m", "La méiose produit à partir d'une cellule diploïde :", ["4 cellules haploïdes", "2 cellules diploïdes", "4 cellules diploïdes", "1 cellule haploïde"], 0, "Deux divisions successives → **4 cellules à n chromosomes**."],
        ["t", "Le brassage interchromosomique a lieu en ___ I.", ["anaphase", "prophase", "télophase"], 0, "Séparation aléatoire des homologues en **anaphase I**."],
        ["t", "Les crossing-over se produisent en ___ I.", ["prophase", "anaphase", "métaphase"], 0, "Brassage **intrachromosomique** en prophase I."],
        ["m", "Test-cross : 4 phénotypes à 25 % chacun. Les gènes sont :", ["Indépendants", "Liés", "Identiques", "Mutés"], 0, "Ségrégation indépendante → proportions égales."],
        ["v", "Si les phénotypes parentaux sont majoritaires dans un test-cross, les gènes sont liés.", true, "Les recombinés minoritaires viennent de **crossing-over**."],
        ["m", "La trisomie 21 résulte le plus souvent :", ["D'une non-disjonction lors de la méiose", "D'un crossing-over", "D'une mutation ponctuelle", "D'une endosymbiose"], 0, "Un gamète reçoit deux chromosomes 21."],
        ["p", "Associe chaque mécanisme à son effet.", [["Crossing-over inégal", "Duplication de gènes"], ["Endosymbiose", "Origine des mitochondries"], ["Transfert horizontal", "Gènes reçus d'une autre espèce"], ["Fécondation", "Union aléatoire des gamètes"]], "Sources de diversité génétique."],
        ["m", "Chez l'humain (23 paires), le brassage interchromosomique permet :", ["2²³ combinaisons", "23 combinaisons", "46 combinaisons", "2 combinaisons"], 0, "Soit plus de 8 millions de gamètes différents, sans compter les crossing-over."],
        ["v", "Le test-cross utilise un individu homozygote dominant.", false, "On utilise un **homozygote récessif**, qui ne masque aucun allèle."]
      ]
    },
    {
      t: "Les mécanismes de l'évolution", d: "Génétique et évolution",
      f: [
        "- **Sélection naturelle** : les individus porteurs de caractères avantageux dans un milieu donné **survivent et se reproduisent davantage** ; leurs allèles deviennent plus fréquents.",
        "- **Dérive génétique** : variation **aléatoire** des fréquences alléliques d'une génération à l'autre, d'autant plus forte que la population est **petite**.",
        "# Le modèle de Hardy-Weinberg",
        "= Pour deux allèles de fréquences p et q (p + q = 1) :\nfréquences génotypiques p² (AA), 2pq (Aa), q² (aa)\np² + 2pq + q² = 1",
        "- Ces fréquences restent **constantes** si la population est très grande, panmictique (unions au hasard), sans mutation, sans sélection et sans migration.",
        "- Un écart au modèle révèle l'action d'une **force évolutive**.",
        "# Spéciation",
        "- Une **espèce** est un ensemble d'individus interféconds dont la descendance est fertile.",
        "- La **spéciation** se produit quand un **isolement reproducteur** apparaît entre deux populations (barrière géographique, comportementale, temporelle…).",
        "! L'évolution n'a pas de but : elle résulte de mutations aléatoires triées par la sélection et la dérive."
      ],
      q: [
        ["m", "La dérive génétique est plus forte :", ["Dans les petites populations", "Dans les grandes populations", "Seulement chez les bactéries", "Jamais"], 0, "Le hasard pèse davantage quand l'effectif est faible."],
        ["t", "Hardy-Weinberg : p² + 2pq + q² = ___.", ["1", "0", "2"], 0, "Somme des fréquences génotypiques."],
        ["m", "Si q = 0,1, la fréquence des homozygotes récessifs (q²) est :", ["0,01", "0,1", "0,18", "0,81"], 0, "q² = 0,1² = **0,01**."],
        ["v", "La sélection naturelle agit de façon aléatoire.", false, "C'est la **dérive** qui est aléatoire. La sélection favorise les caractères **avantageux** dans un milieu."],
        ["p", "Associe chaque force évolutive à sa description.", [["Sélection naturelle", "Tri selon l'avantage reproductif"], ["Dérive génétique", "Variation due au hasard"], ["Mutation", "Création de nouveaux allèles"], ["Migration", "Échange d'allèles entre populations"]], "Les forces qui font varier les fréquences alléliques."],
        ["t", "La spéciation nécessite un isolement ___ entre populations.", ["reproducteur", "géographique uniquement", "alimentaire"], 0, "Sans échanges de gènes, les populations divergent."],
        ["v", "Le modèle de Hardy-Weinberg suppose l'absence de sélection et de mutation.", true, "C'est un modèle d'équilibre : tout écart signale une force évolutive."],
        ["m", "Une espèce est définie comme un ensemble d'individus :", ["Interféconds à descendance fertile", "De même couleur", "Vivant au même endroit", "De même taille"], 0, "Définition biologique de l'espèce."]
      ]
    },
    {
      t: "Le temps et les roches : la datation", d: "Passé géologique",
      f: [
        "# Datation relative (ordonner les événements)",
        "- **Superposition** : une couche est plus récente que celle qu'elle recouvre.",
        "- **Recoupement** : une structure (faille, filon) qui recoupe une autre est **plus récente** qu'elle.",
        "- **Continuité** : une même couche a le même âge sur toute son étendue.",
        "- **Inclusion** : les morceaux inclus dans une roche sont **plus anciens** que la roche.",
        "- **Identité paléontologique** : des couches contenant les mêmes **fossiles stratigraphiques** ont le même âge.",
        "- Les grandes coupures de l'échelle des temps géologiques correspondent à des **crises biologiques** (ex. : limite Crétacé-Paléogène il y a 66 Ma).",
        "# Datation absolue (radiochronologie)",
        "- Elle repose sur la **désintégration radioactive** d'isotopes « pères » en isotopes « fils », à vitesse constante (demi-vie).",
        "- On choisit le chronomètre selon l'âge : **¹⁴C** (t½ ≈ 5 700 ans) pour moins d'environ 50 000 ans ; **K/Ar**, **Rb/Sr** (méthode des isochrones) pour les roches anciennes.",
        "! L'âge de la Terre est estimé à environ **4,56 milliards d'années**."
      ],
      q: [
        ["m", "Selon le principe de superposition, une couche est :", ["Plus récente que celle qu'elle recouvre", "Plus ancienne que celle qu'elle recouvre", "Du même âge", "Impossible à dater"], 0, "Les dépôts s'empilent : le dessus est plus récent."],
        ["v", "Une faille qui recoupe des couches est plus ancienne qu'elles.", false, "Principe de **recoupement** : elle est **plus récente**."],
        ["t", "Les éléments inclus dans une roche sont plus ___ qu'elle.", ["anciens", "récents", "gros"], 0, "Principe d'**inclusion**."],
        ["m", "Pour dater un os de 10 000 ans, on utilise :", ["Le carbone 14", "Le couple Rb/Sr", "Le couple K/Ar", "La superposition seule"], 0, "Le **¹⁴C** convient aux âges récents (< ~50 000 ans)."],
        ["m", "L'âge de la Terre est d'environ :", ["4,56 milliards d'années", "6 000 ans", "450 millions d'années", "13,8 milliards d'années"], 0, "13,8 milliards d'années est l'âge de l'Univers."],
        ["p", "Associe le principe à sa règle.", [["Superposition", "Le dessus est plus récent"], ["Recoupement", "Ce qui recoupe est plus récent"], ["Inclusion", "L'inclus est plus ancien"], ["Continuité", "Même couche, même âge"]], "Principes de datation relative."],
        ["v", "Les limites de l'échelle des temps géologiques correspondent souvent à des crises biologiques.", true, "Ex. : extinction de la fin du Crétacé (−66 Ma)."]
      ]
    },
    {
      t: "Histoire d'une chaîne de montagnes", d: "Passé géologique",
      f: [
        "- Une chaîne de montagnes de **collision** se forme quand deux continents se rencontrent après la fermeture d'un océan par **subduction**.",
        "- Indices d'**épaississement** de la croûte : **plis**, **failles inverses**, **chevauchements**, **nappes de charriage**, et en profondeur une **racine crustale**.",
        "- **Ophiolites** : fragments de **lithosphère océanique** (péridotites, gabbros, basaltes en coussins) charriés sur le continent : ils témoignent d'un **ancien océan** (ex. : le Chenaillet dans les Alpes).",
        "- **Métamorphisme** de subduction : roches de **haute pression – basse température** (schistes bleus, éclogites).",
        "- Histoire des Alpes : ouverture d'un océan (rifting, océan alpin), puis **subduction**, puis **collision** entre les plaques européenne et africaine (Adria).",
        "- Les reliefs sont ensuite détruits par l'**érosion** ; les chaînes anciennes (Massif central) sont aplanies.",
        "! Retiens l'enchaînement : rifting → océanisation → subduction → collision → érosion."
      ],
      q: [
        ["m", "Les ophiolites sont des fragments :", ["De lithosphère océanique", "De croûte continentale", "De météorites", "De sédiments"], 0, "Elles prouvent l'existence d'un **ancien océan** refermé."],
        ["p", "Associe l'indice à ce qu'il révèle.", [["Plis et failles inverses", "Raccourcissement"], ["Ophiolites", "Ancien océan"], ["Éclogites", "Subduction (HP-BT)"], ["Racine crustale", "Épaississement"]], "Lire l'histoire d'une chaîne."],
        ["t", "Une chaîne de collision se forme après la fermeture d'un océan par ___.", ["subduction", "érosion", "rifting"], 0, "La subduction fait disparaître la lithosphère océanique."],
        ["v", "Les failles inverses témoignent d'un étirement de la croûte.", false, "Elles témoignent d'un **raccourcissement** (compression). Les failles normales signent l'étirement."],
        ["m", "Les roches de haute pression et basse température indiquent :", ["Une subduction", "Un rift", "Un point chaud", "Une dorsale"], 0, "La plaque plongeante reste froide en profondeur."],
        ["m", "Quel est l'ordre correct ?", ["Rifting → subduction → collision", "Collision → rifting → subduction", "Subduction → rifting → collision", "Érosion → collision → rifting"], 0, "Cycle de Wilson simplifié."],
        ["v", "Le Massif central est une chaîne ancienne aplanie par l'érosion.", true, "Les vieux reliefs sont arasés au fil des millions d'années."]
      ]
    },
    {
      t: "De la plante sauvage à la plante domestiquée", d: "Enjeux planétaires",
      f: [
        "- La plante a une **vie fixée**. Elle développe de grandes **surfaces d'échange** : feuilles (lumière, CO₂), racines (eau, ions minéraux, souvent aidées par des **mycorhizes**).",
        "- La **photosynthèse** dans les chloroplastes produit des glucides à partir de CO₂, d'eau et de lumière.",
        "- **Sève brute** (eau + ions, des racines vers les feuilles) dans le **xylème** ; **sève élaborée** (sucres) dans le **phloème**.",
        "- Défense : épines, molécules toxiques, signaux chimiques.",
        "# Reproduction",
        "- **Sexuée** : la fleur porte les organes reproducteurs ; la **pollinisation** est souvent assurée par des animaux (**coévolution** plantes-pollinisateurs). L'**ovaire** devient le **fruit**, l'**ovule** devient la **graine**.",
        "- **Asexuée** : bouturage, marcottage, stolons (fraisier) : les descendants sont des **clones**.",
        "# Domestication",
        "- L'humain a sélectionné des caractères utiles (grosses graines, non-dispersion…). Ex. : le **maïs** domestiqué à partir de la **téosinte** au Mexique, il y a environ 9 000 ans.",
        "- La sélection a **réduit la diversité génétique** des plantes cultivées.",
        "- Techniques modernes : hybridation, sélection assistée, **OGM**, édition du génome (**CRISPR-Cas9**)."
      ],
      q: [
        ["p", "Associe chaque tissu à sa sève.", [["Xylème", "Sève brute"], ["Phloème", "Sève élaborée"]], "Deux circulations distinctes."],
        ["m", "Après la fécondation, l'ovaire devient :", ["Le fruit", "La graine", "La fleur", "La racine"], 0, "L'**ovaire** → fruit ; l'**ovule** → graine."],
        ["t", "Le maïs a été domestiqué à partir de la ___.", ["téosinte", "luzerne", "betterave"], 0, "Au Mexique, il y a environ 9 000 ans."],
        ["v", "La reproduction asexuée produit des descendants génétiquement identiques.", true, "Ce sont des **clones** (bouturage, stolons…)."],
        ["m", "Les mycorhizes sont des associations entre racines et :", ["Champignons", "Bactéries pathogènes", "Insectes", "Algues"], 0, "Le champignon augmente la surface d'absorption."],
        ["v", "La domestication a augmenté la diversité génétique des plantes cultivées.", false, "Elle l'a **réduite** en sélectionnant quelques variétés."],
        ["m", "La coévolution plantes-pollinisateurs signifie :", ["Une adaptation réciproque", "Une compétition", "Une prédation", "Une absence de lien"], 0, "Fleurs et pollinisateurs ont évolué ensemble."]
      ]
    },
    {
      t: "Les climats de la Terre", d: "Enjeux planétaires",
      f: [
        "# Reconstituer les climats passés",
        "- **Carottes de glace** (Antarctique : Vostok, EPICA) : le **δ¹⁸O** de la glace renseigne sur la température (plus il est **bas**, plus il faisait **froid**) ; les bulles d'air piégées donnent la teneur passée en **CO₂**.",
        "- **Pollens** fossiles : ils révèlent la végétation, donc le climat.",
        "- Indices géologiques : moraines, roches striées (glaciations), sédiments marins (foraminifères).",
        "- Au **Quaternaire**, glaciations et interglaciaires alternent selon un rythme d'environ **100 000 ans**, lié aux **paramètres orbitaux** de la Terre (cycles de Milankovitch), amplifiés par des rétroactions (albédo, CO₂).",
        "# Le changement climatique actuel",
        "- Depuis la révolution industrielle, la combustion des énergies fossiles a fait passer le CO₂ atmosphérique d'environ **280 ppm** à **plus de 400 ppm**.",
        "- Le renforcement de l'**effet de serre** a déjà réchauffé la planète de plus de 1 °C. Conséquences : fonte des glaces, élévation du niveau marin, événements extrêmes.",
        "- Le **GIEC** évalue les connaissances scientifiques et propose des scénarios.",
        "! Deux types de réponses : **atténuation** (réduire les émissions) et **adaptation** (s'ajuster aux effets)."
      ],
      q: [
        ["m", "Un δ¹⁸O plus bas dans la glace indique un climat :", ["Plus froid", "Plus chaud", "Plus humide", "Identique"], 0, "Relation à retenir pour les glaces polaires."],
        ["t", "Les bulles d'air des carottes de glace renseignent sur la teneur passée en ___.", ["CO₂", "sel", "fer"], 0, "Elles sont des échantillons d'atmosphère ancienne."],
        ["m", "Les cycles glaciaires du Quaternaire ont une période d'environ :", ["100 000 ans", "100 ans", "10 millions d'années", "1 000 ans"], 0, "Liés aux paramètres orbitaux (Milankovitch)."],
        ["v", "Le taux de CO₂ atmosphérique a dépassé 400 ppm, contre environ 280 ppm avant l'ère industrielle.", true, "Hausse due principalement aux énergies fossiles."],
        ["p", "Associe chaque indice à ce qu'il révèle.", [["Pollens", "Végétation passée"], ["Bulles d'air", "CO₂ passé"], ["Moraines", "Anciens glaciers"], ["δ¹⁸O", "Température"]], "Les archives du climat."],
        ["m", "Réduire les émissions de gaz à effet de serre relève de :", ["L'atténuation", "L'adaptation", "La sélection", "La dérive"], 0, "L'**adaptation** consiste à s'ajuster aux effets (digues, cultures…)."],
        ["t", "Le ___ est l'organisme international qui évalue les connaissances sur le climat.", ["GIEC", "FMI", "CERN"], 0, "Groupe d'experts intergouvernemental sur l'évolution du climat."]
      ]
    },
    {
      t: "Système nerveux, réflexes et motricité", d: "Corps humain et santé",
      f: [
        "# Le réflexe myotatique",
        "- L'**étirement** d'un muscle provoque sa **contraction** réflexe (réflexe rotulien).",
        "- Arc réflexe : **fuseau neuromusculaire** (récepteur) → **neurone sensoriel** → **moelle épinière** (centre) → **motoneurone** → muscle (effecteur). Il est **monosynaptique**.",
        "- Le muscle antagoniste est inhibé en même temps (via un interneurone).",
        "# Le message nerveux",
        "- Le long de l'axone : **potentiels d'action** d'amplitude constante ; l'information est **codée en fréquence**.",
        "- À la **synapse** : codage en **concentration de neurotransmetteur** (ex. : **acétylcholine** à la jonction neuromusculaire).",
        "- Le motoneurone **intègre** les messages excitateurs et inhibiteurs (sommation) et émet ou non des potentiels d'action.",
        "# La motricité volontaire",
        "- Elle est commandée par le **cortex moteur** (aire motrice primaire). Chaque région commande une partie du corps (**somatotopie**).",
        "- Les voies sont **croisées** : l'hémisphère gauche commande la partie droite du corps.",
        "- **Plasticité cérébrale** : les connexions se remodèlent avec l'apprentissage et après une lésion.",
        "! Certaines substances (curare, toxines) agissent sur la synapse et perturbent la transmission."
      ],
      q: [
        ["m", "Le récepteur du réflexe myotatique est :", ["Le fuseau neuromusculaire", "Le cortex moteur", "La rétine", "Le cervelet"], 0, "Il détecte l'étirement du muscle."],
        ["t", "Le long de l'axone, le message nerveux est codé en ___ de potentiels d'action.", ["fréquence", "amplitude", "couleur"], 0, "L'amplitude des PA est constante."],
        ["m", "Le centre nerveux du réflexe rotulien est :", ["La moelle épinière", "Le cerveau", "Le genou", "Le cœur"], 0, "C'est un réflexe **médullaire**."],
        ["v", "L'hémisphère gauche commande la motricité du côté gauche du corps.", false, "Les voies sont **croisées** : il commande le côté **droit**."],
        ["m", "À la jonction neuromusculaire, le neurotransmetteur est :", ["L'acétylcholine", "L'adrénaline", "Le cortisol", "L'insuline"], 0, "Il déclenche la contraction de la fibre musculaire."],
        ["p", "Associe chaque élément de l'arc réflexe à son rôle.", [["Fuseau neuromusculaire", "Récepteur"], ["Neurone sensoriel", "Conduit vers la moelle"], ["Motoneurone", "Commande le muscle"], ["Muscle", "Effecteur"]], "Les éléments de l'arc réflexe."],
        ["v", "La plasticité cérébrale permet au cerveau de se remodeler par l'apprentissage.", true, "Ex. : musiciens, rééducation après un AVC."],
        ["t", "Le réflexe myotatique est ___synaptique.", ["mono", "poly", "a"], 0, "Une seule synapse entre neurone sensoriel et motoneurone."]
      ]
    },
    {
      t: "Contraction musculaire et énergie", d: "Corps humain et santé",
      f: [
        "- Le muscle est formé de **fibres musculaires** (cellules) contenant des **myofibrilles**, découpées en **sarcomères**.",
        "- La contraction résulte du **glissement** des filaments d'**actine** le long des filaments de **myosine** : les sarcomères raccourcissent.",
        "- Le message nerveux déclenche la libération d'ions **calcium (Ca²⁺)** par le réticulum sarcoplasmique, ce qui permet la liaison actine-myosine.",
        "- L'énergie est fournie par l'hydrolyse de l'**ATP** (ATP → ADP + phosphate).",
        "# Régénérer l'ATP",
        "- **Respiration cellulaire** (dans la **mitochondrie**, avec O₂) : glucose + O₂ → CO₂ + H₂O ; rendement élevé (environ 36 ATP par glucose). Efforts longs.",
        "- **Fermentation lactique** (dans le cytoplasme, sans O₂) : glucose → lactate ; rendement faible (2 ATP). Efforts intenses et brefs.",
        "- **Phosphocréatine** : réserve qui régénère très vite l'ATP pendant les premières secondes.",
        "- Le glucose provient du **glycogène** musculaire ou du sang (régulé par l'insuline et le glucagon)."
      ],
      q: [
        ["m", "La contraction musculaire repose sur le glissement de :", ["L'actine sur la myosine", "L'ADN sur l'ARN", "Les os entre eux", "Le sang dans les vaisseaux"], 0, "Les sarcomères raccourcissent."],
        ["t", "Les ions ___ libérés par le réticulum sarcoplasmique déclenchent la contraction.", ["calcium", "sodium", "fer"], 0, "Le Ca²⁺ permet la liaison actine-myosine."],
        ["m", "Où se déroule la respiration cellulaire ?", ["Dans la mitochondrie", "Dans le noyau", "Dans le chloroplaste", "Dans le sang"], 0, "Avec consommation de dioxygène."],
        ["m", "Quel processus fournit le plus d'ATP par glucose ?", ["La respiration", "La fermentation lactique", "Les deux autant", "Aucun"], 0, "Environ 36 ATP contre 2 pour la fermentation."],
        ["v", "La fermentation lactique nécessite du dioxygène.", false, "Elle fonctionne **sans O₂** et produit du lactate."],
        ["p", "Associe l'effort au métabolisme dominant.", [["Sprint de 10 s", "Phosphocréatine"], ["400 m", "Fermentation lactique"], ["Marathon", "Respiration"]], "Les filières énergétiques."],
        ["t", "La molécule énergétique directement utilisée par le muscle est l'___.", ["ATP", "ADN", "eau"], 0, "Son hydrolyse libère l'énergie de la contraction."]
      ]
    },
    {
      t: "Comportements et stress", d: "Corps humain et santé",
      f: [
        "- Le **stress aigu** est une réponse adaptative de l'organisme face à une situation perçue comme menaçante.",
        "- **Phase rapide** : le système nerveux **sympathique** stimule la **médullosurrénale**, qui libère l'**adrénaline** : accélération cardiaque et respiratoire, hausse de la glycémie.",
        "- **Phase plus lente** : l'**axe hypothalamo-hypophyso-corticosurrénalien** : l'hypothalamus libère la **CRH**, l'hypophyse l'**ACTH**, la corticosurrénale le **cortisol** (libération de glucose).",
        "- Le cortisol exerce un **rétrocontrôle négatif** sur l'hypothalamus et l'hypophyse : la réponse s'arrête.",
        "- **Stress chronique** : le rétrocontrôle est perturbé, le cortisol reste élevé. Effets délétères : troubles du sommeil, de la mémoire (l'**hippocampe** est sensible au cortisol), baisse de l'immunité, anxiété.",
        "- Prise en charge : pratiques comme l'activité physique, le sommeil, la relaxation ; médicaments (ex. : les **benzodiazépines**, qui renforcent l'action du neurotransmetteur inhibiteur **GABA**), à utiliser sous contrôle médical.",
        "! Le stress aigu est utile (fuir, réagir) ; c'est sa **chronicité** qui devient pathologique."
      ],
      q: [
        ["m", "L'hormone libérée rapidement lors d'un stress aigu est :", ["L'adrénaline", "L'insuline", "La mélatonine", "La testostérone"], 0, "Sécrétée par la médullosurrénale sous l'action du système sympathique."],
        ["p", "Associe l'organe à l'hormone sécrétée.", [["Hypothalamus", "CRH"], ["Hypophyse", "ACTH"], ["Corticosurrénale", "Cortisol"], ["Médullosurrénale", "Adrénaline"]], "Les acteurs de la réponse au stress."],
        ["t", "Le cortisol exerce un rétrocontrôle ___ sur l'hypothalamus.", ["négatif", "positif", "nul"], 0, "Il freine sa propre production."],
        ["v", "Le stress aigu est toujours néfaste.", false, "Il est **adaptatif** ; c'est le stress **chronique** qui est délétère."],
        ["m", "Quelle structure cérébrale liée à la mémoire est sensible au cortisol ?", ["L'hippocampe", "Le cervelet", "Le bulbe olfactif", "La moelle épinière"], 0, "Un stress prolongé peut l'altérer."],
        ["m", "Les benzodiazépines renforcent l'action :", ["Du GABA", "De l'adrénaline", "Du cortisol", "De l'acétylcholine"], 0, "Le GABA est un neurotransmetteur **inhibiteur**."],
        ["v", "Le cortisol fait augmenter la glycémie.", true, "Il mobilise les réserves pour fournir de l'énergie."]
      ]
    }
  ]
});
