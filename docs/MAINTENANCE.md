# Maintenance de Momento

## Comment se passe une mise à jour

1. Quelqu'un propose une modification (pull request) et tu l'acceptes, ou tu modifies toi-même la branche `main`.
2. GitHub Actions (onglet **Actions** du dépôt) lance « Construire et publier Momento ». Le processus :
   - construit l'APK et le signe avec ta clé ;
   - exporte les cours dans `data/content.json` ;
   - écrit `version.json` (numéro de version, lien de l'APK, titre du dernier commit comme note de version) ;
   - publie le tout sur https://flintcrow.github.io/momento/.
3. Au démarrage suivant, chaque app installée lit `version.json`. Elle télécharge les nouveaux cours, qui s'appliquent au lancement d'après, et propose la nouvelle version de l'app si le numéro est plus grand.

Le numéro de version vaut `VERSION` + numéro de construction (par exemple `1.5.12`). Pour passer en 1.6, change le contenu du fichier `VERSION`.

## Configuration à faire une seule fois : la clé de signature

GitHub doit signer l'APK avec **la même clé** que les versions déjà installées. Sinon Android refuse la mise à jour. La clé est enregistrée dans les **secrets** du dépôt : elle y est chiffrée, et ni les contributeurs ni les pull requests venues de l'extérieur n'y ont accès.

1. Ouvre le fichier `secrets-github.txt` (fourni à part, **ne le publie jamais**).
2. Sur GitHub, va dans **Settings**, puis **Secrets and variables**, puis **Actions**, puis **New repository secret**.
3. Crée le secret `SIGNING_KEY` et colles-y la valeur indiquée dans le fichier.
4. Crée le secret `SIGNING_CERT` de la même façon.
5. Va dans **Actions**, choisis « Construire et publier Momento », puis **Run workflow**.

Si les secrets manquent, la construction s'arrête avec un message d'erreur, et rien n'est publié.

## Si la clé est perdue

Garde une copie de `keys/` (dans `Momento-sources.zip`) en lieu sûr. Sans elle, une nouvelle clé imposerait à chaque élève de désinstaller l'app, ce qui lui ferait perdre sa progression, puis de réinstaller.

## Sécurité

- Relis chaque pull request avant de l'accepter : elle sera publiée immédiatement.
- Les cours téléchargés par l'app sont des données (JSON), jamais du code. Une modification du moteur (`app.js`, `exam.js`) n'arrive qu'avec une nouvelle APK, que l'élève installe lui-même.
