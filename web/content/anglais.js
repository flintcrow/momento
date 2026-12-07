/* Anglais — langue vivante A, terminale (évaluation ponctuelle, niveau visé B2) */
(window.COURSES = window.COURSES || []).push({
  id: "anglais", name: "Anglais (LVA)", short: "Anglais", icon: "🇬🇧", color: "#2563EB", cat: "tronc",
  units: [
    {
      t: "Les temps : present perfect, prétérit, past perfect", d: "Grammar",
      f: [
        "- **Prétérit** (I worked / I went) : action **terminée**, datée, coupée du présent. Marqueurs : yesterday, last year, in 2010, ago.",
        "- **Present perfect** (I have worked) : lien avec le **présent** (bilan, expérience, action qui dure). Marqueurs : ever, never, already, yet, just, since, for.",
        "- **Since** + point de départ (since 2020) ; **for** + durée (for three years).",
        "= I have lived in Lyon since 2020. (j'y vis toujours)\nI lived in Lyon in 2020. (c'est fini)\nI have been learning English for six years. (present perfect be + -ing : durée)",
        "- **Past perfect** (I had finished) : antériorité dans le passé (« plus-que-parfait »).",
        "- **Used to** + base verbale : habitude passée révolue (I used to play football).",
        "- Futur : **will** (prédiction, décision immédiate), **be going to** (intention, indice présent), présent en -ing (rendez-vous prévu).",
        "! Jamais de present perfect avec une date terminée : « I have seen him yesterday » est faux → **I saw him yesterday**."
      ],
      q: [
        ["t", "I ___ in Paris since 2019.", ["have lived", "lived", "live"], 0, "**Since** + présent toujours vrai → present perfect."],
        ["t", "Yesterday, she ___ to the cinema.", ["went", "has gone", "goes"], 0, "Date passée terminée → **prétérit**."],
        ["m", "Choose the correct sentence:", ["I have seen this film last week.", "I saw this film last week.", "I see this film last week.", "I have see this film last week."], 1, "Last week = moment terminé → prétérit."],
        ["t", "We have been friends ___ ten years.", ["for", "since", "ago"], 0, "**For** + durée."],
        ["m", "« When I arrived, the train had already left. » Le past perfect exprime :", ["Une action antérieure à une autre action passée", "Une action future", "Une habitude", "Une action présente"], 0, "Le train est parti **avant** mon arrivée."],
        ["v", "« I used to smoke » signifie que je fume encore.", false, "**Used to** = habitude passée **révolue**."],
        ["p", "Associe le marqueur au temps.", [["Yesterday", "Prétérit"], ["Already", "Present perfect"], ["Ago", "Prétérit"], ["Since", "Present perfect"]], "Les marqueurs de temps."],
        ["t", "Look at those clouds! It ___ rain.", ["is going to", "will to", "goes"], 0, "Indice présent → **be going to**."]
      ]
    },
    {
      t: "Modaux, conditionnels et passif", d: "Grammar",
      f: [
        "- **Modaux** (+ base verbale, sans « to ») : can/could (capacité, permission), may/might (probabilité), must (obligation, quasi-certitude), should (conseil), have to (obligation extérieure).",
        "- **Mustn't** = interdiction ; **don't have to** = absence d'obligation.",
        "= Conditionnels :\nIf it rains, I will stay home. (réel : présent + will)\nIf I had money, I would travel. (irréel présent : prétérit + would)\nIf I had known, I would have come. (irréel passé : past perfect + would have + participe)",
        "- **Passif** : be (au temps voulu) + participe passé. The book **was written** by Orwell. English **is spoken** worldwide.",
        "- **Discours indirect** : décalage des temps. He said: « I am tired. » → He said (that) he **was** tired.",
        "- **I wish** + prétérit (regret présent) / + past perfect (regret passé) : I wish I **were** taller. I wish I **had studied** more."
      ],
      q: [
        ["t", "If I ___ rich, I would buy a house.", ["were", "am", "will be"], 0, "Irréel du présent : **prétérit** (were pour toutes les personnes) + would."],
        ["t", "If I had known, I ___ come.", ["would have", "will", "would"], 0, "Irréel du passé : would **have** + participe passé."],
        ["m", "« You mustn't smoke here » signifie :", ["Interdiction", "Pas d'obligation", "Conseil", "Capacité"], 0, "**Mustn't** = interdit. Don't have to = pas obligé."],
        ["m", "Mettez au passif : « Shakespeare wrote Hamlet. »", ["Hamlet was written by Shakespeare.", "Hamlet is wrote by Shakespeare.", "Hamlet has write Shakespeare.", "Hamlet wrote by Shakespeare."], 0, "be au prétérit + participe passé."],
        ["t", "You ___ see a doctor. (conseil)", ["should", "must not", "can't"], 0, "**Should** exprime le conseil."],
        ["m", "He said: « I am tired. » → He said that he ___ tired.", ["was", "is", "has been", "were"], 0, "Discours indirect : décalage du présent au prétérit."],
        ["v", "Après un modal, on utilise « to » + verbe : « I can to swim ».", false, "Modal + **base verbale** sans to : I can swim."],
        ["p", "Associe le modal à sa valeur.", [["Must", "Obligation forte"], ["Might", "Faible probabilité"], ["Can", "Capacité"], ["Should", "Conseil"]], "Les valeurs des modaux."]
      ]
    },
    {
      t: "Argumenter à l'écrit et à l'oral", d: "Writing & speaking",
      f: [
        "- L'épreuve évalue **compréhension** (écrite et orale) et **expression** (écrite et orale). Niveau attendu en LVA : **B2**.",
        "# Organiser son propos",
        "- Introduire : First of all, To begin with, Nowadays…",
        "- Ajouter : Moreover, Furthermore, In addition, Besides.",
        "- Opposer : However, Nevertheless, On the other hand, Whereas, Although + sujet + verbe, Despite + nom.",
        "- Cause / conséquence : Because, Since, As, Due to + nom / Therefore, Thus, As a result, Consequently.",
        "- Exemple : For instance, For example, Such as.",
        "- Conclure : To conclude, In a nutshell, All in all, To sum up.",
        "# Donner son avis",
        "- In my opinion, As far as I'm concerned, I strongly believe that, It seems to me that, I agree / disagree with…",
        "? Écrit : introduction (problématique) → arguments avec exemples → conclusion personnelle. Relis-toi : accords (he/she/it **+s**), temps, ordre adjectif + nom.",
        "! Faux amis : actually = en fait ; eventually = finalement ; library = bibliothèque ; sensible = raisonnable."
      ],
      q: [
        ["m", "Quel connecteur exprime l'opposition ?", ["However", "Moreover", "Therefore", "For instance"], 0, "However = cependant."],
        ["t", "___ the rain, we went out. (malgré)", ["Despite", "Although", "Because"], 0, "**Despite** + nom ; **although** + sujet + verbe."],
        ["p", "Associe le connecteur à sa fonction.", [["Moreover", "Ajout"], ["Therefore", "Conséquence"], ["For instance", "Exemple"], ["To sum up", "Conclusion"]], "Les connecteurs logiques."],
        ["m", "« Actually » signifie :", ["En fait", "Actuellement", "Activement", "Finalement"], 0, "Faux ami ! Actuellement = currently, nowadays."],
        ["v", "« Eventually » signifie « éventuellement ».", false, "Eventually = **finalement**. Éventuellement = possibly."],
        ["m", "Pour donner son avis, on peut dire :", ["As far as I'm concerned", "As a result", "Furthermore", "Such as"], 0, "En ce qui me concerne…"],
        ["t", "She ___ in London. (3e personne, présent simple)", ["works", "work", "working"], 0, "N'oublie pas le **-s** à la 3e personne du singulier."]
      ]
    },
    {
      t: "Identités, diversité et inclusion", d: "Axes culturels",
      f: [
        "- Axes du programme : **Identities and exchanges** (Identités et échanges), **Diversity and inclusion** (Diversité et inclusion).",
        "# Vocabulaire",
        "- immigration, immigrant, melting pot, salad bowl (mosaïque), heritage (héritage culturel), roots (racines), to fit in (s'intégrer), to belong (appartenir), a sense of belonging.",
        "- discrimination, prejudice (préjugé), equality, equal rights, minority, segregation, civil rights, disability (handicap), gender equality.",
        "# Repères culturels",
        "- **Civil Rights Movement** (États-Unis, années 1950-1960) : boycott des bus de Montgomery (1955, **Rosa Parks**), discours « I Have a Dream » de **Martin Luther King** (1963), **Civil Rights Act** (1964).",
        "- **Ellis Island** (New York) : porte d'entrée de millions d'immigrants (1892-1954).",
        "- Le **Commonwealth** réunit des pays majoritairement issus de l'ancien Empire britannique.",
        "! Le « melting pot » évoque la fusion des cultures ; le « salad bowl » leur coexistence."
      ],
      q: [
        ["m", "« A sense of belonging » signifie :", ["Un sentiment d'appartenance", "Un sens de l'orientation", "Un bien personnel", "Une longue attente"], 0, "To belong = appartenir."],
        ["t", "Martin Luther King delivered his « I Have a ___ » speech in 1963.", ["Dream", "Hope", "Plan"], 0, "Marche sur Washington, août 1963."],
        ["p", "Associe le mot à sa traduction.", [["Prejudice", "Préjugé"], ["Heritage", "Héritage culturel"], ["To fit in", "S'intégrer"], ["Disability", "Handicap"]], "Vocabulaire de l'axe Diversity and inclusion."],
        ["v", "Rosa Parks est liée au boycott des bus de Montgomery.", true, "En 1955, elle refuse de céder sa place à un passager blanc."],
        ["m", "The Civil Rights Act was passed in:", ["1964", "1865", "1945", "2008"], 0, "Il interdit la discrimination raciale dans les lieux publics et l'emploi."],
        ["m", "Ellis Island was:", ["An immigration station in New York", "A British colony", "A prison in London", "A university"], 0, "Porte d'entrée de millions d'immigrants."],
        ["t", "Le modèle où les cultures coexistent sans se fondre est le « salad ___ ».", ["bowl", "pot", "box"], 0, "Par opposition au « melting pot »."]
      ]
    },
    {
      t: "Sciences, innovation et mondes virtuels", d: "Axes culturels",
      f: [
        "- Axes : **Scientific innovation and responsibility**, **Citizenship and virtual worlds**.",
        "# Vocabulaire",
        "- breakthrough (percée), discovery, invention, research, to develop, artificial intelligence (AI), genetic engineering, ethics (éthique), to raise concerns (soulever des inquiétudes).",
        "- social media / social networks, screen time, to post, to share, privacy (vie privée), data, fake news, cyberbullying (cyberharcèlement), addiction, to be hooked on (être accro à).",
        "- whistleblower (lanceur d'alerte), surveillance, to hack, a hacker.",
        "# Repères",
        "- **George Orwell**, _1984_ (1949) : « Big Brother is watching you » : la surveillance totale.",
        "- **Mary Shelley**, _Frankenstein_ (1818) : la responsabilité du savant face à sa création.",
        "- **Edward Snowden** (2013) révèle des programmes de surveillance de masse américains.",
        "! Pense aux deux faces : opportunités (progrès, lien social) et risques (vie privée, dépendance, désinformation)."
      ],
      q: [
        ["m", "« Privacy » signifie :", ["Vie privée", "Privatisation", "Priorité", "Prix"], 0, "Notion clé des débats sur le numérique."],
        ["t", "Celui qui révèle des pratiques illégales de son organisation est un « whistle___ ».", ["blower", "maker", "keeper"], 0, "Whistleblower = lanceur d'alerte."],
        ["m", "Qui a écrit _1984_ ?", ["George Orwell", "Aldous Huxley", "Mary Shelley", "Charles Dickens"], 0, "1949 : « Big Brother is watching you »."],
        ["p", "Associe le mot à sa traduction.", [["Breakthrough", "Percée"], ["Cyberbullying", "Cyberharcèlement"], ["To be hooked on", "Être accro à"], ["Fake news", "Fausses informations"]], "Vocabulaire du numérique et de la science."],
        ["v", "_Frankenstein_ pose la question de la responsabilité du scientifique.", true, "Victor Frankenstein abandonne sa créature."],
        ["m", "Edward Snowden is famous for:", ["Revealing mass surveillance programs", "Inventing the internet", "Founding Facebook", "Walking on the Moon"], 0, "Révélations de 2013."],
        ["t", "Artificial ___ is often shortened to AI.", ["intelligence", "information", "invention"], 0, "AI = IA en français."]
      ]
    },
    {
      t: "Art, pouvoir, fictions et mémoire", d: "Axes culturels",
      f: [
        "- Axes : **Art and power**, **Fictions and realities**, **Territory and memory**, **Private and public spheres**.",
        "# Vocabulaire",
        "- propaganda, censorship (censure), to protest, protest songs, street art, satire, to criticise, freedom of speech (liberté d'expression).",
        "- a novel (un roman), a short story, a character, the plot (l'intrigue), the narrator, dystopia, utopia, to depict (représenter).",
        "- memory, to commemorate, a memorial, a landmark (lieu emblématique), the frontier (front pionnier aux États-Unis), the Wild West.",
        "# Repères",
        "- **Banksy** : artiste de street art britannique, anonyme et engagé.",
        "- **Protest songs** : Bob Dylan, « Blowin' in the Wind » (1962), contre la guerre et pour les droits civiques.",
        "- **Brexit** : référendum du **23 juin 2016**, sortie du Royaume-Uni de l'UE le 31 janvier 2020.",
        "- Institutions : au Royaume-Uni, le **Parliament** (House of Commons / House of Lords) et le Prime Minister ; aux États-Unis, la **Constitution** (1787), le **Congress** (Senate + House of Representatives), le **President**."
      ],
      q: [
        ["m", "« Censorship » signifie :", ["Censure", "Recensement", "Sensibilité", "Centre"], 0, "Contrôle de ce qui peut être publié ou dit."],
        ["t", "A society that is a nightmare is a ___.", ["dystopia", "utopia", "democracy"], 0, "Dystopie : ex. _1984_, _The Handmaid's Tale_."],
        ["p", "Associe le mot à sa traduction.", [["Plot", "Intrigue"], ["Novel", "Roman"], ["To depict", "Représenter"], ["Freedom of speech", "Liberté d'expression"]], "Vocabulaire littéraire et politique."],
        ["m", "The US Congress is made up of:", ["The Senate and the House of Representatives", "The House of Commons and the House of Lords", "The President and the Supreme Court", "Fifty governors"], 0, "La Chambre des communes et la Chambre des lords forment le Parlement britannique."],
        ["v", "The Brexit referendum took place in 2016.", true, "Le 23 juin 2016."],
        ["m", "Banksy is known for:", ["Street art", "Protest songs", "Novels", "Films"], 0, "Œuvres engagées, souvent satiriques."],
        ["t", "Bob Dylan sang « Blowin' in the ___ ».", ["Wind", "Rain", "Night"], 0, "Chanson engagée de 1962."]
      ]
    }
  ]
});
