/* SES — spécialité, terminale générale */
(window.COURSES = window.COURSES || []).push({
  id: "ses", name: "Sciences économiques et sociales", short: "SES", icon: "📊", color: "#FF9F1C", cat: "spe",
  units: [
    {
      t: "Sources et défis de la croissance", d: "Science économique",
      f: [
        "- La **croissance économique** est l'augmentation durable de la production, mesurée par le **PIB** en volume.",
        "- Facteurs : hausse de la quantité de **travail** et de **capital**, et hausse de leur efficacité : la **productivité globale des facteurs (PGF)**, part de la croissance non expliquée par les quantités de facteurs (le « résidu » de Solow), qui reflète surtout le **progrès technique**.",
        "- **Croissance endogène** (Romer…) : le progrès technique résulte d'investissements (R&D, **capital humain**, infrastructures) qui génèrent des **externalités positives**.",
        "- **Institutions** (North) : les **droits de propriété** et l'État de droit incitent à investir et innover.",
        "- **Schumpeter** : l'innovation entraîne une **destruction créatrice** : de nouvelles activités remplacent les anciennes.",
        "- Le progrès technique peut accroître les **inégalités** de revenus (rentes d'innovation, polarisation des emplois).",
        "# Les limites écologiques",
        "- La croissance épuise des ressources et produit des pollutions.",
        "- **Soutenabilité faible** : les capitaux (naturel, physique, humain, institutionnel) sont **substituables** ; le progrès technique compensera.",
        "- **Soutenabilité forte** : le **capital naturel** n'est pas substituable ; il faut le préserver.",
        "! L'innovation peut aider à reculer les limites écologiques (technologies vertes), mais son efficacité est débattue."
      ],
      q: [
        ["m", "La PGF mesure :", ["La part de la croissance non expliquée par la hausse des facteurs", "Le nombre d'heures travaillées", "Le stock de capital", "Le PIB par habitant"], 0, "C'est le **résidu** de Solow, attribué au progrès technique."],
        ["t", "Selon Schumpeter, l'innovation provoque une destruction ___.", ["créatrice", "définitive", "massive"], 0, "De nouveaux produits et secteurs remplacent les anciens."],
        ["v", "Dans la théorie de la croissance endogène, le progrès technique tombe du ciel.", false, "Il est **endogène** : il résulte d'investissements (R&D, capital humain…)."],
        ["m", "La soutenabilité forte considère que le capital naturel est :", ["Non substituable", "Totalement remplaçable", "Inutile", "Illimité"], 0, "Il faut le **préserver**, faute de substitut."],
        ["p", "Associe chaque notion à sa définition.", [["Capital humain", "Compétences et savoirs"], ["Droits de propriété", "Institution qui incite à investir"], ["Externalité positive", "Effet bénéfique non payé sur autrui"], ["PIB", "Mesure de la production"]], "Vocabulaire de la croissance."],
        ["v", "Le progrès technique peut accroître les inégalités de revenus.", true, "Rentes d'innovation, demande accrue de travailleurs qualifiés, polarisation des emplois."],
        ["m", "Pour North, les institutions favorisent la croissance surtout en :", ["Garantissant les droits de propriété", "Augmentant les impôts", "Interdisant le commerce", "Fixant tous les prix"], 0, "Des règles stables incitent à investir et innover."]
      ]
    },
    {
      t: "Commerce international et mondialisation de la production", d: "Science économique",
      f: [
        "- **Ricardo** (1817) : chaque pays a intérêt à se spécialiser dans la production où il a un **avantage comparatif** (là où il est relativement le plus efficace), même s'il n'a aucun avantage absolu.",
        "- **Dotations factorielles** (modèle HOS) : un pays se spécialise dans les biens qui utilisent intensivement le facteur dont il est **abondamment doté** (travail, capital, terres…).",
        "- Le **commerce intra-branche** (échange de produits similaires, ex. : voitures entre la France et l'Allemagne) s'explique par la **différenciation des produits**, la demande de **variété** et les **économies d'échelle**.",
        "- Les **firmes multinationales (FMN)** organisent des **chaînes de valeur mondiales** : chaque étape de production est localisée là où elle est la moins coûteuse ou la plus efficace.",
        "- Effets du commerce : baisse des prix, gains de productivité, diversité des produits ; mais **inégalités** au sein des pays (perdants dans les secteurs concurrencés).",
        "- **Protectionnisme** : droits de douane, quotas, normes, subventions. Il protège des secteurs mais renchérit les prix et expose à des représailles.",
        "! Avantage **comparatif** ≠ avantage **absolu** : c'est le comparatif qui fonde l'intérêt de l'échange."
      ],
      q: [
        ["m", "La théorie des avantages comparatifs est due à :", ["Ricardo", "Keynes", "Marx", "Durkheim"], 0, "David **Ricardo**, 1817 (exemple du vin et du drap)."],
        ["v", "Un pays sans aucun avantage absolu n'a aucun intérêt à échanger.", false, "Selon Ricardo, il a intérêt à se spécialiser dans son **avantage comparatif**."],
        ["t", "Le commerce de produits similaires entre pays comparables est le commerce intra-___.", ["branche", "firme", "national"], 0, "Il s'explique par la différenciation et la demande de variété."],
        ["m", "Selon le modèle HOS, un pays abondant en main-d'œuvre se spécialise dans :", ["Les biens intensifs en travail", "Les biens intensifs en capital", "Rien", "Les services financiers"], 0, "Spécialisation selon les **dotations factorielles**."],
        ["p", "Associe chaque outil protectionniste à sa définition.", [["Droit de douane", "Taxe sur les importations"], ["Quota", "Limite de quantité importée"], ["Norme", "Exigence technique ou sanitaire"]], "Instruments du protectionnisme."],
        ["v", "Les FMN fragmentent la production en chaînes de valeur mondiales.", true, "Chaque étape est localisée selon les avantages des territoires."],
        ["m", "Un effet possible du libre-échange sur un pays est :", ["La baisse des prix pour les consommateurs", "La disparition de toute inégalité", "L'arrêt des innovations", "La hausse de tous les salaires"], 0, "Gains pour les consommateurs, mais perdants dans les secteurs concurrencés."]
      ]
    },
    {
      t: "Le chômage", d: "Science économique",
      f: [
        "- **Chômeur au sens du BIT** : personne en âge de travailler, **sans emploi** (n'a pas travaillé, même une heure, pendant la semaine de référence), **disponible** dans les 15 jours et qui **recherche activement** un emploi (ou en a trouvé un qui commence plus tard).",
        "= Taux de chômage = chômeurs / population active × 100\nPopulation active = actifs occupés + chômeurs",
        "- **Taux d'emploi** : part des personnes d'une tranche d'âge qui ont un emploi.",
        "- Le **sous-emploi** (temps partiel subi) et le **halo du chômage** complètent le diagnostic.",
        "# Les types de chômage",
        "- **Keynésien** : insuffisance de la **demande effective** anticipée par les entreprises.",
        "- **Classique** : **coût du travail** trop élevé par rapport à la productivité.",
        "- **Frictionnel** : temps nécessaire pour trouver un emploi.",
        "- **Structurel** : inadéquations (qualifications, géographiques), **asymétries d'information**, **salaire d'efficience** (salaire supérieur à l'équilibre pour motiver), institutions du marché du travail.",
        "# Les politiques",
        "- Soutien à la demande (relance budgétaire/monétaire), **baisse du coût du travail** (allègements de cotisations sur les bas salaires), **formation**, politiques de **flexibilisation** (contrats, temps de travail)."
      ],
      q: [
        ["m", "Pour être chômeur au sens du BIT, il faut notamment :", ["Ne pas avoir travaillé une heure dans la semaine de référence", "Être inscrit à France Travail", "Avoir plus de 25 ans", "Toucher une allocation"], 0, "L'inscription n'est **pas** un critère du BIT."],
        ["t", "Taux de chômage = chômeurs / population ___.", ["active", "totale", "occupée"], 0, "Population active = actifs occupés + chômeurs."],
        ["p", "Associe le type de chômage à sa cause.", [["Keynésien", "Demande insuffisante"], ["Classique", "Coût du travail trop élevé"], ["Frictionnel", "Temps de recherche d'emploi"], ["Structurel", "Inadéquation des qualifications"]], "Quatre explications du chômage."],
        ["m", "Une politique de relance budgétaire vise surtout le chômage :", ["Keynésien", "Classique", "Frictionnel", "Saisonnier"], 0, "Elle soutient la **demande effective**."],
        ["v", "Le salaire d'efficience est un salaire fixé au-dessus de l'équilibre pour motiver les salariés.", true, "Il peut contribuer au chômage structurel."],
        ["m", "Les allègements de cotisations sur les bas salaires visent :", ["À baisser le coût du travail", "À augmenter la demande d'exportations", "À réduire l'inflation", "À former les chômeurs"], 0, "Ils répondent au chômage **classique**."],
        ["v", "Le taux de chômage et le taux d'emploi sont deux indicateurs identiques.", false, "Le taux d'emploi rapporte les actifs occupés à toute une tranche d'âge (actifs et inactifs)."]
      ]
    },
    {
      t: "Crises financières et régulation", d: "Science économique",
      f: [
        "- Grandes crises : **1929** (krach boursier d'octobre 1929 puis Grande Dépression) et **2008** (crise des **subprimes**, faillite de Lehman Brothers en septembre 2008).",
        "- **Bulle spéculative** : le prix d'un actif s'écarte fortement de sa **valeur fondamentale**, porté par des **comportements mimétiques** et des anticipations auto-réalisatrices, jusqu'au **krach**.",
        "- **Panique bancaire** : les déposants retirent massivement leurs fonds par peur de la faillite, ce qui peut provoquer la faillite.",
        "- **Faillites en chaîne** : interdépendance des banques (**risque systémique**).",
        "- Transmission à l'économie réelle : **effet de richesse négatif** (baisse de la consommation), **contraction du crédit** (credit crunch), baisse de l'investissement.",
        "# Réguler le système financier",
        "- **Supervision bancaire** (en zone euro : union bancaire, supervision par la BCE).",
        "- **Ratios de solvabilité** (accords de **Bâle**) : les banques doivent détenir suffisamment de **fonds propres** par rapport à leurs actifs risqués.",
        "- Le **prêteur en dernier ressort** (banque centrale) fournit des liquidités pour éviter l'effondrement.",
        "! L'**aléa moral** : sûr d'être secouru, un acteur peut prendre trop de risques."
      ],
      q: [
        ["m", "La crise de 2008 est partie :", ["Des crédits subprimes aux États-Unis", "Du krach de Wall Street en 1929", "De la crise pétrolière", "De l'euro"], 0, "Prêts immobiliers risqués titrisés, puis faillite de **Lehman Brothers**."],
        ["t", "Une bulle spéculative éloigne le prix d'un actif de sa valeur ___.", ["fondamentale", "nominale", "faciale"], 0, "Le prix ne reflète plus les revenus futurs attendus de l'actif."],
        ["v", "La panique bancaire peut provoquer la faillite d'une banque pourtant solvable.", true, "Les retraits massifs l'empêchent de faire face à ses engagements."],
        ["m", "L'effet de richesse négatif conduit les ménages à :", ["Réduire leur consommation", "Consommer davantage", "Acheter plus d'actions", "Emprunter plus"], 0, "Leur patrimoine a baissé."],
        ["m", "Les accords de Bâle imposent aux banques :", ["Des ratios de fonds propres", "Un taux de chômage", "Un prix unique", "Un déficit de 3 %"], 0, "Pour renforcer leur **solvabilité**."],
        ["p", "Associe chaque notion à sa définition.", [["Aléa moral", "Prise de risque car on sera secouru"], ["Risque systémique", "Faillites en chaîne"], ["Prêteur en dernier ressort", "Banque centrale qui fournit des liquidités"]], "Vocabulaire des crises financières."],
        ["v", "Le krach de 1929 a eu lieu en octobre.", true, "Le « jeudi noir » du 24 octobre 1929 à Wall Street."]
      ]
    },
    {
      t: "Politiques économiques dans le cadre européen", d: "Science économique",
      f: [
        "- Le **marché unique** (1993) garantit la libre circulation des marchandises, services, capitaux et personnes.",
        "- **Politique de la concurrence** (Commission européenne) : lutte contre les **ententes**, les **abus de position dominante**, contrôle des **concentrations** et des **aides d'État**. Objectif : bien-être du consommateur, innovation.",
        "- **Politique monétaire** : menée par la **BCE**, indépendante, pour la zone euro ; objectif principal : la **stabilité des prix** (inflation proche de 2 % à moyen terme). Outil : les **taux directeurs**.",
        "- **Politique budgétaire** : reste **nationale**, mais encadrée par le **Pacte de stabilité et de croissance** (déficit public < **3 %** du PIB, dette < **60 %** du PIB).",
        "- Difficultés : une politique monétaire unique pour des pays différents face à des **chocs asymétriques** ; besoin de **coordination** des politiques budgétaires.",
        "! Policy mix : combinaison de la politique monétaire et de la politique budgétaire."
      ],
      q: [
        ["m", "L'objectif principal de la BCE est :", ["La stabilité des prix", "Le plein emploi", "La croissance du commerce", "L'équilibre budgétaire"], 0, "Inflation proche de **2 %** à moyen terme."],
        ["t", "Le Pacte de stabilité limite le déficit public à ___ % du PIB.", ["3", "60", "10"], 0, "Et la dette publique à 60 % du PIB."],
        ["v", "La politique budgétaire est décidée par la BCE pour toute la zone euro.", false, "Elle reste **nationale** ; seule la politique monétaire est commune."],
        ["m", "Un choc asymétrique est un choc qui :", ["Touche différemment les pays", "Touche tous les pays de la même façon", "Concerne uniquement les prix", "N'existe pas en zone euro"], 0, "Difficile à gérer avec une politique monétaire unique."],
        ["p", "Associe chaque pratique à la politique de la concurrence.", [["Entente", "Accord entre entreprises pour fixer les prix"], ["Abus de position dominante", "Entreprise qui exploite sa domination"], ["Aide d'État", "Soutien public faussant la concurrence"]], "Ce que contrôle la Commission européenne."],
        ["m", "L'outil principal de la politique monétaire est :", ["Les taux directeurs", "Les impôts", "Les dépenses publiques", "Les droits de douane"], 0, "Ils influencent le coût du crédit."],
        ["v", "Le policy mix désigne la combinaison des politiques monétaire et budgétaire.", true, "Leur coordination est un enjeu en zone euro."]
      ]
    },
    {
      t: "La structure sociale", d: "Sociologie",
      f: [
        "- L'INSEE classe la population par **PCS** (professions et catégories socioprofessionnelles) : agriculteurs exploitants ; artisans, commerçants, chefs d'entreprise ; cadres et professions intellectuelles supérieures ; professions intermédiaires ; employés ; ouvriers.",
        "- Facteurs de structuration : profession, **revenu**, **diplôme**, **genre**, âge, lieu de résidence, composition du ménage.",
        "- **Marx** : les classes se définissent par la place dans les **rapports de production** (bourgeoisie propriétaire / prolétariat). Une classe « pour soi » a une **conscience de classe** ; la société est traversée par la **lutte des classes**.",
        "- **Weber** : une approche **multidimensionnelle** : ordre économique (**classes**), ordre social (**groupes de statut**, prestige), ordre politique (**partis**).",
        "- **Bourdieu** : position sociale selon le volume et la structure des **capitaux** économique, culturel, social.",
        "- **Mendras** : **moyennisation** de la société (une vaste « constellation centrale »).",
        "! Débat actuel : les classes sociales ont-elles disparu (individualisation, moyennisation) ou persistent-elles (inégalités, entre-soi des classes supérieures) ?"
      ],
      q: [
        ["m", "Pour Marx, les classes sociales se définissent par :", ["La place dans les rapports de production", "Le prestige", "Le diplôme", "L'âge"], 0, "Propriétaires des moyens de production / prolétaires."],
        ["p", "Associe l'auteur à son approche.", [["Marx", "Lutte des classes"], ["Weber", "Classes, statut, partis"], ["Bourdieu", "Capitaux économique, culturel, social"], ["Mendras", "Moyennisation"]], "Quatre analyses de la structure sociale."],
        ["t", "Pour Marx, une classe « pour soi » possède une ___ de classe.", ["conscience", "maison", "langue"], 0, "Elle se mobilise pour ses intérêts."],
        ["v", "Weber propose une analyse unidimensionnelle de la stratification sociale.", false, "Elle est **multidimensionnelle** : économique, sociale, politique."],
        ["m", "Les PCS sont établies par :", ["L'INSEE", "La BCE", "L'ONU", "Le Parlement européen"], 0, "Nomenclature française de l'INSEE."],
        ["m", "La moyennisation désigne :", ["L'expansion des classes moyennes", "La hausse de la pauvreté", "La disparition des cadres", "L'exode rural"], 0, "Thèse d'Henri **Mendras**."],
        ["v", "Le genre et l'âge font partie des facteurs de structuration de la société.", true, "En plus de la profession, du revenu et du diplôme."]
      ]
    },
    {
      t: "École, mobilité sociale et destins individuels", d: "Sociologie",
      f: [
        "# L'École",
        "- **Massification** : forte hausse du nombre d'élèves et d'étudiants (objectif de 80 % d'une génération au niveau bac, fixé en 1985).",
        "- **Démocratisation** : réduction des inégalités d'accès aux diplômes selon l'origine sociale. Elle reste **ségrégative** ou incomplète : les filières sont socialement marquées.",
        "- **Bourdieu et Passeron** (_Les Héritiers_, 1964 ; _La Reproduction_, 1970) : l'École valorise un **capital culturel** hérité des milieux favorisés et transforme des inégalités sociales en inégalités scolaires.",
        "- **Boudon** (_L'Inégalité des chances_, 1973) : les familles font des **choix rationnels** d'orientation selon les coûts, risques et bénéfices, qui diffèrent selon la position sociale.",
        "- Autres facteurs : configurations familiales, mobilisation des familles, socialisation selon le genre, effets établissement/quartier.",
        "# La mobilité sociale",
        "- **Mobilité intergénérationnelle** : comparaison de la position des enfants avec celle des parents. Mesure : **tables de mobilité**.",
        "- **Table de destinée** : que deviennent les enfants d'une catégorie ? **Table de recrutement** : d'où viennent les membres d'une catégorie ?",
        "- **Mobilité observée** = mobilité **structurelle** (due à l'évolution des emplois) + **fluidité** sociale (égalité des chances).",
        "- **Paradoxe d'Anderson** : être plus diplômé que son père ne garantit pas une position sociale plus élevée (inflation des diplômes).",
        "- **Déclassement** : position inférieure à celle des parents ou à ce que le diplôme permettait d'espérer."
      ],
      q: [
        ["m", "Qui a écrit _Les Héritiers_ ?", ["Bourdieu et Passeron", "Boudon", "Durkheim", "Weber"], 0, "1964 : rôle du **capital culturel**."],
        ["t", "Pour Boudon, les familles font des choix ___ d'orientation.", ["rationnels", "aléatoires", "religieux"], 0, "Calcul coûts/avantages selon la position sociale."],
        ["v", "La massification scolaire signifie que les inégalités d'accès aux diplômes ont disparu.", false, "Massification ≠ démocratisation : les inégalités persistent, notamment selon les filières."],
        ["p", "Associe chaque table à sa question.", [["Table de destinée", "Que deviennent les fils de… ?"], ["Table de recrutement", "D'où viennent les… ?"]], "Lire les tables de mobilité."],
        ["m", "La mobilité structurelle est due à :", ["L'évolution de la structure des emplois", "Le mérite individuel", "Le hasard", "Le mariage"], 0, "Ex. : moins d'agriculteurs, plus de cadres."],
        ["m", "Le paradoxe d'Anderson montre qu'un diplôme supérieur à celui de son père :", ["Ne garantit pas une position plus élevée", "Garantit toujours l'ascension", "Fait baisser le salaire", "Est inutile"], 0, "Effet de l'**inflation** des diplômes."],
        ["v", "Le capital culturel désigne notamment les savoirs, diplômes et pratiques culturelles.", true, "Bourdieu : il se transmet dans la famille."]
      ]
    },
    {
      t: "Mutations du travail et de l'emploi", d: "Sociologie",
      f: [
        "- **Travail** : activité de production ; **emploi** : travail rémunéré, encadré par un statut.",
        "- **Taylorisme** (OST) : division **verticale** (conception / exécution) et **horizontale** (tâches parcellisées), salaire au rendement.",
        "- **Fordisme** : travail à la **chaîne**, production de masse, salaires élevés favorisant la consommation de masse.",
        "- **Post-taylorisme** : polyvalence, autonomie, travail en équipe, **juste-à-temps** (toyotisme), mais aussi intensification et contrôle renforcé.",
        "- Le **numérique** transforme le travail : plateformes (« ubérisation »), télétravail, brouillage des frontières vie pro/vie privée, polarisation des emplois.",
        "- Montée des **emplois atypiques** (CDD, intérim, temps partiel) et de la **précarité** ; ce sont souvent les jeunes et les moins diplômés qui sont concernés.",
        "- **Durkheim** (_De la division du travail social_, 1893) : le travail est source d'**intégration** sociale (solidarité organique). Le chômage et la précarité **fragilisent** cette intégration."
      ],
      q: [
        ["m", "Le taylorisme sépare :", ["La conception et l'exécution", "Le travail et l'emploi", "Les hommes et les femmes", "Le public et le privé"], 0, "Division **verticale** du travail."],
        ["t", "Le travail à la chaîne est caractéristique du ___.", ["fordisme", "toyotisme", "télétravail"], 0, "Henry Ford, production de masse."],
        ["v", "Le post-taylorisme repose sur la polyvalence et l'autonomie des salariés.", true, "Il assouplit l'organisation, sans supprimer l'intensification."],
        ["p", "Associe chaque modèle à sa caractéristique.", [["Taylorisme", "Tâches parcellisées"], ["Fordisme", "Salaires élevés et consommation de masse"], ["Toyotisme", "Juste-à-temps"]], "Les organisations du travail."],
        ["m", "Pour Durkheim, le travail est source :", ["D'intégration sociale", "D'aliénation uniquement", "De désordre", "D'isolement"], 0, "Par la **solidarité organique** née de la division du travail."],
        ["v", "Les emplois atypiques (CDD, intérim) touchent surtout les cadres âgés.", false, "Ils touchent surtout les **jeunes** et les moins qualifiés."],
        ["m", "L'« ubérisation » renvoie :", ["Au travail via des plateformes numériques", "Au travail à la chaîne", "À la fonction publique", "À l'agriculture"], 0, "Souvent sous statut d'indépendant."]
      ]
    },
    {
      t: "Engagement politique et justice sociale", d: "Regards croisés",
      f: [
        "# L'engagement",
        "- Formes : vote, militantisme (parti, syndicat, association), manifestation, pétition, consommation engagée…",
        "- **Olson** : **paradoxe de l'action collective** : chacun a intérêt à profiter des gains sans en payer le coût (**passager clandestin**). Les **incitations sélectives** (avantages réservés aux membres) l'expliquent.",
        "- **Tilly** : les **répertoires d'action collective** évoluent avec l'époque.",
        "- Les **nouveaux mouvements sociaux** (depuis les années 1970 : féminisme, écologie…) portent des enjeux **post-matérialistes** (identité, qualité de vie).",
        "- Variables de l'engagement : diplôme, âge, génération, catégorie sociale.",
        "# La justice sociale",
        "- Mesurer les inégalités : **rapport interdécile D9/D1**, **courbe de Lorenz**, **coefficient de Gini** (0 = égalité parfaite, 1 = inégalité maximale), part du **top 1 %**.",
        "- Trois formes d'égalité : **des droits**, **des chances**, **des situations**.",
        "- Conceptions : **utilitarisme** (maximiser le bien-être total), **libertarisme** (Nozick : priorité aux libertés et à la propriété), **égalitarisme libéral** (Rawls : inégalités acceptables si elles profitent aux plus défavorisés), **égalitarisme strict**.",
        "- Action des pouvoirs publics : **fiscalité** (impôt progressif), **protection sociale** (logique d'**assurance** contre logique d'**assistance**), **services collectifs**, lutte contre les **discriminations**."
      ],
      q: [
        ["m", "Selon Olson, le passager clandestin :", ["Profite des gains sans payer le coût de l'action", "Organise la mobilisation", "Refuse de voter", "Paie double"], 0, "D'où le **paradoxe de l'action collective**."],
        ["t", "Un coefficient de Gini égal à 0 correspond à une ___ parfaite.", ["égalité", "inégalité", "pauvreté"], 0, "1 = inégalité maximale."],
        ["p", "Associe chaque conception à son principe.", [["Utilitarisme", "Maximiser le bien-être total"], ["Libertarisme", "Primauté de la liberté et de la propriété"], ["Rawls", "Profiter aux plus défavorisés"], ["Égalitarisme strict", "Égalité des situations"]], "Conceptions de la justice sociale."],
        ["v", "Les incitations sélectives sont des avantages réservés aux membres d'un groupe.", true, "Elles permettent de surmonter le paradoxe d'Olson."],
        ["m", "Le rapport interdécile D9/D1 compare :", ["Le seuil des 10 % les plus riches au seuil des 10 % les plus pauvres", "Le PIB de deux pays", "Les hommes et les femmes", "Deux années"], 0, "Indicateur de dispersion des revenus."],
        ["m", "Les nouveaux mouvements sociaux portent surtout des enjeux :", ["Post-matérialistes", "Uniquement salariaux", "Militaires", "Religieux"], 0, "Écologie, féminisme, droits des minorités…"],
        ["v", "La logique d'assistance verse des prestations en contrepartie de cotisations.", false, "C'est la logique d'**assurance**. L'assistance aide sous condition de ressources, sans cotisation préalable."]
      ]
    },
    {
      t: "L'action publique pour l'environnement", d: "Regards croisés",
      f: [
        "- La pollution est une **externalité négative** : un coût imposé à autrui sans compensation par le marché.",
        "- Le climat est un **bien commun** mondial : non excluable mais rival dans son usage. **Hardin** : risque de **tragédie des communs** (surexploitation). **Ostrom** : des communautés peuvent gérer durablement des communs grâce à des règles.",
        "# Les instruments",
        "- **Réglementation** : normes, interdictions (ex. : interdiction de certains pesticides).",
        "- **Taxation** : taxe **pigouvienne** (Pigou), principe **pollueur-payeur** : faire payer le coût social de la pollution.",
        "- **Marché de quotas d'émission** : on fixe un plafond d'émissions, les quotas s'échangent (ex. : marché européen du carbone, créé en 2005).",
        "- **Subventions** à la dépollution ou à l'innovation verte (ex. : aides aux véhicules électriques).",
        "- Négociations internationales : les **COP** ; **Accord de Paris** (COP21, 2015) : contenir le réchauffement **bien en dessous de 2 °C** et poursuivre les efforts pour 1,5 °C.",
        "! Difficulté : le **passager clandestin** à l'échelle des États, et la coopération entre pays aux intérêts différents."
      ],
      q: [
        ["m", "La pollution est un exemple :", ["D'externalité négative", "D'externalité positive", "De bien public pur", "De monopole"], 0, "Un coût imposé à des tiers sans compensation."],
        ["t", "Faire payer la pollution à celui qui la cause est le principe ___-payeur.", ["pollueur", "utilisateur", "contribuable"], 0, "Principe **pollueur-payeur**, mis en œuvre par la taxe."],
        ["p", "Associe chaque instrument à son exemple.", [["Réglementation", "Interdiction d'un pesticide"], ["Taxation", "Taxe carbone"], ["Marché de quotas", "Droits d'émission échangeables"], ["Subvention", "Bonus pour véhicule électrique"]], "Instruments de la politique environnementale."],
        ["v", "L'Accord de Paris vise à contenir le réchauffement bien en dessous de 2 °C.", true, "COP21, 2015, avec un objectif de 1,5 °C si possible."],
        ["m", "Qui a montré que des communautés peuvent gérer durablement des biens communs ?", ["Elinor Ostrom", "Garrett Hardin", "Adam Smith", "Karl Marx"], 0, "Prix Nobel d'économie 2009."],
        ["m", "La taxe pigouvienne vise à :", ["Internaliser l'externalité", "Supprimer le marché", "Subventionner le pollueur", "Fixer un quota"], 0, "Le pollueur intègre le coût social dans ses décisions."],
        ["v", "Un marché de quotas laisse chaque entreprise polluer sans aucune limite globale.", false, "Il fixe un **plafond global** d'émissions ; seuls les quotas s'échangent."]
      ]
    }
  ]
});
