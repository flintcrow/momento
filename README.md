<p align="center"><img src="build/icon/icon.png" width="96" alt="Mascotte de Momento"></p>

<h1 align="center">Momento</h1>

<p align="center"><b>Réviser toute la terminale générale en autonomie, comme sur Duolingo.</b><br>
Pour les candidats libres, sans prof et sans CNED.</p>

<p align="center"><a href="https://flintcrow.github.io/momento/Momento.apk"><b>Télécharger l'APK</b></a> · <a href="docs/GUIDE-IA.md">Activer la correction par IA</a> · <a href="#construire-lapk">Construire l'APK</a></p>

<p align="center">
<img src="docs/screens/1-parcours.png" width="180" alt="Parcours de leçons">
<img src="docs/screens/2-fiche.png" width="180" alt="Fiche de cours annotée">
<img src="docs/screens/3-reviser.png" width="180" alt="Onglet Réviser">
<img src="docs/screens/4-mode-examen.png" width="180" alt="Mode examen">
</p>

## Ce que fait l'app

- **Momento Intelligence, un coach qui s'adapte à l'élève** :
  - **Diagnostic de départ** : chaque matière est évaluée, chapitre par chapitre, et l'app en tire un bilan de niveau.
  - **Maîtrise sur 100 % pour chaque chapitre** : elle va de « Non maîtrisé » à « Très bien maîtrisé ». Seules les réponses la font monter, pas la lecture ni les vidéos. Elle baisse quand un chapitre n'est plus révisé, et il faut réussir une révision un autre jour pour atteindre « Maîtrisé ».
  - **Détection des lacunes** : chapitres faibles, erreurs répétitives, notions qui s'oublient, matières qui coûtent des points.
  - **Programme du jour** : l'élève choisit son temps (15 min à 2 h). Momento choisit les cours, vidéos, exercices, révisions et erreurs à retravailler, puis recalcule le programme après chaque séance.
  - **Révisions espacées par chapitre** : plus un chapitre est solide, plus la révision suivante est espacée.
  - **Tableau de bord « Mon objectif bac »** : moyenne estimée en fourchette avec son évolution, objectif, progression par matière, chapitres maîtrisés et à revoir, historique des bacs blancs, prochaines révisions. L'estimation reste indicative, jamais une garantie.

- **Tout le programme de terminale** : philosophie, histoire-géographie, enseignement scientifique, anglais, EMC, grand oral, les 12 spécialités et les options (maths expertes, maths complémentaires, espagnol). 126 unités et plus de 800 questions.
- **Leçons courtes façon Duolingo** : QCM, vrai/faux, textes à trous, paires à relier. Cœurs, XP, série de jours, quêtes et badges.
- **Cours et fiches de révision** pour chaque unité, avec un code couleur : notions importantes en rouge, exemples en vert, à retenir surligné. Une vidéo YouTube choisie pour chaque cours.
- **Évaluations notées** sur 20 par unité, et bacs blancs express en QCM.
- **Calculs à écrire soi-même** : en maths et en physique-chimie, des questions où l'on tape le résultat (nombre, fraction, expression, solutions d'une équation), avec un clavier de symboles. Les réponses équivalentes sont acceptées (2x+3 = 3+2x).
- **Exercices corrigés pas à pas** : des problèmes type bac découpés en étapes, avec indice et correction détaillée de chaque calcul.
- **Entraînement à l'oral** : grand oral et langues, avec chrono, enregistrement au micro, réécoute, questions du jury et grille d'évaluation officielle. Avec une clé NVIDIA, l'IA commente le contenu de l'exposé.
- **Bacs blancs officiels** : les sujets 2026 de métropole de chaque spécialité (PDF du ministère), la philosophie 2025 et 2026, des liens vers des corrigés et des sujets d'entraînement au format de l'épreuve.
- **Mode examen** : écran noir, chrono dans un anneau bleu qui se vide au fil de l'épreuve, app épinglée sur l'écran. Impossible de quitter avant 1 h 30.
- **Présentation au premier démarrage** : 8 écrans à faire défiler qui montrent chaque partie de l'app (à revoir depuis les Réglages).
- **Correction de copie en photo** : photographie ta copie, une IA de vision (NVIDIA, gratuite) te donne une note, tes points forts et quoi améliorer. Sans clé, une grille d'auto-correction guidée.
- **Rappel quotidien** par notification si tu n'as pas révisé depuis environ 22 h.
- **Mode sombre**, 100 % hors ligne (sauf vidéos et correction IA), aucune publicité, aucun compte.

