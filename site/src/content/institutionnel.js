/* ==========================================================================
   Pages institutionnelles.

   ⚠️ Les mentions « À COMPLÉTER » doivent être remplies avant toute mise
   en ligne : les mentions légales sont obligatoires et leur absence est
   sanctionnée.
   ========================================================================== */

export const apropos = {
  slug: 'a-propos',
  title: 'À propos de Vndach SAS',
  category: 'Institution',
  updated: '29 décembre 2026',
  summary:
    "Vndach SAS est une application sénégalaise qui réunit une place de marché d'annonces, un réseau social et un espace professionnel dans un seul compte. Cette page explique ce que fait l'application, pour qui, et selon quels principes.",
  sections: [
    {
      id: 'mission',
      title: 'Ce que nous construisons',
      blocks: [
        { p: "Une grande partie du commerce en Afrique de l'Ouest se fait aujourd'hui dans des conversations privées : une photographie envoyée à un groupe, un prix négocié, un rendez-vous fixé. Cela fonctionne, mais cela ne dépasse jamais le cercle des contacts déjà connus." },
        { p: "Le vendeur qui a exactement ce que vous cherchez existe probablement à deux kilomètres de vous, et vous n'avez aucun moyen de le savoir. C'est cet écart que Vndach cherche à combler : donner à un petit vendeur une vitrine consultable, une audience de proximité et un profil qui se construit dans la durée." },
        { p: "Autour de cette place de marché, l'application réunit un réseau social, un espace professionnel et un espace d'événements, accessibles depuis le même compte." },
        { note: "Dans cette version, la transaction se conclut directement entre les personnes : Vndach n'encaisse aucun paiement et ne garantit aucune vente. La confiance repose sur des profils identifiables, un historique, des règles publiques et une modération qui agit sur signalement." },
      ],
    },
    {
      id: 'principes',
      title: 'Nos principes',
      blocks: [
        { h3: "Le forfait de l'utilisateur est une contrainte, pas un détail" },
        { p: "Rien ne se télécharge sans action de l'utilisateur. Les vidéos ne démarrent seules qu'en Wi-Fi par défaut. Les médias reçus dans les conversations restent des vignettes tant qu'on ne les ouvre pas. Ces choix sont volontaires et réglables." },
        { h3: 'Les réglages de confidentialité sont réels' },
        { p: "Quand un réglage dit qu'une information est masquée, elle l'est côté serveur, pas seulement à l'affichage. Un contrôle qui ne protège qu'en apparence est pire qu'une absence de contrôle." },
        { h3: 'Les règles valent pour tout le monde' },
        { p: "Un compte à forte audience n'est pas modéré différemment d'un compte ordinaire." },
        { h3: 'Ne pas promettre une protection que nous ne fournissons pas' },
        { p: "Tant que l'application ne traite pas les paiements, elle ne prétend pas protéger les transactions. Les textes et les guides le disent sans détour, et expliquent à la place les précautions qui protègent réellement." },
      ],
    },
    {
      id: 'services',
      title: 'Les services',
      blocks: [
        {
          table: {
            head: ['Espace', 'À quoi il sert'],
            rows: [
              ['MarketPlace', "Publier et trouver des annonces de biens et de services, puis entrer en contact"],
              ['Social', 'Publier, commenter, échanger, suivre des sujets et des comptes'],
              ['Professionnel', "Offres d'emploi, recherches de poste, missions"],
              ['Événements', 'Annoncer et retrouver des rendez-vous'],
              ['Messagerie', 'Conversations privées, groupes et Sides'],
            ],
          },
        },
        { note: "Tous les espaces ne sont pas nécessairement ouverts en même temps. L'application permet de choisir l'espace dans lequel on souhaite se trouver." },
      ],
    },
  ],
};

