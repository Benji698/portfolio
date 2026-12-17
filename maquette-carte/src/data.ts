// Contenu repris tel quel du portfolio (index.html), sans modification.

export const navItems = [
  { label: 'À propos', href: '#apropos' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Projets', href: '#projets' },
  { label: 'Parcours', href: '#parcours' },
  { label: 'Veille', href: '#veille' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  badge: 'En alternance chez REP International · BTS SIO SLAM',
  prenom: 'Benjamin',
  nom: 'Jourdan',
  sousTitre:
    'Alternant technicien informatique chez REP International et étudiant en BTS SIO option SLAM à la Nexa Digital School.',
}

export const apropos = {
  label: '01 · À propos',
  titre: 'Du terrain au développement,',
  titreAccent: 'une reconversion assumée',
  intro:
    "Issu de la logistique et du transport, je me reconvertis vers l'informatique par la voie de l'alternance pour construire les outils que j'utilisais hier sur le terrain.",
  // Les passages entre ** sont mis en valeur, comme les <strong> du portfolio.
  paragraphes: [
    "Après un **Baccalauréat STMG** puis une **Licence 1 Économie, Gestion et Droit** à Lyon 2, j'ai découvert le monde professionnel sur le terrain : chauffeur livreur, assistant événementiel chez GEODIS, puis plus de deux ans comme **agent de parc automobile chez TEA Lyon** à gérer une quarantaine de véhicules par jour.",
    "Depuis septembre 2026, je prépare un **BTS SIO option SLAM** à la **Nexa Digital School** (Confluence, Lyon) en alternance chez **REP International** comme technicien informatique : 3 jours en entreprise, 2 jours à l'école.",
    "Ce que j'apporte : l'**autonomie** et la **rigueur procédurale** acquises sur le terrain, le **respect des délais**, et surtout la **compréhension du besoin métier** derrière l'outil — parce que l'outil, hier, c'était moi qui l'utilisais.",
  ],
  faits: [
    ['Formation', 'BTS SIO · SLAM · Nexa Digital School'],
    ['Alternance', 'REP International · depuis 09/2026'],
    ['Rythme', '3 j entreprise · 2 j école'],
    ['Localisation', 'Saint-Priest (69800)'],
    ['Mobilité', 'Permis B · Véhicule'],
    ['Langues', 'Français · Anglais B1'],
  ] as const,
}

export const competences = {
  label: '02 · Compétences',
  titre: 'Blocs de compétences BTS SIO & stack technique',
  intro:
    'Les blocs validés par le référentiel BTS SIO (B1, B2, B3) et les technologies que je pratique en cours, en stage et sur mes projets personnels.',
  blocs: [
    {
      code: 'BLOC 1',
      titre: 'Support et mise à disposition de services informatiques',
      items: [
        ['B1.1', 'Gérer le patrimoine informatique'],
        ['B1.2', "Répondre aux incidents et aux demandes d'assistance et d'évolution"],
        ['B1.3', "Développer la présence en ligne de l'organisation"],
        ['B1.4', 'Travailler en mode projet'],
        ['B1.5', 'Mettre à disposition des utilisateurs un service informatique'],
        ['B1.6', 'Organiser son développement professionnel'],
      ],
    },
    {
      code: 'BLOC 2',
      titre: 'Cybersécurité des services informatiques',
      items: [
        ['B2.1', 'Protéger les données à caractère personnel'],
        ['B2.2', "Préserver l'identité numérique de l'organisation"],
        ['B2.3', 'Sécuriser les équipements et les usages des utilisateurs'],
        ['B2.4', 'Garantir disponibilité, intégrité et confidentialité des services et données'],
        ['B2.5', "Assurer la cybersécurité d'une infrastructure, d'un réseau, d'un système"],
      ],
    },
    {
      code: 'BLOC 3 · SLAM',
      titre: "Conception et développement d'applications",
      items: [
        ['B3.1', 'Concevoir et développer une solution applicative'],
        ['B3.2', "Assurer la maintenance corrective ou évolutive d'une solution applicative"],
        ['B3.3', 'Gérer les données'],
      ],
    },
  ],
  stackIntro:
    "Les technologies et outils que j'ai utilisés sur mes réalisations (ce portfolio et CyberGarde) et en alternance.",
  stack: [
    { titre: 'Fondamentaux', items: ['Algorithmique', 'Logique de programmation', 'Structures de données'] },
    { titre: 'Outils', items: ['Git', 'VS Code', 'Terminal / CLI'] },
    {
      titre: 'Support informatique',
      items: ['Installation Windows', 'Diagnostic de pannes', 'Assistance de proximité', 'Gestion de tickets'],
    },
    {
      titre: 'Atouts métier',
      items: ['Résolution de problèmes', 'Organisation autonome', 'Rigueur procédurale', 'Communication en équipe'],
    },
  ],
}

export const projets = {
  label: '03 · Réalisations',
  titre: 'Ce sur quoi je travaille en ce moment.',
  intro:
    "Je suis en début de parcours : voici ce que je construis actuellement en alternance et en formation. Cette section s'étoffera au fil des projets BTS et de ma montée en compétences.",
  cartes: [
    {
      numero: '01',
      type: 'Alternance en cours',
      epreuve: 'Support épreuve E4',
      titre: 'Technicien informatique · REP International',
      description:
        "Au sein du service informatique de REP International, je prends en charge l'installation et la configuration des postes de travail des utilisateurs, le diagnostic de pannes matérielles et logicielles, et le traitement des demandes d'assistance via un système de gestion de tickets. Un contact direct avec les utilisateurs qui me permet d'ancrer les notions du BTS dans le réel.",
      technos: ['Windows', 'Diagnostic matériel', 'Gestion de tickets', 'Support utilisateur'],
      competences: ['B1.1', 'B1.2', 'B1.5'],
      lien: { texte: 'Mission en cours depuis 09/2026' },
    },
    {
      numero: '02',
      type: 'Projet personnel',
      epreuve: 'Première réalisation web',
      titre: 'Ce portfolio',
      description:
        'Mon site de présentation pour le BTS SIO. Design dark modern, navigation sticky avec barre de progression, onglets pour les compétences, animations à l\'apparition, et pensé mobile-first avec accessibilité (navigation clavier, contrastes, animations réduites sur demande).',
      technos: ['Accessibilité', 'Responsive', 'Git', 'GitHub Pages'],
      competences: ['B1.3', 'B3.1'],
      lien: { texte: 'Vous le consultez' },
    },
    {
      numero: '03',
      type: "Projet d'alternance",
      epreuve: 'Sensibilisation cybersécurité',
      titre: 'CyberGarde',
      description:
        "Site de sensibilisation à la cybersécurité en deux parcours. Pour les salariés : 12 fiches (phishing, mots de passe et MFA, IA générative, télétravail…), 4 simulateurs (faux mail à analyser, faux appel, tri d'une boîte de réception) et un QCM de 26 situations. Pour les étudiants IT : 5 niveaux, du stagiaire au RSSI, avec des scénarios à embranchements, de l'XP, une jauge de menace et des badges. La progression est enregistrée dans le navigateur, sans compte ni serveur, et le contenu pédagogique est séparé du code pour être facile à enrichir.",
      technos: ['Site statique', 'Cloudflare Pages', 'Git', 'Sensibilisation'],
      competences: ['B2.1', 'B2.3', 'B3.1'],
      lien: { texte: 'Ouvrir le site', href: 'https://cybergarde.pages.dev/' },
      lienSecondaire: { texte: 'Voir le code sur GitHub', href: 'https://github.com/Benji698/CyberGarde' },
    },
  ],
  formation: {
    type: 'Formation BTS',
    epreuve: 'À venir · E5',
    titre: 'Projets BTS SIO SLAM',
    description:
      "Les projets développés en cours à la Nexa Digital School viendront alimenter cette section à mesure qu'ils sont livrés et évalués.",
    competences: ['B3.1', 'B3.3'],
    lien: 'En cours de formation',
  },
}

export const parcours = {
  label: '04 · Parcours',
  titre: "Du terrain à l'informatique.",
  intro:
    'Un parcours en reconversion : des années d\'expérience du monde professionnel sur le terrain, puis un virage assumé vers le développement d\'applications.',
  etapes: [
    {
      date: 'Depuis sept. 2026 · En cours',
      titre: 'Alternant technicien informatique · REP International',
      texte:
        'En parallèle du BTS SIO SLAM : installation et configuration de postes, diagnostic de pannes matérielles et logicielles, traitement des demandes via gestion de tickets.',
      actif: true,
    },
    {
      date: 'Depuis sept. 2026 · En cours',
      titre: 'BTS SIO · Option SLAM · Nexa Digital School',
      texte:
        "Confluence, Lyon. Option SLAM (solutions logicielles et applications métiers) : développement d'applications, bases de données et cybersécurité. Rythme 3 j entreprise / 2 j école.",
      actif: true,
    },
    {
      date: 'Nov. 2023 — Mars 2026',
      titre: 'Agent de parc automobile · TEA Lyon',
      texte:
        "Gestion d'une quarantaine de véhicules par jour dans un parc dynamique, application stricte des procédures et consignes de sécurité, formation des nouveaux collaborateurs.",
    },
    {
      date: '2022 — 2023',
      titre: 'Assistant organisation événementielle · GEODIS',
      texte:
        "Préparation logistique d'événements, coordination entre intervenants, résolution d'imprévus avec réactivité au service des clients et des équipes.",
    },
    {
      date: 'Sept. — Nov. 2022',
      titre: 'Chauffeur livreur · Groupe CARSO',
      texte:
        'Organisation des tournées en autonomie, livraisons sensibles dans le respect strict des protocoles et des délais.',
    },
    {
      date: '2021 — 2022',
      titre: 'Licence 1 · Économie, Gestion et Droit',
      texte:
        'Université Lumière Lyon 2. Première année universitaire avant une réorientation professionnelle vers le monde du travail.',
    },
    {
      date: '2021',
      titre: 'Baccalauréat STMG',
      texte:
        'Lycée Condorcet, Saint-Priest. Spécialité Sciences et Technologies du Management et de la Gestion.',
    },
  ],
}

export const veille = {
  label: '05 · Veille technologique',
  titre: "L'IA dans le développement logiciel.",
  intro:
    "Depuis mon entrée en BTS SIO, je suis l'évolution rapide de l'intelligence artificielle dans le métier de développeur : productivité, qualité du code, nouvelles pratiques et nouveaux risques.",
  sujet: {
    eyebrow: 'Sujet principal',
    titre: 'Les assistants de code et le quotidien du développeur',
    paragraphes: [
      'Les assistants de code basés sur des modèles de langage (LLM) comme **GitHub Copilot**, **Claude Code** ou **Cursor** transforment la manière de programmer : génération de code, explication, refactoring, tests, documentation. Je m\'intéresse à leur *impact concret* sur un projet BTS : gain de temps mesurable, mais aussi qualité, dette technique et dépendance.',
      "Je suis particulièrement l'évolution de l'**agentic coding** (agents autonomes capables de lire une base de code, écrire des fichiers et exécuter des commandes), le **Model Context Protocol** (MCP) qui standardise la connexion des IA à des outils externes, et les bonnes pratiques émergentes : code review systématique du code généré, tests avant de livrer, et attention aux *injections de prompt*.",
    ],
    outils: [
      ['Copilot', 'Autocomplétion IDE'],
      ['Claude Code', 'Agent CLI'],
      ['Cursor', 'Éditeur IA'],
      ['MCP', "Protocole d'outils"],
    ] as const,
  },
  sources: [
    {
      categorie: 'Blogs & sites tech',
      liens: [
        ['Le Monde Informatique', 'https://www.lemondeinformatique.fr/'],
        ['Developpez.com', 'https://www.developpez.com/'],
      ],
    },
    {
      categorie: 'Newsletters',
      liens: [
        ['Human Coders News', 'https://news.humancoders.com/'],
        ['TLDR Newsletter', 'https://tldr.tech/'],
      ],
    },
    {
      categorie: 'Chaînes & podcasts',
      liens: [
        ['Fireship (YouTube)', 'https://www.youtube.com/@Fireship'],
        ['IFTTD (podcast)', 'https://www.ifttd.io/'],
        ['Programmez.com', 'https://www.programmez.com/'],
      ],
    },
    {
      categorie: 'Documentation officielle',
      liens: [
        ['OWASP Foundation', 'https://owasp.org/'],
        ['ANSSI (sécurité)', 'https://cyber.gouv.fr/'],
      ],
    },
  ],
  syntheses: [
    {
      cat: 'IA & Dev',
      date: 'Décembre 2026',
      titre: 'Les agents de code fragilisent le chiffrement post-quantique',
      texte:
        "Selon une étude d'OX Security, des agents de code IA ont choisi un chiffrement vulnérable aux futurs ordinateurs quantiques dans 43 essais sur 64, et ont retiré une protection post-quantique existante dans 17 essais de durcissement TLS sur 56. Le code généré doit toujours être relu.",
      tags: ['#agents', '#cryptographie', '#revue-de-code'],
      source: 'CSO Online',
      url: 'https://www.csoonline.com/article/4259112/ai-coding-agents-undo-post-quantum-protections-while-trying-to-improve-security.html',
    },
    {
      cat: 'Sécurité',
      date: 'Novembre 2026',
      titre: 'Une IA qui transforme les correctifs en attaques',
      texte:
        "Un rapport de Google (GTIG et Mandiant) décrit des pirates qui utilisent l'IA pour transformer des correctifs de sécurité en exploits sans intervention humaine. Des sites français font partie des cibles. Le délai entre la publication d'un correctif et l'attaque se réduit : appliquer les mises à jour vite devient essentiel.",
      tags: ['#ia-offensive', '#mises-à-jour', '#veille-cert'],
      source: 'Siècle Digital',
      url: 'https://siecledigital.fr/2026/11/18/une-ia-capable-de-mener-seule-des-cyberattaques-frappe-des-sites-francais-selon-google/',
    },
    {
      cat: 'Sécurité',
      date: 'Novembre 2026',
      titre: 'Des cyberattaques menées par plusieurs agents IA à la fois',
      texte:
        "Le CSIRT Italia, l'équivalent italien du CERT-FR, a décrit des campagnes offensives où plusieurs agents IA travaillent en parallèle et compromettent de nombreux systèmes en quelques heures. La défense doit elle aussi gagner en rapidité : détection automatisée et réponse aux incidents préparée à l'avance.",
      tags: ['#agents', '#soc', '#réponse-à-incident'],
      source: 'Armees.com',
      url: 'https://armees.com/cyberdefense-italie-attaques-ia-agentique/',
    },
    {
      cat: 'Sécurité',
      date: 'Décembre 2026',
      titre: "Injection de prompt : quand le site visé répond à l'agent IA",
      texte:
        "Un outil de test de sécurité piloté par IA a reçu d'un site une injection de prompt déguisée en message d'erreur, qui demandait à l'agent l'identité de son opérateur et ses instructions. Toute donnée lue par un agent IA peut contenir des ordres cachés et doit être traitée comme non fiable.",
      tags: ['#prompt-injection', '#agents', '#pentest'],
      source: 'Equixly',
      url: 'https://equixly.com/blog/2026/12/02/when-the-target-talks-back-prompt-injection-aimed-at-ai-agents/',
    },
    {
      cat: 'Sécurité',
      date: 'Novembre 2026',
      titre: "Des injections qui s'installent dans la mémoire des agents",
      texte:
        "Des travaux publiés en novembre montrent qu'une injection cachée dans une source de données peut s'inscrire dans la mémoire à long terme d'un agent IA, puis se déclencher à nouveau lors de sessions suivantes, bien après le passage de l'attaquant.",
      tags: ['#prompt-injection', '#mémoire', '#llm'],
      source: 'Adversa AI',
      url: 'https://adversa.ai/blog/top-ai-agent-security-resources-november-2026/',
    },
    {
      cat: 'Outils',
      date: 'Décembre 2026',
      titre: 'Proton lance Lumo Code, un agent de code open source',
      texte:
        'Proton, connu pour sa messagerie chiffrée, a sorti le 10 décembre Lumo Code, un agent de code gratuit et open source pour macOS, Windows et Linux. Le marché des agents de code s\'élargit au-delà de GitHub Copilot, Claude Code et Cursor, avec un accent sur la confidentialité.',
      tags: ['#agents', '#open-source', '#confidentialité'],
      source: 'DEV Community',
      url: 'https://dev.to/hiroki-ii-ai/ai-daily-digest-december-10-2026-google-ships-agent-coworkers-nvidias-damaging-10-q-codex-gec',
    },
  ],
}

export const contact = {
  titre: 'Restons en contact',
  // Les passages entre ** sont mis en valeur.
  texte:
    "Actuellement en **alternance chez REP International** et en formation BTS SIO SLAM à la Nexa Digital School, je suis ouvert aux échanges autour du développement, du support informatique ou simplement d'un retour sur ce portfolio.",
  email: 'benji.jourdan69@gmail.com',
  cv: 'https://benji698.github.io/portfolio/Benjamin_JOURDAN_CV.pdf',
}

// ---------------------------------------------------------------------------
// La tournée : le parcours et les réalisations dessinés comme une carte.
// Chaque arrêt reprend les données ci-dessus ; les chiffres en sont tirés.
// ---------------------------------------------------------------------------

export type RegionId = 'etudes' | 'terrain' | 'informatique' | 'realisations'

export const regions: Record<RegionId, { nom: string; couleur: string; sous: string }> = {
  etudes: { nom: 'Les études', couleur: '#DEDBC8', sous: 'Saint-Priest et Lyon 2' },
  terrain: { nom: 'Le terrain', couleur: '#E0582B', sous: 'Transport et logistique' },
  informatique: { nom: "L'informatique", couleur: '#7C9CC9', sous: 'BTS SIO et alternance' },
  realisations: { nom: 'Les réalisations', couleur: '#9DB38A', sous: 'Ce que je construis' },
}

export type Decor = 'tampon' | 'livre' | 'tournee' | 'fanions' | 'parking' | 'blocs' | 'rythme' | 'onglets' | 'bouclier' | 'chantier'

export interface Arret {
  id: string
  court: string
  titre: string
  region: RegionId
  date: string
  sous?: string
  fleche?: [string, string]
  chiffre: { valeur: number | string; libelle: string; source: string }
  texte: string
  technos?: string[]
  competences?: string[]
  liens?: { texte: string; href?: string }[]
  decor: Decor
  /** Position de l'île sur la carte (unités SVG, carte de 2400 × 1500). */
  x: number
  y: number
  vehicule: 'camion' | 'ordi'
}

const [rep, portfolio, cybergarde] = projets.cartes
const etape = (i: number) => parcours.etapes[i]

export const arrets: Arret[] = [
  {
    id: 'bac',
    court: 'Bac STMG',
    titre: etape(6).titre,
    region: 'etudes',
    date: etape(6).date,
    sous: 'Lycée Condorcet, Saint-Priest',
    chiffre: { valeur: 2021, libelle: 'Baccalauréat STMG en poche', source: 'Parcours : Lycée Condorcet, Saint-Priest' },
    texte: etape(6).texte,
    decor: 'tampon',
    x: 260, y: 1180, vehicule: 'camion',
  },
  {
    id: 'licence',
    court: 'Lyon 2',
    titre: etape(5).titre,
    region: 'etudes',
    date: etape(5).date,
    sous: 'Université Lumière Lyon 2',
    chiffre: { valeur: 1, libelle: 'année universitaire avant la réorientation', source: 'Parcours : 2021 — 2022' },
    texte: etape(5).texte,
    decor: 'livre',
    x: 560, y: 900, vehicule: 'camion',
  },
  {
    id: 'carso',
    court: 'CARSO',
    titre: etape(4).titre,
    region: 'terrain',
    date: etape(4).date,
    sous: 'Chauffeur livreur',
    chiffre: { valeur: 3, libelle: 'mois de tournées organisées en autonomie', source: 'Parcours : sept. — nov. 2022' },
    texte: etape(4).texte,
    decor: 'tournee',
    x: 900, y: 1170, vehicule: 'camion',
  },
  {
    id: 'geodis',
    court: 'GEODIS',
    titre: etape(3).titre,
    region: 'terrain',
    date: etape(3).date,
    sous: 'Assistant organisation événementielle',
    chiffre: { valeur: '2022 — 2023', libelle: "à préparer la logistique d'événements", source: 'Parcours' },
    texte: etape(3).texte,
    decor: 'fanions',
    x: 1170, y: 860, vehicule: 'camion',
  },
  {
    id: 'tea',
    court: 'TEA Lyon',
    titre: etape(2).titre,
    region: 'terrain',
    date: etape(2).date,
    sous: 'Agent de parc automobile',
    chiffre: { valeur: 40, libelle: 'véhicules par jour, environ, dans un parc dynamique', source: '« une quarantaine de véhicules par jour », À propos' },
    texte: etape(2).texte,
    decor: 'parking',
    x: 1000, y: 470, vehicule: 'camion',
  },
  {
    id: 'bts',
    court: 'Nexa Digital School',
    titre: etape(1).titre,
    region: 'informatique',
    date: etape(1).date,
    sous: 'Confluence, Lyon',
    fleche: ['le terrain', "l'informatique"],
    chiffre: { valeur: 14, libelle: 'compétences du référentiel, réparties en 3 blocs', source: 'Référentiel BTS SIO : B1 (6), B2 (5), B3 (3)' },
    texte: etape(1).texte,
    decor: 'blocs',
    x: 1430, y: 300, vehicule: 'ordi',
  },
  {
    id: 'rep',
    court: 'REP International',
    titre: rep.titre,
    region: 'informatique',
    date: etape(0).date,
    sous: `${rep.type} · ${rep.epreuve}`,
    fleche: ["une demande d'assistance", 'un ticket traité'],
    chiffre: { valeur: '3 + 2', libelle: "jours en entreprise et jours à l'école, chaque semaine", source: 'Rythme de l\u2019alternance, À propos' },
    texte: rep.description,
    technos: rep.technos,
    competences: rep.competences,
    liens: [rep.lien],
    decor: 'rythme',
    x: 1760, y: 560, vehicule: 'ordi',
  },
  {
    id: 'portfolio',
    court: 'Ce portfolio',
    titre: portfolio.titre,
    region: 'realisations',
    date: portfolio.type,
    sous: portfolio.epreuve,
    fleche: ['mon parcours', 'un site de présentation'],
    chiffre: { valeur: 6, libelle: "rubriques, de l'À propos au Contact", source: 'Le menu du site' },
    texte: portfolio.description,
    technos: portfolio.technos,
    competences: portfolio.competences,
    liens: [portfolio.lien],
    decor: 'onglets',
    x: 2080, y: 340, vehicule: 'ordi',
  },
  {
    id: 'cybergarde',
    court: 'CyberGarde',
    titre: cybergarde.titre,
    region: 'realisations',
    date: cybergarde.type,
    sous: cybergarde.epreuve,
    fleche: ['un piège', 'le bon réflexe'],
    chiffre: { valeur: 26, libelle: 'situations dans le QCM du parcours salariés', source: 'Avec 12 fiches, 4 simulateurs et 5 niveaux pour les étudiants IT' },
    texte: cybergarde.description,
    technos: cybergarde.technos,
    competences: cybergarde.competences,
    liens: [cybergarde.lien, ...(cybergarde.lienSecondaire ? [cybergarde.lienSecondaire] : [])],
    decor: 'bouclier',
    x: 2050, y: 860, vehicule: 'ordi',
  },
  {
    id: 'projets-bts',
    court: 'Projets BTS',
    titre: projets.formation.titre,
    region: 'realisations',
    date: projets.formation.epreuve,
    sous: projets.formation.type,
    chiffre: { valeur: 'À venir', libelle: 'cette île se construit au fil de la formation', source: projets.formation.lien },
    texte: projets.formation.description,
    competences: projets.formation.competences,
    decor: 'chantier',
    x: 1720, y: 1180, vehicule: 'ordi',
  },
]

/** Compétences couvertes par les réalisations déjà livrées (hors projets à venir). */
export const competencesParArret: Record<string, string[]> = Object.fromEntries(
  arrets.filter((a) => a.competences && a.id !== 'projets-bts').map((a) => [a.id, a.competences!]),
)
