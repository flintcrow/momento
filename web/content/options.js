/* Options et enseignements communs complémentaires : maths expertes, maths complémentaires, espagnol LVB, EMC */
(window.COURSES = window.COURSES || []).push(
{
  id: "mexp", name: "Mathématiques expertes", short: "Maths expertes", icon: "∑", color: "#0369A1", cat: "opt",
  units: [
    {
      t: "Nombres complexes", d: "Complexes",
      f: [
        "- On introduit un nombre **i** tel que **i² = −1**. Tout complexe s'écrit **z = a + ib** (forme algébrique), a = Re(z), b = Im(z).",
        "- **Conjugué** : z̄ = a − ib. On a z·z̄ = a² + b².",
        "= Module : |z| = √(a² + b²)\nForme trigonométrique : z = r(cos θ + i sin θ)\nForme exponentielle : z = r·e^(iθ)   (r = |z|, θ = arg z)",
        "- Produit : on **multiplie les modules** et on **additionne les arguments**. Formule de **Moivre** : (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ).",
        "- Équation az² + bz + c = 0 avec Δ < 0 : deux solutions conjuguées z = (−b ± i√(−Δ)) / (2a).",
        "- Les **racines n-ièmes de l'unité** sont les e^(2ikπ/n), k = 0, …, n − 1. Ex. : pour n = 4 : 1, i, −1, −i.",
        "! Interprétation géométrique : z ↔ point du plan ; |z_B − z_A| = AB."
      ],
      q: [
        ["m", "i² vaut :", ["−1", "1", "i", "0"], 0, "Définition du nombre i."],
        ["m", "Le module de z = 3 + 4i est :", ["5", "7", "25", "1"], 0, "√(9 + 16) = 5."],
        ["t", "Le conjugué de 2 + 5i est 2 ___ 5i.", ["−", "+", "×"], 0, "On change le signe de la partie imaginaire."],
        ["v", "Pour multiplier deux complexes sous forme exponentielle, on additionne les arguments.", true, "r·e^(iθ) × r'·e^(iθ') = rr'·e^(i(θ+θ'))."],
        ["m", "Les solutions de z² + 1 = 0 sont :", ["i et −i", "1 et −1", "0", "Aucune"], 0, "z² = −1."],
        ["p", "Associe la forme à son écriture.", [["Algébrique", "a + ib"], ["Exponentielle", "r·e^(iθ)"], ["Trigonométrique", "r(cos θ + i sin θ)"]], "Trois écritures d'un complexe."]
      ]
    },
    {
      t: "Arithmétique", d: "Arithmétique",
      f: [
        "- **Division euclidienne** : pour a entier et b > 0, il existe un unique couple (q, r) tel que **a = bq + r** avec **0 ≤ r < b**.",
        "- **Congruence** : a ≡ b [n] si a et b ont le même reste dans la division par n (n divise a − b). Ex. : 17 ≡ 2 [5].",
        "- **PGCD** : calculé par l'**algorithme d'Euclide** (divisions successives ; le dernier reste non nul est le PGCD).",
        "- **Théorème de Bézout** : a et b sont **premiers entre eux** ⇔ il existe u, v entiers tels que **au + bv = 1**.",
        "- **Théorème de Gauss** : si a divise bc et si a et b sont premiers entre eux, alors a divise c.",
        "- **Petit théorème de Fermat** : si p est premier et ne divise pas a, alors a^(p−1) ≡ 1 [p].",
        "! Tout entier ≥ 2 se décompose de façon unique en produit de nombres premiers. Ex. : 60 = 2² × 3 × 5."
      ],
      q: [
        ["m", "17 ≡ ? [5]", ["2", "3", "5", "1"], 0, "17 = 5 × 3 + 2."],
        ["m", "PGCD(48, 18) = ?", ["6", "3", "18", "2"], 0, "48 = 2 × 18 + 12 ; 18 = 1 × 12 + 6 ; 12 = 2 × 6 + 0."],
        ["t", "a et b sont premiers entre eux ⇔ au + bv = ___.", ["1", "0", "ab"], 0, "Théorème de Bézout."],
        ["v", "60 = 2² × 3 × 5.", true, "Décomposition en facteurs premiers."],
        ["p", "Associe le théorème à son énoncé.", [["Bézout", "au + bv = 1"], ["Gauss", "a | bc et pgcd(a,b) = 1 ⇒ a | c"], ["Fermat", "a^(p−1) ≡ 1 [p]"]], "Les grands théorèmes d'arithmétique."]
      ]
    },
    {
      t: "Matrices, graphes et chaînes de Markov", d: "Graphes et matrices",
      f: [
        "- Une **matrice** est un tableau de nombres. Produit de matrices : ligne × colonne (attention, en général **AB ≠ BA**).",
        "- La **matrice d'adjacence** d'un graphe à n sommets : coefficient 1 si une arête relie i à j. Le coefficient (i, j) de **Aⁿ** donne le **nombre de chemins de longueur n** de i à j.",
        "- **Chaîne de Markov** : système qui passe d'un état à un autre avec des probabilités fixes, résumées dans une **matrice de transition** P (chaque ligne a pour somme 1).",
        "- Si πₙ est la loi à l'étape n (vecteur ligne) : **πₙ₊₁ = πₙ·P**, donc πₙ = π₀·Pⁿ.",
        "- Un **état stable** π vérifie **π = π·P**. Ex. : la répartition à long terme entre deux opérateurs téléphoniques."
      ],
      q: [
        ["v", "Pour deux matrices carrées A et B, on a toujours AB = BA.", false, "Le produit matriciel n'est pas commutatif en général."],
        ["t", "Dans une matrice de transition, la somme de chaque ligne vaut ___.", ["1", "0", "n"], 0, "Ce sont des probabilités."],
        ["m", "Le coefficient (i, j) de A³ (A matrice d'adjacence) donne :", ["Le nombre de chemins de longueur 3 de i à j", "La distance de i à j", "Le degré de i", "Rien"], 0, "Propriété des puissances de la matrice d'adjacence."],
        ["m", "Un état stable π vérifie :", ["π = π·P", "π = 0", "P = 1", "π·P = 2π"], 0, "La loi ne change plus d'une étape à l'autre."],
        ["m", "Si πₙ₊₁ = πₙ·P, alors πₙ = ", ["π₀·Pⁿ", "n·π₀", "Pⁿ", "π₀ + nP"], 0, "Récurrence immédiate."]
      ]
    }
  ]
},
{
  id: "mcomp", name: "Mathématiques complémentaires", short: "Maths comp.", icon: "📈", color: "#0891B2", cat: "opt",
  units: [
    {
      t: "Suites et modèles d'évolution", d: "Suites",
      f: [
        "- **Suite arithmétique** : uₙ₊₁ = uₙ + r ; uₙ = u₀ + n·r (évolution linéaire).",
        "- **Suite géométrique** : uₙ₊₁ = q·uₙ ; uₙ = u₀·qⁿ (évolution exponentielle). Ex. : une hausse de 3 % par an : q = 1,03.",
        "- **Suite arithmético-géométrique** : uₙ₊₁ = a·uₙ + b. On utilise une suite auxiliaire vₙ = uₙ − ℓ avec ℓ = b/(1 − a), qui est géométrique.",
        "- Limites : qⁿ → 0 si 0 < q < 1 ; qⁿ → +∞ si q > 1.",
        "! Taux d'évolution t ⇔ coefficient multiplicateur 1 + t."
      ],
      q: [
        ["m", "Une hausse de 5 % correspond à un coefficient :", ["1,05", "0,05", "5", "0,95"], 0, "1 + 5/100."],
        ["t", "Une suite géométrique modélise une évolution ___.", ["exponentielle", "linéaire", "constante"], 0, "uₙ = u₀·qⁿ."],
        ["m", "uₙ₊₁ = 0,5uₙ + 4. La limite ℓ vérifie ℓ = 0,5ℓ + 4, donc ℓ =", ["8", "4", "2", "0"], 0, "0,5ℓ = 4."],
        ["v", "Si 0 < q < 1, qⁿ tend vers 0.", true, "Ex. : 0,9ⁿ → 0."],
        ["p", "Associe la suite à sa formule explicite.", [["Arithmétique", "u₀ + n·r"], ["Géométrique", "u₀·qⁿ"]], "Formules explicites."]
      ]
    },
    {
      t: "Lois de probabilité", d: "Probabilités",
      f: [
        "= Loi binomiale B(n, p) : P(X = k) = C(n,k)·pᵏ·(1 − p)ⁿ⁻ᵏ ; E(X) = np\nLoi géométrique G(p) : P(X = k) = (1 − p)ᵏ⁻¹·p ; E(X) = 1/p\nLoi uniforme sur [a ; b] : P(c ≤ X ≤ d) = (d − c)/(b − a)\nLoi exponentielle E(λ) : P(X ≤ t) = 1 − e^(−λt) ; E(X) = 1/λ",
        "- La **loi géométrique** donne le rang du **premier succès**. Ex. : le nombre de lancers pour obtenir le premier 6 (p = 1/6, en moyenne 6 lancers).",
        "- La **loi exponentielle** modélise une durée de vie **sans vieillissement** (« sans mémoire »). Ex. : la désintégration d'un noyau radioactif.",
        "! Pour une loi continue, P(X = a) = 0 : on calcule des probabilités d'intervalles (aires sous la densité)."
      ],
      q: [
        ["m", "En moyenne, combien de lancers pour obtenir le premier 6 ?", ["6", "3", "1", "36"], 0, "Loi géométrique, E = 1/p = 6."],
        ["t", "La loi exponentielle est dite sans ___.", ["mémoire", "variance", "densité"], 0, "Pas de vieillissement."],
        ["m", "X suit une loi uniforme sur [0 ; 10]. P(2 ≤ X ≤ 5) =", ["0,3", "0,5", "0,2", "3"], 0, "(5 − 2)/10."],
        ["v", "Pour une loi continue, P(X = a) = 0.", true, "Seuls les intervalles ont une probabilité non nulle."],
        ["p", "Associe la loi à son espérance.", [["B(n, p)", "np"], ["Géométrique G(p)", "1/p"], ["Exponentielle E(λ)", "1/λ"]], "Espérances à connaître."]
      ]
    },
    {
      t: "Statistique à deux variables", d: "Statistiques",
      f: [
        "- Une série (xᵢ ; yᵢ) se représente par un **nuage de points**. Point moyen G(x̄ ; ȳ).",
        "- **Ajustement affine** par la méthode des **moindres carrés** : la droite y = ax + b qui minimise la somme des carrés des écarts verticaux ; elle passe par G.",
        "- **Coefficient de corrélation** r (entre −1 et 1) : plus |r| est proche de 1, plus l'ajustement affine est pertinent.",
        "- Si le nuage n'est pas allongé, on peut faire un **changement de variable** (ex. : z = ln y) pour obtenir un ajustement exponentiel.",
        "! Corrélation ne veut pas dire causalité. Ex. : ventes de glaces et coups de soleil augmentent ensemble, à cause de la chaleur."
      ],
      q: [
        ["m", "La droite des moindres carrés passe par :", ["Le point moyen G", "L'origine", "Le premier point", "Le dernier point"], 0, "G(x̄ ; ȳ)."],
        ["v", "Une forte corrélation prouve un lien de cause à effet.", false, "Corrélation ≠ causalité."],
        ["t", "Le coefficient de corrélation r est compris entre −1 et ___.", ["1", "0", "10"], 0, "|r| proche de 1 : bon ajustement affine."],
        ["m", "Pour ajuster un nuage de forme exponentielle, on pose souvent :", ["z = ln y", "z = y²", "z = 1/x", "z = x + y"], 0, "Le nuage (x ; ln y) devient allongé."],
        ["m", "La méthode des moindres carrés minimise :", ["La somme des carrés des écarts", "Le nombre de points", "La moyenne", "Le coefficient r"], 0, "D'où son nom."]
      ]
    }
  ]
},
{
  id: "espagnol", name: "Espagnol (LVB)", short: "Espagnol", icon: "🇪🇸", color: "#D97706", cat: "opt",
  units: [
    {
      t: "Ser, estar et les temps du passé", d: "Gramática",
      f: [
        "- **Ser** : identité, caractéristique essentielle, origine, profession, heure. Ex. : _Soy francés_, _Es médico_.",
        "- **Estar** : état passager, lieu, résultat. Ex. : _Estoy cansado_, _Madrid está en España_.",
        "- **Prétérit** (_pretérito indefinido_) : action passée terminée et datée. Ex. : _Ayer hablé con ella_.",
        "- **Passé composé** (_pretérito perfecto_) : passé proche ou lié au présent. Ex. : _Hoy he comido paella_.",
        "- **Imparfait** : description, habitude dans le passé. Ex. : _Cuando era niño, jugaba al fútbol_.",
        "! Gustar : _me gusta el cine_ (le sujet est la chose aimée) ; _me gustan las películas_."
      ],
      q: [
        ["t", "Madrid ___ en España.", ["está", "es", "son"], 0, "Localisation → **estar**."],
        ["t", "Ayer ___ con mi madre. (hablar, prétérit)", ["hablé", "hablaba", "he hablado"], 0, "« Ayer » : action datée → prétérit."],
        ["m", "« Soy profesor » utilise ser car il s'agit :", ["D'une profession", "D'un état passager", "D'un lieu", "D'une action"], 0, "Ser pour l'identité et la profession."],
        ["v", "L'imparfait sert à décrire et à exprimer l'habitude dans le passé.", true, "Ex. : _jugaba al fútbol_."],
        ["m", "« J'aime les films » se dit :", ["Me gustan las películas", "Me gusta las películas", "Yo gusto las películas", "Me gustas películas"], 0, "Le verbe s'accorde avec la chose aimée."]
      ]
    },
    {
      t: "Le subjonctif et l'expression de l'opinion", d: "Gramática",
      f: [
        "- Le **subjonctif présent** s'emploie après l'expression d'un souhait, d'un ordre, d'un sentiment, d'une nécessité : _quiero que vengas_, _es necesario que estudies_, _ojalá llueva_.",
        "- Après **cuando** + futur : _Cuando sea mayor, viajaré_ (« quand je serai grand »).",
        "- Opinion : _Creo que_ + indicatif ; _No creo que_ + subjonctif. Ex. : _No creo que sea fácil_.",
        "- Connecteurs : _sin embargo_ (cependant), _además_ (de plus), _por eso_ (c'est pourquoi), _en cambio_ (en revanche), _a pesar de_ (malgré).",
        "! Formation : on part de la 1ʳᵉ personne du présent, on inverse la voyelle : hablar → _hable_, comer → _coma_, vivir → _viva_."
      ],
      q: [
        ["t", "Ojalá ___ mañana. (llover)", ["llueva", "llueve", "lloverá"], 0, "_Ojalá_ + subjonctif."],
        ["t", "No creo que ___ fácil.", ["sea", "es", "está"], 0, "Négation de l'opinion → subjonctif."],
        ["m", "« Sin embargo » signifie :", ["Cependant", "De plus", "C'est pourquoi", "Malgré"], 0, "Connecteur d'opposition."],
        ["m", "Cuando ___ mayor, viajaré. (ser)", ["sea", "soy", "seré", "era"], 0, "Cuando + futur → subjonctif présent."],
        ["p", "Associe le connecteur à sa traduction.", [["Además", "De plus"], ["Por eso", "C'est pourquoi"], ["En cambio", "En revanche"]], "Connecteurs utiles à l'écrit."]
      ]
    },
    {
      t: "Repères culturels hispaniques", d: "Cultura",
      f: [
        "- **Guerre civile espagnole** (1936-1939) puis **dictature de Franco** jusqu'à sa mort en **1975** ; **Transition démocratique** et Constitution de **1978**.",
        "- **Picasso**, _Guernica_ (1937) : le bombardement de la ville basque, symbole des horreurs de la guerre.",
        "- Amérique latine : coup d'État de **Pinochet** au Chili (11 septembre **1973**) ; dictature en Argentine (1976-1983) et les **Mères de la place de Mai** qui réclament leurs enfants disparus.",
        "- **Frida Kahlo** (Mexique) : autoportraits, identité, douleur.",
        "- **Gabriel García Márquez**, _Cien años de soledad_ (1967) : le **réalisme magique**.",
        "- Axes du programme : identités et échanges, espace privé et public, art et pouvoir, territoire et mémoire…"
      ],
      q: [
        ["m", "_Guernica_ est peint par :", ["Picasso", "Dalí", "Goya", "Velázquez"], 0, "En 1937."],
        ["t", "Franco meurt en ___.", ["1975", "1939", "1978"], 0, "Début de la Transition démocratique."],
        ["v", "Le coup d'État de Pinochet a eu lieu le 11 septembre 1973.", true, "Contre le président Salvador Allende."],
        ["m", "_Cien años de soledad_ est associé au :", ["Réalisme magique", "Surréalisme", "Romantisme", "Naturalisme"], 0, "Gabriel García Márquez, 1967."],
        ["p", "Associe la personne à son pays.", [["Frida Kahlo", "Mexique"], ["Pinochet", "Chili"], ["García Márquez", "Colombie"]], "Repères culturels."]
      ]
    }
  ]
},
{
  id: "emc", name: "Enseignement moral et civique", short: "EMC", icon: "🗳️", color: "#4338CA", cat: "tronc",
  units: [
    {
      t: "Les fondements de la République", d: "Démocratie",
      f: [
        "- **Article 1ᵉʳ de la Constitution de 1958** : « La France est une République indivisible, laïque, démocratique et sociale. »",
        "- **Déclaration des droits de l'homme et du citoyen** (26 août **1789**) : liberté, égalité en droits, souveraineté nationale, séparation des pouvoirs.",
        "- **Laïcité** : loi du 9 décembre **1905** ; l'État est neutre, garantit la **liberté de conscience** et le libre exercice des cultes.",
        "- Devise : **Liberté, Égalité, Fraternité**. Symboles : drapeau tricolore, Marseillaise, Marianne, 14 juillet.",
        "- Le **Conseil constitutionnel** contrôle la conformité des lois à la Constitution ; depuis 2010, tout justiciable peut le saisir par une **question prioritaire de constitutionnalité** (QPC)."
      ],
      q: [
        ["m", "L'article 1ᵉʳ de la Constitution définit la France comme une République :", ["Indivisible, laïque, démocratique et sociale", "Fédérale et religieuse", "Monarchique", "Présidentielle uniquement"], 0, "Constitution du 4 octobre 1958."],
        ["t", "La Déclaration des droits de l'homme et du citoyen date de ___.", ["1789", "1905", "1958"], 0, "26 août 1789."],
        ["v", "La laïcité interdit aux citoyens d'avoir une religion.", false, "Elle garantit la **liberté de conscience** ; c'est l'État qui est neutre."],
        ["m", "La QPC permet :", ["À un justiciable de contester la constitutionnalité d'une loi", "D'élire le président", "De dissoudre l'Assemblée", "De voter une loi"], 0, "Elle est transmise au Conseil constitutionnel."],
        ["p", "Associe la date au texte.", [["1789", "Déclaration des droits"], ["1905", "Loi de séparation des Églises et de l'État"], ["1958", "Constitution de la Vᵉ République"]], "Textes fondateurs."]
      ]
    },
    {
      t: "Citoyenneté, engagement et défense", d: "Démocratie",
      f: [
        "- Formes de démocratie : **représentative** (élus), **directe** (référendum, art. 11 et 89 de la Constitution), **participative** (consultations, budgets participatifs).",
        "- Droit de vote à **18 ans** depuis **1974** ; vote des femmes depuis 1944 (premier vote en 1945).",
        "- S'engager : associations, **service civique**, partis, syndicats, élections.",
        "- **Défense et sécurité** : la **Journée défense et citoyenneté** (JDC) est obligatoire ; la défense nationale protège le territoire et la population ; engagement dans les réserves.",
        "- Défis de la démocratie : abstention, **désinformation** (fake news), réseaux sociaux, respect des minorités.",
        "! Un citoyen a des **droits** (vote, libertés) et des **devoirs** (respect de la loi, impôt, JDC)."
      ],
      q: [
        ["m", "Le droit de vote à 18 ans existe en France depuis :", ["1974", "1944", "1958", "1981"], 0, "Loi du 5 juillet 1974."],
        ["t", "Le référendum relève de la démocratie ___.", ["directe", "représentative", "participative"], 0, "Le peuple décide lui-même."],
        ["v", "La Journée défense et citoyenneté est obligatoire.", true, "Elle conditionne l'inscription à certains examens avant 25 ans."],
        ["m", "Le service civique est :", ["Un engagement volontaire au service de l'intérêt général", "Une obligation militaire", "Un examen", "Un impôt"], 0, "Ouvert aux 16-25 ans (30 ans en situation de handicap)."],
        ["p", "Associe la forme de démocratie à l'exemple.", [["Représentative", "Élire des députés"], ["Directe", "Référendum"], ["Participative", "Budget participatif"]], "Les formes de démocratie."]
      ]
    }
  ]
}
);
