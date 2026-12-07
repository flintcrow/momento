# Activer la correction des copies par IA

BacQuest peut noter une copie photographiée grâce à un modèle d'IA qui lit les images. Ce modèle est hébergé par NVIDIA, qui l'offre gratuitement aux développeurs avec un quota de crédits. Il te faut une **clé d'API** personnelle. Compte environ 5 minutes.

## 1. Créer un compte NVIDIA

1. Va sur [build.nvidia.com](https://build.nvidia.com/).
2. Clique sur **Login**, puis crée un compte gratuit (adresse e-mail ou compte Google).
3. Confirme ton adresse e-mail. Si on te le propose, rejoins le **NVIDIA Developer Program** (gratuit).

## 2. Générer ta clé

1. Une fois connecté, clique sur ton profil en haut à droite, puis sur **API Keys**.
2. Clique sur **Generate API Key**, donne-lui un nom (par exemple `BacQuest`) et valide.
3. Copie la clé affichée. Elle commence par `nvapi-`.

> Ta clé est personnelle : ne la publie pas et ne la donne à personne. Si elle fuite, supprime-la dans **API Keys** et génères-en une autre.

## 3. La coller dans BacQuest

1. Dans l'app, ouvre **Profil**, puis **Réglages**.
2. Dans « Correction des copies par IA », colle ta clé.
3. Laisse le modèle par défaut : `meta/llama-3.2-90b-vision-instruct`.
4. Appuie sur **Tester**. Le message « Connexion réussie » doit s'afficher.

La clé est enregistrée uniquement sur ton téléphone. BacQuest ne l'envoie qu'à `integrate.api.nvidia.com`, au moment d'une correction.

## 4. Faire corriger une copie

1. Onglet **Réviser**, puis **Corriger ma copie en photo** (ou « Terminer l'épreuve » à la fin du mode examen).
2. Choisis la matière et recopie l'intitulé du sujet.
3. Prends une photo par page : copie à plat, sans ombre, en lumière du jour.
4. Appuie sur **Corriger avec l'IA**. La note arrive en 10 à 60 secondes, avec tes points forts et quoi améliorer.

## En cas de problème

| Message | Que faire |
|---|---|
| Erreur 401 ou 403 | La clé est fausse ou expirée : génères-en une nouvelle. |
| Erreur 404 | Le modèle n'existe plus. Sur build.nvidia.com, cherche un modèle « vision » (par exemple un modèle Llama Vision ou Phi Vision), copie son identifiant et colle-le dans le champ « Modèle ». |
| Erreur 413 | Photos trop lourdes : prends moins de pages à la fois. |
| Erreur 429 | Quota gratuit atteint : attends un peu ou réessaie demain. |
| « L'IA n'a pas pu lire la copie » | Reprends des photos plus nettes et écris plus lisiblement. |

## Limites

- La note est **indicative** : une IA peut se tromper, surtout sur une écriture difficile ou en maths. Compare toujours avec un corrigé.
- L'offre gratuite de NVIDIA a des quotas, et ses conditions peuvent changer.
- Sans clé, l'app propose une **auto-correction guidée** par critères, qui fonctionne hors ligne.
