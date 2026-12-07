/* Enseignement scientifique — tronc commun, terminale générale (évaluation ponctuelle) */
(window.COURSES = window.COURSES || []).push({
  id: "es", name: "Enseignement scientifique", short: "Ens. scientifique", icon: "🔬", color: "#0E9F8E", cat: "tronc",
  units: [
    {
      t: "L'atmosphère terrestre et la vie", d: "Science, climat et société",
      f: [
        "- Composition actuelle de l'air sec : **diazote ≈ 78 %**, **dioxygène ≈ 21 %**, argon ≈ 0,9 %, **CO₂ ≈ 0,04 %**.",
        "- L'atmosphère primitive était riche en CO₂ et pauvre en O₂. Le **dioxygène** a été produit par la **photosynthèse** des **cyanobactéries** (dès environ 3 milliards d'années) ; témoins : stromatolithes, fers rubanés.",
        "- La couche d'**ozone** (O₃) stratosphérique absorbe une grande partie du rayonnement **ultraviolet** et a permis la vie hors de l'eau.",
        "- Le carbone est stocké dans des **réservoirs** (atmosphère, océans, biomasse, roches, combustibles fossiles) et circule entre eux (**cycle du carbone**).",
        "- Les **combustibles fossiles** (charbon, pétrole, gaz) proviennent de matière organique accumulée sur des millions d'années : leur combustion libère rapidement ce carbone.",
        "! La photosynthèse consomme du CO₂ et produit de l'O₂ ; la respiration et les combustions font l'inverse."
      ],
      q: [
        ["m", "Le gaz le plus abondant dans l'air est :", ["Le diazote", "Le dioxygène", "Le CO₂", "L'argon"], 0, "Environ **78 %**."],
        ["t", "Le dioxygène atmosphérique a d'abord été produit par les ___.", ["cyanobactéries", "volcans", "dinosaures"], 0, "Par photosynthèse, dès environ 3 milliards d'années."],
        ["v", "La couche d'ozone absorbe une grande partie des ultraviolets.", true, "Elle protège les êtres vivants des UV."],
        ["m", "La part du CO₂ dans l'air est d'environ :", ["0,04 %", "4 %", "21 %", "0,9 %"], 0, "Faible, mais essentielle pour l'effet de serre."],
        ["p", "Associe le processus à son effet.", [["Photosynthèse", "Consomme du CO₂"], ["Respiration", "Rejette du CO₂"], ["Combustion fossile", "Libère du carbone ancien"]], "Les flux du cycle du carbone."],
        ["v", "L'atmosphère primitive de la Terre était riche en dioxygène.", false, "Elle était pauvre en O₂ et riche en CO₂."]
      ]
    },
    {
      t: "Le système climatique et l'effet de serre", d: "Science, climat et société",
      f: [
        "- La Terre reçoit l'énergie du **Soleil** (environ 1 360 W/m² au sommet de l'atmosphère, soit en moyenne environ 340 W/m² sur l'ensemble du globe).",
        "- L'**albédo** est la fraction du rayonnement solaire **réfléchie** (environ 0,3 pour la Terre). La neige et la glace ont un albédo élevé.",
        "- Les **gaz à effet de serre** (vapeur d'eau, CO₂, méthane…) absorbent le rayonnement **infrarouge** émis par la Terre et en réémettent une partie vers le sol : c'est l'**effet de serre**. Sans lui, la température moyenne serait d'environ −18 °C au lieu d'environ +15 °C.",
        "= Loi de Wien : λmax × T = 2,9 × 10⁻³ m·K\nSoleil (≈ 5 800 K) → visible ; Terre (≈ 288 K) → infrarouge",
        "- **Rétroactions** : la fonte des glaces diminue l'albédo, donc la Terre absorbe plus d'énergie et se réchauffe davantage (**rétroaction positive**).",
        "- L'océan stocke beaucoup de chaleur et de CO₂ (ce qui l'**acidifie**). Le niveau de la mer monte (dilatation de l'eau, fonte des glaciers).",
        "! Climat ≠ météo : le climat est une moyenne sur au moins 30 ans."
      ],
      q: [
        ["m", "L'albédo est la fraction du rayonnement solaire :", ["Réfléchie", "Absorbée", "Transformée en chaleur", "Émise par la Terre"], 0, "Environ 0,3 pour la Terre."],
        ["t", "Les gaz à effet de serre absorbent le rayonnement ___ émis par la Terre.", ["infrarouge", "ultraviolet", "visible"], 0, "La Terre émet surtout dans l'infrarouge (loi de Wien)."],
        ["v", "Sans effet de serre, la température moyenne de la Terre serait d'environ −18 °C.", true, "Au lieu d'environ +15 °C."],
        ["m", "La fonte des glaces provoque :", ["Une rétroaction positive (plus de réchauffement)", "Un refroidissement", "Une hausse de l'albédo", "Aucun effet"], 0, "Moins de surfaces claires → moins de réflexion."],
        ["m", "Le climat est défini comme une moyenne sur au moins :", ["30 ans", "1 an", "1 mois", "1 000 ans"], 0, "La météo est l'état de l'atmosphère à un instant."],
        ["p", "Associe chaque objet à son albédo.", [["Neige fraîche", "Élevé"], ["Océan", "Faible"], ["Terre en moyenne", "Environ 0,3"]], "Plus c'est clair, plus l'albédo est élevé."],
        ["v", "L'absorption de CO₂ par l'océan le rend plus basique.", false, "Elle l'**acidifie**."]
      ]
    },
    {
      t: "Le futur des énergies", d: "Énergie",
      f: [
        "- L'électricité est produite surtout par des **alternateurs** fondés sur l'**induction électromagnétique** (Faraday, 1831) : un aimant en rotation fait apparaître une tension dans une bobine.",
        "- Sources : centrales thermiques (charbon, gaz), **nucléaires**, hydrauliques, éoliennes (toutes à alternateur), et **photovoltaïques** (cellules semi-conductrices, sans alternateur).",
        "= Rendement : η = énergie utile / énergie reçue  (toujours < 1)",
        "- **Effet Joule** : un conducteur parcouru par un courant chauffe : pertes P = R × I². Pour les limiter, on transporte l'électricité en **très haute tension** (intensité plus faible).",
        "- Le réseau est modélisé par un **graphe** (sources, nœuds, cibles) pour optimiser la distribution.",
        "- **Stockage** : barrages (STEP), batteries, hydrogène. Les énergies **intermittentes** (solaire, éolien) en ont besoin.",
        "- Choix énergétiques : émissions de CO₂, coûts, risques, disponibilité des ressources, **mix énergétique**.",
        "! Énergie **renouvelable** ≠ énergie **décarbonée** : le nucléaire est décarboné mais pas renouvelable."
      ],
      q: [
        ["m", "Un alternateur fonctionne grâce à :", ["L'induction électromagnétique", "La photosynthèse", "La fission", "La combustion"], 0, "Découverte de Faraday (1831)."],
        ["t", "Les pertes par effet ___ sont proportionnelles à R × I².", ["Joule", "Doppler", "de serre"], 0, "D'où le transport en très haute tension."],
        ["v", "Une cellule photovoltaïque utilise un alternateur.", false, "Elle convertit directement la lumière en électricité grâce à un **semi-conducteur**."],
        ["m", "Pourquoi transporte-t-on l'électricité en très haute tension ?", ["Pour réduire l'intensité et donc les pertes", "Pour aller plus vite", "Pour augmenter les pertes", "Par tradition"], 0, "À puissance égale, P = U × I : U élevé → I faible."],
        ["m", "Une centrale reçoit 100 MJ et fournit 35 MJ d'électricité. Son rendement est :", ["35 %", "65 %", "135 %", "3,5 %"], 0, "η = 35/100."],
        ["v", "Le nucléaire est une énergie décarbonée mais non renouvelable.", true, "L'uranium est une ressource limitée."],
        ["p", "Associe la source à sa catégorie.", [["Éolien", "Renouvelable intermittent"], ["Charbon", "Fossile"], ["Nucléaire", "Décarboné non renouvelable"], ["Hydraulique", "Renouvelable pilotable"]], "Classer les sources d'énergie."]
      ]
    },
    {
      t: "Biodiversité et évolution", d: "Une histoire du vivant",
      f: [
        "- La **biodiversité** se mesure à plusieurs échelles : écosystèmes, espèces, gènes.",
        "= Capture-marquage-recapture : N ≈ (n₁ × n₂) / m\n(n₁ : individus marqués, n₂ : 2e capture, m : marqués recapturés)",
        "- Le modèle de **Hardy-Weinberg** décrit des fréquences alléliques stables en l'absence de forces évolutives ; les écarts révèlent la **sélection**, la **dérive**, les **mutations**, les **migrations**.",
        "- La **fragmentation** des milieux réduit les populations et favorise la dérive ; les **corridors écologiques** reconnectent les populations.",
        "- L'évolution permet de comprendre l'**antibiorésistance** : l'usage d'antibiotiques **sélectionne** les bactéries résistantes.",
        "- **Évolution humaine** : _Homo sapiens_ est apparu en Afrique il y a environ 300 000 ans ; l'humain et le **chimpanzé** partagent un ancêtre commun vieux d'environ 7 millions d'années. L'humain ne « descend » pas du chimpanzé.",
        "! Les caractères qui nous semblent imparfaits (ex. : appendice, mal de dos) s'expliquent par l'histoire évolutive."
      ],
      q: [
        ["m", "On marque 50 poissons, on en recapture 40 dont 10 marqués. Estimation de la population :", ["200", "100", "500", "90"], 0, "N ≈ 50 × 40 / 10 = **200**."],
        ["v", "L'humain descend du chimpanzé.", false, "Ils partagent un **ancêtre commun** (environ 7 millions d'années)."],
        ["t", "L'usage massif d'antibiotiques ___ les bactéries résistantes.", ["sélectionne", "détruit toutes", "crée volontairement"], 0, "C'est la sélection naturelle en action."],
        ["m", "Homo sapiens est apparu :", ["En Afrique, il y a environ 300 000 ans", "En Europe, il y a 10 000 ans", "En Asie, il y a 3 millions d'années", "En Amérique"], 0, "Fossiles de Jebel Irhoud (Maroc)."],
        ["p", "Associe l'échelle de biodiversité à un exemple.", [["Écosystèmes", "Forêt, récif, prairie"], ["Espèces", "Nombre d'espèces d'un milieu"], ["Gènes", "Allèles au sein d'une espèce"]], "Les trois niveaux de la biodiversité."],
        ["v", "Les corridors écologiques limitent les effets de la fragmentation des milieux.", true, "Ils permettent les échanges entre populations."]
      ]
    },
    {
      t: "Modèles démographiques et intelligence artificielle", d: "Une histoire du vivant · numérique",
      f: [
        "# Démographie",
        "- **Malthus** (1798) : la population croît de façon **géométrique** (exponentielle) alors que les ressources croissent de façon **arithmétique** (linéaire) : il prévoit des famines.",
        "= Modèle linéaire : uₙ₊₁ = uₙ + r (suite arithmétique)\nModèle exponentiel : uₙ₊₁ = q × uₙ (suite géométrique)",
        "- **Modèle logistique** (Verhulst) : la croissance ralentit à l'approche d'une **capacité limite** du milieu.",
        "- La population mondiale dépasse **8 milliards** d'habitants (2022).",
        "# Intelligence artificielle",
        "- L'**apprentissage automatique** (machine learning) : un programme apprend à partir de **données** au lieu de suivre des règles écrites à la main.",
        "- **Apprentissage supervisé** : on fournit des exemples **étiquetés** (ex. : images « chat » / « chien ») ; le modèle apprend à prédire l'étiquette de nouveaux exemples.",
        "- Les **réseaux de neurones** artificiels s'inspirent (de loin) du cerveau.",
        "! Une IA reproduit les **biais** de ses données d'entraînement : la qualité des données est essentielle."
      ],
      q: [
        ["m", "Selon Malthus, les ressources croissent de façon :", ["Arithmétique (linéaire)", "Géométrique", "Logistique", "Nulle"], 0, "Alors que la population croît géométriquement."],
        ["t", "Une suite géométrique modélise une croissance ___.", ["exponentielle", "linéaire", "nulle"], 0, "uₙ₊₁ = q × uₙ."],
        ["v", "Le modèle logistique prévoit une croissance infinie.", false, "La croissance plafonne à une **capacité limite**."],
        ["m", "L'apprentissage supervisé utilise :", ["Des données étiquetées", "Aucune donnée", "Uniquement des règles écrites à la main", "Des données aléatoires"], 0, "On montre des exemples avec la bonne réponse."],
        ["v", "Une IA peut reproduire les biais présents dans ses données d'entraînement.", true, "D'où l'importance de données représentatives."],
        ["m", "Une population passe de 100 à 110 puis 121. C'est un modèle :", ["Exponentiel (×1,1)", "Linéaire (+10)", "Logistique", "Constant"], 0, "Multiplication par 1,1 à chaque étape."],
        ["p", "Associe le modèle à sa formule.", [["Linéaire", "uₙ₊₁ = uₙ + r"], ["Exponentiel", "uₙ₊₁ = q × uₙ"], ["Logistique", "Croissance freinée par une limite"]], "Modèles démographiques."]
      ]
    }
  ]
});
