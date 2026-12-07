/* Momento : questions à réponse tapée (calculs, équations) et exercices corrigés pas à pas.
   Complète les unités existantes (ajout à la fin, sans changer leur ordre).
   Question : ["n", énoncé, réponse attendue, explication, options]  (voir mathq.js)
   Exercice : { t: titre, e: énoncé, s: [ { q: question, a: réponse, h: indice, c: correction, o: options } ] } */
(function () {
  const X = { kb: "x" }, N = { kb: "num" };
  const P = (o) => Object.assign({ kb: "num", rel: 0.01 }, o || {});   // physique : 1 % de tolérance
  const DATA = {
    maths: [
      { q: [
        ["n", "Suite arithmétique : u₀ = 3 et raison r = 4. Calcule u₁₀.", "43", "uₙ = u₀ + n·r = 3 + 10 × 4 = 43.", N],
        ["n", "Suite géométrique : u₀ = 5 et raison q = 2. Calcule u₄.", "80", "uₙ = u₀ × qⁿ = 5 × 2⁴ = 80.", N],
        ["n", "Limite de (3n + 1)/(n + 2) quand n tend vers +∞ ?", "3", "On factorise par n : (3 + 1/n)/(1 + 2/n) tend vers 3/1 = 3.", N],
        ["n", "Calcule la somme 1 + 2 + 3 + … + 100.", "5050", "1 + 2 + … + n = n(n + 1)/2 = 100 × 101 / 2 = 5050.", N]],
        x: { t: "Suite arithmético-géométrique", e: "On définit u₀ = 2 et, pour tout n, uₙ₊₁ = 0,5·uₙ + 3.", s: [
          { q: "Calcule u₁.", a: "4", h: "Remplace uₙ par u₀ = 2.", c: "u₁ = 0,5 × 2 + 3 = 4." },
          { q: "Calcule u₂.", a: "5", c: "u₂ = 0,5 × 4 + 3 = 5." },
          { q: "On pose vₙ = uₙ − 6. La suite (vₙ) est géométrique : quelle est sa raison ?", a: "0.5", h: "Exprime vₙ₊₁ en fonction de vₙ.", c: "vₙ₊₁ = uₙ₊₁ − 6 = 0,5·uₙ − 3 = 0,5(uₙ − 6) = 0,5·vₙ : raison 0,5." },
          { q: "Calcule v₀.", a: "-4", c: "v₀ = u₀ − 6 = 2 − 6 = −4." },
          { q: "Quelle est la limite de (uₙ) ?", a: "6", h: "Comme 0 < 0,5 < 1, que devient vₙ ?", c: "vₙ = −4 × 0,5ⁿ tend vers 0, donc uₙ = vₙ + 6 tend vers 6." }] } },
      { q: [
        ["n", "Limite de (2x² + 1)/(x² − 3) quand x tend vers +∞ ?", "2", "On factorise par x² : le quotient tend vers 2/1 = 2.", N],
        ["n", "Limite de (x² − 4)/(x − 2) quand x tend vers 2 ?", "4", "x² − 4 = (x − 2)(x + 2), donc le quotient vaut x + 2, qui tend vers 4.", N],
        ["n", "Limite de e^(−x) quand x tend vers +∞ ?", "0", "e^(−x) = 1/eˣ et eˣ tend vers +∞, donc e^(−x) tend vers 0.", N],
        ["n", "Équation de l'asymptote horizontale de f(x) = (5x − 2)/(x + 1) en +∞ : y = ?", "5", "Le quotient des termes de plus haut degré donne 5x/x = 5 : asymptote y = 5.", N]],
        x: { t: "Étude d'une fonction rationnelle", e: "Soit f(x) = (3x − 1)/(x + 2), définie pour x ≠ −2.", s: [
          { q: "Quelle est la valeur interdite ?", a: "-2", c: "Le dénominateur x + 2 s'annule pour x = −2." },
          { q: "Calcule f(0).", a: "-1/2", c: "f(0) = (0 − 1)/(0 + 2) = −1/2." },
          { q: "Résous f(x) = 0.", a: "1/3", h: "Un quotient est nul quand son numérateur est nul.", c: "3x − 1 = 0, donc x = 1/3." },
          { q: "Limite de f(x) quand x tend vers +∞ ?", a: "3", c: "Termes de plus haut degré : 3x/x = 3." }] } },
      { q: [
        ["n", "Dérivée de f(x) = x³ − 5x + 2 : f'(x) = ?", "3x^2-5", "La dérivée de xⁿ est n·xⁿ⁻¹ : 3x² − 5.", X],
        ["n", "Dérivée de f(x) = (2x + 1)² : f'(x) = ?", "8x+4", "(u²)' = 2u·u' = 2(2x + 1) × 2 = 8x + 4.", X],
        ["n", "f(x) = x² − 6x + 1. Abscisse du minimum de f ?", "3", "f'(x) = 2x − 6 s'annule en x = 3, et f' passe de négatif à positif.", N],
        ["n", "Équation de la tangente à f(x) = x² au point d'abscisse 1 : y = ?", "2x-1", "y = f'(1)(x − 1) + f(1) = 2(x − 1) + 1 = 2x − 1.", X]],
        x: { t: "Variations et convexité", e: "Soit f(x) = x³ − 3x + 1 sur ℝ.", s: [
          { q: "Calcule f'(x).", a: "3x^2-3", c: "f'(x) = 3x² − 3.", o: X },
          { q: "Résous f'(x) = 0 (sépare les solutions par « ; »).", a: "{-1;1}", h: "3x² − 3 = 3(x² − 1).", c: "x² = 1, donc x = −1 ou x = 1." },
          { q: "Calcule f(−1), la valeur du maximum local.", a: "3", c: "f(−1) = −1 + 3 + 1 = 3." },
          { q: "Calcule f(1), la valeur du minimum local.", a: "-1", c: "f(1) = 1 − 3 + 1 = −1." },
          { q: "f''(x) = 6x. Abscisse du point d'inflexion ?", a: "0", c: "f'' s'annule et change de signe en x = 0 : la courbe passe de concave à convexe." }] } },
      { q: [
        ["n", "Calcule ln(e³).", "3", "ln et exp sont réciproques : ln(eᵃ) = a.", N],
        ["n", "Résous ln(x) = 2. x = ?", "e^2", "ln(x) = 2 équivaut à x = e² (environ 7,39).", N],
        ["n", "Dérivée de f(x) = ln(x² + 1) : f'(x) = ?", "2x/(x^2+1)", "(ln u)' = u'/u = 2x/(x² + 1).", X],
        ["n", "ln(8) = k·ln(2). k = ?", "3", "8 = 2³, donc ln(8) = 3·ln(2).", N]],
        x: { t: "Minimum d'une fonction avec ln", e: "Soit f(x) = x − ln(x) sur ]0 ; +∞[.", s: [
          { q: "Calcule f'(x).", a: "1-1/x", c: "f'(x) = 1 − 1/x = (x − 1)/x.", o: X },
          { q: "Pour quelle valeur de x a-t-on f'(x) = 0 ?", a: "1", c: "1 − 1/x = 0 donne x = 1." },
          { q: "Calcule f(1), le minimum de f.", a: "1", c: "f(1) = 1 − ln(1) = 1 − 0 = 1. Donc f(x) ≥ 1, autrement dit ln(x) ≤ x − 1." },
          { q: "Calcule f(e) (valeur exacte).", a: "e-1", c: "f(e) = e − ln(e) = e − 1." }] } },
      { q: [
        ["n", "Dérivée de f(x) = e^(3x) : f'(x) = ?", "3e^(3x)", "(e^u)' = u'·e^u = 3e^(3x).", X],
        ["n", "Résous eˣ = 5. x = ?", "ln(5)", "eˣ = 5 équivaut à x = ln(5) (environ 1,61).", N],
        ["n", "Dérivée de f(x) = x·eˣ : f'(x) = ?", "(x+1)e^x", "(uv)' = u'v + uv' = eˣ + x·eˣ = (x + 1)eˣ.", X],
        ["n", "Calcule e⁰ + e^(ln 4).", "5", "e⁰ = 1 et e^(ln 4) = 4.", N]],
        x: { t: "Étude de (x − 1)eˣ", e: "Soit f(x) = (x − 1)eˣ sur ℝ.", s: [
          { q: "Calcule f'(x).", a: "x*e^x", h: "Dérivée d'un produit.", c: "f'(x) = 1·eˣ + (x − 1)eˣ = x·eˣ.", o: X },
          { q: "Pour quelle valeur de x a-t-on f'(x) = 0 ?", a: "0", c: "eˣ > 0, donc x·eˣ = 0 seulement pour x = 0." },
          { q: "Calcule f(0), le minimum de f.", a: "-1", c: "f(0) = (0 − 1)e⁰ = −1." },
          { q: "Résous f(x) = 0.", a: "1", c: "eˣ ≠ 0, donc x − 1 = 0 et x = 1." }] } },
      { q: [
        ["n", "Une primitive de f(x) = 3x² + 2x (constante nulle) : F(x) = ?", "x^3+x^2", "Une primitive de xⁿ est xⁿ⁺¹/(n + 1) : x³ + x².", X],
        ["n", "Une primitive de f(x) = e^(2x) (constante nulle) : F(x) = ?", "e^(2x)/2", "Une primitive de e^(ax) est e^(ax)/a.", X],
        ["n", "Solution de y' = 2y telle que y(0) = 3 : y(x) = ?", "3e^(2x)", "Les solutions de y' = ay sont C·e^(ax). y(0) = C = 3.", X],
        ["n", "Solution constante de y' = −y + 4 : y = ?", "4", "Si y est constante, y' = 0, donc −y + 4 = 0 et y = 4.", N]],
        x: { t: "Équation différentielle y' = ay + b", e: "On étudie (E) : y' = −2y + 6, avec y(0) = 5.", s: [
          { q: "Quelle est la solution constante de (E) ?", a: "3", c: "0 = −2y + 6 donne y = 3." },
          { q: "Les solutions sont y(x) = C·e^(−2x) + 3. Trouve C avec y(0) = 5.", a: "2", c: "y(0) = C + 3 = 5, donc C = 2." },
          { q: "Écris la solution y(x).", a: "2e^(-2x)+3", c: "y(x) = 2e^(−2x) + 3.", o: X },
          { q: "Limite de y(x) quand x tend vers +∞ ?", a: "3", c: "e^(−2x) tend vers 0 : y tend vers la solution constante 3." }] } },
      { q: [
        ["n", "Calcule l'intégrale de 0 à 2 de 3x² dx.", "8", "Primitive x³ : 2³ − 0³ = 8.", N],
        ["n", "Calcule l'intégrale de 0 à 1 de eˣ dx (valeur exacte).", "e-1", "[eˣ] de 0 à 1 = e¹ − e⁰ = e − 1.", N],
        ["n", "Calcule l'intégrale de 1 à e de 1/x dx.", "1", "[ln x] de 1 à e = ln(e) − ln(1) = 1.", N],
        ["n", "Valeur moyenne de f(x) = 2x sur [0 ; 4] ?", "4", "(1/4) × intégrale de 0 à 4 de 2x dx = (1/4) × 16 = 4.", N]],
        x: { t: "Aire sous une parabole", e: "Soit f(x) = 4 − x².", s: [
          { q: "Résous f(x) = 0 (sépare par « ; »).", a: "{-2;2}", c: "x² = 4, donc x = −2 ou x = 2." },
          { q: "Une primitive F de f (constante nulle) ?", a: "4x-x^3/3", c: "F(x) = 4x − x³/3.", o: X },
          { q: "Calcule l'intégrale de −2 à 2 de f(x) dx (valeur exacte).", a: "32/3", h: "F(2) − F(−2).", c: "F(2) = 8 − 8/3 = 16/3 et F(−2) = −16/3 : 16/3 + 16/3 = 32/3 unités d'aire." },
          { q: "Valeur moyenne de f sur [−2 ; 2] ?", a: "8/3", c: "(1/4) × 32/3 = 8/3." }] } },
      { q: [
        ["n", "Calcule cos(π/3).", "1/2", "Valeur remarquable : cos(π/3) = 1/2.", N],
        ["n", "Calcule sin(π/6) + cos(0).", "3/2", "1/2 + 1 = 3/2.", N],
        ["n", "Dérivée de f(x) = sin(2x) : f'(x) = ?", "2cos(2x)", "(sin u)' = u'·cos u = 2cos(2x).", X],
        ["n", "Période de la fonction x ↦ cos(2x) ?", "pi", "cos(2(x + π)) = cos(2x + 2π) = cos(2x) : période π.", N]],
        x: { t: "Maximum de cos x + sin x", e: "Soit f(x) = cos(x) + sin(x) sur [0 ; π].", s: [
          { q: "Calcule f(0).", a: "1", c: "f(0) = 1 + 0 = 1." },
          { q: "Calcule f'(x).", a: "cos(x)-sin(x)", c: "f'(x) = −sin(x) + cos(x).", o: X },
          { q: "Sur [0 ; π], f'(x) = 0 pour x = ?", a: "pi/4", h: "cos(x) = sin(x).", c: "cos(x) = sin(x) sur [0 ; π] pour x = π/4." },
          { q: "Calcule f(π/4), le maximum (valeur exacte).", a: "sqrt(2)", c: "√2/2 + √2/2 = √2 (environ 1,41)." }] } },
      { q: [
        ["n", "Combien d'anagrammes du mot MATH (4 lettres distinctes) ?", "24", "4! = 4 × 3 × 2 × 1 = 24.", N],
        ["n", "Calcule le coefficient binomial « 2 parmi 5 ».", "10", "5!/(2!·3!) = 10.", N],
        ["n", "Combien de codes à 4 chiffres (de 0 à 9, répétitions permises) ?", "10000", "10⁴ = 10 000.", N],
        ["n", "Tirages ordonnés sans remise de 3 objets parmi 8 ?", "336", "8 × 7 × 6 = 336.", N]],
        x: { t: "Former des équipes", e: "Une classe compte 20 élèves.", s: [
          { q: "Combien de façons de choisir 2 délégués (sans ordre) ?", a: "190", c: "« 2 parmi 20 » = 20 × 19 / 2 = 190." },
          { q: "Combien de façons de choisir un président et un trésorier (ordre important) ?", a: "380", c: "20 × 19 = 380 (2 fois plus, car l'ordre compte)." },
          { q: "Combien de comités de 3 élèves ?", a: "1140", c: "« 3 parmi 20 » = 20 × 19 × 18 / 6 = 1140." }] } },
      { q: [
        ["n", "X suit la loi binomiale B(10 ; 0,5). Calcule E(X).", "5", "E(X) = n·p = 10 × 0,5 = 5.", N],
        ["n", "X suit B(4 ; 0,5). Calcule P(X = 4).", "1/16", "P(X = 4) = 0,5⁴ = 1/16 = 0,0625.", N],
        ["n", "X suit B(100 ; 0,2). Calcule V(X).", "16", "V(X) = n·p·(1 − p) = 100 × 0,2 × 0,8 = 16.", N],
        ["n", "A et B indépendants, P(A) = 0,3 et P(B) = 0,5. Calcule P(A ∩ B).", "0.15", "Indépendants : P(A ∩ B) = P(A) × P(B) = 0,15.", N]],
        x: { t: "Loi binomiale", e: "Un QCM a 5 questions. Un élève répond au hasard : chaque réponse est juste avec la probabilité 0,2. X = nombre de bonnes réponses.", s: [
          { q: "Calcule P(X = 0) (à 0,001 près).", a: "0.32768", h: "Aucune bonne réponse : 0,8 à la puissance 5.", c: "P(X = 0) = 0,8⁵ ≈ 0,328.", o: { kb: "num", tol: 0.001 } },
          { q: "Calcule P(X ≥ 1) (à 0,001 près).", a: "0.67232", c: "P(X ≥ 1) = 1 − P(X = 0) ≈ 0,672.", o: { kb: "num", tol: 0.001 } },
          { q: "Calcule E(X).", a: "1", c: "E(X) = 5 × 0,2 = 1 bonne réponse en moyenne." },
          { q: "Calcule V(X).", a: "0.8", c: "V(X) = 5 × 0,2 × 0,8 = 0,8." }] } },
      { q: [
        ["n", "A(1 ; 2 ; 3) et B(4 ; 0 ; 5). Coordonnée z du vecteur AB ?", "2", "zB − zA = 5 − 3 = 2.", N],
        ["n", "A(1 ; 2 ; 3) et B(3 ; 6 ; −1). Coordonnée y du milieu I de [AB] ?", "4", "(2 + 6)/2 = 4.", N],
        ["n", "Droite d : x = 1 + 2t, y = 3 − t, z = t. Abscisse x du point de paramètre t = 2 ?", "5", "x = 1 + 2 × 2 = 5.", N],
        ["n", "Plan P : 2x − y + z − 4 = 0. Le point A(1 ; 1 ; z) est dans P pour z = ?", "3", "2 − 1 + z − 4 = 0, donc z = 3.", N]],
        x: { t: "Intersection d'une droite et d'un plan", e: "Droite d : x = 1 + t, y = 2t, z = 3 − t. Plan P : x + y + z = 10.", s: [
          { q: "On remplace x, y, z dans l'équation de P : 4 + 2t = 10. Trouve t.", a: "3", h: "(1 + t) + 2t + (3 − t) = 4 + 2t.", c: "2t = 6, donc t = 3." },
          { q: "Abscisse x du point d'intersection ?", a: "4", c: "x = 1 + 3 = 4." },
          { q: "Ordonnée y ?", a: "6", c: "y = 2 × 3 = 6." },
          { q: "Cote z ?", a: "0", c: "z = 3 − 3 = 0. Le point est (4 ; 6 ; 0), et 4 + 6 + 0 = 10 : il est bien dans P." }] } },
      { q: [
        ["n", "u(1 ; 2 ; 3) et v(4 ; −1 ; 2). Calcule u · v.", "8", "1 × 4 + 2 × (−1) + 3 × 2 = 8.", N],
        ["n", "Norme du vecteur u(2 ; 3 ; 6) ?", "7", "√(4 + 9 + 36) = √49 = 7.", N],
        ["n", "u(1 ; 2 ; −1) et v(3 ; a ; 1). Pour quelle valeur de a sont-ils orthogonaux ?", "-1", "u · v = 3 + 2a − 1 = 0, donc a = −1.", N],
        ["n", "Plan de vecteur normal n(1 ; −2 ; 3) passant par A(1 ; 1 ; 1) : x − 2y + 3z + d = 0. d = ?", "-2", "1 − 2 + 3 + d = 0, donc d = −2.", N]],
        x: { t: "Angle dans un triangle de l'espace", e: "A(1 ; 0 ; 2), B(3 ; 1 ; 0) et C(1 ; 2 ; 1).", s: [
          { q: "AB(2 ; 1 ; −2) et AC(0 ; 2 ; −1). Calcule AB · AC.", a: "4", c: "2 × 0 + 1 × 2 + (−2) × (−1) = 4." },
          { q: "Calcule la longueur AB.", a: "3", c: "√(4 + 1 + 4) = 3." },
          { q: "Calcule la longueur AC (valeur exacte).", a: "sqrt(5)", c: "√(0 + 4 + 1) = √5." },
          { q: "cos(BAC) = AB · AC / (AB × AC). Valeur exacte ?", a: "4/(3sqrt(5))", c: "4/(3√5) ≈ 0,596, donc l'angle BAC mesure environ 53°." }] } }
    ],
    pc: [
      { q: [
        ["n", "[H₃O⁺] = 1,0 × 10⁻³ mol/L. pH = ?", "3", "pH = −log[H₃O⁺] = 3.", N],
        ["n", "pH = 9. Concentration [H₃O⁺] en mol/L ?", "1e-9", "[H₃O⁺] = 10^(−pH) = 10⁻⁹ mol/L. Écris 10^-9.", P({ u: "mol/L" })],
        ["n", "Couple AH/A⁻ de pKa = 4,8, à pH = 5,8. Rapport [A⁻]/[AH] ?", "10", "pH = pKa + log([A⁻]/[AH]), donc le rapport vaut 10^(5,8 − 4,8) = 10.", P()],
        ["n", "pH d'une solution d'acide fort à 0,01 mol/L ?", "2", "Acide fort : [H₃O⁺] = c = 10⁻², donc pH = 2.", N]],
        x: { t: "Acide éthanoïque", e: "Une solution d'acide éthanoïque (pKa = 4,8) a un pH de 3,8.", s: [
          { q: "Calcule [H₃O⁺] en mol/L.", a: "10^(-3.8)", h: "[H₃O⁺] = 10^(−pH).", c: "[H₃O⁺] = 10^(−3,8) ≈ 1,6 × 10⁻⁴ mol/L.", o: P({ rel: 0.03, u: "mol/L" }) },
          { q: "Calcule le rapport [A⁻]/[AH].", a: "0.1", c: "10^(pH − pKa) = 10^(−1) = 0,1 : l'acide AH prédomine.", o: P() },
          { q: "À quel pH a-t-on [A⁻] = [AH] ?", a: "4.8", c: "Quand les deux formes sont égales, pH = pKa = 4,8.", o: P() }] } },
      { q: [
        ["n", "Titrage : Cb = 0,10 mol/L, Véq = 12,0 mL, Va = 20,0 mL, réaction mole à mole. Ca en mol/L ?", "0.06", "Ca·Va = Cb·Véq, donc Ca = 0,10 × 12,0 / 20,0 = 0,060 mol/L.", P({ u: "mol/L" })],
        ["n", "Loi de Beer-Lambert A = k·c, k = 250 L/mol, A = 0,50. c en mol/L ?", "0.002", "c = A/k = 0,50/250 = 2,0 × 10⁻³ mol/L.", P({ u: "mol/L" })],
        ["n", "On dilue 10 fois une solution à 0,50 mol/L. Nouvelle concentration en mol/L ?", "0.05", "0,50/10 = 0,050 mol/L.", P({ u: "mol/L" })],
        ["n", "n = C·V avec C = 0,20 mol/L et V = 50 mL. n en mol ?", "0.01", "V = 0,050 L, donc n = 0,20 × 0,050 = 0,010 mol.", P({ u: "mol" })]],
        x: { t: "Titrage acide-base", e: "On titre Va = 10,0 mL d'acide chlorhydrique par de la soude à Cb = 0,100 mol/L. L'équivalence est obtenue pour Véq = 15,0 mL.", s: [
          { q: "Quantité d'ions HO⁻ versée à l'équivalence, en mol ?", a: "0.0015", h: "n = Cb × Véq, avec Véq en litres.", c: "0,100 × 0,0150 = 1,50 × 10⁻³ mol.", o: P({ u: "mol" }) },
          { q: "Concentration Ca de l'acide, en mol/L ?", a: "0.15", c: "À l'équivalence n(H₃O⁺) = n(HO⁻), donc Ca = 1,50 × 10⁻³ / 0,0100 = 0,150 mol/L.", o: P({ u: "mol/L" }) },
          { q: "pH à l'équivalence (acide fort, base forte, 25 °C) ?", a: "7", c: "La solution ne contient plus que de l'eau et des ions spectateurs : pH = 7.", o: N }] } },
      { q: [
        ["n", "[A]₀ = 0,80 mol/L. Concentration [A] au temps de demi-réaction ?", "0.4", "Par définition, à t½ la moitié du réactif a disparu : 0,40 mol/L.", P({ u: "mol/L" })],
        ["n", "Réaction d'ordre 1, k = 0,020 s⁻¹. t½ = ln 2 / k, en s ?", "34.66", "ln 2 / 0,020 ≈ 34,7 s.", P({ u: "s" })],
        ["n", "[A] passe de 0,50 à 0,30 mol/L en 40 s. Vitesse moyenne de disparition, en mol/L/s ?", "0.005", "0,20/40 = 5,0 × 10⁻³ mol/L/s.", P()],
        ["n", "Ordre 1 : fraction de réactif restant après 3 temps de demi-réaction ?", "1/8", "(1/2)³ = 1/8.", N]],
        x: { t: "Loi de vitesse d'ordre 1", e: "Réaction d'ordre 1 : [A](t) = [A]₀·e^(−kt), avec [A]₀ = 0,10 mol/L et k = 0,050 min⁻¹.", s: [
          { q: "Calcule t½ en minutes.", a: "13.86", c: "t½ = ln 2 / k ≈ 13,9 min.", o: P({ u: "min" }) },
          { q: "Calcule [A] à t = 20 min, en mol/L.", a: "0.1*e^(-1)", h: "k·t = 0,050 × 20 = 1.", c: "[A] = 0,10 × e⁻¹ ≈ 0,037 mol/L.", o: P({ rel: 0.02, u: "mol/L" }) },
          { q: "Concentration après 2 temps de demi-réaction, en mol/L ?", a: "0.025", c: "0,10/4 = 0,025 mol/L.", o: P({ u: "mol/L" }) }] } },
      { q: [
        ["n", "Uranium 238 → noyau fils + particule α (⁴He). Nombre de masse A du noyau fils ?", "234", "Conservation du nombre de masse : 238 − 4 = 234.", N],
        ["n", "Le carbone 14 (Z = 6) subit une désintégration β⁻. Numéro atomique Z du noyau fils ?", "7", "β⁻ : un neutron devient un proton, Z augmente de 1 (azote 14).", N],
        ["n", "Fraction N/N₀ de noyaux restants après 2 demi-vies ?", "1/4", "(1/2)² = 1/4.", N],
        ["n", "t½ = 5730 ans. Durée (en années) pour que N = N₀/8 ?", "17190", "N₀/8 correspond à 3 demi-vies : 3 × 5730 = 17 190 ans.", P({ u: "ans" })]],
        x: { t: "Iode 131 en médecine", e: "Un échantillon d'iode 131 a une activité initiale A₀ = 8000 Bq. Demi-vie : 8 jours.", s: [
          { q: "Activité après 16 jours, en Bq ?", a: "2000", c: "16 jours = 2 demi-vies : 8000/4 = 2000 Bq.", o: P({ u: "Bq" }) },
          { q: "Activité après 24 jours, en Bq ?", a: "1000", c: "3 demi-vies : 8000/8 = 1000 Bq.", o: P({ u: "Bq" }) },
          { q: "Constante radioactive λ = ln 2 / t½, en jour⁻¹ (à 0,001 près) ?", a: "ln(2)/8", c: "λ ≈ 0,0866 jour⁻¹.", o: { kb: "num", tol: 0.001 } },
          { q: "Au bout de combien de jours l'activité vaut-elle 500 Bq ?", a: "32", c: "8000/500 = 16 = 2⁴ : 4 demi-vies, soit 32 jours.", o: P({ u: "jours" }) }] } },
      { q: [
        ["n", "A + B ⇌ C avec [A] = 0,1, [B] = 0,4 et [C] = 0,2 mol/L. Quotient de réaction Q ?", "5", "Q = [C]/([A][B]) = 0,2/(0,1 × 0,4) = 5.", P()],
        ["n", "Une pile débite I = 0,20 A pendant 10 min. Charge Q en coulombs ?", "120", "Q = I·Δt = 0,20 × 600 = 120 C.", P({ u: "C" })],
        ["n", "Q = 965 C et F = 96 500 C/mol. Quantité d'électrons échangés, en mol ?", "0.01", "n(e⁻) = Q/F = 0,010 mol.", P({ u: "mol" })],
        ["n", "Cu²⁺ + 2e⁻ → Cu. Pour 0,020 mol d'électrons, quantité de cuivre formé en mol ?", "0.01", "Il faut 2 électrons par atome de cuivre : 0,020/2 = 0,010 mol.", P({ u: "mol" })]],
        x: { t: "Électrolyse : dépôt de cuivre", e: "On réalise une électrolyse à I = 0,50 A pendant 3860 s. À la cathode : Cu²⁺ + 2e⁻ → Cu. F = 96 500 C/mol, M(Cu) = 63,5 g/mol.", s: [
          { q: "Charge électrique Q en coulombs ?", a: "1930", c: "Q = 0,50 × 3860 = 1930 C.", o: P({ u: "C" }) },
          { q: "Quantité d'électrons, en mol ?", a: "0.02", c: "1930/96 500 = 0,020 mol.", o: P({ u: "mol" }) },
          { q: "Quantité de cuivre déposé, en mol ?", a: "0.01", c: "0,020/2 = 0,010 mol.", o: P({ u: "mol" }) },
          { q: "Masse de cuivre déposé, en g ?", a: "0.635", c: "m = n × M = 0,010 × 63,5 = 0,635 g.", o: P({ u: "g" }) }] } },
      { q: [
        ["n", "Un objet de 2 kg subit une force résultante de 10 N. Accélération en m/s² ?", "5", "Deuxième loi de Newton : a = F/m = 5 m/s².", P({ u: "m/s²" })],
        ["n", "Chute libre sans vitesse initiale, g = 9,8 m/s². Vitesse après 2 s, en m/s ?", "19.6", "v = g·t = 9,8 × 2 = 19,6 m/s.", P({ u: "m/s" })],
        ["n", "Poids d'une masse de 50 kg (g = 9,8 N/kg), en N ?", "490", "P = m·g = 490 N.", P({ u: "N" })],
        ["n", "Chute libre d'une hauteur h = 4,9 m sans vitesse initiale (g = 9,8). Durée de chute en s ?", "1", "h = ½·g·t², donc t = √(2h/g) = √1 = 1 s.", P({ u: "s" })]],
        x: { t: "Lancer vertical", e: "Une balle est lancée verticalement vers le haut à v₀ = 19,6 m/s. On néglige les frottements ; g = 9,8 m/s².", s: [
          { q: "Durée pour atteindre le sommet, en s ?", a: "2", h: "Au sommet, la vitesse est nulle : v = v₀ − g·t.", c: "t = v₀/g = 2 s.", o: P({ u: "s" }) },
          { q: "Hauteur maximale atteinte, en m ?", a: "19.6", c: "h = v₀·t − ½·g·t² = 39,2 − 19,6 = 19,6 m.", o: P({ u: "m" }) },
          { q: "Durée totale du vol (retour au point de départ), en s ?", a: "4", c: "La descente dure autant que la montée : 2 × 2 = 4 s.", o: P({ u: "s" }) },
          { q: "Vitesse (valeur) au retour au point de départ, en m/s ?", a: "19.6", c: "Sans frottements, l'énergie mécanique se conserve : on retrouve 19,6 m/s.", o: P({ u: "m/s" }) }] } },
      { q: [
        ["n", "Lumière de fréquence f = 5,0 × 10¹⁴ Hz (c = 3,0 × 10⁸ m/s). Longueur d'onde en m ?", "6e-7", "λ = c/f = 6,0 × 10⁻⁷ m (600 nm). Écris 6*10^-7.", P({ u: "m" })],
        ["n", "Onde sonore : λ = 2,0 m et f = 170 Hz. Célérité en m/s ?", "340", "v = λ·f = 340 m/s.", P({ u: "m/s" })],
        ["n", "Diffraction : λ = 600 nm, fente a = 0,10 mm. Écart angulaire θ = λ/a, en rad ?", "0.006", "θ = 600 × 10⁻⁹ / 1,0 × 10⁻⁴ = 6,0 × 10⁻³ rad.", P({ u: "rad" })],
        ["n", "Interférences : λ = 500 nm, D = 2,0 m, b = 0,50 mm. Interfrange i = λD/b, en m ?", "0.002", "i = 500 × 10⁻⁹ × 2,0 / 5,0 × 10⁻⁴ = 2,0 × 10⁻³ m.", P({ u: "m" })]],
        x: { t: "Diffraction d'un laser", e: "Un laser (λ = 650 nm) éclaire une fente de largeur a = 0,20 mm. L'écran est à D = 2,0 m.", s: [
          { q: "Écart angulaire θ = λ/a, en rad ?", a: "0.00325", c: "θ = 650 × 10⁻⁹ / 2,0 × 10⁻⁴ = 3,25 × 10⁻³ rad.", o: P({ u: "rad" }) },
          { q: "Largeur de la tache centrale L = 2·D·θ, en m ?", a: "0.013", c: "L = 2 × 2,0 × 3,25 × 10⁻³ = 1,3 × 10⁻² m (1,3 cm).", o: P({ u: "m" }) },
          { q: "Si la fente est deux fois plus fine, nouvelle largeur L en m ?", a: "0.026", c: "θ est inversement proportionnel à a : L double, 2,6 cm.", o: P({ u: "m" }) }] } },
      { q: [
        ["n", "R = 10 kΩ et C = 100 µF. Constante de temps τ = RC, en s ?", "1", "τ = 10⁴ × 10⁻⁴ = 1 s.", P({ u: "s" })],
        ["n", "Condensateur C = 2,0 µF sous u = 5,0 V. Charge q en coulombs ?", "1e-5", "q = C·u = 1,0 × 10⁻⁵ C.", P({ u: "C" })],
        ["n", "Charge d'un circuit RC : rapport u(τ)/E (à 0,01 près) ?", "1-e^(-1)", "u(τ) = E(1 − e⁻¹) ≈ 0,63 E.", { kb: "num", tol: 0.01 }],
        ["n", "Rapport u(5τ)/E (à 0,01 près) ?", "1-e^(-5)", "1 − e⁻⁵ ≈ 0,99 : au bout de 5τ, le condensateur est considéré comme chargé.", { kb: "num", tol: 0.01 }]],
        x: { t: "Charge d'un condensateur", e: "R = 1,0 kΩ, C = 470 µF, générateur E = 12 V. Le condensateur est initialement déchargé.", s: [
          { q: "Constante de temps τ, en s ?", a: "0.47", c: "τ = 1000 × 470 × 10⁻⁶ = 0,47 s.", o: P({ u: "s" }) },
          { q: "Tension u(τ), en V ?", a: "12*(1-e^(-1))", c: "u(τ) = 12 × (1 − e⁻¹) ≈ 7,6 V.", o: P({ u: "V" }) },
          { q: "Date t à laquelle u = E/2, en s ?", a: "0.47*ln(2)", h: "Résous 1 − e^(−t/τ) = 1/2.", c: "t = τ·ln 2 ≈ 0,33 s.", o: P({ rel: 0.02, u: "s" }) },
          { q: "Énergie stockée une fois chargé, ½·C·E², en J ?", a: "0.03384", c: "0,5 × 470 × 10⁻⁶ × 144 ≈ 3,4 × 10⁻² J.", o: P({ u: "J" }) }] } },
      { q: [
        ["n", "Chauffer 2 kg d'eau (c = 4180 J/kg/K) de 10 °C. Énergie Q en J ?", "83600", "Q = m·c·ΔT = 2 × 4180 × 10 = 83 600 J.", P({ u: "J" })],
        ["n", "Mur : ΔT = 20 K et résistance thermique R = 0,05 K/W. Flux thermique en W ?", "400", "Φ = ΔT/R = 400 W.", P({ u: "W" })],
        ["n", "Un radiateur de 1000 W fonctionne 5 min. Énergie en J ?", "300000", "E = P·Δt = 1000 × 300 = 300 000 J.", P({ u: "J" })],
        ["n", "Un gaz reçoit W = 200 J et cède 50 J de chaleur (Q = −50 J). Variation ΔU en J ?", "150", "Premier principe : ΔU = W + Q = 150 J.", P({ u: "J" })]],
        x: { t: "Bouilloire électrique", e: "On chauffe 1,5 kg d'eau de 20 °C à 80 °C avec une bouilloire de 2000 W. c(eau) = 4180 J/kg/K.", s: [
          { q: "Énergie reçue par l'eau, en J ?", a: "376200", c: "Q = 1,5 × 4180 × 60 = 376 200 J.", o: P({ u: "J" }) },
          { q: "Durée de chauffe si toute l'énergie électrique va dans l'eau, en s ?", a: "188.1", c: "Δt = Q/P = 376 200 / 2000 ≈ 188 s.", o: P({ u: "s" }) },
          { q: "Durée réelle si le rendement est de 80 %, en s ?", a: "235.125", c: "Δt = 376 200 / (0,80 × 2000) ≈ 235 s.", o: P({ u: "s" }) }] } },
      { q: [
        ["n", "Pression supplémentaire à 10 m sous l'eau (ρ = 1000 kg/m³, g = 9,8), en Pa ?", "98000", "Δp = ρ·g·h = 98 000 Pa (environ 1 bar).", P({ u: "Pa" })],
        ["n", "Poussée d'Archimède sur un objet de 2,0 L totalement immergé dans l'eau (g = 9,8), en N ?", "19.6", "F = ρ·V·g = 1000 × 0,0020 × 9,8 = 19,6 N.", P({ u: "N" })],
        ["n", "Débit volumique : section S = 2 × 10⁻⁴ m² et vitesse v = 3 m/s, en m³/s ?", "6e-4", "D = S·v = 6 × 10⁻⁴ m³/s.", P({ u: "m³/s" })],
        ["n", "Conservation du débit : S₂ = S₁/4 et v₁ = 2 m/s. v₂ en m/s ?", "8", "S₁·v₁ = S₂·v₂, donc v₂ = 4 × 2 = 8 m/s.", P({ u: "m/s" })]],
        x: { t: "Rétrécissement d'un tuyau", e: "De l'eau (ρ = 1000 kg/m³) circule à v₁ = 1,5 m/s dans un tuyau horizontal de section 4,0 cm², qui se rétrécit à 1,0 cm².", s: [
          { q: "Débit volumique, en m³/s ?", a: "6e-4", h: "Convertis 4,0 cm² en m².", c: "D = 4,0 × 10⁻⁴ × 1,5 = 6,0 × 10⁻⁴ m³/s.", o: P({ u: "m³/s" }) },
          { q: "Vitesse dans la partie étroite, en m/s ?", a: "6", c: "v₂ = D/S₂ = 6,0 × 10⁻⁴ / 1,0 × 10⁻⁴ = 6,0 m/s.", o: P({ u: "m/s" }) },
          { q: "Chute de pression p₁ − p₂ = ½·ρ·(v₂² − v₁²), en Pa ?", a: "16875", c: "0,5 × 1000 × (36 − 2,25) ≈ 1,7 × 10⁴ Pa : la pression baisse là où l'eau accélère (effet Venturi).", o: P({ u: "Pa" }) }] } }
    ],
    mexp: [
      { q: [
        ["n", "Module du nombre complexe 3 + 4i ?", "5", "|3 + 4i| = √(9 + 16) = 5.", N],
        ["n", "Partie réelle de (1 + 2i)(3 − i) ?", "5", "3 − i + 6i − 2i² = 3 + 5i + 2 = 5 + 5i.", N],
        ["n", "Argument de i (en radians, dans ]−π ; π]) ?", "pi/2", "i est sur l'axe imaginaire positif : arg(i) = π/2.", N],
        ["n", "Partie imaginaire de 1/i ?", "-1", "1/i = −i (on multiplie par −i en haut et en bas).", N]],
        x: { t: "Puissance d'un complexe", e: "Soit z = 1 + i√3.", s: [
          { q: "Module de z ?", a: "2", c: "√(1 + 3) = 2." },
          { q: "Argument de z (en radians) ?", a: "pi/3", c: "cos θ = 1/2 et sin θ = √3/2, donc θ = π/3." },
          { q: "Partie réelle de z³ ?", a: "-8", h: "z³ = 2³·e^(iπ).", c: "z³ = 8·e^(iπ) = −8." },
          { q: "Partie imaginaire de z³ ?", a: "0", c: "z³ = −8 est un réel : partie imaginaire nulle." }] } },
      { q: [
        ["n", "PGCD(84 ; 36) ?", "12", "84 = 2 × 36 + 12 et 36 = 3 × 12 : PGCD = 12.", N],
        ["n", "Reste de la division euclidienne de 2026 par 7 ?", "3", "7 × 289 = 2023 et 2026 − 2023 = 3.", N],
        ["n", "Plus petit entier x > 0 tel que 17x ≡ 1 (mod 5) ?", "3", "17 ≡ 2 (mod 5) et 2 × 3 = 6 ≡ 1 (mod 5).", N],
        ["n", "Nombre de diviseurs positifs de 36 ?", "9", "36 = 2² × 3² : (2 + 1)(2 + 1) = 9 diviseurs.", N]],
        x: { t: "Identité de Bézout", e: "On cherche des entiers u et v tels que 35u + 12v = 1.", s: [
          { q: "Reste de la division de 35 par 12 ?", a: "11", c: "35 = 2 × 12 + 11." },
          { q: "PGCD(35 ; 12) ?", a: "1", c: "12 = 1 × 11 + 1, puis 11 = 11 × 1 : PGCD = 1, donc 35 et 12 sont premiers entre eux." },
          { q: "En remontant l'algorithme : 1 = 12 − 11 = 12 − (35 − 2 × 12). On prend u = −1 : trouve v.", a: "3", c: "1 = 3 × 12 − 35, soit u = −1 et v = 3. Vérification : −35 + 36 = 1." }] } },
      { q: [
        ["n", "Déterminant de la matrice [[2 ; 1] ; [3 ; 4]] ?", "5", "2 × 4 − 1 × 3 = 5.", N],
        ["n", "M = [[1 ; 2] ; [3 ; 4]]. Coefficient en ligne 1, colonne 1 de M² ?", "7", "1 × 1 + 2 × 3 = 7.", N],
        ["n", "Chaîne de Markov à 2 états, P = [[0,9 ; 0,1] ; [0,2 ; 0,8]]. Probabilité stationnaire de l'état 1 ?", "2/3", "π₁ = 0,2/(0,1 + 0,2) = 2/3.", N],
        ["n", "Un graphe a 5 arêtes. Somme des degrés de ses sommets ?", "10", "Chaque arête compte deux fois : 2 × 5 = 10.", N]],
        x: { t: "Météo et chaîne de Markov", e: "Deux états : beau (B) et pluie (P). Matrice de transition [[0,7 ; 0,3] ; [0,4 ; 0,6]] (ligne = état du jour). Aujourd'hui il fait beau.", s: [
          { q: "Probabilité qu'il fasse beau demain ?", a: "0.7", c: "On lit la ligne B : 0,7." },
          { q: "Probabilité qu'il fasse beau dans 2 jours ?", a: "0.61", h: "B puis B, ou P puis B.", c: "0,7 × 0,7 + 0,3 × 0,4 = 0,49 + 0,12 = 0,61." },
          { q: "Probabilité stationnaire de B ?", a: "4/7", c: "π(B) = 0,4/(0,3 + 0,4) = 4/7 ≈ 0,57." }] } }
    ],
    mcomp: [
      { q: [
        ["n", "1000 € placés à 3 % par an (intérêts composés). Capital après 2 ans, en € ?", "1060.9", "1000 × 1,03² = 1060,90 €.", P({ u: "€" })],
        ["n", "Une hausse de 20 % suivie d'une baisse de 20 %. Coefficient multiplicateur global ?", "0.96", "1,2 × 0,8 = 0,96, soit une baisse de 4 %.", N],
        ["n", "Suite arithmétique u₀ = 50 et raison 12. Calcule u₁₀.", "170", "50 + 10 × 12 = 170.", N],
        ["n", "Une hausse totale de 44 % en 2 ans correspond à quel taux annuel moyen, en % ?", "20", "√1,44 = 1,2, soit 20 % par an.", P({ u: "%" })]],
        x: { t: "Croissance d'une population", e: "Une ville compte 2000 habitants et gagne 5 % par an. uₙ = population après n années.", s: [
          { q: "Calcule u₁.", a: "2100", c: "2000 × 1,05 = 2100." },
          { q: "Calcule u₅ (à l'unité près).", a: "2552.56", c: "2000 × 1,05⁵ ≈ 2553.", o: { kb: "num", tol: 1 } },
          { q: "Au bout de combien d'années la population dépasse-t-elle 3000 ?", a: "9", h: "Cherche n tel que 1,05ⁿ > 1,5.", c: "1,05⁸ ≈ 1,477 et 1,05⁹ ≈ 1,551 : au bout de 9 ans." }] } },
      { q: [
        ["n", "X prend les valeurs 0, 1 et 2 avec les probabilités 0,2 ; 0,5 et 0,3. Calcule E(X).", "1.1", "0 × 0,2 + 1 × 0,5 + 2 × 0,3 = 1,1.", N],
        ["n", "X suit la loi uniforme sur [0 ; 10]. P(X ≤ 3) ?", "0.3", "Longueur de [0 ; 3] divisée par 10 : 0,3.", N],
        ["n", "X suit la loi exponentielle de paramètre λ = 0,5. E(X) ?", "2", "E(X) = 1/λ = 2.", N],
        ["n", "Même loi (λ = 0,5) : P(X > 2), à 0,001 près ?", "e^(-1)", "P(X > t) = e^(−λt) = e⁻¹ ≈ 0,368.", { kb: "num", tol: 0.001 }]],
        x: { t: "Un jeu est-il équitable ?", e: "On gagne 10 € avec la probabilité 0,1, 2 € avec la probabilité 0,3, et on perd 3 € sinon.", s: [
          { q: "Probabilité de perdre ?", a: "0.6", c: "1 − 0,1 − 0,3 = 0,6." },
          { q: "Espérance du gain, en € ?", a: "-0.2", c: "10 × 0,1 + 2 × 0,3 − 3 × 0,6 = 1 + 0,6 − 1,8 = −0,2 € : le jeu est défavorable." },
          { q: "Variance du gain ?", a: "16.56", h: "V = E(X²) − E(X)².", c: "E(X²) = 100 × 0,1 + 4 × 0,3 + 9 × 0,6 = 16,6, donc V = 16,6 − 0,04 = 16,56." }] } },
      { q: [
        ["n", "Moyenne des valeurs x : 1, 2, 3, 4, 5 ?", "3", "(1 + 2 + 3 + 4 + 5)/5 = 3.", N],
        ["n", "Droite d'ajustement y = 2x + 1. Prévision pour x = 7 ?", "15", "2 × 7 + 1 = 15.", N],
        ["n", "Moyenne des valeurs y : 2, 4, 5, 4, 5 ?", "4", "20/5 = 4.", N],
        ["n", "Une droite passe par le point moyen G(3 ; 4) et a pour ordonnée à l'origine 1. Coefficient directeur ?", "1", "4 = 3a + 1, donc a = 1.", N]],
        x: { t: "Ajustement affine", e: "Séries : x = 1, 2, 3, 4 et y = 3, 5, 7, 9.", s: [
          { q: "Moyenne x̄ ?", a: "2.5", c: "10/4 = 2,5." },
          { q: "Moyenne ȳ ?", a: "6", c: "24/4 = 6." },
          { q: "Les points sont alignés : coefficient directeur a de la droite ?", a: "2", c: "y augmente de 2 quand x augmente de 1." },
          { q: "Ordonnée à l'origine b ?", a: "1", c: "6 = 2 × 2,5 + b, donc b = 1 : y = 2x + 1." },
          { q: "Prévision pour x = 10 ?", a: "21", c: "2 × 10 + 1 = 21." }] } }
    ]
  };
  (window.COURSES || []).forEach(c => {
    const d = DATA[c.id]; if (!d) return;
    d.forEach((u, i) => {
      const unit = c.units[i]; if (!unit) return;
      unit.q.push(...u.q);
      if (u.x) (unit.x = unit.x || []).push(u.x);
    });
  });
})();