export const autorites = {
  slug: 'autorites',
  title: 'Informations pour les autorités',
  category: 'Institution',
  updated: '29 décembre 2026',
  summary:
    "Procédure applicable aux demandes émanant des autorités administratives et judiciaires : réquisitions, demandes de conservation, retraits de contenus et urgences mettant une vie en danger.",
  sections: [
    {
      id: 'principe',
      title: 'Principe général',
      blocks: [
        { p: "Vndach répond aux demandes régulières des autorités compétentes dans le cadre fixé par la loi sénégalaise et, le cas échéant, par les instruments de coopération internationale applicables." },
        { p: "Chaque demande est examinée quant à sa régularité formelle, sa base légale et sa proportionnalité. Les demandes manifestement excessives ou dépourvues de base légale font l'objet d'une réponse motivée." },
      ],
    },
    {
      id: 'forme',
      title: 'Forme de la demande',
      blocks: [
        { p: "Une demande recevable comporte les éléments suivants :" },
        {
          list: [
            "l'identification de l'autorité requérante et la qualité du signataire ;",
            "le fondement légal précis de la demande ;",
            "l'identification du compte visé : numéro de téléphone, pseudonyme ou identifiant de publication ;",
            "la période concernée ;",
            "la nature exacte des éléments demandés ;",
            "une adresse officielle pour la réponse.",
          ],
        },
        { note: "Une demande portant sur « toutes les données » d'un compte sans délimitation temporelle ni objet précis ne peut être traitée en l'état et donnera lieu à une demande de précision." },
      ],
    },
    {
      id: 'donnees',
      title: "Données susceptibles d'être communiquées",
      blocks: [
        {
          table: {
            head: ['Catégorie', 'Disponibilité'],
            rows: [
              ["Données d'inscription", 'Numéro de téléphone, date de création, nom déclaré'],
              ['Journaux de connexion', 'Conservés 12 mois'],
              ['Contenus publics', 'Annonces, publications et commentaires accessibles à tous'],
              ['Annonces retirées', "Conservées 12 mois lorsqu'elles ont fait l'objet d'un signalement"],
              ['Messages privés', 'Sur réquisition judiciaire uniquement, dans la limite de ce qui est conservé'],
            ],
          },
        },
        { warning: "Vndach ne traite aucun paiement et ne détient aucun fonds. L'application ne dispose donc d'aucune donnée bancaire, d'aucun historique de versement et d'aucune trace des sommes échangées entre utilisateurs : les transactions se concluent hors de la plateforme. Une réquisition portant sur des flux financiers doit être adressée à l'établissement de paiement concerné." },
      ],
    },
    {
      id: 'conservation',
      title: 'Demande de conservation',
      blocks: [
        { p: "Une autorité peut demander la conservation de données avant l'obtention de l'acte autorisant leur communication. La conservation est alors assurée pour une durée de quatre-vingt-dix jours, renouvelable une fois sur demande motivée." },
      ],
    },
    {
      id: 'urgence',
      title: 'Urgences vitales',
      blocks: [
        { warning: "En cas de danger imminent pour la vie ou l'intégrité physique d'une personne, la demande doit porter la mention « URGENCE VITALE » dans son objet. Elle est traitée en priorité, dans les meilleurs délais compatibles avec la vérification de son authenticité." },
      ],
    },
    {
      id: 'signalement-spontane',
      title: 'Signalements effectués par Vndach',
      blocks: [
        { p: "Indépendamment de toute demande, Vndach signale spontanément aux autorités compétentes les faits portés à sa connaissance qui relèvent de l'exploitation de mineurs, de la traite d'êtres humains, du trafic d'organes ou d'une menace crédible contre des personnes." },
      ],
    },
    {
      id: 'contact-autorites',
      title: 'Adresse de transmission',
      blocks: [
        { p: "Les demandes sont adressées à : contact@vndach.com" },
      ],
    },
  ],
};

