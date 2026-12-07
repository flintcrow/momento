/* Mathématiques — spécialité, terminale générale */
(window.COURSES = window.COURSES || []).push({
  id: "maths", name: "Mathématiques", short: "Maths", icon: "📐", color: "#1CA7EC", cat: "spe",
  units: [
    {
      t: "Suites : récurrence et limites", d: "Analyse",
      f: [
        "# Raisonnement par récurrence",
        "- Pour démontrer qu'une propriété P(n) est vraie pour tout n ≥ n₀ :",
        "- **Initialisation** : on vérifie P(n₀).",
        "- **Hérédité** : on suppose P(n) vraie pour un n ≥ n₀ (hypothèse de récurrence) et on démontre P(n+1).",
        "- **Conclusion** : P(n) est vraie pour tout n ≥ n₀.",
        "# Limites",
        "- uₙ → +∞ : tout intervalle [A ; +∞[ contient tous les termes à partir d'un certain rang.",
        "- uₙ → ℓ (convergence) : tout intervalle ouvert contenant ℓ contient tous les termes à partir d'un certain rang.",
        "= Suite géométrique qⁿ :\nq > 1 → +∞   |   −1 < q < 1 → 0\nq = 1 → 1     |   q ≤ −1 → pas de limite",
        "- **Comparaison** : si uₙ ≤ vₙ et uₙ → +∞, alors vₙ → +∞.",
        "- **Gendarmes** : si vₙ ≤ uₙ ≤ wₙ et si vₙ et wₙ tendent vers ℓ, alors uₙ → ℓ.",
        "! Toute suite **croissante et majorée** converge. Toute suite croissante non majorée tend vers +∞.",
        "- Formes indéterminées : ∞ − ∞, 0 × ∞, ∞/∞, 0/0 : on **factorise par le terme dominant**.",
        "- Si uₙ₊₁ = f(uₙ), f continue et uₙ → ℓ, alors ℓ = f(ℓ)."
      ],
      q: [
        ["m", "Quelle est la limite de (0,5)ⁿ quand n → +∞ ?", ["0", "0,5", "+∞", "Pas de limite"], 0, "−1 < 0,5 < 1 donc (0,5)ⁿ → **0**."],
        ["v", "Toute suite croissante et majorée converge.", true, "C'est le **théorème de convergence monotone**."],
        ["v", "Une suite croissante tend forcément vers +∞.", false, "Si elle est majorée, elle **converge** (ex. : 1 − 1/n est croissante et tend vers 1)."],
        ["t", "Une récurrence comporte une initialisation et une ___.", ["hérédité", "induction", "dérivation"], 0, "On prouve P(n₀), puis P(n) ⇒ P(n+1)."],
        ["m", "Limite de n² − 3n quand n → +∞ ?", ["+∞", "−∞", "0", "On ne peut pas conclure"], 0, "n² − 3n = n²(1 − 3/n) ; 1 − 3/n → 1 et n² → +∞ donc **+∞**."],
        ["m", "Si −1/n ≤ uₙ ≤ 1/n pour tout n ≥ 1, alors uₙ tend vers :", ["0", "1", "−1", "+∞"], 0, "Théorème des **gendarmes** : les deux bornes tendent vers 0."],
        ["p", "Associe la raison q à la limite de qⁿ.", [["q = 2", "+∞"], ["q = 0,3", "0"], ["q = 1", "1"], ["q = −2", "Pas de limite"]], "Retiens les 4 cas de la suite géométrique."],
        ["m", "Limite de (2n + 1)/(n + 3) ?", ["2", "1/3", "+∞", "0"], 0, "On factorise par n : (2 + 1/n)/(1 + 3/n) → **2**."],
        ["v", "La suite (−1)ⁿ converge vers 0.", false, "Elle vaut alternativement 1 et −1 : **pas de limite**."]
      ]
    },
    {
      t: "Limites de fonctions et continuité", d: "Analyse",
      f: [
        "# Limites et asymptotes",
        "- Si lim f(x) = ℓ en +∞ (ou −∞), la droite **y = ℓ** est asymptote horizontale.",
        "- Si lim f(x) = ±∞ quand x → a, la droite **x = a** est asymptote verticale.",
        "= lim 1/x = 0 en ±∞     lim 1/x = +∞ en 0⁺\nlim √x = +∞ en +∞",
        "# Croissances comparées",
        "= lim eˣ/xⁿ = +∞ (x → +∞)     lim xⁿeˣ = 0 (x → −∞)\nlim ln(x)/x = 0 (x → +∞)     lim x·ln(x) = 0 (x → 0⁺)",
        "! L'exponentielle l'emporte sur les puissances, qui l'emportent sur le logarithme.",
        "# Continuité",
        "- f est continue en a si lim f(x) = f(a) quand x → a. Toute fonction **dérivable** est continue (la réciproque est fausse : |x| en 0).",
        "- **Théorème des valeurs intermédiaires (TVI)** : si f est continue sur [a ; b], tout réel k compris entre f(a) et f(b) admet au moins un antécédent c dans [a ; b].",
        "- Si de plus f est **strictement monotone**, cet antécédent est **unique** (corollaire).",
        "? Pour encadrer la solution c de f(x) = k : méthode par balayage à la calculatrice ou par dichotomie."
      ],
      q: [
        ["m", "Si lim f(x) = 3 quand x → +∞, la courbe admet :", ["Une asymptote verticale x = 3", "Une asymptote horizontale y = 3", "Une tangente", "Rien"], 1, "Limite finie en l'infini → asymptote **horizontale** y = 3."],
        ["m", "lim eˣ/x quand x → +∞ vaut :", ["0", "1", "+∞", "e"], 2, "Croissances comparées : l'exponentielle l'emporte → **+∞**."],
        ["m", "lim ln(x)/x quand x → +∞ vaut :", ["0", "1", "+∞", "−∞"], 0, "La puissance l'emporte sur le logarithme → **0**."],
        ["v", "Toute fonction continue est dérivable.", false, "C'est l'inverse : dérivable ⇒ continue. |x| est continue mais pas dérivable en 0."],
        ["t", "Le TVI exige que f soit ___ sur [a ; b].", ["continue", "positive", "croissante"], 0, "La **continuité** est l'hypothèse indispensable du TVI."],
        ["v", "Si f est continue et strictement croissante sur [a ; b], l'équation f(x) = k (k entre f(a) et f(b)) a une unique solution.", true, "C'est le **corollaire du TVI** (théorème de la bijection)."],
        ["m", "lim 1/x quand x → 0 avec x > 0 :", ["0", "+∞", "−∞", "1"], 1, "1/x devient très grand pour x petit positif : **+∞**."],
        ["p", "Associe chaque limite à sa valeur.", [["x·ln(x) en 0⁺", "0"], ["eˣ en −∞", "0⁺ (vers 0)"], ["√x en +∞", "+∞"], ["(x+1)/x en +∞", "1"]], "Limites de référence."]
      ]
    },
    {
      t: "Dérivation et convexité", d: "Analyse",
      f: [
        "= (u + v)' = u' + v'          (k·u)' = k·u'\n(u·v)' = u'v + uv'\n(u/v)' = (u'v − uv')/v²\n(uⁿ)' = n·u'·uⁿ⁻¹\n(√u)' = u'/(2√u)\n(eᵘ)' = u'·eᵘ\n(ln u)' = u'/u\n(f(ax + b))' = a·f'(ax + b)",
        "- **Tangente** en a : y = f'(a)(x − a) + f(a).",
        "- f' > 0 sur un intervalle ⇒ f strictement croissante ; f' < 0 ⇒ décroissante.",
        "# Convexité",
        "- f est **convexe** sur I si f' est croissante sur I, c'est-à-dire si **f'' ≥ 0**. La courbe est **au-dessus** de ses tangentes.",
        "- f est **concave** si f'' ≤ 0 : la courbe est en dessous de ses tangentes.",
        "- **Point d'inflexion** : point où la courbe traverse sa tangente ; f'' s'y annule **en changeant de signe**.",
        "! Exemples : x² et eˣ sont convexes ; ln x et √x sont concaves ; x³ a un point d'inflexion en 0."
      ],
      q: [
        ["m", "La dérivée de e²ˣ est :", ["e²ˣ", "2e²ˣ", "2x·e²ˣ", "e²ˣ/2"], 1, "(eᵘ)' = u'eᵘ avec u = 2x, u' = 2 → **2e²ˣ**."],
        ["m", "La dérivée de ln(x² + 1) est :", ["1/(x² + 1)", "2x/(x² + 1)", "2x·ln(x² + 1)", "x/(x² + 1)"], 1, "(ln u)' = u'/u avec u' = 2x."],
        ["t", "Si f''(x) ≥ 0 sur I, f est ___ sur I.", ["convexe", "concave", "constante"], 0, "f' croissante ⇔ f'' ≥ 0 ⇔ f **convexe**."],
        ["v", "Une fonction convexe a sa courbe au-dessus de ses tangentes.", true, "C'est la caractérisation graphique de la convexité."],
        ["m", "Équation de la tangente à f(x) = x² en a = 1 :", ["y = 2x − 1", "y = x + 1", "y = 2x + 1", "y = x²"], 0, "f(1) = 1, f'(1) = 2 → y = 2(x − 1) + 1 = **2x − 1**."],
        ["m", "En quel point x³ a-t-elle un point d'inflexion ?", ["x = 0", "x = 1", "x = −1", "Aucun"], 0, "f''(x) = 6x s'annule en 0 en changeant de signe."],
        ["p", "Associe la fonction à sa convexité.", [["eˣ", "Convexe"], ["ln x", "Concave"], ["x²", "Convexe"], ["√x", "Concave"]], "Retiens ces quatre exemples."],
        ["m", "La dérivée de (x² + 1)³ est :", ["3(x² + 1)²", "6x(x² + 1)²", "2x(x² + 1)³", "3x²(x² + 1)²"], 1, "(uⁿ)' = n·u'·uⁿ⁻¹ = 3 × 2x × (x² + 1)²."],
        ["v", "Si f''(a) = 0, il y a forcément un point d'inflexion en a.", false, "Il faut que f'' **change de signe** (contre-exemple : x⁴ en 0)."]
      ]
    },
    {
      t: "Fonction logarithme népérien", d: "Analyse",
      f: [
        "- ln est définie sur **]0 ; +∞[** ; c'est la réciproque de exp : **y = ln x ⇔ x = eʸ**.",
        "= ln 1 = 0      ln e = 1\nln(ab) = ln a + ln b\nln(a/b) = ln a − ln b\nln(aⁿ) = n·ln a\nln(√a) = ½·ln a",
        "- (ln x)' = 1/x : ln est **strictement croissante** et **concave**.",
        "- ln x < 0 ⇔ 0 < x < 1 ; ln x > 0 ⇔ x > 1.",
        "= lim ln x = +∞ (x → +∞)     lim ln x = −∞ (x → 0⁺)",
        "- Pour a, b > 0 : ln a = ln b ⇔ a = b ; ln a < ln b ⇔ a < b.",
        "? Résoudre 2ⁿ > 1000 : n·ln 2 > ln 1000 donc n > ln 1000 / ln 2 ≈ 9,97, d'où n ≥ 10.",
        "- Logarithme décimal : log x = ln x / ln 10 (utilisé pour le pH, les décibels)."
      ],
      q: [
        ["m", "ln(e³) vaut :", ["3", "e³", "1/3", "3e"], 0, "ln et exp sont réciproques : ln(eˣ) = x."],
        ["t", "ln(ab) = ln a ___ ln b.", ["+", "×", "−"], 0, "Le logarithme **transforme les produits en sommes**."],
        ["m", "Sur quel ensemble ln x est-il négatif ?", ["]0 ; 1[", "]1 ; +∞[", "]−∞ ; 0[", "Jamais"], 0, "ln 1 = 0 et ln croissante : ln x < 0 pour **0 < x < 1**."],
        ["m", "La solution de eˣ = 5 est :", ["x = ln 5", "x = e⁵", "x = 5/e", "x = 5 ln e"], 0, "On applique ln : x = **ln 5**."],
        ["m", "Le plus petit entier n tel que 2ⁿ > 1000 est :", ["9", "10", "11", "500"], 1, "n > ln 1000/ln 2 ≈ 9,97 donc **n = 10** (2¹⁰ = 1024)."],
        ["v", "ln 8 = 3 ln 2.", true, "8 = 2³ donc ln 8 = 3 ln 2."],
        ["p", "Associe chaque expression à sa valeur.", [["ln 1", "0"], ["ln e", "1"], ["ln(1/e)", "−1"], ["e^(ln 2)", "2"]], "Valeurs à connaître par cœur."],
        ["v", "La fonction ln est convexe.", false, "(ln x)'' = −1/x² < 0 : ln est **concave**."],
        ["m", "La dérivée de ln x est :", ["1/x", "ln x", "x", "eˣ"], 0, "(ln x)' = **1/x** pour x > 0."]
      ]
    },
    {
      t: "Fonction exponentielle", d: "Analyse",
      f: [
        "- exp est l'unique fonction dérivable sur ℝ telle que **f' = f et f(0) = 1**. On note exp(x) = eˣ, avec e ≈ 2,718.",
        "- Pour tout x, **eˣ > 0**. exp est strictement croissante et convexe.",
        "= e⁰ = 1     eᵃ⁺ᵇ = eᵃ·eᵇ     e⁻ᵃ = 1/eᵃ\neᵃ⁻ᵇ = eᵃ/eᵇ     (eᵃ)ⁿ = eⁿᵃ",
        "= lim eˣ = +∞ (x → +∞)     lim eˣ = 0 (x → −∞)",
        "- eᵃ = eᵇ ⇔ a = b ; eᵃ < eᵇ ⇔ a < b.",
        "- Croissances comparées : eˣ/xⁿ → +∞ en +∞ ; xⁿ·eˣ → 0 en −∞.",
        "! Une expression comme eˣ(x − 2) a le **signe de x − 2**, car eˣ > 0."
      ],
      q: [
        ["m", "eˣ × e²ˣ = ?", ["e²ˣ²", "e³ˣ", "2eˣ", "e²ˣ"], 1, "eᵃ·eᵇ = eᵃ⁺ᵇ → **e³ˣ**."],
        ["v", "eˣ peut être négatif pour x très négatif.", false, "eˣ > 0 pour tout réel x."],
        ["m", "lim e⁻ˣ quand x → +∞ :", ["0", "1", "+∞", "−∞"], 0, "e⁻ˣ = 1/eˣ et eˣ → +∞ donc **0**."],
        ["t", "exp est l'unique fonction telle que f' = f et f(0) = ___.", ["1", "0", "e"], 0, "Définition de l'exponentielle."],
        ["m", "Le signe de (x − 2)eˣ est celui de :", ["eˣ", "x − 2", "x", "toujours positif"], 1, "eˣ > 0, donc le signe est celui de **x − 2**."],
        ["m", "La dérivée de e⁻³ˣ est :", ["−3e⁻³ˣ", "e⁻³ˣ", "3e⁻³ˣ", "−e⁻³ˣ"], 0, "(eᵘ)' = u'eᵘ avec u' = −3."],
        ["p", "Associe chaque égalité.", [["e⁰", "1"], ["e⁻ᵃ", "1/eᵃ"], ["(eᵃ)²", "e²ᵃ"], ["eᵃ/eᵇ", "eᵃ⁻ᵇ"]], "Propriétés algébriques de l'exponentielle."],
        ["v", "lim x²·eˣ quand x → −∞ vaut 0.", true, "Croissances comparées : l'exponentielle l'emporte."]
      ]
    },
    {
      t: "Primitives et équations différentielles", d: "Analyse",
      f: [
        "- F est une **primitive** de f sur I si F' = f. Deux primitives de f diffèrent d'une **constante**.",
        "= f(x)        →  F(x)\nk            →  kx\nxⁿ (n ≠ −1)  →  xⁿ⁺¹/(n+1)\n1/x (x > 0)  →  ln x\n1/x²         →  −1/x\neˣ           →  eˣ\ncos x        →  sin x\nsin x        →  −cos x",
        "= u'eᵘ → eᵘ      u'/u → ln(u) (u > 0)\nu'uⁿ → uⁿ⁺¹/(n+1)",
        "# Équations différentielles",
        "- y' = ay : solutions **y = C·eᵃˣ** (C réel).",
        "- y' = ay + b (a ≠ 0) : solutions **y = C·eᵃˣ − b/a**. La fonction constante −b/a est une solution particulière.",
        "- Une **condition initiale** (ex. : y(0) = 3) détermine la constante C.",
        "? Méthode générale : solution = solution générale de y' = ay + une solution particulière."
      ],
      q: [
        ["m", "Une primitive de 2x est :", ["x²", "2", "2x²", "x²/2"], 0, "(x²)' = 2x."],
        ["m", "Les solutions de y' = 3y sont :", ["y = Ce³ˣ", "y = 3eˣ", "y = Cx³", "y = e³ + C"], 0, "y' = ay ⇒ y = C·eᵃˣ."],
        ["m", "Une solution particulière constante de y' = 2y − 4 est :", ["2", "−2", "4", "1/2"], 0, "y constante : 0 = 2y − 4 ⇒ **y = 2** (= −b/a)."],
        ["t", "Une primitive de cos x est ___.", ["sin x", "−sin x", "−cos x"], 0, "(sin x)' = cos x."],
        ["m", "Une primitive de 2x·e^(x²) est :", ["e^(x²)", "x²·e^(x²)", "2e^(x²)", "e^(2x)"], 0, "C'est la forme u'eᵘ avec u = x²."],
        ["v", "Deux primitives d'une même fonction sur un intervalle diffèrent d'une constante.", true, "Si F' = G' = f, alors (F − G)' = 0, donc F − G est constante."],
        ["p", "Associe la fonction à une primitive.", [["1/x", "ln x"], ["eˣ", "eˣ"], ["sin x", "−cos x"], ["1/x²", "−1/x"]], "Tableau des primitives usuelles."],
        ["m", "y' = 2y avec y(0) = 5. Alors y(x) = ", ["5e²ˣ", "2e⁵ˣ", "e²ˣ + 5", "5x²"], 0, "y = Ce²ˣ et y(0) = C = 5."]
      ]
    },
    {
      t: "Calcul intégral", d: "Analyse",
      f: [
        "- Si f est continue et **positive** sur [a ; b], ∫ₐᵇ f(x) dx est l'**aire** du domaine sous la courbe (en unités d'aire).",
        "= ∫ₐᵇ f(x) dx = F(b) − F(a)   (F primitive de f)",
        "- **Linéarité** : ∫(f + g) = ∫f + ∫g ; ∫k·f = k∫f.",
        "- **Relation de Chasles** : ∫ₐᶜ f = ∫ₐᵇ f + ∫ᵇᶜ f.",
        "- **Positivité** : si f ≥ 0 sur [a ; b] (a ≤ b), ∫ₐᵇ f ≥ 0. Si f ≤ g, ∫f ≤ ∫g.",
        "= Valeur moyenne : μ = 1/(b − a) × ∫ₐᵇ f(x) dx",
        "= Intégration par parties : ∫ₐᵇ u·v' = [u·v]ₐᵇ − ∫ₐᵇ u'·v",
        "- Aire entre deux courbes (f ≥ g sur [a ; b]) : ∫ₐᵇ (f − g)(x) dx.",
        "! Si f est négative, l'intégrale est négative : l'aire vaut alors −∫f."
      ],
      q: [
        ["m", "∫₀¹ x dx = ?", ["1/2", "1", "2", "0"], 0, "Primitive x²/2 : 1/2 − 0 = **1/2**."],
        ["m", "∫₀² 3 dx = ?", ["6", "3", "2", "5"], 0, "Aire d'un rectangle 2 × 3 = **6**."],
        ["m", "∫₁ᵉ (1/x) dx = ?", ["1", "e", "0", "e − 1"], 0, "[ln x]₁ᵉ = ln e − ln 1 = **1**."],
        ["m", "∫₀¹ eˣ dx = ?", ["e − 1", "e", "1", "e + 1"], 0, "[eˣ]₀¹ = e − 1."],
        ["t", "La relation ∫ₐᶜ f = ∫ₐᵇ f + ∫ᵇᶜ f est la relation de ___.", ["Chasles", "Pythagore", "Thalès"], 0, "Relation de **Chasles** pour les intégrales."],
        ["m", "Valeur moyenne de f(x) = 2x sur [0 ; 3] :", ["3", "9", "6", "1"], 0, "∫₀³ 2x dx = 9 ; 9/3 = **3**."],
        ["v", "Si f est positive sur [a ; b] avec a ≤ b, son intégrale sur [a ; b] est positive.", true, "Propriété de **positivité**."],
        ["t", "Intégration par parties : ∫u·v' = [u·v] − ∫___.", ["u'·v", "u·v'", "u'·v'"], 0, "∫ₐᵇ uv' = [uv]ₐᵇ − ∫ₐᵇ u'v."]
      ]
    },
    {
      t: "Fonctions trigonométriques", d: "Analyse",
      f: [
        "- Pour tout x : **cos²x + sin²x = 1**, −1 ≤ cos x ≤ 1, −1 ≤ sin x ≤ 1.",
        "- cos et sin sont **2π-périodiques**. cos est **paire** (cos(−x) = cos x), sin est **impaire** (sin(−x) = −sin x).",
        "= cos' = −sin     sin' = cos\n(cos(ax + b))' = −a·sin(ax + b)\n(sin(ax + b))' = a·cos(ax + b)",
        "= x       0    π/6    π/4    π/3    π/2\ncos x   1    √3/2   √2/2   1/2    0\nsin x   0    1/2    √2/2   √3/2   1",
        "- lim (sin x)/x = 1 quand x → 0 (c'est le nombre dérivé de sin en 0).",
        "- cos x = cos a ⇔ x = a + 2kπ ou x = −a + 2kπ (k entier).",
        "- sin x = sin a ⇔ x = a + 2kπ ou x = π − a + 2kπ."
      ],
      q: [
        ["m", "cos(π/3) = ?", ["1/2", "√3/2", "√2/2", "0"], 0, "Valeur remarquable : cos(π/3) = **1/2**."],
        ["m", "La dérivée de sin x est :", ["cos x", "−cos x", "−sin x", "sin x"], 0, "sin' = **cos**."],
        ["t", "Pour tout x, cos²x + sin²x = ___.", ["1", "0", "2"], 0, "Relation fondamentale de trigonométrie."],
        ["v", "La fonction cosinus est impaire.", false, "cos(−x) = cos x : elle est **paire**. C'est sin qui est impaire."],
        ["m", "La période de cos x est :", ["2π", "π", "π/2", "1"], 0, "cos(x + 2π) = cos x."],
        ["m", "La dérivée de cos(3x) est :", ["−3 sin(3x)", "3 sin(3x)", "−sin(3x)", "3 cos(3x)"], 0, "(cos(ax + b))' = −a·sin(ax + b)."],
        ["p", "Associe chaque valeur.", [["sin(π/2)", "1"], ["cos(π/2)", "0"], ["sin(π/6)", "1/2"], ["cos(π/4)", "√2/2"]], "Tableau des valeurs remarquables."],
        ["v", "lim (sin x)/x quand x → 0 vaut 1.", true, "C'est sin'(0) = cos 0 = 1."]
      ]
    },
    {
      t: "Dénombrement", d: "Combinatoire",
      f: [
        "- **Principe multiplicatif** : s'il y a n choix puis p choix, il y a n × p possibilités.",
        "= Nombre de k-uplets d'un ensemble à n éléments : nᵏ\nArrangements (k-uplets d'éléments distincts) : n!/(n − k)!\nPermutations de n éléments : n! = n × (n − 1) × … × 1\nCombinaisons (parties à k éléments) : C(n,k) = n!/(k!(n − k)!)\nNombre de parties d'un ensemble à n éléments : 2ⁿ",
        "- L'**ordre compte** → arrangement ou k-uplet. L'**ordre ne compte pas** → combinaison.",
        "- Avec répétition possible → k-uplet (nᵏ). Sans répétition → arrangement.",
        "= C(n,0) = C(n,n) = 1     C(n,1) = n\nC(n,k) = C(n, n − k)   (symétrie)\nC(n,k) + C(n,k+1) = C(n+1,k+1)   (Pascal)",
        "! Par convention 0! = 1."
      ],
      q: [
        ["m", "Combien de codes à 4 chiffres (0 à 9) existe-t-il ?", ["10 000", "5 040", "40", "210"], 0, "4-uplets avec répétition : 10⁴ = **10 000**."],
        ["m", "10 coureurs : combien de podiums (or, argent, bronze) possibles ?", ["720", "120", "1000", "30"], 0, "Arrangement : 10 × 9 × 8 = **720** (l'ordre compte, sans répétition)."],
        ["m", "Combien d'anagrammes du mot MATH ?", ["24", "16", "4", "12"], 0, "4 lettres distinctes : 4! = **24**."],
        ["m", "Combien de façons de choisir 3 délégués parmi 5 ?", ["10", "60", "15", "125"], 0, "Combinaison C(5,3) = 5!/(3!·2!) = **10**."],
        ["t", "Un ensemble à 3 éléments possède ___ parties.", ["8", "6", "9"], 0, "2³ = **8** (en comptant ∅ et l'ensemble lui-même)."],
        ["v", "Dans une combinaison, l'ordre des éléments compte.", false, "L'ordre ne compte **pas** : {A, B} = {B, A}."],
        ["p", "Associe la situation au bon outil.", [["Tiercé dans l'ordre", "Arrangement"], ["Main de cartes", "Combinaison"], ["Code de cadenas", "k-uplet (nᵏ)"], ["Ranger n livres", "Permutation n!"]], "Ordre ? Répétition ? Ce sont les deux questions à se poser."],
        ["m", "C(n, 0) = ?", ["1", "0", "n", "n!"], 0, "Il y a une seule partie vide."]
      ]
    },
    {
      t: "Probabilités : loi binomiale et grands nombres", d: "Probabilités",
      f: [
        "- **Probabilité conditionnelle** : P_A(B) = P(A ∩ B)/P(A). A et B **indépendants** si P(A ∩ B) = P(A)·P(B).",
        "- **Épreuve de Bernoulli** : deux issues, succès (proba p) ou échec (1 − p).",
        "- **Schéma de Bernoulli** : n répétitions **identiques et indépendantes**. X = nombre de succès suit la **loi binomiale B(n, p)**.",
        "= P(X = k) = C(n,k) × pᵏ × (1 − p)ⁿ⁻ᵏ\nE(X) = np     V(X) = np(1 − p)     σ(X) = √V(X)",
        "# Sommes de variables aléatoires",
        "= E(X + Y) = E(X) + E(Y)     E(aX + b) = aE(X) + b\nV(aX + b) = a²V(X)\nV(X + Y) = V(X) + V(Y) si X et Y indépendantes",
        "- **Inégalité de Bienaymé-Tchebychev** : P(|X − E(X)| ≥ δ) ≤ V(X)/δ².",
        "- **Loi des grands nombres** : la moyenne d'un échantillon de taille n d'une variable aléatoire se rapproche de son espérance quand n devient grand.",
        "! « Au moins un succès » : P(X ≥ 1) = 1 − P(X = 0) = 1 − (1 − p)ⁿ."
      ],
      q: [
        ["m", "X suit B(10 ; 0,3). E(X) = ?", ["3", "0,3", "2,1", "10"], 0, "E(X) = np = 10 × 0,3 = **3**."],
        ["m", "X suit B(10 ; 0,3). V(X) = ?", ["2,1", "3", "0,21", "7"], 0, "V(X) = np(1 − p) = 10 × 0,3 × 0,7 = **2,1**."],
        ["t", "Une loi binomiale modélise n répétitions identiques et ___.", ["indépendantes", "incompatibles", "successives"], 0, "Indépendance indispensable : schéma de Bernoulli."],
        ["m", "On lance 3 fois une pièce équilibrée. P(au moins un pile) = ?", ["7/8", "1/8", "3/8", "1/2"], 0, "1 − P(aucun pile) = 1 − (1/2)³ = **7/8**."],
        ["v", "V(2X) = 2V(X).", false, "V(aX) = **a²**V(X), donc V(2X) = 4V(X)."],
        ["v", "E(X + Y) = E(X) + E(Y), même si X et Y ne sont pas indépendantes.", true, "La linéarité de l'espérance est toujours vraie. C'est pour la variance que l'indépendance est requise."],
        ["m", "La loi des grands nombres dit que la moyenne d'un grand échantillon :", ["Se rapproche de l'espérance", "Est toujours nulle", "Tend vers l'infini", "Est égale à la variance"], 0, "Plus l'échantillon est grand, plus la moyenne se concentre autour de **E(X)**."],
        ["m", "P_A(B) = ?", ["P(A ∩ B)/P(A)", "P(A ∩ B)/P(B)", "P(A) × P(B)", "P(A) + P(B)"], 0, "Probabilité de B sachant A."],
        ["p", "Associe chaque formule.", [["E(aX + b)", "aE(X) + b"], ["V(aX + b)", "a²V(X)"], ["P(X = k), B(n,p)", "C(n,k)pᵏ(1−p)ⁿ⁻ᵏ"]], "Formules à connaître."]
      ]
    },
    {
      t: "Géométrie dans l'espace : droites et plans", d: "Géométrie",
      f: [
        "- Deux vecteurs sont **colinéaires** si l'un est un multiple de l'autre. Trois vecteurs sont **coplanaires** si l'un s'écrit comme combinaison linéaire des deux autres.",
        "- Trois vecteurs non coplanaires forment une **base** de l'espace.",
        "- Une droite est définie par un point A et un **vecteur directeur** u. Un plan par un point A et deux vecteurs **non colinéaires** u et v.",
        "= Représentation paramétrique de la droite passant par A(xA ; yA ; zA), dirigée par u(a ; b ; c) :\nx = xA + a·t\ny = yA + b·t      (t ∈ ℝ)\nz = zA + c·t",
        "# Positions relatives",
        "- Deux droites : **coplanaires** (sécantes ou parallèles) ou **non coplanaires**.",
        "- Droite et plan : la droite est contenue dans le plan, parallèle au plan, ou sécante en un point.",
        "- Deux plans : parallèles (confondus ou strictement) ou sécants selon une droite.",
        "? Pour montrer que deux droites sont sécantes : résoudre le système formé par leurs représentations paramétriques (avec deux paramètres différents t et s)."
      ],
      q: [
        ["m", "Un vecteur directeur de la droite x = 1 + 2t, y = −t, z = 3 + 4t est :", ["(2 ; −1 ; 4)", "(1 ; 0 ; 3)", "(1 ; −1 ; 1)", "(3 ; −1 ; 7)"], 0, "Ce sont les **coefficients de t**."],
        ["m", "Un point de la droite x = 1 + 2t, y = −t, z = 3 + 4t est :", ["(1 ; 0 ; 3)", "(2 ; −1 ; 4)", "(0 ; 0 ; 0)", "(1 ; 1 ; 1)"], 0, "Pour t = 0 on obtient **(1 ; 0 ; 3)**."],
        ["v", "Deux droites de l'espace non parallèles sont forcément sécantes.", false, "Elles peuvent être **non coplanaires** (ni parallèles ni sécantes)."],
        ["t", "Trois vecteurs non coplanaires forment une ___ de l'espace.", ["base", "droite", "famille liée"], 0, "Tout vecteur s'écrit alors de manière unique avec eux."],
        ["m", "u(2 ; 4 ; −6) et v(1 ; 2 ; −3) sont :", ["Colinéaires", "Orthogonaux", "Non colinéaires", "Opposés"], 0, "u = 2v."],
        ["m", "Deux plans sécants se coupent selon :", ["Une droite", "Un point", "Un plan", "Rien"], 0, "L'intersection de deux plans sécants est une **droite**."],
        ["p", "Associe chaque objet à ce qui le définit.", [["Droite", "Un point et un vecteur directeur"], ["Plan", "Un point et deux vecteurs non colinéaires"], ["Base", "Trois vecteurs non coplanaires"]], "Les éléments de base de la géométrie vectorielle."]
      ]
    },
    {
      t: "Produit scalaire et orthogonalité dans l'espace", d: "Géométrie",
      f: [
        "= Dans un repère orthonormé : u(x ; y ; z), v(x' ; y' ; z')\nu · v = xx' + yy' + zz'\n‖u‖ = √(x² + y² + z²)\nAB = √((xB − xA)² + (yB − yA)² + (zB − zA)²)",
        "- u et v sont **orthogonaux** ⇔ u · v = 0.",
        "- Une droite est **orthogonale à un plan** si elle est orthogonale à deux droites sécantes de ce plan.",
        "- Un **vecteur normal** n à un plan est orthogonal à tous les vecteurs du plan.",
        "= Plan de vecteur normal n(a ; b ; c) : équation cartésienne ax + by + cz + d = 0",
        "- Le **projeté orthogonal** H de M sur un plan P est le point de P tel que (MH) ⊥ P. La distance de M à P est MH.",
        "? Méthode : pour trouver H, on écrit la droite passant par M dirigée par n, puis on cherche son intersection avec P."
      ],
      q: [
        ["m", "u(1 ; 2 ; 3) · v(2 ; 0 ; −1) = ?", ["−1", "5", "1", "0"], 0, "1×2 + 2×0 + 3×(−1) = **−1**."],
        ["m", "La norme de u(2 ; 1 ; 2) est :", ["3", "5", "9", "√5"], 0, "√(4 + 1 + 4) = √9 = **3**."],
        ["t", "Deux vecteurs sont orthogonaux si leur produit scalaire est ___.", ["nul", "égal à 1", "négatif"], 0, "u ⊥ v ⇔ u · v = 0."],
        ["m", "Un vecteur normal au plan 2x − y + 3z − 5 = 0 est :", ["(2 ; −1 ; 3)", "(2 ; 1 ; 3)", "(−5 ; 0 ; 0)", "(1 ; 1 ; 1)"], 0, "On lit les coefficients **a, b, c**."],
        ["v", "Une droite orthogonale à une seule droite d'un plan est orthogonale au plan.", false, "Il faut qu'elle soit orthogonale à **deux droites sécantes** du plan."],
        ["m", "Le point A(1 ; 1 ; 1) appartient-il au plan x + y + z − 3 = 0 ?", ["Oui", "Non"], 0, "1 + 1 + 1 − 3 = 0 : **oui**."],
        ["p", "Associe chaque notion à sa caractérisation.", [["Orthogonalité", "u · v = 0"], ["Vecteur normal", "Orthogonal à tout vecteur du plan"], ["Projeté orthogonal", "Point du plan le plus proche"]], "Vocabulaire de l'orthogonalité."]
      ]
    }
  ]
});
