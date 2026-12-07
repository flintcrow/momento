/* Grand oral — épreuve finale de terminale */
(window.COURSES = window.COURSES || []).push({
  id: "go", name: "Grand oral", short: "Grand oral", icon: "🎤", color: "#DB2777", cat: "tronc",
  units: [
    {
      t: "Le format de l'épreuve", d: "Méthode",
      f: [
        "! Coefficient **10** dans la voie générale. Durée : **20 minutes** de préparation, puis **20 minutes** d'épreuve.",
        "- Tu présentes **deux questions** préparées à l'avance, en lien avec tes **enseignements de spécialité** (pris ensemble ou séparément). Le **jury choisit** l'une des deux.",
        "- Pendant les 20 minutes de préparation, tu peux faire un **support** (feuille de notes) ; tu peux le remettre au jury, il n'est **pas évalué**.",
        "# Les trois temps",
        "- **1. Présentation de la question (5 min)** : sans notes, en général debout. Tu expliques pourquoi tu as choisi cette question, puis tu y réponds.",
        "- **2. Échange avec le jury (10 min)** : le jury approfondit, te demande de préciser ou d'élargir ; il peut t'interroger sur tout le programme de ta spécialité de terminale.",
        "- **3. Projet d'orientation (5 min)** : tu expliques en quoi la question éclaire ton projet de poursuite d'études, voire ton projet professionnel.",
        "- Le jury est composé de **deux professeurs** : l'un d'une de tes spécialités, l'autre d'une autre discipline (ou professeur documentaliste).",
        "# Les critères",
        "- Qualité **orale** (voix, débit, regard, engagement), prise de parole **en continu**, qualité des **connaissances**, qualité de l'**interaction**, qualité de l'**argumentation**."
      ],
      q: [
        ["m", "Quel est le coefficient du Grand oral dans la voie générale ?", ["10", "8", "16", "5"], 0, "C'est l'une des épreuves les plus lourdes."],
        ["m", "Combien de questions le candidat présente-t-il au jury ?", ["2", "1", "3", "5"], 0, "Le jury en **choisit une**."],
        ["t", "La présentation de la question dure ___ minutes.", ["5", "10", "20"], 0, "Puis 10 min d'échange et 5 min sur le projet d'orientation."],
        ["v", "Pendant la présentation, le candidat lit ses notes.", false, "La présentation se fait **sans notes**."],
        ["p", "Associe chaque temps à sa durée.", [["Présentation", "5 min"], ["Échange avec le jury", "10 min"], ["Projet d'orientation", "5 min"], ["Préparation", "20 min"]], "Le déroulé de l'épreuve."],
        ["v", "Le support réalisé pendant la préparation est noté.", false, "Il peut être remis au jury mais n'est **pas évalué**."],
        ["m", "Les questions doivent être en lien avec :", ["Les enseignements de spécialité", "La philosophie uniquement", "N'importe quel sujet", "L'EPS"], 0, "Une ou les deux spécialités."]
      ]
    },
    {
      t: "Construire ses deux questions", d: "Méthode",
      f: [
        "- Une bonne question est **problématisée** : elle appelle un raisonnement, pas une simple définition ou une liste de faits.",
        "- Elle est **précise** (un objet, un angle) et **faisable** en 5 minutes.",
        "- Elle te **ressemble** : elle peut partir d'une curiosité personnelle, d'une actualité, d'un projet d'orientation.",
        "- Exemples : « Pourquoi le vaccin à ARN messager a-t-il pu être mis au point si vite ? » (SVT) ; « Les mathématiques peuvent-elles prévoir une épidémie ? » (Maths-SVT) ; « Le libre-échange profite-t-il à tous ? » (SES).",
        "- À éviter : « Qu'est-ce que la photosynthèse ? » (simple récitation), questions trop larges (« Le climat »).",
        "? Construis ta réponse en 2 ou 3 étapes, comme un mini-plan, avec une accroche, des exemples précis et une conclusion qui répond clairement.",
        "! Comme tu prépares seul·e, fais **valider** l'intérêt de tes questions par quelqu'un (forum, ancien élève, enseignant) et répète devant un public."
      ],
      q: [
        ["m", "Laquelle est une question bien problématisée ?", ["Le libre-échange profite-t-il à tous ?", "Qu'est-ce que le libre-échange ?", "Le commerce", "Liste des traités commerciaux"], 0, "Elle appelle une **argumentation** et non une récitation."],
        ["v", "Une question trop large (« Le climat ») est idéale pour 5 minutes.", false, "Il faut une question **précise** et faisable."],
        ["t", "Une bonne question appelle un ___, pas une simple définition.", ["raisonnement", "dessin", "tableau"], 0, "Le jury évalue l'argumentation."],
        ["m", "Une bonne source d'inspiration pour sa question est :", ["Son projet d'orientation", "Le hasard", "Une question copiée d'Internet", "Une définition du dictionnaire"], 0, "Elle prépare aussi le 3e temps de l'épreuve."],
        ["v", "La réponse à la question doit être construite comme un mini-plan.", true, "Accroche, 2 ou 3 étapes, conclusion."],
        ["m", "« Qu'est-ce que la photosynthèse ? » est une question :", ["Trop descriptive", "Parfaite", "Trop personnelle", "Interdite"], 0, "Elle ne pose pas de problème."]
      ]
    },
    {
      t: "Réussir sa prise de parole", d: "Méthode",
      f: [
        "- **Voix** : articule, varie le ton, parle assez fort, ménage des **silences** (ils donnent du poids).",
        "- **Débit** : ni trop rapide (stress), ni monotone. Environ 130 à 150 mots par minute.",
        "- **Regard** : regarde les deux membres du jury, alternativement.",
        "- **Posture** : debout, ancré, mains libres, gestes ouverts. Évite de te balancer.",
        "- **Accroche** : une question, un chiffre frappant, une anecdote, une citation courte.",
        "- **Structure audible** : annonce les étapes (« d'abord… ensuite… enfin »), fais des transitions.",
        "- **Gérer le stress** : respiration lente (expirer plus longtemps qu'inspirer), répétitions nombreuses, chronométrage.",
        "? Entraîne-toi en te filmant avec ton téléphone : tu repères tics de langage (« euh », « du coup ») et débit.",
        "! L'oral n'est pas un écrit récité : utilise des phrases simples, des mots que tu maîtrises."
      ],
      q: [
        ["m", "Quel conseil aide à gérer le stress ?", ["Expirer plus longtemps qu'inspirer", "Parler très vite", "Ne jamais répéter", "Lire ses notes"], 0, "La respiration lente calme le système nerveux."],
        ["v", "Les silences sont à éviter absolument pendant un oral.", false, "Des pauses courtes **donnent du poids** et aident le jury à suivre."],
        ["t", "Il faut regarder ___ membres du jury.", ["les deux", "un seul des", "aucun des"], 0, "Alterner le regard crée le contact."],
        ["p", "Associe le problème à la solution.", [["Débit trop rapide", "Marquer des pauses"], ["Tics de langage", "Se filmer pour les repérer"], ["Plan confus", "Annoncer les étapes"], ["Début plat", "Soigner l'accroche"]], "Améliorer sa prise de parole."],
        ["m", "Une bonne accroche peut être :", ["Un chiffre frappant", "« Bonjour, je vais parler de… » seulement", "La conclusion", "Une excuse"], 0, "Elle capte l'attention dès le début."],
        ["v", "Se filmer est un bon moyen de s'entraîner seul.", true, "On voit ce que voit le jury."]
      ]
    },
    {
      t: "L'échange avec le jury et le projet d'orientation", d: "Méthode",
      f: [
        "- Le jury cherche à **évaluer ta pensée**, pas à te piéger. Il peut te demander de **préciser**, de **justifier**, d'**élargir** à d'autres parties du programme.",
        "- **Écoute** la question jusqu'au bout ; tu peux **reformuler** pour gagner un peu de temps et vérifier que tu as bien compris.",
        "- Si tu ne sais pas : dis-le honnêtement, puis **raisonne** à voix haute à partir de ce que tu sais.",
        "- Accepte la contradiction : nuance ta position plutôt que de te braquer.",
        "# Le projet d'orientation (5 min)",
        "- Explique le **lien** entre ta question et ton projet (études, métier, centres d'intérêt).",
        "- Montre ta **démarche** : ce que tu as découvert, les formations envisagées (BTS, BUT, licence, prépa, école…), les étapes.",
        "- Il n'est pas obligatoire d'avoir un projet définitif : montre que tu as **réfléchi**.",
        "! Prépare des réponses aux questions classiques : « Pourquoi ce sujet ? », « Quelles sont les limites de ta réponse ? », « Et si… ? »"
      ],
      q: [
        ["m", "Si tu ne connais pas la réponse à une question du jury, il vaut mieux :", ["Le dire et raisonner à voix haute", "Inventer une réponse", "Rester silencieux", "Changer de sujet"], 0, "Le jury évalue ta capacité à raisonner."],
        ["v", "Il est interdit de reformuler la question du jury.", false, "Reformuler est **utile** pour vérifier sa compréhension."],
        ["t", "Le dernier temps porte sur le projet d'___.", ["orientation", "établissement", "entreprise"], 0, "5 minutes pour faire le lien avec ta question."],
        ["v", "Il faut absolument avoir un projet professionnel définitif.", false, "Il suffit de montrer une **réflexion** et une démarche."],
        ["m", "Face à une objection du jury, la meilleure attitude est de :", ["Nuancer et argumenter", "Se braquer", "S'excuser", "Abandonner"], 0, "L'interaction fait partie des critères."],
        ["p", "Associe la demande du jury à l'attitude.", [["Préciser", "Donner un exemple concret"], ["Justifier", "Expliquer le pourquoi"], ["Élargir", "Relier à une autre notion du programme"]], "Répondre au jury."]
      ]
    }
  ]
});