export const partenaires = {
  slug: 'partenaires',
  title: 'Partenaires et investisseurs',
  category: 'Institution',
  updated: '29 décembre 2026',
  summary:
    "Informations destinées aux partenaires commerciaux, aux institutions financières, aux organismes de développement et aux investisseurs souhaitant comprendre le fonctionnement et le modèle de Vndach.",
  sections: [
    {
      id: 'modele',
      title: 'Modèle de fonctionnement',
      blocks: [
        { p: "Vndach est un hébergeur d'annonces et un fournisseur de messagerie. L'application ne détient pas de stock, n'achète ni ne revend de marchandise, et n'intervient pas dans la relation commerciale autrement que par la mise en relation." },
        { p: "Dans la version actuelle, aucun flux financier ne transite par la plateforme. L'acheteur et le vendeur conviennent directement du prix et du règlement, et l'exécutent entre eux. Vndach ne reçoit, ne détient, ne transfère et ne rembourse aucune somme." },
        { note: "Ce choix a une conséquence réglementaire directe : ne collectant pas de fonds pour le compte de tiers, Vndach ne relève pas du régime d'agrément des prestataires de services de paiement et peut opérer sans attendre une autorisation préalable. L'intégration du paiement constitue une phase ultérieure, qui supposera un partenaire agréé." },
      ],
    },
    {
      id: 'contexte',
      title: 'Contexte',
      blocks: [
        { p: "Le commerce informel représente une part majeure de l'activité économique en Afrique de l'Ouest. Il s'exerce aujourd'hui largement sur des messageries généralistes, où une annonce ne dépasse jamais le cercle des contacts de son auteur et où rien n'est consultable, ni comparable, ni retrouvable." },
        { p: "Vndach adresse ce segment en fournissant ce qui lui manque d'abord : une vitrine consultable, une audience de proximité, un profil qui se construit dans la durée, et des règles publiques appliquées à tous." },
      ],
    },
    {
      id: 'feuille-de-route',
      title: 'Feuille de route',
      blocks: [
        { p: "La priorité de la phase actuelle est l'usage : le nombre de publications par semaine et la densité locale des annonces. Un premier déploiement est mené à l'Université Gaston Berger de Saint-Louis." },
        { p: "Les fonctions financières — paiement intégré, séquestre, portefeuille — sont conçues mais ne sont pas ouvertes. Elles supposent un partenaire de paiement agréé et un cadre de conformité que la phase actuelle ne requiert pas." },
      ],
    },
    {
      id: 'conformite',
      title: 'Conformité',
      blocks: [
        {
          list: [
            "Protection des données : loi n° 2008-12 du 25 janvier 2008, sous le contrôle de la Commission de protection des données personnelles (CDP).",
            "Droit des affaires : actes uniformes de l'OHADA.",
            "Commerce électronique : législation sénégalaise applicable.",
            "Contenus illicites : dispositif de modération, traitement des signalements et coopération avec les autorités compétentes.",
          ],
        },
      ],
    },
    {
      id: 'partenariats',
      title: 'Types de partenariats recherchés',
      blocks: [
        {
          list: [
            "opérateurs de paiement mobile et établissements agréés, en vue de la phase d'intégration du paiement ;",
            "services de livraison et de logistique urbaine ;",
            "institutions de microfinance et d'inclusion financière ;",
            "organismes publics et programmes de formalisation des petites entreprises ;",
            "établissements d'enseignement, pour les déploiements pilotes.",
          ],
        },
        { p: "Les demandes sont adressées à : contact@vndach.com" },
      ],
    },
    {
      id: 'presse',
      title: 'Presse',
      blocks: [
        { p: "Les demandes d'interview, de données chiffrées et d'éléments visuels sont adressées à : network@vndach.com - contact@vndach.com" },
        { p: "Le logotype et les captures d'écran officielles sont mis à disposition sur demande. Leur usage est autorisé dans un cadre éditorial, sans modification ni association à un produit tiers." },
      ],
    },
  ],
};

