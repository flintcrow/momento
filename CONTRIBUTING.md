# Contribuer à Momento

Merci de vouloir améliorer Momento ! Chaque modification acceptée part directement sur le téléphone de tous les élèves. Il faut donc qu'elle soit juste et qu'elle ne casse rien.

## Corriger ou compléter un cours

Les cours sont dans `web/content/` (un fichier par matière). Format d'une unité :

```js
{ t: "Titre", d: "Thème", f: [ /* lignes de la fiche */ ], q: [ /* questions */ ] }
```

Règles importantes :

- **N'insère pas une unité au milieu et ne change pas l'ordre des unités.** La progression des élèves est enregistrée par numéro d'unité : ajoute les nouvelles unités **à la fin** de la matière.
- **Ne change pas l'identifiant `id` d'une matière.**
- Indique tes sources (programme officiel, manuel, cours d'un professeur) dans la description de ta pull request.
- Vérifie que la page `web/index.html` s'ouvre sans erreur dans un navigateur.

## Questions de calcul et exercices pas à pas

Dans `web/content/calcul.js` :

- Question à réponse tapée : `["n", "énoncé", "réponse", "explication", { u: "unité", tol: 0.01, rel: 0.01, kb: "num" }]`. La réponse peut être un nombre (`"7/2"`, `"-1.5"`), une expression (`"3x^2+2"`, `"2exp(2x)"`) ou un ensemble de solutions (`"{2;3}"`). Les réponses équivalentes sont acceptées.
- Exercice : `{ t: "titre", e: "énoncé", s: [ { q: "question", a: "réponse", h: "indice", c: "correction" } ] }`.
- Évite le caractère `_` dans les textes (il passe en italique) : utilise les indices Unicode (u₀, uₙ).
- Vérifie chaque valeur numérique deux fois : une réponse fausse est pire qu'une question absente.

## Ajouter un sujet de bac blanc

Ajoute une entrée dans `web/content/annales.js`, avec le lien vers le PDF officiel du ministère quand il existe.

## Modifier l'app

Le moteur est dans `web/app.js` et `web/exam.js`, le code Android dans `build/app_dex.py`. Si tu changes le format des cours (nouveaux champs obligatoires, structure différente), augmente `CONTENT_API` dans `build/make_apk.py` : les anciennes versions de l'app ignoreront alors les cours au nouveau format au lieu de planter.

## Pour le mainteneur

Avant d'accepter une pull request, relis le contenu en entier : après la fusion, la nouvelle version est publiée automatiquement. Voir [docs/MAINTENANCE.md](docs/MAINTENANCE.md).
