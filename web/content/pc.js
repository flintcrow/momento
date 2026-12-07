/* Physique-chimie — spécialité, terminale générale */
(window.COURSES = window.COURSES || []).push({
  id: "pc", name: "Physique-chimie", short: "PC", icon: "⚗️", color: "#E5484D", cat: "spe",
  units: [
    {
      t: "Acides, bases et pH", d: "Chimie",
      f: [
        "- **Acide** (Brønsted) : espèce capable de **céder** un ion H⁺. **Base** : espèce capable de **capter** un H⁺. Un couple acide/base : AH / A⁻.",
        "= pH = −log[H₃O⁺]     [H₃O⁺] = 10⁻ᵖᴴ  (en mol/L)\nKa = [A⁻][H₃O⁺] / [AH]     pKa = −log Ka\npH = pKa + log([A⁻]/[AH])",
        "- À 25 °C : produit ionique de l'eau **Ke = [H₃O⁺][HO⁻] = 10⁻¹⁴**. Solution neutre : pH = 7.",
        "- **Acide fort** : réaction **totale** avec l'eau (pH = −log c). **Acide faible** : réaction **limitée** (équilibre).",
        "- **Diagramme de prédominance** : si pH < pKa, la forme **acide** AH prédomine ; si pH > pKa, la forme **basique** A⁻ prédomine ; à pH = pKa, [AH] = [A⁻].",
        "- **Solution tampon** : son pH varie peu par ajout modéré d'acide, de base ou par dilution (mélange d'un acide faible et de sa base conjuguée en quantités proches).",
        "! Plus le pKa est petit, plus l'acide est fort (il se dissocie davantage)."
      ],
      q: [
        ["m", "[H₃O⁺] = 10⁻³ mol/L. Quel est le pH ?", ["3", "−3", "11", "0,001"], 0, "pH = −log(10⁻³) = **3**."],
        ["t", "Un acide de Brønsted est une espèce capable de ___ un ion H⁺.", ["céder", "capter", "détruire"], 0, "L'acide **cède** H⁺, la base le **capte**."],
        ["m", "Si pH > pKa, quelle forme prédomine ?", ["La forme basique A⁻", "La forme acide AH", "Aucune", "Les deux à égalité"], 0, "Au-dessus du pKa, c'est la **base** qui prédomine."],
        ["v", "Un acide fort réagit de façon limitée avec l'eau.", false, "Un acide **fort** réagit de façon **totale** ; c'est l'acide faible dont la réaction est limitée."],
        ["m", "À 25 °C, Ke vaut :", ["10⁻¹⁴", "10⁻⁷", "7", "14"], 0, "Ke = [H₃O⁺][HO⁻] = **10⁻¹⁴**."],
        ["m", "Lequel est l'acide le plus fort ?", ["pKa = 2", "pKa = 4,8", "pKa = 9,2", "pKa = 10"], 0, "Plus le pKa est **petit**, plus l'acide est fort."],
        ["t", "Lorsque pH = pKa, [AH] ___ [A⁻].", ["=", ">", "<"], 0, "log([A⁻]/[AH]) = 0, donc les concentrations sont **égales**."],
        ["v", "Le pH d'une solution tampon varie peu par dilution ou ajout modéré d'acide.", true, "C'est la définition d'une **solution tampon** (ex. : le sang, pH ≈ 7,4)."]
      ]
    },
    {
      t: "Méthodes d'analyse : titrages et spectrophotométrie", d: "Chimie",
      f: [
        "# Dosage par étalonnage",
        "= Loi de Beer-Lambert : A = ε × ℓ × c\n(A : absorbance, ε : coefficient d'absorption molaire, ℓ : largeur de cuve, c : concentration)",
        "- L'absorbance est **proportionnelle** à la concentration : on trace une droite d'étalonnage A = f(c) puis on lit la concentration inconnue.",
        "- **Conductimétrie** : la conductivité σ d'une solution diluée est proportionnelle aux concentrations ioniques (loi de Kohlrausch).",
        "# Titrage",
        "- Un titrage utilise une **réaction support** rapide, totale et unique entre l'espèce titrée et le réactif titrant.",
        "- À l'**équivalence**, les réactifs ont été introduits dans les **proportions stœchiométriques** : on change de réactif limitant.",
        "= Pour aA + bB → … à l'équivalence : n(A)initial / a = n(B)versé / b",
        "- Repérage de l'équivalence : **saut de pH** (méthode des tangentes ou maximum de dpH/dV), changement de pente en conductimétrie, changement de couleur d'un **indicateur coloré** dont la zone de virage contient le pH à l'équivalence."
      ],
      q: [
        ["m", "Selon Beer-Lambert, si la concentration double, l'absorbance :", ["Double", "Est divisée par 2", "Ne change pas", "Est au carré"], 0, "A = εℓc : A est **proportionnelle** à c."],
        ["t", "À l'équivalence, les réactifs sont dans les proportions ___.", ["stœchiométriques", "égales", "maximales"], 0, "Il y a changement de **réactif limitant**."],
        ["m", "Lors d'un titrage pH-métrique, l'équivalence se repère par :", ["Un saut de pH", "Un pH égal à 0", "Une baisse de température", "Un dégagement gazeux"], 0, "On utilise la **méthode des tangentes** ou la dérivée dpH/dV."],
        ["v", "La réaction support d'un titrage doit être lente et partielle.", false, "Elle doit être **rapide, totale et unique**."],
        ["m", "Réaction A + 2B → C. On a 0,01 mol de A. À l'équivalence on a versé :", ["0,02 mol de B", "0,01 mol de B", "0,005 mol de B", "0,04 mol de B"], 0, "n(A)/1 = n(B)/2 donc n(B) = **0,02 mol**."],
        ["p", "Associe la méthode à la grandeur mesurée.", [["Spectrophotométrie", "Absorbance"], ["Conductimétrie", "Conductivité"], ["pH-métrie", "pH"]], "Trois méthodes physiques de suivi."],
        ["v", "Un indicateur coloré convient si sa zone de virage contient le pH à l'équivalence.", true, "Sinon, le changement de couleur ne correspond pas à l'équivalence."]
      ]
    },
    {
      t: "Cinétique chimique", d: "Chimie",
      f: [
        "- **Facteurs cinétiques** : température (plus elle est élevée, plus la réaction est rapide), concentration des réactifs, présence d'un **catalyseur**.",
        "- Un **catalyseur** accélère une réaction sans être consommé ; il ne modifie pas l'état final.",
        "= Vitesse volumique de disparition d'un réactif : v = −d[A]/dt\nVitesse volumique d'apparition d'un produit : v = d[P]/dt",
        "- Graphiquement, la vitesse à un instant t est le **coefficient directeur de la tangente** à la courbe [A] = f(t). Elle diminue souvent au cours du temps (les réactifs s'épuisent).",
        "- **Temps de demi-réaction t½** : durée pour que l'avancement atteigne la **moitié de sa valeur finale**.",
        "- **Loi de vitesse d'ordre 1** : v = k[A] ; alors [A](t) = [A]₀·e⁻ᵏᵗ (décroissance exponentielle).",
        "! Mécanisme réactionnel : suite d'actes élémentaires ; on représente le mouvement des doublets d'électrons par des **flèches courbes**."
      ],
      q: [
        ["m", "Quel est l'effet d'une hausse de température sur la vitesse d'une réaction ?", ["Elle augmente", "Elle diminue", "Aucun effet", "Elle s'annule"], 0, "La température est un **facteur cinétique** : plus elle est élevée, plus la réaction est rapide."],
        ["v", "Un catalyseur est consommé au cours de la réaction.", false, "Il est **régénéré** : il accélère sans être consommé et ne change pas l'état final."],
        ["t", "Le temps de demi-réaction est la durée pour que l'avancement atteigne la ___ de sa valeur finale.", ["moitié", "totalité", "racine"], 0, "Définition de **t½**."],
        ["m", "Pour une loi d'ordre 1, [A](t) = ", ["[A]₀·e⁻ᵏᵗ", "[A]₀ − kt", "[A]₀/(1 + kt)", "k·t"], 0, "Solution de d[A]/dt = −k[A] : **décroissance exponentielle**."],
        ["m", "Graphiquement, la vitesse à un instant t se lit grâce :", ["Au coefficient directeur de la tangente", "À l'aire sous la courbe", "À l'ordonnée à l'origine", "Au maximum"], 0, "C'est la **dérivée** de la concentration par rapport au temps."],
        ["p", "Associe chaque terme.", [["Catalyseur", "Accélère sans être consommé"], ["Facteur cinétique", "Modifie la vitesse"], ["Ordre 1", "v = k[A]"]], "Vocabulaire de la cinétique."],
        ["v", "En général, la vitesse de disparition d'un réactif diminue au cours du temps.", true, "Sa concentration baisse, donc la vitesse aussi."]
      ]
    },
    {
      t: "Transformations nucléaires et radioactivité", d: "Chimie · Physique",
      f: [
        "- Un noyau de nombre de masse A et de numéro atomique Z contient **Z protons** et **A − Z neutrons** (A = nombre de nucléons). Des **isotopes** ont le même Z mais des A différents.",
        "- **Lois de Soddy** : conservation du **nombre de nucléons A** et du **nombre de charge Z**.",
        "= α : émission d'un noyau d'hélium ⁴₂He → A − 4, Z − 2\nβ⁻ : émission d'un électron → A inchangé, Z + 1\nβ⁺ : émission d'un positon → A inchangé, Z − 1\nγ : émission d'un photon (désexcitation)",
        "# Décroissance radioactive",
        "= N(t) = N₀·e^(−λt)  (λ : constante radioactive)\nt½ = ln 2 / λ\nActivité A(t) = λ·N(t)   (en becquerels, Bq)",
        "- La **demi-vie t½** est la durée au bout de laquelle la moitié des noyaux initialement présents se sont désintégrés. Après n demi-vies, il reste N₀/2ⁿ.",
        "- **Datation au carbone 14** (t½ ≈ 5 700 ans) : on compare l'activité d'un échantillon à celle d'un organisme vivant.",
        "! La désintégration est **aléatoire** pour un noyau, mais prévisible statistiquement pour un grand nombre."
      ],
      q: [
        ["m", "Lors d'une désintégration α, le noyau perd :", ["4 nucléons dont 2 protons", "1 proton", "1 neutron", "Rien"], 0, "Émission de ⁴₂He : A − 4 et Z − 2."],
        ["m", "Lors d'une désintégration β⁻, Z :", ["Augmente de 1", "Diminue de 1", "Diminue de 2", "Ne change pas"], 0, "Un neutron se transforme en proton : **Z + 1**, A inchangé."],
        ["t", "La demi-vie vaut t½ = ln 2 / ___.", ["λ", "N₀", "A"], 0, "λ est la constante radioactive."],
        ["m", "Au bout de 3 demi-vies, quelle fraction des noyaux reste-t-il ?", ["1/8", "1/3", "1/6", "1/9"], 0, "(1/2)³ = **1/8**."],
        ["v", "Deux isotopes ont le même nombre de protons.", true, "Même Z (même élément), nombres de neutrons différents."],
        ["p", "Associe le type de radioactivité à la particule émise.", [["α", "Noyau d'hélium"], ["β⁻", "Électron"], ["β⁺", "Positon"], ["γ", "Photon"]], "Les quatre types de rayonnement."],
        ["m", "L'activité d'un échantillon s'exprime en :", ["Becquerels (Bq)", "Joules (J)", "Grays (Gy)", "Watts (W)"], 0, "1 Bq = 1 désintégration par seconde."],
        ["v", "On peut prévoir l'instant exact où un noyau donné va se désintégrer.", false, "Le phénomène est **aléatoire** à l'échelle d'un noyau."]
      ]
    },
    {
      t: "Équilibres, piles et électrolyse", d: "Chimie",
      f: [
        "- Pour aA + bB ⇄ cC + dD en solution : **quotient de réaction** Qr = ([C]ᶜ[D]ᵈ)/([A]ᵃ[B]ᵇ) (l'eau solvant et les solides n'y figurent pas).",
        "- À l'équilibre, Qr = **K** (constante d'équilibre, ne dépend que de la température).",
        "! Critère d'évolution : si **Qr < K**, évolution dans le **sens direct** ; si Qr > K, sens inverse ; si Qr = K, équilibre.",
        "# Pile",
        "- Une pile convertit de l'énergie chimique en énergie électrique grâce à une transformation **spontanée**.",
        "- **Anode** : siège de l'**oxydation** (perte d'électrons), pôle **négatif**. **Cathode** : siège de la **réduction** (gain d'électrons), pôle **positif**.",
        "- Les électrons circulent dans le circuit extérieur de l'anode vers la cathode ; le **pont salin** assure la neutralité électrique.",
        "= Capacité d'une pile : Q = n(e⁻) × F   (F ≈ 96 500 C/mol)",
        "# Électrolyse",
        "- Une électrolyse est une transformation **forcée** : un générateur impose le sens inverse du sens spontané (ex. : recharge d'une batterie, production de dihydrogène)."
      ],
      q: [
        ["m", "Si Qr < K, le système évolue :", ["Dans le sens direct", "Dans le sens inverse", "Il n'évolue pas", "Il explose"], 0, "Qr augmente jusqu'à atteindre K : **sens direct**."],
        ["t", "À l'anode a lieu une ___.", ["oxydation", "réduction", "neutralisation"], 0, "Moyen mnémotechnique : **A**node / **O**xydation (deux voyelles), **C**athode / **R**éduction (deux consonnes)."],
        ["v", "Dans une pile, la cathode est le pôle négatif.", false, "La cathode (réduction) est le pôle **positif**."],
        ["m", "Une électrolyse est une transformation :", ["Forcée", "Spontanée", "Nucléaire", "Physique"], 0, "Le générateur impose un sens d'évolution non spontané."],
        ["m", "La constante d'équilibre K dépend uniquement :", ["De la température", "Des concentrations initiales", "Du volume", "Du catalyseur"], 0, "K ne dépend que de **T**."],
        ["p", "Associe chaque élément de la pile à son rôle.", [["Anode", "Oxydation"], ["Cathode", "Réduction"], ["Pont salin", "Neutralité électrique"]], "Fonctionnement d'une pile."],
        ["v", "Les solides et l'eau solvant n'apparaissent pas dans l'expression de Qr.", true, "Leur « activité » vaut 1 par convention."]
      ]
    },
    {
      t: "Mécanique : lois de Newton et mouvements", d: "Physique",
      f: [
        "- Vecteur vitesse v = dOM/dt ; vecteur accélération a = dv/dt.",
        "- **1re loi (principe d'inertie)** : dans un référentiel galiléen, si ΣF = 0, le mouvement est rectiligne uniforme (ou immobile).",
        "= 2e loi de Newton : ΣF = m·a   (référentiel galiléen)",
        "- **3e loi** : A exerce sur B une force opposée à celle que B exerce sur A.",
        "# Mouvement dans un champ de pesanteur uniforme",
        "- Seul le poids agit (chute libre) : **a = g**. Horizontalement, la vitesse est constante ; verticalement, mouvement uniformément accéléré. La trajectoire est une **parabole**.",
        "= ax = 0, az = −g\nvx = v₀cos α, vz = −g·t + v₀sin α\nx = v₀cos α·t, z = −½g·t² + v₀sin α·t",
        "- Dans un champ électrique uniforme, une particule de charge q subit F = q·E : même type d'étude (accélérateur de particules).",
        "# Satellites et planètes",
        "- Force de gravitation : F = G·m·M/r². Pour une orbite circulaire, le mouvement est **uniforme** et v = √(GM/r).",
        "- **3e loi de Kepler** : T²/r³ = constante (= 4π²/(GM)) pour tous les satellites d'un même astre.",
        "! Conservation de l'énergie mécanique (sans frottement) : Em = Ec + Ep = constante, avec Ec = ½mv² et Epp = mgz."
      ],
      q: [
        ["t", "La 2e loi de Newton s'écrit ΣF = m × ___.", ["a", "v", "g"], 0, "Somme des forces = masse × **accélération**."],
        ["m", "En chute libre, l'accélération d'un objet est :", ["g", "Nulle", "Proportionnelle à sa masse", "Croissante"], 0, "Seul le poids agit : a = **g**, quelle que soit la masse."],
        ["m", "La trajectoire d'un projectile lancé obliquement (sans frottement) est :", ["Une parabole", "Une droite", "Un cercle", "Une hyperbole"], 0, "Composante horizontale uniforme + verticale accélérée → **parabole**."],
        ["v", "Pour un satellite en orbite circulaire, le mouvement est uniforme.", true, "La vitesse a une valeur constante v = √(GM/r)."],
        ["m", "La 3e loi de Kepler affirme que T²/r³ est :", ["Constant pour les satellites d'un même astre", "Égal à 1", "Proportionnel à la masse du satellite", "Variable"], 0, "T²/r³ = 4π²/(GM), indépendant du satellite."],
        ["p", "Associe chaque loi à son énoncé.", [["1re loi", "Principe d'inertie"], ["2e loi", "ΣF = m·a"], ["3e loi", "Actions réciproques"]], "Les trois lois de Newton."],
        ["m", "Énergie cinétique d'un objet de 2 kg à 3 m/s :", ["9 J", "6 J", "18 J", "3 J"], 0, "Ec = ½ × 2 × 3² = **9 J**."],
        ["v", "Sans frottement, l'énergie mécanique se conserve.", true, "Ec et Ep s'échangent, leur somme reste constante."]
      ]
    },
    {
      t: "Ondes et lumière", d: "Physique",
      f: [
        "- **Diffraction** : une onde qui rencontre une ouverture de taille a comparable à λ s'étale. Écart angulaire : **θ ≈ λ/a** (θ en radians).",
        "- **Interférences** : deux ondes cohérentes se superposent. Différence de marche δ :",
        "= Constructives (frange brillante) : δ = k·λ\nDestructives (frange sombre) : δ = (k + ½)·λ\nInterfrange (fentes d'Young) : i = λ·D / b",
        "- **Effet Doppler** : quand la source et le récepteur se rapprochent, la fréquence perçue est **plus élevée** ; quand ils s'éloignent, elle est plus basse.",
        "- **Lunette astronomique afocale** : objectif (f'₁) et oculaire (f'₂) ; grossissement **G = f'₁ / f'₂**.",
        "- **Effet photoélectrique** : la lumière arrache des électrons à un métal seulement si la fréquence dépasse un seuil : la lumière est faite de **photons** d'énergie **E = h·ν = h·c/λ** (h ≈ 6,63 × 10⁻³⁴ J·s).",
        "! Plus l'ouverture est petite, plus la diffraction est marquée."
      ],
      q: [
        ["m", "Si on réduit la largeur a de la fente, la tache de diffraction :", ["S'élargit", "Rétrécit", "Ne change pas", "Disparaît"], 0, "θ ≈ λ/a : a diminue → θ **augmente**."],
        ["t", "Les interférences sont constructives quand δ = k × ___.", ["λ", "λ/2", "a"], 0, "Différence de marche multiple entière de la longueur d'onde."],
        ["m", "Une ambulance s'approche : le son perçu est :", ["Plus aigu", "Plus grave", "Identique", "Silencieux"], 0, "**Effet Doppler** : rapprochement → fréquence perçue plus élevée."],
        ["m", "Le grossissement d'une lunette afocale vaut :", ["f'₁/f'₂", "f'₂/f'₁", "f'₁ × f'₂", "f'₁ + f'₂"], 0, "G = focale de l'objectif / focale de l'oculaire."],
        ["v", "L'effet photoélectrique montre le caractère corpusculaire de la lumière.", true, "Il s'explique par l'existence de **photons** d'énergie hν."],
        ["m", "L'énergie d'un photon de fréquence ν est :", ["h·ν", "h/ν", "ν/h", "m·c²"], 0, "Relation de Planck-Einstein **E = hν**."],
        ["p", "Associe le phénomène à sa formule.", [["Diffraction", "θ ≈ λ/a"], ["Interfrange", "i = λD/b"], ["Photon", "E = hc/λ"]], "Formules clés des ondes."]
      ]
    },
    {
      t: "Électricité : le condensateur et le circuit RC", d: "Physique",
      f: [
        "- Un **condensateur** stocke des charges : **q = C × u** (C : capacité en farads, F).",
        "= Intensité : i = dq/dt = C × du/dt",
        "- Dans un circuit **RC** soumis à un échelon de tension E, la charge suit une loi exponentielle :",
        "= Charge : u(t) = E(1 − e^(−t/τ))\nDécharge : u(t) = E·e^(−t/τ)\nConstante de temps : τ = R × C (en secondes)",
        "- À t = τ, le condensateur est chargé à **63 %** ; à t = 5τ, il est considéré comme chargé (> 99 %).",
        "- L'équation différentielle de la charge : RC·du/dt + u = E.",
        "! Graphiquement, τ se lit à l'intersection de la tangente à l'origine avec l'asymptote u = E, ou à 63 % de E.",
        "- Applications : flash d'appareil photo, capteurs capacitifs (écrans tactiles), temporisations."
      ],
      q: [
        ["t", "La charge d'un condensateur vaut q = C × ___.", ["u", "i", "R"], 0, "q = C·u."],
        ["m", "La constante de temps d'un circuit RC vaut :", ["R × C", "R/C", "C/R", "R + C"], 0, "τ = **RC**, homogène à un temps."],
        ["m", "À t = τ, un condensateur en charge a atteint :", ["63 % de E", "50 % de E", "100 % de E", "37 % de E"], 0, "1 − e⁻¹ ≈ 0,63."],
        ["v", "Au bout de 5τ, on considère le condensateur comme chargé.", true, "Il est chargé à plus de 99 %."],
        ["m", "R = 1 kΩ, C = 1 mF. τ vaut :", ["1 s", "1 ms", "1000 s", "0,001 ms"], 0, "10³ × 10⁻³ = **1 s**."],
        ["t", "L'intensité vaut i = C × du/___.", ["dt", "dq", "dR"], 0, "i = dq/dt = C·du/dt."],
        ["p", "Associe chaque grandeur à son unité.", [["Capacité", "Farad (F)"], ["Résistance", "Ohm (Ω)"], ["Charge", "Coulomb (C)"], ["τ", "Seconde (s)"]], "Unités du circuit RC."]
      ]
    },
    {
      t: "Thermodynamique et transferts thermiques", d: "Physique",
      f: [
        "- **Énergie interne U** : somme des énergies microscopiques d'un système.",
        "= Premier principe : ΔU = W + Q\n(W : travail reçu, Q : chaleur reçue)",
        "= Variation d'énergie interne (solide, liquide) : ΔU = m × c × ΔT\n(c : capacité thermique massique, J·kg⁻¹·K⁻¹)",
        "- Modes de transfert thermique : **conduction** (dans la matière, sans déplacement), **convection** (déplacement de matière dans un fluide), **rayonnement** (ondes électromagnétiques, même dans le vide).",
        "- Le transfert se fait spontanément du corps **chaud** vers le corps **froid**.",
        "= Flux thermique : Φ = ΔT / Rth  (Rth : résistance thermique, K/W)",
        "- **Loi de Newton** : la température d'un système qui refroidit tend exponentiellement vers celle de l'extérieur.",
        "= Gaz parfait : P × V = n × R × T   (T en kelvins, R = 8,314 J·mol⁻¹·K⁻¹)",
        "! T(K) = θ(°C) + 273,15."
      ],
      q: [
        ["t", "Premier principe : ΔU = W + ___.", ["Q", "P", "T"], 0, "Variation d'énergie interne = travail + transfert thermique."],
        ["m", "Énergie pour chauffer 1 kg d'eau de 10 °C (c = 4 180 J·kg⁻¹·K⁻¹) :", ["41 800 J", "4 180 J", "418 J", "10 J"], 0, "Q = mcΔT = 1 × 4180 × 10 = **41 800 J**."],
        ["p", "Associe le mode de transfert à l'exemple.", [["Conduction", "Cuillère chaude dans le thé"], ["Convection", "Eau qui circule dans une casserole"], ["Rayonnement", "Chaleur du Soleil"]], "Trois modes de transfert thermique."],
        ["v", "Le rayonnement thermique nécessite un milieu matériel.", false, "Il se propage même **dans le vide** (ex. : rayonnement solaire)."],
        ["m", "25 °C correspond à :", ["298,15 K", "248 K", "25 K", "−248 K"], 0, "T = 25 + 273,15."],
        ["m", "Dans PV = nRT, la température s'exprime en :", ["Kelvins", "Degrés Celsius", "Joules", "Pascals"], 0, "Toujours en **kelvins**."],
        ["v", "Spontanément, la chaleur passe du corps froid au corps chaud.", false, "C'est l'inverse : du **chaud** vers le **froid**."]
      ]
    },
    {
      t: "Mécanique des fluides", d: "Physique",
      f: [
        "- **Poussée d'Archimède** : tout corps immergé dans un fluide subit une force verticale vers le **haut**, égale au poids du fluide déplacé.",
        "= Π = ρ_fluide × V_immergé × g",
        "- Un objet flotte si sa masse volumique est inférieure à celle du fluide.",
        "= Débit volumique : Dv = S × v (m³/s)\nConservation du débit (fluide incompressible) : S₁v₁ = S₂v₂",
        "- Quand la section diminue, la vitesse **augmente** (tuyau d'arrosage pincé).",
        "= Relation de Bernoulli (fluide parfait incompressible, écoulement permanent) :\nP + ½ρv² + ρgz = constante",
        "- **Effet Venturi** : là où la vitesse augmente, la pression diminue.",
        "! Loi fondamentale de la statique des fluides : P_B − P_A = ρg(z_A − z_B) : la pression augmente avec la profondeur."
      ],
      q: [
        ["m", "La poussée d'Archimède est dirigée :", ["Vers le haut", "Vers le bas", "Horizontalement", "Ça dépend du fluide"], 0, "Toujours **verticale vers le haut**."],
        ["t", "Si la section d'un tuyau diminue, la vitesse du fluide ___.", ["augmente", "diminue", "reste la même"], 0, "Conservation du débit S₁v₁ = S₂v₂."],
        ["v", "Dans l'effet Venturi, la pression diminue là où la vitesse augmente.", true, "Conséquence de la relation de Bernoulli."],
        ["m", "Un objet flotte si sa masse volumique est :", ["Inférieure à celle du fluide", "Supérieure à celle du fluide", "Égale à 1", "Nulle"], 0, "Le poids est alors compensé par la poussée avant immersion totale."],
        ["m", "Le débit volumique s'exprime en :", ["m³/s", "m/s", "kg", "Pa"], 0, "Dv = S × v."],
        ["v", "La pression dans un liquide diminue avec la profondeur.", false, "Elle **augmente** avec la profondeur."],
        ["p", "Associe chaque relation à son nom.", [["Π = ρVg", "Archimède"], ["S₁v₁ = S₂v₂", "Conservation du débit"], ["P + ½ρv² + ρgz = cste", "Bernoulli"]], "Les trois relations clés."]
      ]
    }
  ]
});