export const mentions = {
  slug: 'mentions-legales',
  title: 'Mentions légales',
  category: 'Institution',
  updated: '9 octobre 2026',
  summary:
    "Informations relatives à l'éditeur du service, à son hébergeur et aux conditions de reproduction du contenu de ce site.",
  sections: [
   /* {
      id: 'editeur',
      title: 'Éditeur',
      blocks: [
        {
          table: {
            head: ['Élément', 'Valeur'],
            rows: [
              ['Dénomination sociale', 'À COMPLÉTER'],
              ['Forme juridique', 'À COMPLÉTER'],
              ['Capital social', 'À COMPLÉTER'],
              ['Siège social', 'À COMPLÉTER'],
              ['RCCM', 'À COMPLÉTER'],
              ['NINEA', 'À COMPLÉTER'],
              ['Directeur de la publication', 'À COMPLÉTER'],
              ['Adresse électronique', 'À COMPLÉTER'],
              ['Téléphone', 'À COMPLÉTER'],
            ],
          },
        },
        { warning: "Ces informations sont obligatoires. Elles doivent être renseignées avant la mise en ligne du site." },
      ],
    },
    {
      id: 'hebergeur',
      title: 'Hébergeur',
      blocks: [
        {
          table: {
            head: ['Élément', 'Valeur'],
            rows: [
              ['Dénomination', 'À COMPLÉTER'],
              ['Adresse', 'À COMPLÉTER'],
              ['Téléphone', 'À COMPLÉTER'],
            ],
          },
        },
      ],
    },*/
    {
      id: 'propriete',
      title: 'Propriété intellectuelle',
      blocks: [
        { p: "La structure de ce site, sa charte graphique, ses textes et le logotype Vndach sont protégés. Toute reproduction, représentation ou adaptation, totale ou partielle, par quelque procédé que ce soit, est interdite sans autorisation écrite préalable." },
        { p: "Les citations courtes à des fins d'information, de critique ou d'enseignement demeurent libres, sous réserve de mentionner la source." },
      ],
    },
    {
      id: 'cookies',
      title: "Cookies et mesure d'audience",
      blocks: [
        { p: "Ce site d'information ne dépose aucun cookie publicitaire et n'utilise aucun traceur tiers. Aucun compte n'y est créé et aucune donnée personnelle n'y est collectée." },
        { p: "L'application mobile est régie par la politique de confidentialité, qui est un document distinct." },
      ],
    },
    {
      id: 'accessibilite',
      title: 'Accessibilité',
      blocks: [
        { p: "Ce site est conçu pour rester lisible sans feuille de style, utilisable au clavier seul et compatible avec les lecteurs d'écran. Les textes sont structurés par des titres hiérarchisés et le contraste respecte les recommandations d'accessibilité." },
        { p: "Si vous rencontrez une difficulté d'accès à une information, signalez-la à l'adresse de contact : une alternative vous sera proposée." },
      ],
    },
  ],
};

export const contact = {
  slug: 'contact',
  title: 'Nous contacter',
  category: 'Institution',
  updated: '29 décembre 2026',
  summary:
    "Ce site est purement informatif. Les démarches concernant votre compte se font dans l'application, qui est le seul canal permettant de vous identifier avec certitude.",
  sections: [
    {
      id: 'application',
      title: "D'abord, l'application",
      blocks: [
        { p: "La plupart des demandes se traitent plus vite depuis l'application, parce qu'elle sait qui vous êtes et à quelle annonce ou publication vous faites référence." },
        {
          table: {
            head: ['Votre besoin', 'Où aller'],
            rows: [
              ['Signaler un contenu ou un compte', 'Menu « … » de la publication ou du profil'],
              ['Signaler une annonce trompeuse', "Menu « … » de l'annonce → Signaler"],
              ['Modifier vos informations', 'Profil → Paramètres → Informations personnelles'],
              ['Supprimer votre compte', 'Profil → Paramètres → Sécurité'],
              ['Contester une décision de modération', 'Profil → Paramètres → Aide et support'],
            ],
          },
        },
        { note: "La suppression du compte peut aussi se faire depuis ce site, sans installer l'application : rendez-vous sur la page « Supprimer mon compte », liée en bas de chaque page." },
        { note: "Un désaccord sur une vente se règle entre l'acheteur et le vendeur : la transaction ne passe pas par l'application, et Vndach ne peut ni l'arbitrer, ni rembourser une somme. En cas d'escroquerie, déposez plainte auprès de la police ou de la gendarmerie." },
      ],
    },
    {
      id: 'adresses',
      title: 'Adresses de contact',
      blocks: [
        {
          table: {
            head: ['Objet', 'Adresse'],
            rows: [
              ['Support utilisateurs', 'support@vndach.com'],
              ['Protection des données', 'security@vndach.com'],
              ['Signalement légal et retrait de contenu', 'confidential@vndach.com'],
              ['Autorités', 'contact@vndach.com'],
              ['Presse', 'network@vndach.com'],
              ['Partenariats', 'commercial@vndach.com'],
            ],
          },
        },
        { note: "Précisez toujours votre pseudonyme ou le numéro de téléphone associé au compte : sans cette information, une demande concernant un compte ne peut pas être traitée." },
      ],
    },
    {
      id: 'delais',
      title: 'Délais de réponse',
      blocks: [
        {
          list: [
            "signalement de contenu : traitement prioritaire, sans réponse individuelle systématique ;",
            "demande relative à vos données personnelles : un mois maximum ;",
            "demande d'une autorité : selon l'urgence indiquée.",
          ],
        },
      ],
    },
  ],
};

export const institutionnelDocs = [apropos, autorites, partenaires, mentions, contact];