## Installer

1. Télécharge `Momento.apk` depuis la [page du projet](https://flintcrow.github.io/momento/).
2. Sur Android 8 ou plus récent, ouvre le fichier et autorise l'installation depuis cette source.
3. Au premier lancement, choisis tes spécialités et options, puis autorise les notifications.

## Activer la correction par IA

La note des copies utilise l'API gratuite de NVIDIA. Il te faut une clé personnelle : suis le [guide pas à pas](docs/GUIDE-IA.md). La clé reste sur ton téléphone et n'est envoyée qu'à NVIDIA.

## Bon à savoir

- **Le mode examen utilise l'épinglage d'écran d'Android.** Il empêche d'ouvrir d'autres apps ou les notifications, mais Android laisse toujours une sortie (appui long sur Retour + Aperçu). C'est un outil de discipline, pas un verrou infaillible.
- **La note de l'IA est indicative.** Compare-la toujours avec un corrigé. L'offre gratuite NVIDIA a des quotas.
- **L'app ne remplace pas l'entraînement à l'écrit.** Compose de vraies copies avec le mode examen et fais-les corriger.

## Mises à jour

À chaque modification acceptée sur `main`, GitHub reconstruit et signe l'APK, puis publie le site (voir [docs/MAINTENANCE.md](docs/MAINTENANCE.md)) :

- **Les cours** se mettent à jour tout seuls : l'app télécharge les nouveaux cours au démarrage (s'il y a du réseau) et les affiche au lancement suivant. Hors ligne, elle garde la dernière version.
- **L'app** elle-même affiche « Nouvelle version » avec un bouton de téléchargement : il suffit d'installer par-dessus, la progression est gardée.

## Construire l'APK

Aucun SDK Android n'est nécessaire : tout est fait en Python pur (manifeste binaire, ressources, bytecode DEX assemblé à la main, signature APK v2).

```bash
pip install cryptography
python3 build/make_apk.py web build/icon/icon.png dist/Momento.apk keys
python3 build/verify_apk.py dist/Momento.apk   # vérification facultative
```

Au premier lancement, une clé de signature est créée dans `keys/`. **Garde-la précieusement et ne la publie jamais** (elle est dans `.gitignore`) : chaque mise à jour doit être signée avec la même clé, sinon Android refuse de l'installer par-dessus. Pense à augmenter `VERSION_CODE` dans `build/make_apk.py` à chaque version.

## Structure

| Dossier | Contenu |
|---|---|
| `web/` | L'application : `index.html`, `style.css`, `app.js` (moteur), `exam.js` (bacs blancs, mode examen, correction) |
| `web/content/` | Un fichier par matière, plus `videos.js` (vidéos et sources) et `annales.js` (sujets du bac) |
| `build/` | `make_apk.py`, `app_dex.py` (code Java natif : WebView, épinglage, caméra, notifications), `dexasm.py` (assembleur DEX), `verify_apk.py` |
| `docs/` | Page GitHub Pages, guide IA, captures |

## Contribuer

Lis d'abord [CONTRIBUTING.md](CONTRIBUTING.md). En bref :

Les cours se trouvent dans `web/content/*.js`. Chaque unité suit ce format :

```js
{ t: "Titre", d: "Thème", f: [ /* lignes de la fiche */ ], q: [ /* questions */ ] }
```

Lignes de fiche : `# titre`, `- puce`, `> citation`, `! à retenir`, `= formule`, `? méthode`, avec `**gras**`, `_italique_`.

Questions :

- QCM : `["m", "Question", ["A", "B", "C"], indexBonneRéponse, "explication"]`
- Vrai/faux : `["v", "Affirmation", true, "explication"]`
- Texte à trous : `["t", "Phrase avec ___", ["mot1", "mot2"], indexBonneRéponse, "explication"]`
- Paires : `["p", "Consigne", [["gauche", "droite"], ...], "explication"]`

Pour ajouter un sujet de bac blanc, ajoute une entrée dans `web/content/annales.js` avec le lien vers le PDF officiel. Les corrections de contenu sont les bienvenues : ouvre une issue ou une pull request.

## Licence

Code sous licence [MIT](LICENSE). Police DM Sans sous licence OFL. Les sujets officiels appartiennent au ministère de l'Éducation nationale : l'app renvoie vers leurs PDF publics.
