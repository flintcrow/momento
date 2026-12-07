/* Philosophie — programme de terminale (17 notions + repères) */
(window.COURSES = window.COURSES || []).push({
  id: "philo", name: "Philosophie", short: "Philo", icon: "🦉", color: "#6C4CF1", cat: "tronc",
  units: [
    {
      t: "Méthode : dissertation et explication", d: "Méthode",
      f: [
        "# L'épreuve",
        "! 4 heures, coefficient 8. Tu choisis entre **deux sujets de dissertation** et **une explication de texte**.",
        "# La dissertation",
        "- Un sujet est une **question**. On commence par **analyser les termes** : définitions, sens multiples, présupposés.",
        "- Le **problème** naît d'une tension : deux réponses défendables s'opposent. Une problématique n'est pas une simple reformulation.",
        "- Le plan (2 ou 3 parties) doit **progresser** : chaque partie répond aux limites de la précédente.",
        "- Dans chaque partie : idée directrice → argument → exemple **analysé** → référence d'auteur → transition.",
        "? Introduction en 4 temps : accroche → analyse des termes → problématique → annonce du plan.",
        "- Conclusion : réponse claire à la question, bilan du parcours.",
        "# L'explication de texte",
        "- Dégager la **thèse** (ce que l'auteur affirme), le **problème** (la question à laquelle il répond) et l'**enjeu**.",
        "- Repérer la **structure** : mouvements du texte, connecteurs logiques (mais, donc, car…).",
        "- Expliquer pas à pas : citer, définir les mots importants, reformuler, illustrer par des exemples, discuter.",
        "- Deux défauts à éviter : la **paraphrase** (répéter le texte) et le **catalogue** d'auteurs récités sans argumenter."
      ],
      q: [
        ["m", "Combien de temps dure l'épreuve écrite de philosophie ?", ["2 heures", "3 heures", "4 heures", "5 heures"], 2, "L'épreuve dure **4 heures** : deux sujets de dissertation et une explication de texte, au choix."],
        ["v", "Une problématique consiste simplement à reformuler le sujet sous forme de question.", false, "La problématique fait apparaître une **tension** entre deux réponses possibles : c'est ce qui rend la question difficile."],
        ["m", "Quelle est la première étape face à un sujet de dissertation ?", ["Chercher des citations", "Analyser les termes du sujet", "Rédiger la conclusion", "Choisir un auteur"], 1, "Tout part de l'**analyse des termes** : c'est elle qui fait apparaître le problème."],
        ["t", "Dans une explication de texte, la ___ est ce que l'auteur affirme.", ["thèse", "problématique", "transition"], 0, "La **thèse** est la position soutenue ; le **problème** est la question à laquelle elle répond."],
        ["p", "Associe chaque moment de l'introduction à son rôle.", [["Accroche", "Éveiller l'intérêt"], ["Analyse des termes", "Définir les notions"], ["Problématique", "Poser la difficulté"], ["Annonce du plan", "Indiquer le parcours"]], "L'introduction suit 4 temps : accroche, définitions, problème, plan."],
        ["v", "Paraphraser un texte, c'est le répéter avec d'autres mots sans l'expliquer.", true, "Expliquer, c'est montrer **pourquoi** l'auteur dit ce qu'il dit et ce que cela implique."],
        ["m", "Que doit contenir la conclusion d'une dissertation ?", ["Une nouvelle partie", "Une réponse claire à la question", "Une citation inédite", "Le plan détaillé"], 1, "La conclusion **répond** à la question posée en tirant le bilan du raisonnement."],
        ["m", "Dans une dissertation, un exemple doit être :", ["Seulement mentionné", "Analysé pour soutenir l'argument", "Toujours historique", "Placé en conclusion"], 1, "Un exemple non analysé ne prouve rien : il faut montrer **en quoi** il éclaire l'idée."],
        ["v", "Un bon plan juxtapose des idées sans lien entre les parties.", false, "Le plan doit **progresser** : chaque partie dépasse les limites de la précédente."]
      ]
    },
    {
      t: "La conscience et l'inconscient", d: "Le sujet",
      f: [
        "# La conscience",
        "- **Conscience** (latin _cum scientia_, « avec savoir ») : savoir qui accompagne ce que nous vivons. On distingue la conscience **spontanée** (du monde) et **réfléchie** (de soi).",
        "- **Descartes** : en doutant de tout, je découvre une certitude : « Je pense, donc je suis » (_Discours de la méthode_, 1637).",
        "- **Pascal** : l'homme est un « roseau pensant » : fragile, mais grand parce qu'il sait qu'il est misérable.",
        "- **Locke** : l'**identité personnelle** repose sur la conscience et la mémoire.",
        "- **Husserl** : « Toute conscience est conscience de quelque chose » : c'est l'**intentionnalité**.",
        "# L'inconscient",
        "- **Leibniz** : les « petites perceptions », trop faibles pour être remarquées, agissent pourtant sur nous (le bruit de chaque vague dans le grondement de la mer).",
        "- **Freud** : le psychisme comprend le **ça** (pulsions), le **moi** et le **surmoi** (interdits intériorisés). Le refoulé revient dans les rêves, les lapsus, les actes manqués.",
        "> « Le moi n'est pas maître dans sa propre maison. » — Freud",
        "- **Sartre** critique l'inconscient : c'est une forme de **mauvaise foi**, une façon de fuir sa responsabilité.",
        "! Problème : la conscience me donne-t-elle une connaissance transparente de moi-même ? Si une part de moi m'échappe, suis-je encore responsable de mes actes ?"
      ],
      q: [
        ["m", "Quelle formule est de Descartes ?", ["Je pense, donc je suis", "Connais-toi toi-même", "L'existence précède l'essence", "Le cœur a ses raisons"], 0, "Le **cogito** (_Discours de la méthode_) : même en doutant de tout, je ne peux douter que je pense."],
        ["t", "Selon Husserl, toute conscience est conscience ___.", ["de quelque chose", "d'elle-même", "du néant"], 0, "C'est l'**intentionnalité** : la conscience est toujours tournée vers un objet."],
        ["p", "Associe chaque auteur à son idée.", [["Freud", "Ça, moi, surmoi"], ["Leibniz", "Petites perceptions"], ["Husserl", "Intentionnalité"], ["Sartre", "Mauvaise foi"]], "Quatre repères essentiels sur la conscience et l'inconscient."],
        ["v", "Pour Freud, le lapsus est un hasard sans signification.", false, "Pour Freud, le lapsus et l'acte manqué **trahissent** un désir refoulé."],
        ["m", "Pascal définit l'homme comme :", ["Un roseau pensant", "Un animal politique", "Un loup pour l'homme", "Un être pour la mort"], 0, "« Roseau pensant » (Pascal). Animal politique : Aristote ; loup pour l'homme : formule reprise par Hobbes ; être pour la mort : Heidegger."],
        ["m", "Le surmoi désigne :", ["Les pulsions", "Les interdits intériorisés", "La conscience réfléchie", "Le rêve"], 1, "Le **surmoi** intériorise les interdits parentaux et sociaux ; le **ça** est le réservoir des pulsions."],
        ["v", "Leibniz soutient que nous percevons des choses sans nous en apercevoir.", true, "Ce sont les **petites perceptions**, trop faibles pour être conscientes une à une."],
        ["m", "Que reproche Sartre à la notion freudienne d'inconscient ?", ["D'être trop scientifique", "De servir d'excuse (mauvaise foi)", "D'oublier le corps", "D'ignorer la société"], 1, "Pour Sartre, l'homme est toujours responsable : invoquer l'inconscient serait de la **mauvaise foi**."],
        ["t", "Pour Locke, l'identité personnelle repose sur la conscience et la ___.", ["mémoire", "volonté", "raison"], 0, "Je suis la même personne parce que je me **souviens** de mes actions passées comme miennes."]
      ]
    },
    {
      t: "La liberté", d: "Le sujet · la morale",
      f: [
        "# Trois sens de la liberté",
        "- **Liberté d'action** : faire ce que l'on veut sans contrainte extérieure.",
        "- **Libre arbitre** : pouvoir de choisir par soi-même, sans être déterminé.",
        "- **Autonomie** (Kant) : se donner à soi-même sa propre loi par la raison.",
        "# Les grandes positions",
        "- **Descartes** : notre volonté est infinie ; la liberté d'**indifférence** (choisir sans raison) est « le plus bas degré de la liberté ».",
        "- **Spinoza** : les hommes se croient libres parce qu'ils sont conscients de leurs désirs mais **ignorent les causes** qui les déterminent. Être libre, c'est **comprendre la nécessité**.",
        "- **Rousseau** : « L'obéissance à la loi qu'on s'est prescrite est liberté » (_Du contrat social_).",
        "- **Sartre** : « l'existence précède l'essence » ; l'homme n'a pas de nature fixée, il est « **condamné à être libre** » et responsable de ce qu'il fait de lui.",
        "- Le **déterminisme** affirme que tout événement a des causes : il semble menacer le libre arbitre.",
        "! Repère obligation / contrainte : la **contrainte** s'impose par la force ; l'**obligation** est reconnue par la conscience. Obéir à une obligation peut être libre."
      ],
      q: [
        ["m", "Pour Spinoza, les hommes se croient libres parce qu'ils :", ["Sont conscients de leurs désirs mais ignorent leurs causes", "Ont une âme immortelle", "Votent les lois", "Peuvent toujours dire non"], 0, "L'illusion du libre arbitre vient de l'ignorance des causes. La vraie liberté : **comprendre la nécessité**."],
        ["t", "Selon Sartre, l'homme est « condamné à être ___ ».", ["libre", "heureux", "seul"], 0, "Pas de nature humaine fixée : nous sommes responsables de nos choix, sans excuse."],
        ["m", "Qui écrit : « L'obéissance à la loi qu'on s'est prescrite est liberté » ?", ["Hobbes", "Rousseau", "Descartes", "Nietzsche"], 1, "**Rousseau**, _Du contrat social_ : obéir à la loi qu'on a voulue n'est pas une servitude."],
        ["v", "Pour Descartes, la liberté d'indifférence est le plus haut degré de la liberté.", false, "C'est le **plus bas** degré : choisir sans raison est une imperfection. Mieux vaut choisir en connaissant le bien."],
        ["m", "L'autonomie, au sens de Kant, c'est :", ["Faire tout ce qu'on veut", "Se donner à soi-même sa loi par la raison", "Vivre seul", "Obéir à ses désirs"], 1, "_Autos_ (soi-même) + _nomos_ (loi) : la volonté raisonnable se donne sa propre loi."],
        ["p", "Associe chaque notion à sa définition.", [["Contrainte", "Force extérieure qui s'impose"], ["Obligation", "Devoir reconnu par la conscience"], ["Libre arbitre", "Pouvoir de choisir"], ["Déterminisme", "Tout a une cause"]], "Ne confonds pas contrainte et obligation : c'est un repère du programme."],
        ["t", "Pour Sartre, l'existence précède l'___.", ["essence", "action", "histoire"], 0, "L'homme existe d'abord, puis se définit par ses actes."],
        ["v", "Le déterminisme semble menacer l'idée de libre arbitre.", true, "Si tout a une cause, mes choix aussi : d'où le débat entre déterminisme et liberté."]
      ]
    },
    {
      t: "Le devoir", d: "La morale",
      f: [
        "- Le **devoir** est ce que l'on doit faire, une obligation morale, indépendamment de nos désirs.",
        "# Kant : la morale du devoir",
        "- Agir **par devoir** (par respect de la loi morale) n'est pas agir seulement **conformément au devoir** : le marchand honnête par intérêt agit conformément au devoir, pas par devoir.",
        "- **Impératif hypothétique** : « si tu veux X, fais Y » (moyen en vue d'une fin). **Impératif catégorique** : commande sans condition.",
        "> « Agis uniquement d'après la maxime grâce à laquelle tu peux vouloir en même temps qu'elle devienne une loi universelle. » — Kant",
        "- Autre formule : traiter l'humanité, en soi et en autrui, toujours comme une **fin**, jamais simplement comme un **moyen**.",
        "# Les autres approches",
        "- **Utilitarisme** (Bentham, Mill) : est bonne l'action qui produit **le plus grand bonheur du plus grand nombre** ; on juge par les conséquences.",
        "- **Antigone** (Sophocle) : elle enterre son frère malgré l'interdit de Créon, au nom des lois non écrites des dieux : conflit entre deux devoirs.",
        "- **Weber** : éthique de **conviction** (agir selon ses principes) et éthique de **responsabilité** (répondre des conséquences).",
        "- **Nietzsche** fait la **généalogie de la morale** : nos valeurs ont une histoire, elles ne sont pas éternelles.",
        "! Le devoir est-il une contrainte qui limite ma liberté, ou l'expression de ma liberté (autonomie) ?"
      ],
      q: [
        ["m", "Pour Kant, un marchand honnête uniquement par intérêt agit :", ["Par devoir", "Conformément au devoir", "Contre le devoir", "Par amour"], 1, "Son action est **conforme** au devoir, mais sa motivation est l'intérêt : elle n'a pas de valeur morale."],
        ["p", "Associe chaque impératif à sa forme.", [["Hypothétique", "Si tu veux X, fais Y"], ["Catégorique", "Fais X, sans condition"]], "Seul l'impératif catégorique est proprement moral chez Kant."],
        ["t", "L'utilitarisme vise le plus grand bonheur du plus grand ___.", ["nombre", "savant", "peuple"], 0, "Bentham et Mill jugent une action à ses **conséquences** sur le bonheur général."],
        ["m", "Antigone désobéit à Créon au nom :", ["De son intérêt", "Des lois non écrites des dieux", "De la majorité", "De la science"], 1, "Elle illustre le conflit entre **loi de la cité** et **loi morale** (ou divine)."],
        ["v", "Pour Kant, il faut traiter autrui toujours comme une fin, jamais simplement comme un moyen.", true, "C'est la deuxième formulation de l'impératif catégorique : le respect de la **dignité** humaine."],
        ["m", "Qui distingue éthique de conviction et éthique de responsabilité ?", ["Weber", "Platon", "Hume", "Descartes"], 0, "Max **Weber**, _Le Savant et le Politique_ (1919)."],
        ["m", "L'utilitarisme juge une action d'après :", ["Ses conséquences", "L'intention seule", "La tradition", "La loi divine"], 0, "C'est une morale **conséquentialiste**, à l'opposé de Kant qui juge l'intention."],
        ["v", "Pour Nietzsche, les valeurs morales sont éternelles et sans histoire.", false, "Nietzsche fait leur **généalogie** : elles sont nées dans l'histoire, de rapports de force."]
      ]
    },
    {
      t: "Le bonheur", d: "La morale",
      f: [
        "- Le **bonheur** est un état de satisfaction durable et complète, distinct du **plaisir** (passager, partiel).",
        "- **Aristote** : le bonheur (_eudaimonia_) est le **souverain bien**, ce que l'on recherche pour lui-même ; il consiste dans une activité conforme à la **vertu**.",
        "- **Épicure** : le plaisir est le principe de la vie heureuse, mais compris comme **absence de douleur** du corps (aponie) et de **trouble de l'âme** (ataraxie). Il classe les désirs : naturels et nécessaires (à satisfaire), naturels non nécessaires, ni naturels ni nécessaires (vains).",
        "- **Stoïciens** (Épictète, Marc Aurèle) : distinguer **ce qui dépend de nous** (nos jugements) de ce qui n'en dépend pas ; vouloir que les choses arrivent comme elles arrivent.",
        "- **Calliclès** (dans le _Gorgias_ de Platon) : être heureux, c'est satisfaire tous ses désirs. **Socrate** répond par l'image des **tonneaux percés** : le débauché ne peut jamais être rempli.",
        "- **Pascal** : le **divertissement** nous détourne de penser à notre condition misérable.",
        "- **Kant** : le bonheur est « un idéal non de la raison mais de l'**imagination** » ; la morale ne rend pas heureux mais **digne** d'être heureux.",
        "- **Schopenhauer** : la vie oscille, comme un pendule, entre la **souffrance** (désir) et l'**ennui** (satisfaction).",
        "! Le bonheur dépend-il de nous ? Est-il une affaire de chance, de sagesse, ou de morale ?"
      ],
      q: [
        ["m", "Pour Épicure, le plaisir véritable est surtout :", ["L'accumulation des jouissances", "L'absence de douleur et de trouble", "La richesse", "La gloire"], 1, "Le sage vise l'**ataraxie** (paix de l'âme) et l'**aponie** (absence de douleur du corps)."],
        ["t", "Les stoïciens distinguent ce qui dépend de nous et ce qui ne ___ pas.", ["dépend", "plaît", "dure"], 0, "Seuls nos jugements et nos choix dépendent de nous : c'est là qu'est notre liberté."],
        ["m", "Quelle image Socrate oppose-t-il à Calliclès ?", ["La caverne", "Les tonneaux percés", "Le roseau", "Le pendule"], 1, "Le débauché est comme un **tonneau percé** qu'il faudrait remplir sans fin."],
        ["v", "Pour Kant, le bonheur est un idéal de la raison.", false, "C'est un idéal de l'**imagination** : on ne peut pas le définir de façon certaine."],
        ["p", "Associe chaque auteur à sa thèse.", [["Aristote", "Le bonheur est le souverain bien"], ["Pascal", "Le divertissement"], ["Schopenhauer", "Entre souffrance et ennui"], ["Épicure", "Ataraxie"]], "Repères classiques sur le bonheur."],
        ["m", "Chez Épicure, le désir de gloire est :", ["Naturel et nécessaire", "Naturel non nécessaire", "Ni naturel ni nécessaire", "Divin"], 2, "C'est un désir **vain**, sans limite, source de trouble."],
        ["t", "Pour Kant, la morale nous rend ___ d'être heureux.", ["dignes", "certains", "capables"], 0, "La moralité ne garantit pas le bonheur ; elle nous en rend **dignes**."],
        ["v", "Pour Aristote, le bonheur est une activité conforme à la vertu.", true, "L'_eudaimonia_ s'atteint par l'exercice de la vertu et de la raison."]
      ]
    },
    {
      t: "La justice et l'État", d: "La politique",
      f: [
        "# La justice",
        "- Repère **légal / légitime** : le légal est conforme à la loi en vigueur ; le légitime est conforme à ce qui est juste. Une loi peut être légale et injuste.",
        "- **Aristote** : justice **commutative** (échanges : égalité stricte) et **distributive** (répartition selon le mérite : proportion). L'**équité** corrige la loi trop générale.",
        "- **Platon** : l'**anneau de Gygès** (_République_) : serions-nous justes si nous étions invisibles et sûrs de l'impunité ?",
        "- **Rawls** : sous un **voile d'ignorance**, on choisirait des principes justes ; les inégalités ne sont acceptables que si elles profitent aux plus défavorisés (**principe de différence**).",
        "# L'État",
        "- **Hobbes** (_Léviathan_, 1651) : l'état de nature est une **guerre de chacun contre chacun** ; les hommes confient leur pouvoir à un souverain pour garantir leur **sécurité**.",
        "- **Locke** : l'État protège les **droits naturels** (liberté, propriété) ; le peuple peut résister à un pouvoir tyrannique.",
        "- **Rousseau** : le contrat social fonde la souveraineté du peuple, qui s'exprime par la **volonté générale**.",
        "- **Montesquieu** : « le pouvoir arrête le pouvoir » : **séparation** des pouvoirs législatif, exécutif, judiciaire.",
        "- **Weber** : l'État revendique le **monopole de la violence physique légitime**.",
        "- **Marx** : l'État est un instrument de **domination de classe**.",
        "! L'État est-il l'ennemi de la liberté ou sa condition ?"
      ],
      q: [
        ["p", "Associe chaque auteur à sa thèse sur l'État.", [["Hobbes", "Guerre de chacun contre chacun"], ["Weber", "Monopole de la violence légitime"], ["Montesquieu", "Séparation des pouvoirs"], ["Rousseau", "Volonté générale"]], "Quatre références incontournables en philosophie politique."],
        ["v", "Ce qui est légal est toujours légitime.", false, "Une loi peut être injuste (ex. : lois ségrégationnistes). Le **légitime** renvoie au juste, le **légal** à la loi."],
        ["m", "Que montre le mythe de l'anneau de Gygès ?", ["Que la justice est naturelle", "Qu'on serait peut-être injuste si on était sûr de l'impunité", "Que les dieux punissent", "Que l'État est inutile"], 1, "Platon pose la question : est-on juste par vertu ou par **peur de la sanction** ?"],
        ["t", "Chez Rawls, on choisit les principes de justice sous un voile d'___.", ["ignorance", "illusion", "innocence"], 0, "Sans connaître notre future place dans la société, nous choisirions des règles impartiales."],
        ["m", "La justice distributive selon Aristote répartit :", ["À parts strictement égales", "Selon le mérite (proportion)", "Au hasard", "Selon la force"], 1, "La justice **commutative** vise l'égalité stricte dans les échanges ; la **distributive** une égalité proportionnelle."],
        ["m", "Pourquoi, selon Hobbes, les hommes fondent-ils l'État ?", ["Par amour de la vertu", "Pour sortir de la guerre et garantir leur sécurité", "Pour obéir à Dieu", "Pour s'enrichir"], 1, "La peur de la mort violente pousse à confier le pouvoir au **Léviathan**."],
        ["t", "Pour Montesquieu, « le pouvoir arrête le ___ ».", ["pouvoir", "peuple", "roi"], 0, "D'où la séparation des pouvoirs pour éviter les abus."],
        ["v", "Pour Locke, le peuple a le droit de résister à un pouvoir tyrannique.", true, "L'État n'est légitime que s'il protège les **droits naturels**."],
        ["m", "L'équité, chez Aristote, sert à :", ["Corriger la loi trop générale", "Supprimer les lois", "Punir plus sévèrement", "Remplacer le juge"], 0, "La loi est générale ; l'équité l'adapte aux **cas particuliers**."]
      ]
    },
    {
      t: "La vérité et la raison", d: "La connaissance",
      f: [
        "# La vérité",
        "- Définition classique : la vérité est l'**adéquation** (accord) de la pensée et de la chose. Autre critère : la **cohérence** d'un raisonnement.",
        "- **Platon** : l'**allégorie de la caverne** : les prisonniers prennent des ombres pour la réalité. Il faut passer de l'**opinion** (_doxa_) à la **science** (_épistémè_).",
        "- **Descartes** : le **doute méthodique** écarte tout ce qui est douteux ; est vrai ce qui est **évident**, conçu clairement et distinctement.",
        "- **Nietzsche** : « il n'y a pas de faits, seulement des interprétations » : critique d'une vérité absolue.",
        "# La raison",
        "- La **raison** est la faculté de juger, de distinguer le vrai du faux et d'enchaîner des idées. « Le bon sens est la chose du monde la mieux partagée » (Descartes).",
        "- **Leibniz** : **principe de raison suffisante** : rien n'arrive sans raison.",
        "- **Pascal** : « Le cœur a ses raisons que la raison ne connaît point » ; c'est le cœur (intuition) qui saisit les premiers principes.",
        "- **Kant** : la raison a des **limites** : nous ne connaissons que les phénomènes. Devise des Lumières : « _Sapere aude_ » (ose te servir de ton propre entendement).",
        "# Repères",
        "- **Croire / savoir** : le savoir est justifié et vérifiable ; la croyance tient pour vrai sans preuve suffisante.",
        "- **Persuader / convaincre** : persuader touche les émotions ; convaincre s'adresse à la raison par des arguments.",
        "- **Intuitif / discursif** : saisi immédiatement / obtenu par un raisonnement en étapes.",
        "- **Vrai / probable / certain** : le certain exclut le doute ; le probable est seulement vraisemblable."
      ],
      q: [
        ["m", "Dans l'allégorie de la caverne, les ombres représentent :", ["La science", "Les opinions, les apparences", "Les idées", "Le soleil"], 1, "Les prisonniers prennent les **apparences** pour la réalité : c'est la _doxa_."],
        ["t", "Selon la définition classique, la vérité est l'adéquation de la pensée et de la ___.", ["chose", "parole", "croyance"], 0, "C'est la vérité-**correspondance**."],
        ["p", "Associe chaque couple de repères à sa distinction.", [["Persuader", "Toucher les émotions"], ["Convaincre", "Prouver par la raison"], ["Croire", "Tenir pour vrai sans preuve suffisante"], ["Savoir", "Connaissance justifiée"]], "Repères du programme : persuader/convaincre, croire/savoir."],
        ["m", "Qui écrit : « Le cœur a ses raisons que la raison ne connaît point » ?", ["Rousseau", "Pascal", "Kant", "Spinoza"], 1, "**Pascal**, _Pensées_ : le cœur saisit les premiers principes que la raison ne démontre pas."],
        ["v", "Pour Descartes, le doute méthodique consiste à douter de tout définitivement.", false, "C'est un doute **provisoire**, au service de la recherche d'une vérité certaine (le cogito)."],
        ["m", "Le principe de raison suffisante (Leibniz) affirme :", ["Que rien n'arrive sans raison", "Que la raison suffit au bonheur", "Que tout est hasard", "Que la vérité est relative"], 0, "Tout ce qui existe a une **raison** d'être ainsi plutôt qu'autrement."],
        ["t", "La devise des Lumières selon Kant : « Sapere ___ ».", ["aude", "vincit", "omnia"], 0, "« Ose savoir » : ose te servir de ton propre entendement."],
        ["v", "Une connaissance discursive est obtenue par un raisonnement en plusieurs étapes.", true, "Elle s'oppose à la connaissance **intuitive**, immédiate."],
        ["m", "Pour Nietzsche :", ["La vérité est éternelle", "Il n'y a pas de faits, seulement des interprétations", "Seule la science dit vrai", "La raison est infaillible"], 1, "Nietzsche critique l'idée d'une vérité absolue, indépendante d'un point de vue."]
      ]
    },
    {
      t: "La science", d: "La connaissance",
      f: [
        "- La **science** est une connaissance méthodique, rationnelle, qui vise l'**objectivité** et la vérification.",
        "- **Galilée** : le livre de la nature est écrit en **langue mathématique**.",
        "- **Claude Bernard** : la démarche expérimentale : **observation → hypothèse → expérimentation** → conclusion.",
        "- **Hume** : le **problème de l'induction** : de nombreux cas observés ne prouvent pas une loi universelle (le soleil se lèvera-t-il demain ?).",
        "- **Bachelard** : « l'opinion pense mal ; elle ne pense pas » ; la science se construit **contre** l'opinion, en surmontant des **obstacles épistémologiques**.",
        "- **Popper** : une théorie est scientifique si elle est **réfutable** (falsifiable) : on doit pouvoir imaginer une expérience qui la contredise. Selon lui, la psychanalyse n'est pas réfutable.",
        "- **Kuhn** : la science progresse par **révolutions scientifiques**, changements de **paradigme** (ex. : de Ptolémée à Copernic).",
        "- Repère **expliquer / comprendre** (Dilthey) : les sciences de la nature **expliquent** par des causes ; les sciences humaines **comprennent** le sens des actions.",
        "! Une théorie scientifique n'est jamais définitivement vérifiée : elle est seulement **non encore réfutée**."
      ],
      q: [
        ["m", "Selon Popper, une théorie est scientifique si elle est :", ["Vérifiée une fois", "Réfutable", "Ancienne", "Acceptée par tous"], 1, "Le critère de **réfutabilité** : elle doit pouvoir être contredite par l'expérience."],
        ["t", "Pour Bachelard, la science doit surmonter des obstacles ___.", ["épistémologiques", "techniques", "financiers"], 0, "Ils viennent de l'opinion, de l'expérience première, des images trompeuses."],
        ["v", "Pour Hume, observer mille fois un phénomène prouve qu'il se produira toujours.", false, "C'est le **problème de l'induction** : l'habitude n'est pas une preuve."],
        ["p", "Associe chaque auteur à son idée.", [["Kuhn", "Changement de paradigme"], ["Galilée", "Nature écrite en langue mathématique"], ["Claude Bernard", "Démarche expérimentale"], ["Popper", "Réfutabilité"]], "Repères d'épistémologie."],
        ["m", "Quelle est l'étape de la démarche expérimentale après l'hypothèse ?", ["L'observation", "L'expérimentation", "La croyance", "La publication"], 1, "Observation → hypothèse → **expérimentation** → conclusion (Claude Bernard)."],
        ["m", "Selon Dilthey, les sciences humaines cherchent surtout à :", ["Expliquer par des causes", "Comprendre le sens", "Calculer", "Prédire"], 1, "Expliquer (sciences de la nature) / **comprendre** (sciences humaines)."],
        ["t", "Bachelard : « l'opinion pense ___ ».", ["mal", "bien", "vite"], 0, "« L'opinion pense mal ; elle ne pense pas. » La science rompt avec l'opinion."],
        ["v", "Pour Kuhn, la science progresse uniquement par accumulation continue.", false, "Elle connaît des **ruptures** : les révolutions scientifiques."]
      ]
    },
    {
      t: "Le langage", d: "La culture",
      f: [
        "- **Saussure** : le **signe** linguistique unit un **signifiant** (image acoustique) et un **signifié** (concept). Le lien entre eux est **arbitraire** (« arbre », « tree »).",
        "- **Aristote** : l'homme est le seul animal doué de **logos** (parole et raison), ce qui fait de lui un animal **politique**.",
        "- **Descartes** : les animaux n'ont pas de vrai langage ; les pies et perroquets profèrent des mots sans **penser** ce qu'ils disent (lettre au marquis de Newcastle).",
        "- **Benveniste** : la « danse » des abeilles n'est pas un langage : pas de **dialogue**, message non décomposable, contenu limité.",
        "- **Hegel** : c'est **dans les mots** que nous pensons ; vouloir penser sans mots est une tentative insensée.",
        "- **Bergson** : les mots sont des **étiquettes** générales ; ils ne saisissent pas ce qui est singulier (nos émotions uniques).",
        "- **Austin** : énoncés **performatifs** : dire, c'est faire (« Je vous déclare mari et femme », « Je promets »).",
        "- **Platon** (_Gorgias_) : la **rhétorique** persuade sans enseigner le vrai.",
        "! Le langage n'est-il qu'un outil de communication, ou la condition même de la pensée ?"
      ],
      q: [
        ["p", "Associe chaque terme de Saussure à sa définition.", [["Signifiant", "Image acoustique du mot"], ["Signifié", "Concept"], ["Arbitraire", "Lien non naturel entre les deux"]], "Le signe = signifiant + signifié, unis arbitrairement."],
        ["v", "Pour Benveniste, la danse des abeilles est un véritable langage.", false, "Il n'y a pas de **dialogue** ni de combinaison libre d'éléments : c'est un code de signaux."],
        ["m", "« Je promets » est un énoncé :", ["Descriptif", "Performatif", "Interrogatif", "Poétique"], 1, "Selon **Austin**, le dire **accomplit** l'acte de promettre."],
        ["t", "Pour Hegel, c'est dans les ___ que nous pensons.", ["mots", "images", "rêves"], 0, "La pensée ne précède pas le langage : elle prend forme en lui."],
        ["m", "Pourquoi, selon Descartes, le perroquet ne parle-t-il pas vraiment ?", ["Il ne pense pas ce qu'il dit", "Il n'a pas de langue", "Il parle trop vite", "Il n'entend pas"], 0, "La parole véritable exprime une **pensée** adaptée à la situation."],
        ["m", "Selon Bergson, les mots :", ["Saisissent parfaitement nos émotions", "Sont des étiquettes générales qui manquent le singulier", "Sont inutiles", "Sont naturels"], 1, "Le mot « amour » ne dit pas mon amour, unique."],
        ["t", "Aristote : l'homme est le seul animal doué de ___.", ["logos", "mémoire", "instinct"], 0, "Le _logos_ (parole, raison) permet de discuter du juste et de l'injuste."],
        ["v", "Dans le Gorgias, Platon critique une rhétorique qui persuade sans enseigner le vrai.", true, "Persuader n'est pas convaincre : la rhétorique flatte sans instruire."]
      ]
    },
    {
      t: "L'art", d: "La culture",
      f: [
        "- L'**art** désigne la production d'œuvres visant la beauté ou l'expression, distinct de l'**artisanat** (utilité, savoir-faire reproductible).",
        "- **Platon** (_République_, livre X) : l'art est une **imitation d'imitation** (mimèsis), éloigné de la vérité des Idées ; il se méfie des poètes.",
        "- **Aristote** (_Poétique_) : l'imitation est naturelle et source de plaisir ; la tragédie produit une **catharsis** (purgation des passions).",
        "- **Kant** : « Est beau ce qui plaît **universellement sans concept** » ; le plaisir esthétique est **désintéressé**. Le **génie** est le talent de produire ce dont on ne peut donner la règle.",
        "- **Hegel** : le beau artistique est **supérieur** au beau naturel, car il est né de l'esprit.",
        "- **Bergson** : l'artiste nous fait voir ce que notre perception utilitaire ne voit plus ; l'art **dévoile** la réalité.",
        "- **Duchamp**, _Fontaine_ (1917) : un urinoir exposé comme œuvre (**ready-made**) : c'est le choix de l'artiste et le contexte qui font l'œuvre.",
        "- Repère **objectif / subjectif** : le jugement de goût est-il seulement personnel ? Kant : il est subjectif mais prétend à l'**universalité**.",
        "! L'art imite-t-il la réalité ou nous la révèle-t-il ?"
      ],
      q: [
        ["m", "Pour Kant, est beau ce qui plaît :", ["À la majorité", "Universellement sans concept", "Aux experts", "Parce que c'est utile"], 1, "Le jugement de goût est **désintéressé** et prétend à l'universalité, sans démonstration."],
        ["t", "Selon Aristote, la tragédie produit une ___.", ["catharsis", "illusion", "révolution"], 0, "La **catharsis** purge les passions de crainte et de pitié."],
        ["v", "Pour Platon, l'art nous rapproche de la vérité des Idées.", false, "C'est une imitation d'imitation : il est **éloigné** de deux degrés de la vérité."],
        ["p", "Associe l'auteur à son idée.", [["Hegel", "Beau artistique supérieur au beau naturel"], ["Bergson", "L'art dévoile la réalité"], ["Duchamp", "Ready-made"], ["Kant", "Le génie"]], "Repères sur l'art."],
        ["m", "Le génie, selon Kant, c'est :", ["Appliquer des règles connues", "Produire ce dont on ne peut donner de règle", "Copier la nature", "Gagner un concours"], 1, "Le génie est **original** et exemplaire : il donne la règle à l'art."],
        ["v", "Pour Bergson, l'artiste voit ce que notre perception utilitaire ne voit plus.", true, "Nous percevons pour agir ; l'artiste, plus détaché, **dévoile** la richesse du réel."],
        ["m", "Qu'est-ce que la _Fontaine_ de Duchamp ?", ["Une sculpture en marbre", "Un urinoir exposé comme œuvre", "Un tableau", "Une fontaine publique"], 1, "Un **ready-made** (1917) : l'objet devient œuvre par le choix de l'artiste."],
        ["t", "Chez Kant, le plaisir esthétique est ___.", ["désintéressé", "intéressé", "utile"], 0, "On ne désire pas posséder l'objet beau : on le contemple."]
      ]
    },
    {
      t: "La technique et le travail", d: "La culture",
      f: [
        "# La technique",
        "- La **technique** est l'ensemble des procédés pour transformer la nature selon nos fins.",
        "- Mythe de **Prométhée** (_Protagoras_ de Platon) : Épiméthée oublie de doter l'homme ; Prométhée vole le **feu** et les arts. L'homme, nu, compense par la technique.",
        "- **Descartes** : la science doit nous rendre « comme **maîtres et possesseurs de la nature** ».",
        "- **Bergson** : l'homme est _homo faber_, fabricateur d'outils.",
        "- **Heidegger** : la technique moderne **arraisonne** la nature, la traite comme un simple stock d'énergie.",
        "- **Hans Jonas** (_Le Principe responsabilité_, 1979) : notre puissance technique nous impose une **responsabilité** envers les générations futures.",
        "# Le travail",
        "- **Hegel** : dans la dialectique du **maître et de l'esclave**, l'esclave, en travaillant, transforme la nature et se forme lui-même : il gagne une indépendance.",
        "- **Marx** : le travail est l'essence de l'homme, mais sous le capitalisme il est **aliéné** : l'ouvrier est dépossédé du produit et du sens de son travail.",
        "- **Adam Smith** : la **division du travail** (manufacture d'épingles) accroît la productivité.",
        "- **Arendt** distingue **travail** (besoins vitaux), **œuvre** (objets durables) et **action** (vie politique).",
        "! Le travail est-il une contrainte ou un moyen de se réaliser ?"
      ],
      q: [
        ["m", "Dans le mythe de Prométhée, que vole Prométhée ?", ["L'or", "Le feu et les arts", "La parole", "Le temps"], 1, "Il compense l'oubli d'Épiméthée en donnant aux hommes le **feu** et les techniques."],
        ["t", "Descartes : la science doit nous rendre « comme maîtres et ___ de la nature ».", ["possesseurs", "gardiens", "ennemis"], 0, "_Discours de la méthode_, VIe partie."],
        ["v", "Pour Marx, le travail sous le capitalisme est aliéné.", true, "L'ouvrier ne possède ni le produit ni le sens de son travail : il devient étranger à lui-même."],
        ["p", "Associe chaque notion d'Arendt à son exemple.", [["Travail", "Produire de la nourriture"], ["Œuvre", "Construire une maison"], ["Action", "Débattre en politique"]], "Arendt, _Condition de l'homme moderne_."],
        ["m", "Chez Hegel, l'esclave se libère grâce :", ["À la révolte armée", "Au travail", "À la prière", "Au hasard"], 1, "En transformant la nature, il se forme et prend conscience de lui-même."],
        ["m", "Qui a écrit _Le Principe responsabilité_ ?", ["Hans Jonas", "Heidegger", "Bergson", "Smith"], 0, "**Jonas** (1979) : agir de façon que les effets de nos actes soient compatibles avec la survie de l'humanité."],
        ["t", "Bergson définit l'homme comme homo ___.", ["faber", "sapiens", "ludens"], 0, "_Homo faber_ : l'homme qui fabrique des outils."],
        ["v", "Adam Smith pense que la division du travail diminue la productivité.", false, "Elle l'**augmente** fortement (exemple des épingles), mais peut abrutir l'ouvrier."]
      ]
    },
    {
      t: "La nature", d: "La culture · la connaissance",
      f: [
        "- **Nature** : 1) l'ensemble de ce qui existe sans intervention humaine ; 2) l'**essence** d'un être (« la nature humaine »).",
        "- **Aristote** : « la nature ne fait rien en vain » ; l'homme est **par nature** un animal politique.",
        "- **Descartes** : conception **mécaniste** : la nature est une machine ; les animaux sont des **animaux-machines**.",
        "- **Rousseau** : l'homme à l'état de nature est animé par l'amour de soi et la **pitié** ; il se distingue par la **perfectibilité**.",
        "- **Spinoza** : « _Deus sive Natura_ » (Dieu, c'est-à-dire la Nature).",
        "- **Lévi-Strauss** : la **prohibition de l'inceste** est à la fois universelle (comme la nature) et une règle (comme la culture) : elle marque le passage de la nature à la culture.",
        "- **Merleau-Ponty** : chez l'homme, « tout est fabriqué et tout est naturel » : impossible de séparer nettement nature et culture.",
        "- **Jonas** : la nature est vulnérable : nous en sommes responsables.",
        "! L'homme est-il un être naturel comme les autres, ou un être de culture qui s'arrache à la nature ?"
      ],
      q: [
        ["m", "Pour Rousseau, ce qui distingue l'homme de l'animal, c'est :", ["La force", "La perfectibilité", "L'instinct", "La vitesse"], 1, "La **perfectibilité** : la capacité de se transformer, pour le meilleur et pour le pire."],
        ["t", "Spinoza : « Deus sive ___ ».", ["Natura", "Ratio", "Homo"], 0, "Dieu, c'est-à-dire la **Nature** : Dieu n'est pas extérieur au monde."],
        ["v", "Pour Lévi-Strauss, la prohibition de l'inceste marque le passage de la nature à la culture.", true, "Elle est **universelle** comme la nature mais c'est une **règle** comme la culture."],
        ["m", "Descartes conçoit les animaux comme :", ["Des êtres doués de raison", "Des machines", "Des dieux", "Des citoyens"], 1, "Théorie des **animaux-machines** : mécanisme sans pensée."],
        ["p", "Associe auteur et idée.", [["Aristote", "La nature ne fait rien en vain"], ["Merleau-Ponty", "Tout est fabriqué et naturel chez l'homme"], ["Rousseau", "Pitié naturelle"], ["Jonas", "Responsabilité envers la nature"]], "Repères sur la nature."],
        ["m", "Le mot « nature » peut désigner :", ["Seulement les forêts", "L'essence d'un être", "Uniquement la culture", "La technique"], 1, "On parle de **nature humaine** au sens d'essence."],
        ["t", "Pour Aristote, l'homme est par nature un animal ___.", ["politique", "solitaire", "technique"], 0, "Il ne s'accomplit que dans la cité."]
      ]
    },
    {
      t: "Le temps", d: "Le sujet · l'existence",
      f: [
        "- **Augustin** (_Confessions_, XI) : « Qu'est-ce donc que le temps ? Si personne ne me le demande, je le sais… » Le passé et l'avenir n'existent que dans l'esprit : **mémoire** (présent du passé), **attention** (présent du présent), **attente** (présent de l'avenir).",
        "- **Héraclite** : on ne se baigne jamais deux fois dans le même fleuve : tout s'écoule.",
        "- **Bergson** : la **durée** vécue, qualitative et continue, n'est pas le temps **spatialisé** des horloges, mesurable.",
        "- **Pascal** : nous ne vivons jamais au présent, « nous espérons de vivre » ; nous fuyons le présent.",
        "- **Kant** : le temps est une **forme a priori** de la sensibilité : la condition de toute expérience.",
        "- **Épicure** : « la mort n'est rien pour nous » : quand nous sommes, elle n'est pas ; quand elle est, nous ne sommes plus.",
        "- **Sénèque** (_De la brièveté de la vie_) : la vie n'est pas courte, c'est nous qui la gaspillons.",
        "- **Heidegger** : l'homme est un « **être-pour-la-mort** » : la conscience de la finitude peut rendre l'existence authentique.",
        "! Le temps est-il une réalité extérieure ou une dimension de la conscience ?"
      ],
      q: [
        ["m", "Pour Augustin, le passé existe dans l'esprit sous forme de :", ["Attente", "Mémoire", "Attention", "Rêve"], 1, "**Mémoire** = présent du passé ; **attention** = présent du présent ; **attente** = présent de l'avenir."],
        ["t", "Bergson oppose la ___ vécue au temps des horloges.", ["durée", "date", "vitesse"], 0, "La **durée** est qualitative ; le temps mesuré est spatialisé."],
        ["v", "Pour Épicure, il faut craindre la mort car elle est un mal pour nous.", false, "« La mort n'est rien pour nous » : là où elle est, nous ne sommes pas."],
        ["p", "Associe l'auteur à son idée.", [["Héraclite", "Tout s'écoule"], ["Heidegger", "Être-pour-la-mort"], ["Sénèque", "Nous gaspillons notre vie"], ["Kant", "Forme a priori de la sensibilité"]], "Repères sur le temps."],
        ["m", "Selon Pascal, nous :", ["Vivons pleinement le présent", "Ne vivons jamais, nous espérons de vivre", "Oublions l'avenir", "Sommes éternels"], 1, "Nous fuyons le présent vers le passé ou l'avenir."],
        ["t", "Héraclite : on ne se baigne jamais deux fois dans le même ___.", ["fleuve", "lac", "bain"], 0, "Tout change sans cesse."],
        ["v", "Pour Sénèque, la vie est courte surtout parce que nous la gaspillons.", true, "_De la brièveté de la vie_ : bien employée, la vie est assez longue."]
      ]
    },
    {
      t: "La religion", d: "La culture",
      f: [
        "- Étymologies : _religare_ (**relier** les hommes entre eux et à Dieu) ou _relegere_ (**recueillir**, relire avec soin).",
        "- **Durkheim** (_Les Formes élémentaires de la vie religieuse_, 1912) : la religion est un système de croyances et de pratiques relatives à des choses **sacrées**, séparées du **profane**, qui unit une communauté. C'est un **fait social**.",
        "- **Feuerbach** : Dieu est la **projection** de l'essence humaine idéalisée.",
        "- **Marx** : la religion est « l'**opium du peuple** » : elle console d'une misère réelle et en détourne.",
        "- **Freud** (_L'Avenir d'une illusion_) : la religion est une **illusion** née du désir de protection d'un père tout-puissant.",
        "- **Pascal** : le **pari** : on a tout à gagner et peu à perdre à parier que Dieu existe.",
        "- **Kant** : Dieu ne peut être ni prouvé ni réfuté par la raison théorique ; c'est un **postulat** de la raison pratique.",
        "- **Spinoza** (_Traité théologico-politique_) : défense de la **liberté de penser** face aux autorités religieuses.",
        "- **Laïcité** : loi du **9 décembre 1905** de séparation des Églises et de l'État : l'État garantit la liberté de conscience et ne reconnaît aucun culte.",
        "! Repère **transcendant / immanent** : ce qui est au-delà du monde / ce qui est intérieur au monde."
      ],
      q: [
        ["m", "Qui qualifie la religion d'« opium du peuple » ?", ["Freud", "Marx", "Durkheim", "Kant"], 1, "**Marx** : la religion console d'une misère réelle et en détourne."],
        ["t", "Pour Durkheim, la religion sépare le sacré et le ___.", ["profane", "profit", "privé"], 0, "Le sacré est mis à part et protégé par des interdits."],
        ["p", "Associe l'auteur à sa thèse.", [["Freud", "Illusion née d'un désir de protection"], ["Feuerbach", "Projection de l'essence humaine"], ["Pascal", "Le pari"], ["Durkheim", "Fait social"]], "Repères sur la religion."],
        ["m", "En quelle année a été votée la loi de séparation des Églises et de l'État ?", ["1789", "1882", "1905", "1958"], 2, "Loi du **9 décembre 1905**, fondement de la laïcité française."],
        ["v", "Pour Kant, la raison théorique peut prouver l'existence de Dieu.", false, "Dieu dépasse l'expérience : c'est un **postulat** de la raison pratique, pas un objet de connaissance."],
        ["m", "Est transcendant ce qui :", ["Est intérieur au monde", "Est au-delà du monde", "Est matériel", "Est quotidien"], 1, "**Transcendant** : au-delà ; **immanent** : intérieur."],
        ["t", "Selon une étymologie, religion vient de religare, « ___ ».", ["relier", "relire", "régner"], 0, "Relier les hommes entre eux et au divin."],
        ["v", "Spinoza défend la liberté de penser dans le Traité théologico-politique.", true, "Il soutient que l'État doit laisser chacun libre de penser ce qu'il veut."]
      ]
    },
    {
      t: "Les repères du programme", d: "Distinctions conceptuelles",
      f: [
        "- Les **repères** sont des couples de notions à utiliser pour analyser un sujet. Ils sont précieux dans toutes les copies.",
        "- **Absolu / relatif** : ce qui ne dépend de rien / ce qui dépend d'autre chose.",
        "- **Cause / fin** : ce qui produit un effet / ce en vue de quoi on agit.",
        "- **Contingent / nécessaire** : ce qui pourrait ne pas être / ce qui ne peut pas ne pas être.",
        "- **En fait / en droit** : ce qui est / ce qui doit être, ce qui est légitime.",
        "- **Essentiel / accidentel** : ce qui définit une chose / ce qui peut changer sans qu'elle cesse d'être elle-même.",
        "- **Exemple / preuve** : un exemple illustre, il ne prouve pas.",
        "- **Expliquer / comprendre**, **croire / savoir**, **persuader / convaincre**, **légal / légitime**, **obligation / contrainte** (voir les unités précédentes).",
        "- **Objectif / subjectif / intersubjectif** : qui vaut pour l'objet / qui dépend du sujet / partagé entre sujets.",
        "- **Origine / fondement** : le point de départ historique / ce qui justifie en droit.",
        "- **Universel / général / particulier / singulier** : valable pour tous sans exception / pour la plupart / pour une partie / pour un seul.",
        "- **Ressemblance / analogie** : traits communs / identité de rapports (A est à B ce que C est à D).",
        "- **Médiat / immédiat** : qui passe par un intermédiaire / sans intermédiaire.",
        "! Utilise un repère dès l'introduction : il aide à **faire apparaître le problème** du sujet."
      ],
      q: [
        ["p", "Associe chaque terme à sa définition.", [["Contingent", "Qui pourrait ne pas être"], ["Nécessaire", "Qui ne peut pas ne pas être"], ["Essentiel", "Qui définit la chose"], ["Accidentel", "Qui peut changer sans la détruire"]], "Deux couples de repères fréquents."],
        ["v", "Un exemple suffit à prouver une thèse universelle.", false, "Un exemple **illustre** ; un seul contre-exemple suffit en revanche à réfuter une thèse universelle."],
        ["m", "« En droit » signifie :", ["Ce qui est réellement", "Ce qui doit être, ce qui est légitime", "Ce qui est écrit dans un code", "Ce qui est ancien"], 1, "« En fait » : ce qui est ; « en droit » : ce qui devrait être."],
        ["m", "Ce qui vaut pour tous sans exception est :", ["Général", "Universel", "Particulier", "Singulier"], 1, "**Universel** : sans exception ; **général** : pour la plupart."],
        ["t", "L'___ est le point de départ historique, le fondement est ce qui justifie.", ["origine", "essence", "fin"], 0, "Repère **origine / fondement**."],
        ["m", "« La vieillesse est à la vie ce que le soir est au jour » est :", ["Une ressemblance", "Une analogie", "Une preuve", "Un fait"], 1, "Une **analogie** : identité de rapports entre deux couples."],
        ["v", "Est intersubjectif ce qui est partagé et reconnu par plusieurs sujets.", true, "Entre le purement subjectif et l'objectif."],
        ["t", "La ___ est ce en vue de quoi on agit.", ["fin", "cause", "forme"], 0, "Repère **cause / fin** : la cause produit, la fin oriente."]
      ]
    }
  ]
});
