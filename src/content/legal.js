/* ==========================================================================
   Documents juridiques.
   Chaque document est un objet lisible sans connaître React : pour corriger
   un texte, il suffit de modifier la chaîne de caractères correspondante.

   Version 2.0 — Cette version de l'application ne comporte ni paiement
   intégré, ni séquestre, ni bons d'achat, ni portefeuille. Les textes
   ci-dessous décrivent une place de marché d'annonces : la mise en relation
   se fait sur Vndach, la transaction se conclut entre les personnes.
   Toute réintroduction du paiement imposera de reprendre les articles 4,
   7, 8 et 9 des CGU ainsi que les sections 2 à 5 de la confidentialité.
   ========================================================================== */

export const cgu = {
  slug: 'cgu',
  title: "Conditions générales d'utilisation",
  category: 'Textes de référence',
  updated: '29 décembre 2026',
  version: '2.0',
  summary:
    "Les présentes conditions régissent l'accès et l'utilisation de Vndach. Elles s'appliquent à tous les utilisateurs : vendeurs, acheteurs, auteurs de contenus et simples visiteurs. Un point doit être lu avant tous les autres : Vndach n'encaisse aucun paiement et ne garantit aucune transaction. Les ventes se concluent directement entre les personnes, sous leur seule responsabilité.",
  sections: [
    {
      id: 'preambule',
      title: 'Article 1 — Préambule et objet',
      blocks: [
        { p: "Vndach est une application mobile qui regroupe plusieurs services au sein d'un même compte : une place de marché d'annonces (MarketPlace), un réseau social, un espace professionnel, un espace d'événements et une messagerie." },
        { p: "Les présentes conditions générales d'utilisation (ci-après « les CGU ») définissent les droits et obligations de l'éditeur de l'application et de ses utilisateurs. Elles constituent un contrat entre vous et l'éditeur." },
        { p: "L'utilisation de Vndach suppose l'acceptation pleine et entière des CGU. Si vous n'acceptez pas l'une de ses stipulations, vous devez renoncer à utiliser le service." },
        { warning: "Dans la présente version de l'application, Vndach ne propose aucun service de paiement, aucun portefeuille, aucune conservation de fonds et aucune garantie de transaction. L'application sert à publier des annonces, à se faire connaître et à entrer en contact. Le prix, le règlement et la remise du bien se décident et s'exécutent entre l'acheteur et le vendeur, hors de l'application." },
        { note: "Ces conditions peuvent évoluer. Toute modification substantielle vous sera signalée dans l'application au moins quinze jours avant son entrée en vigueur, et la poursuite de l'utilisation après ce délai vaudra acceptation." },
      ],
    },
    {
      id: 'definitions',
      title: 'Article 2 — Définitions',
      blocks: [
        { p: "Dans les présentes, les termes ci-dessous ont le sens suivant :" },
        {
          list: [
            "**Application** : l'application mobile Vndach, dans toutes ses versions et sur tous ses supports.",
            "**Éditeur** : la personne morale qui exploite l'application et en assume la responsabilité éditoriale.",
            "**Utilisateur** : toute personne physique disposant d'un compte sur l'application.",
            "**Annonce** : la publication par laquelle un utilisateur fait connaître un bien ou un service qu'il propose, avec sa description, son prix indicatif et ses images.",
            "**Vendeur** : utilisateur qui publie une annonce en vue de céder un bien ou un service.",
            "**Acheteur** : utilisateur qui entre en contact avec un vendeur en vue d'acquérir le bien ou le service annoncé.",
            "**Transaction** : l'accord conclu directement entre un acheteur et un vendeur. Vndach n'y est pas partie.",
            "**Contenu utilisateur** : tout texte, image, vidéo, son, commentaire ou donnée publié par un utilisateur.",
            "**Réseau** : l'un des espaces de l'application (MarketPlace, Social, Professionnel, Événements).",
          ],
        },
      ],
    },
    {
      id: 'inscription',
      title: 'Article 3 — Inscription, éligibilité et sécurité du compte',
      blocks: [
        { h3: '3.1 Âge minimum' },
        { p: "L'accès aux fonctionnalités de l'application est réservé aux personnes physiques âgées d'au moins treize (13) ans. L'utilisation du service par un mineur demeure placée sous la responsabilité exclusive de son représentant légal, qui est réputé avoir donné son autorisation." },
        { p: "La publication d'annonces exige d'être âgé d'au moins dix-huit (18) ans ou d'être émancipé." },
        { h3: '3.2 Exactitude des informations' },
        { p: "L'utilisateur s'engage à fournir des informations exactes, à jour et sincères lors de son inscription, puis à les actualiser en cas de changement. Sont strictement interdits la création de faux profils, l'usurpation d'identité et la création automatisée de comptes multiples." },
        { h3: '3.3 Confidentialité des identifiants' },
        { p: "L'utilisateur est seul responsable de la confidentialité de ses identifiants de connexion et de toutes les activités réalisées depuis son compte. Il doit signaler sans délai toute utilisation non autorisée." },
        { path: "Profil → Paramètres → Sécurité → Sessions actives — pour consulter les appareils connectés et en déconnecter un." },
        { h3: "3.4 Vérification d'identité" },
        { p: "L'éditeur peut demander la vérification de l'identité, de l'âge et du numéro de téléphone d'un utilisateur, notamment en cas de signalement ou de soupçon de fraude. Cette vérification peut nécessiter la transmission d'une pièce d'identité et d'une photographie du titulaire." },
        { note: "Une vérification réussie atteste que le compte correspond à une personne identifiée. Elle ne constitue ni une recommandation, ni une caution, ni une garantie de la qualité des biens annoncés par ce compte." },
      ],
    },
    {
      id: 'role',
      title: 'Article 4 — Rôle de Vndach et absence de rôle financier',
      blocks: [
        { warning: "Vndach agit exclusivement en qualité d'hébergeur technique d'annonces et de fournisseur d'un service de messagerie. Vndach n'est ni vendeur, ni propriétaire, ni distributeur, ni importateur, ni mandataire, ni dépositaire des biens proposés. Vndach ne reçoit, ne détient, ne transfère et ne rembourse aucune somme d'argent." },
        { p: "La MarketPlace est un espace de mise en relation ouvert aux vendeurs formels comme informels. L'éditeur fournit l'infrastructure qui permet de publier une annonce, de la rendre visible et d'échanger des messages. Il ne garantit ni l'existence, ni la qualité, ni la conformité, ni la disponibilité, ni la propriété licite des biens et services proposés par les tiers." },
        { h3: "4.1 Ce que l'éditeur fait" },
        {
          list: [
            "héberger les annonces et les contenus publiés par les utilisateurs ;",
            "les diffuser auprès d'une audience, selon les réglages choisis par leur auteur ;",
            "fournir une messagerie permettant aux utilisateurs d'échanger ;",
            "recevoir les signalements, modérer les contenus et sanctionner les comptes qui enfreignent les présentes conditions ;",
            "coopérer avec les autorités compétentes dans les conditions prévues par la loi.",
          ],
        },
        { h3: "4.2 Ce que l'éditeur ne fait pas" },
        {
          list: [
            "encaisser un paiement, détenir des fonds ou en assurer le transfert ;",
            "garantir qu'une transaction aura lieu, qu'un bien sera livré ou qu'un prix sera payé ;",
            "arbitrer un différend commercial entre un acheteur et un vendeur ;",
            "rembourser, dédommager ou compenser une somme perdue dans une transaction ;",
            "vérifier matériellement les biens annoncés, ni contrôler leur conformité avant publication.",
          ],
        },
        { p: "L'éditeur décline toute responsabilité civile ou pénale liée aux biens et services proposés par des tiers sur la MarketPlace, ainsi qu'à l'exécution ou à l'inexécution des transactions conclues entre utilisateurs, dans les limites permises par la loi applicable." },
      ],
    },
    {
      id: 'vendeur',
      title: 'Article 5 — Obligations du vendeur',
      blocks: [
        { h3: "5.1 Contenu de l'annonce" },
        { p: "Le vendeur publie son annonce avec l'ensemble des informations nécessaires : nom du bien ou du service, description détaillée, prix demandé, devise, catégorie, et au moins une image ou vidéo authentique du bien proposé." },
        { p: "Après vérification et analyse de la publication, assurée en premier lieu par VndachAI, l'annonce devient visible dans le fil des autres utilisateurs. Par défaut, elle est diffusée auprès des comptes qui suivent le vendeur et des comptes situés dans la même région, sauf si le vendeur a lui-même défini une audience et une zone cible différentes." },
        { path: "Lors de la publication → Paramètres → Audience et Zone cible. Les valeurs par défaut se règlent dans Paramètres → Publications → Valeurs par défaut." },
        { h3: '5.2 Transparence et loyauté' },
        { p: "L'annonce doit être claire, complète et exacte. Toute présentation de nature à induire l'acheteur en erreur est susceptible de recevoir la qualification de tromperie sur la marchandise et expose son auteur à des sanctions contractuelles et légales." },
        { p: "Le vendeur doit annoncer un prix sincère. S'il entend facturer des frais de transport ou de remise en sus du prix affiché, il doit l'indiquer dans l'annonce elle-même et non le révéler au moment de la rencontre." },
        { h3: '5.3 Disponibilité réelle du bien' },
        { p: "Le vendeur ne publie que des biens dont il dispose effectivement et qu'il est en droit de céder. Une annonce dont le bien a été vendu, perdu ou retiré doit être supprimée sans délai : laisser en ligne une annonce devenue sans objet fait perdre son temps à l'acheteur et dégrade la confiance de tous." },
        { h3: '5.4 Modification et retrait' },
        { p: "Le vendeur peut modifier ou supprimer son annonce à tout moment. Une annonce supprimée cesse d'être diffusée, mais les messages déjà échangés à son sujet restent accessibles aux personnes concernées." },
        { h3: '5.5 Vendeurs informels' },
        { p: "Le vendeur informel reconnaît ne pas disposer de numéro d'identification fiscale (NINEA ou RCCM). La publication d'une annonce ne lui confère aucune qualité de commerçant et n'emporte aucune reconnaissance de statut fiscal." },
        { note: "Vndach n'émet aucun reçu, aucune facture et aucun justificatif comptable, puisqu'aucune transaction ne passe par l'application. Il appartient à chaque partie de conserver ses propres preuves d'accord et de remise, et à chacun de se conformer à ses obligations déclaratives éventuelles." },
      ],
    },
    {
      id: 'interdits-vente',
      title: 'Article 6 — Biens et pratiques interdits',
      blocks: [
        { p: "Le vendeur encourt le bannissement immédiat et définitif de la plateforme, sans préavis ni indemnité, s'il propose ou tente de proposer :" },
        {
          list: [
            "des produits de santé, médicaments, dispositifs médicaux ou compléments présentés comme thérapeutiques ;",
            "des produits cosmétiques dangereux ou contenant des substances interdites, notamment les produits de dépigmentation non homologués ;",
            "des contrefaçons manifestes, notamment de marques de luxe, de produits technologiques ou de pièces détachées ;",
            "des armes, munitions, explosifs, drogues, substances psychotropes ou toute substance dont la cession est prohibée ;",
            "des contenus à caractère pornographique ou tout service de nature sexuelle ;",
            "des espèces animales protégées, des organes humains, ou tout bien issu d'un trafic ;",
            "des documents administratifs, diplômes, identifiants ou données personnelles de tiers ;",
            "des biens volés ou dont l'origine licite ne peut être justifiée ;",
            "des services financiers, des prêts, des placements ou des opérations de change.",
          ],
        },
        { warning: "Tout acte de prostitution, de traite d'êtres humains ou de vente d'organes constaté sur la plateforme fait l'objet d'un signalement immédiat aux autorités compétentes, en sus de la fermeture du compte." },
      ],
    },
    {
      id: 'transaction',
      title: 'Article 7 — Déroulement et sécurité des transactions',
      blocks: [
        { p: "La transaction se conclut en dehors de l'application. Vndach n'en connaît ni le montant, ni les modalités, ni l'issue, et ne peut en rapporter la preuve. Les précautions qui suivent ne sont pas de simples conseils : elles sont la seule protection effective dont dispose l'utilisateur." },
        { h3: "7.1 Avant d'accepter" },
        {
          list: [
            "échangez dans la messagerie de l'application plutôt qu'en dehors : ces échanges restent consultables si vous devez signaler un compte ;",
            "demandez des photographies supplémentaires du bien réel, et méfiez-vous d'images manifestement issues d'un catalogue ;",
            "consultez le profil du vendeur, son ancienneté et ses autres annonces ;",
            "ne communiquez jamais un code reçu par SMS, un mot de passe ou un identifiant de connexion, quel que soit le prétexte invoqué.",
          ],
        },
        { h3: '7.2 Au moment de la remise' },
        {
          list: [
            "privilégiez une rencontre dans un lieu public, fréquenté et éclairé, aux heures ouvrables ;",
            "faites-vous accompagner lorsque le montant est important ;",
            "examinez le bien, mettez-le en marche s'il est électronique, et vérifiez qu'il correspond à l'annonce ;",
            "ne réglez qu'après cette vérification et contre remise effective du bien.",
          ],
        },
        { warning: "N'envoyez jamais d'argent à l'avance, par transfert, par mandat ou par tout autre moyen, avant d'avoir reçu et vérifié le bien. Un transfert est irréversible, et Vndach ne détenant aucun fonds, aucune somme ne peut être bloquée, récupérée ni remboursée par la plateforme. L'avance de fonds est le mode opératoire de la quasi-totalité des escroqueries constatées sur ce type de service." },
        { h3: '7.3 Signes devant alerter' },
        {
          list: [
            "un prix nettement inférieur à celui du marché pour un bien recherché ;",
            "l'insistance à quitter la messagerie de l'application pour un autre canal ;",
            "le refus de toute rencontre et l'exigence d'un paiement préalable ;",
            "une histoire pressante — départ imminent, urgence familiale, acheteur concurrent ;",
            "la demande d'un acompte « pour réserver » ou de frais de livraison à régler d'avance.",
          ],
        },
      ],
    },
    {
      id: 'garanties',
      title: "Article 8 — Absence de garantie et droits entre les parties",
      blocks: [
        { h3: '8.1 Aucune garantie de la plateforme' },
        { p: "Vndach ne garantit pas la bonne fin des transactions. Aucun séquestre, aucune assurance, aucun fonds de garantie et aucun mécanisme de remboursement n'est attaché à l'utilisation de l'application. Un acheteur qui ne reçoit pas le bien convenu, ou un vendeur qui n'est pas payé, ne dispose d'aucun recours financier à l'encontre de l'éditeur." },
        { h3: '8.2 Droits entre acheteur et vendeur' },
        { p: "Les droits de l'acheteur à l'égard du vendeur résultent du droit applicable à leur accord, et non des présentes conditions. Selon les circonstances, l'acheteur peut notamment se prévaloir de la garantie des vices cachés, de l'obligation de délivrance conforme ou des dispositions protectrices du consommateur lorsque le vendeur agit à titre professionnel." },
        { note: "Le droit de rétractation prévu par la législation sur le commerce électronique suppose un contrat conclu à distance avec un vendeur professionnel. Il ne s'applique pas de plein droit à une vente conclue de gré à gré entre deux particuliers après une rencontre. Lorsqu'il s'applique, il s'exerce auprès du vendeur, et non auprès de Vndach." },
        { h3: '8.3 Voies de recours' },
        { p: "En cas de différend, les parties s'adressent l'une à l'autre et, à défaut d'accord, aux juridictions ou aux services administratifs compétents. Vndach n'arbitre pas les différends commerciaux et ne se substitue à aucune autorité." },
      ],
    },
    {
      id: 'signalements',
      title: "Article 9 — Signalements et limites de l'intervention de Vndach",
      blocks: [
        { p: "Un utilisateur victime ou témoin d'un comportement frauduleux doit le signaler. Le signalement est le seul levier dont dispose la plateforme, et il est efficace : il permet de retirer une annonce et de fermer un compte avant qu'il ne fasse d'autres victimes." },
        { path: "Profil du vendeur → menu « … » → Signaler le compte." },
        { h3: "9.1 Ce que Vndach peut faire à la suite d'un signalement" },
        {
          list: [
            "retirer une annonce trompeuse ou interdite ;",
            "restreindre la portée des publications d'un compte, le suspendre ou le fermer définitivement ;",
            "conserver les éléments utiles et les communiquer aux autorités compétentes sur réquisition régulière ;",
            "signaler spontanément aux autorités les faits les plus graves.",
          ],
        },
        { h3: ' 9.2 Ce que Vndach ne peut pas faire' },
        { p: "Vndach ne peut ni récupérer une somme versée, ni contraindre un vendeur à livrer ou à rembourser, ni garantir qu'un compte fermé ne reviendra pas sous une autre identité. La fermeture d'un compte sanctionne un comportement ; elle ne répare pas le préjudice subi." },
        { warning: "Si vous avez subi une escroquerie, un vol ou une agression, déposez plainte auprès des services de police ou de gendarmerie. Le signalement dans l'application ne constitue pas une plainte et ne déclenche aucune enquête." },
      ],
    },
    {
      id: 'contenus',
      title: 'Article 10 — Contenus utilisateur et licence',
      blocks: [
        { h3: '10.1 Propriété' },
        { p: "L'utilisateur conserve la pleine et entière propriété des textes, images, vidéos, commentaires et médias qu'il publie." },
        { h3: '10.2 Licence accordée' },
        { p: "En publiant un contenu, l'utilisateur concède à l'éditeur une licence gratuite, non exclusive, mondiale et pour la durée légale des droits d'auteur, aux fins d'héberger, reproduire, afficher, adapter et distribuer ce contenu dans le strict cadre du fonctionnement, de l'amélioration et de la promotion du service." },
        { p: "Cette licence prend fin lorsque l'utilisateur supprime son contenu, sous réserve des copies techniques de sauvegarde et des contenus déjà repartagés par d'autres utilisateurs." },
        { h3: '10.3 Garantie' },
        { p: "L'utilisateur garantit disposer de tous les droits nécessaires sur les contenus qu'il publie et répond seul de toute réclamation d'un tiers à ce titre." },
      ],
    },
    {
      id: 'conduite',
      title: 'Article 11 — Règles de conduite et contenus interdits',
      blocks: [
        { p: "L'utilisateur s'interdit formellement de publier, diffuser ou transmettre tout contenu qui :" },
        {
          list: [
            "est contraire aux lois et règlements en vigueur au Sénégal ainsi qu'aux principes du droit OHADA ;",
            "incite à la haine, à la violence, au racisme, au tribalisme ou à la discrimination religieuse, de genre ou de handicap ;",
            "présente un caractère diffamatoire, injurieux, obscène, pornographique ou portant atteinte à la dignité humaine ;",
            "met en scène, sexualise ou met en danger un mineur, sous quelque forme que ce soit ;",
            "diffuse de fausses nouvelles de nature à troubler l'ordre public ou à porter atteinte à des tiers ;",
            "porte atteinte aux droits de propriété intellectuelle, au droit à l'image ou à la vie privée d'autrui ;",
            "contient des virus, des scripts malveillants ou des liens de hameçonnage ;",
            "encourage l'automutilation, le suicide ou les troubles du comportement alimentaire ;",
            "organise ou facilite une escroquerie, une pyramide financière ou un blanchiment de fonds.",
          ],
        },
      ],
    },
    {
      id: 'moderation',
      title: 'Article 12 — Modération et sanctions',
      blocks: [
        { h3: '12.1 Dispositif' },
        { p: "L'éditeur met en œuvre un dispositif de modération hybride combinant des algorithmes automatisés et une révision humaine, destiné à détecter les manquements aux présentes conditions." },
        { h3: '12.2 Mesures applicables' },
        { p: "Selon la gravité et la répétition des faits, l'éditeur peut masquer un contenu, en restreindre la portée, le supprimer sans préavis, suspendre temporairement un compte ou le clôturer définitivement, sans que l'utilisateur puisse prétendre à une indemnité." },
        { h3: '12.3 Signalement par la communauté' },
        { p: "Tout utilisateur ayant connaissance d'un contenu ou d'un comportement contraire aux présentes conditions est invité à le signaler via le bouton prévu à cet effet. L'équipe de modération s'engage à traiter chaque signalement dans un délai raisonnable." },
        { h3: '12.4 Recours' },
        { p: "L'utilisateur dont le contenu a été retiré ou le compte restreint peut contester la décision auprès du support. La demande est réexaminée par une personne n'ayant pas pris la décision initiale." },
      ],
    },
    {
      id: 'donnees',
      title: 'Article 13 — Données personnelles',
      blocks: [
        { p: "Conformément à la loi n° 2008-12 du 25 janvier 2008 relative à la protection des données à caractère personnel au Sénégal, les données collectées lors de l'utilisation du service sont traitées de manière sécurisée et confidentielle." },
        { p: "L'utilisateur dispose d'un droit d'accès, de rectification, d'opposition, de limitation et de suppression de ses données, exerçable directement depuis les paramètres de l'application ou par demande adressée au responsable de traitement." },
        { p: "Les modalités détaillées figurent dans la politique de confidentialité, qui fait partie intégrante des présentes conditions." },
      ],
    },
    {
      id: 'responsabilite',
      title: 'Article 14 — Responsabilité et disponibilité',
      blocks: [
        { p: "L'éditeur met en œuvre les moyens raisonnables pour assurer la disponibilité du service, sans garantir une accessibilité ininterrompue. Des interruptions peuvent survenir pour maintenance, mise à jour ou en raison de causes extérieures, notamment de défaillances des réseaux de télécommunication." },
        { p: "L'éditeur ne saurait être tenu responsable des dommages indirects, de la perte de données, du manque à gagner ou de l'atteinte à la réputation résultant de l'utilisation ou de l'impossibilité d'utiliser le service." },
      ],
    },
    {
      id: 'resiliation',
      title: 'Article 15 — Durée, suspension et résiliation',
      blocks: [
        { p: "Les présentes conditions s'appliquent pendant toute la durée d'utilisation du service." },
        { p: "L'utilisateur peut à tout moment cesser d'utiliser l'application et demander la suppression de son compte depuis les paramètres. La suppression entraîne l'effacement des données personnelles dans les conditions prévues par la politique de confidentialité, à l'exception de celles dont la conservation est imposée par la loi." },
        { path: "Profil → Paramètres → Sécurité → Supprimer mon compte." },
        { note: "La suppression du compte retire les annonces en ligne et les publications. Les accords déjà conclus avec d'autres utilisateurs ne sont pas affectés : ils ont été conclus hors de l'application et continuent de produire leurs effets entre les parties." },
      ],
    },
    {
      id: 'droit',
      title: 'Article 16 — Droit applicable et juridiction',
      blocks: [
        { p: "Les présentes conditions sont régies par le droit sénégalais et, pour les matières qu'ils régissent, par les actes uniformes de l'OHADA." },
        { p: "En cas de différend entre un utilisateur et l'éditeur, les parties s'efforceront de trouver une solution amiable. À défaut d'accord dans un délai de trente (30) jours, le litige sera porté devant les juridictions compétentes de Dakar, sauf disposition légale impérative contraire." },
      ],
    },
  ],
};

export const confidentialite = {
  slug: 'confidentialite',
  title: 'Politique de confidentialité',
  category: 'Textes de référence',
  updated: '29 décembre 2026',
  version: '2.0',
  summary:
    "Cette politique explique quelles données Vndach collecte, pourquoi, combien de temps elles sont conservées, avec qui elles sont partagées, et comment exercer vos droits. Elle est rédigée pour être comprise sans formation juridique.",
  sections: [
    {
      id: 'responsable',
      title: '1. Responsable du traitement',
      blocks: [
        { p: "Le responsable du traitement des données collectées via l'application est l'éditeur de Vndach, dont les coordonnées figurent dans les mentions légales." },
        { p: "Le traitement est effectué conformément à la loi n° 2008-12 du 25 janvier 2008 sur la protection des données à caractère personnel au Sénégal, sous le contrôle de la Commission de protection des données personnelles (CDP)." },
      ],
    },
    {
      id: 'donnees-collectees',
      title: '2. Données collectées',
      blocks: [
        { p: "Nous ne collectons que les données nécessaires au fonctionnement du service." },
        {
          table: {
            head: ['Catégorie', 'Exemples', 'Pourquoi'],
            rows: [
              ['Identité', 'Nom, prénom, pseudonyme, date de naissance, photographie de profil', 'Créer et identifier votre compte'],
              ['Contact', 'Numéro de téléphone, adresse e-mail', 'Vous authentifier, vous notifier, sécuriser le compte'],
              ['Contenus', 'Annonces, publications, commentaires, messages, médias', 'Fournir le service demandé'],
              ['Localisation', 'Région ou zone déclarée, position approximative si vous l\'activez', 'Proposer des annonces et des comptes proches'],
              ['Usage', 'Pages consultées, durée de consultation, interactions', 'Améliorer les recommandations et détecter les abus'],
              ['Technique', 'Modèle d\'appareil, système, version de l\'application, adresse IP', 'Sécurité, diagnostic, prévention de la fraude'],
              ['Vérification', 'Pièce d\'identité et photographie, lorsque requis', "Vérifier l'âge et l'identité en cas de signalement"],
            ],
          },
        },
        { warning: "Vndach ne collecte aucune donnée bancaire ni aucune coordonnée de paiement, puisque l'application ne traite aucun paiement. Si une page ou un message vous réclame un numéro de carte, un code reçu par SMS ou un identifiant Mobile Money au nom de Vndach, il s'agit d'une tentative de fraude : ne répondez pas et signalez-la." },
        { note: "La position précise n'est jamais collectée sans votre accord explicite. Vous pouvez la désactiver à tout moment ; les contenus de proximité cessent alors de vous être proposés." },
        { path: "Profil → Paramètres → Confidentialité → Localisation." },
      ],
    },
    {
      id: 'finalites',
      title: '3. Finalités et bases légales',
      blocks: [
        {
          list: [
            "**Exécution du contrat** : création du compte, publication des annonces, diffusion auprès d'une audience, messagerie, service client.",
            "**Obligation légale** : réponse aux réquisitions des autorités compétentes et conservation des journaux techniques dans les limites prévues par la loi.",
            "**Intérêt légitime** : sécurité de la plateforme, prévention de la fraude et des escroqueries, amélioration du service, mesure d'audience agrégée.",
            "**Consentement** : localisation précise, notifications promotionnelles, accès au carnet d'adresses.",
          ],
        },
      ],
    },
    {
      id: 'partage',
      title: '4. Partage des données',
      blocks: [
        { p: "Vos données ne sont jamais vendues. Elles peuvent être communiquées aux catégories de destinataires suivantes, dans la stricte mesure du nécessaire :" },
        {
          list: [
            "les prestataires techniques (hébergement, envoi de notifications, envoi de courriels et de SMS), liés par une obligation de confidentialité ;",
            "les autorités administratives et judiciaires, sur réquisition régulière ;",
            "un acquéreur éventuel en cas de cession de l'entreprise, sous réserve du maintien des présentes garanties.",
          ],
        },
        { note: "Les informations que vous transmettez vous-même à un autre utilisateur dans la messagerie — votre numéro, un lieu de rendez-vous, une adresse — lui sont communiquées par vous, et non par Vndach. Ne partagez que ce qui est nécessaire à la rencontre." },
      ],
    },
    {
      id: 'conservation',
      title: '5. Durées de conservation',
      blocks: [
        {
          table: {
            head: ['Donnée', 'Durée'],
            rows: [
              ['Compte actif', 'Tant que le compte existe'],
              ['Compte supprimé', 'Effacement sous 30 jours, sauf obligations légales'],
              ['Annonces', "Tant qu'elles sont en ligne, puis effacement à leur suppression"],
              ['Messages', "Tant que la conversation existe, puis effacement à la suppression du compte"],
              ['Stories', '24 heures en ligne, puis archive privée limitée aux 30 dernières'],
              ['Historique de consultation', "Jusqu'à effacement par l'utilisateur"],
              ['Journaux techniques', '12 mois'],
              ['Éléments liés à un signalement', "Durée du traitement, puis 12 mois"],
              ['Pièces de vérification d\'identité', "12 mois après la vérification"],
            ],
          },
        },
      ],
    },
    {
      id: 'droits',
      title: '6. Vos droits et comment les exercer',
      blocks: [
        { p: "Vous disposez des droits d'accès, de rectification, d'opposition, de limitation, d'effacement et de portabilité. La plupart s'exercent directement dans l'application, sans formalité." },
        {
          table: {
            head: ['Droit', "Où l'exercer"],
            rows: [
              ['Consulter et corriger mes informations', 'Profil → Paramètres → Informations personnelles'],
              ["Voir ce que j'ai consulté, et l'effacer", 'Profil → Paramètres → Historique de vues'],
              ['Limiter qui voit mon profil', 'Profil → Paramètres → Confidentialité → Compte privé'],
              ["Limiter qui peut m'écrire ou m'appeler", 'Paramètres → Confidentialité → Qui peut vous écrire / Appels'],
              ['Refuser les messages promotionnels', 'Paramètres → Notifications → Email et SMS'],
              ['Supprimer mon compte et mes données', 'Profil → Paramètres → Sécurité → Supprimer mon compte'],
            ],
          },
        },
        { p: "Pour toute demande que l'application ne permet pas de traiter, écrivez au responsable de traitement à l'adresse indiquée dans les mentions légales. Une réponse vous sera apportée dans un délai d'un mois." },
        { note: "Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la Commission de protection des données personnelles (CDP) du Sénégal." },
      ],
    },
    {
      id: 'securite',
      title: '7. Sécurité',
      blocks: [
        { p: "Les échanges entre l'application et nos serveurs sont chiffrés. Les mots de passe sont stockés sous forme de condensats non réversibles. L'accès aux données de production est restreint aux personnes qui en ont besoin et journalisé." },
        { p: "Aucun système n'est parfaitement sûr. En cas de violation de données susceptible d'engendrer un risque pour vos droits, nous vous en informerons et notifierons l'autorité compétente conformément à la loi." },
      ],
    },
    {
      id: 'mineurs',
      title: '8. Mineurs',
      blocks: [
        { p: "Le service est interdit aux moins de treize ans. Nous ne collectons pas sciemment de données concernant des enfants de moins de treize ans. Si un tel compte est porté à notre connaissance, il est supprimé et ses données effacées." },
        { p: "Les comptes de mineurs de treize à dix-sept ans font l'objet de réglages de confidentialité renforcés par défaut et ne peuvent pas publier d'annonces." },
      ],
    },
  ],
};

export const regles = {
  slug: 'regles-communaute',
  title: 'Règles de la communauté',
  category: 'Textes de référence',
  updated: '29 décembre 2026',
  version: '2.0',
  summary:
    "Ces règles disent ce qui est permis et ce qui ne l'est pas sur Vndach. Elles s'appliquent à tout le monde, partout dans l'application : annonces, publications, commentaires, messages privés, stories, noms de compte et photographies de profil.",
  sections: [
    {
      id: 'principe',
      title: 'Le principe',
      blocks: [
        { p: "Vndach est un espace où l'on vend, où l'on cherche du travail, où l'on s'informe et où l'on discute. Ces usages n'ont de sens que si chacun peut s'y exprimer sans être harcelé, trompé ou exposé à des contenus qu'il n'a pas demandé à voir." },
        { p: "Les règles ci-dessous sont appliquées de la même façon à tous les comptes, quelle que soit leur audience." },
      ],
    },
    {
      id: 'interdits',
      title: 'Ce qui est interdit',
      blocks: [
        { h3: 'Atteintes aux personnes' },
        {
          list: [
            "harcèlement, intimidation, menaces, incitation à s'en prendre à quelqu'un ;",
            "propos haineux visant l'origine, l'ethnie, la religion, le genre, l'orientation sexuelle ou le handicap ;",
            "publication d'informations privées d'autrui sans son accord : adresse, numéro, documents ;",
            "usurpation d'identité et faux comptes se faisant passer pour une personne ou une organisation.",
          ],
        },
        { h3: 'Protection des mineurs' },
        { p: "Tout contenu mettant en scène un mineur de manière sexualisée, tout comportement de mise en confiance à des fins sexuelles et toute sollicitation d'un mineur entraînent la fermeture immédiate du compte et un signalement aux autorités. Il n'y a ni avertissement, ni recours." },
        { h3: 'Contenus choquants' },
        {
          list: [
            "violence réelle, blessures, cruauté envers les animaux ;",
            "nudité, contenus sexuels explicites ou suggestifs ;",
            "contenus encourageant l'automutilation, le suicide ou les troubles alimentaires.",
          ],
        },
        { h3: 'Tromperie et argent' },
        {
          list: [
            "réclamer un paiement, un acompte ou des frais à l'avance sans intention de remettre le bien ;",
            "publier une annonce pour un bien que l'on ne possède pas, ou déjà vendu ;",
            "annoncer un prix puis en exiger un autre au moment de la remise ;",
            "arnaques, pyramides financières, fausses promesses de gain ;",
            "contrefaçons et biens interdits ;",
            "manipulation de l'audience : achat de vues, faux avis, comptes automatisés ;",
            "demander à quelqu'un un code reçu par SMS, un mot de passe ou un identifiant de connexion.",
          ],
        },
        { h3: 'Sécurité technique' },
        {
          list: [
            "hameçonnage, liens frauduleux, logiciels malveillants ;",
            "tentative d'accès non autorisé à un compte ou aux systèmes de la plateforme.",
          ],
        },
      ],
    },
    {
      id: 'sanctions',
      title: 'Ce qui se passe en cas de manquement',
      blocks: [
        {
          table: {
            head: ['Situation', 'Mesure habituelle'],
            rows: [
              ['Premier manquement mineur', 'Retrait du contenu et avertissement'],
              ['Manquement répété', 'Réduction de la portée des publications, suspension temporaire'],
              ['Manquement grave', 'Fermeture définitive du compte'],
              ['Infraction pénale', 'Fermeture, conservation des preuves et signalement aux autorités'],
            ],
          },
        },
        { p: "La gravité s'apprécie au regard du préjudice causé, de l'intention et de l'historique du compte. Une décision peut être contestée auprès du support ; elle est alors réexaminée par une personne différente." },
        { note: "La fermeture d'un compte sanctionne un comportement. Elle ne permet pas de récupérer une somme perdue : Vndach ne détenant aucun fonds, seule une plainte auprès des services de police ou de gendarmerie ouvre cette voie." },
      ],
    },
    {
      id: 'signaler',
      title: 'Comment signaler',
      blocks: [
        { p: "Le signalement est le moyen le plus efficace de faire retirer un contenu. Il est anonyme : la personne signalée n'est pas informée de votre identité." },
        {
          steps: [
            "Ouvrez la publication, le profil ou la conversation concernée.",
            "Appuyez sur le menu « … » en haut à droite.",
            "Choisissez « Signaler », puis le motif le plus proche.",
            "Ajoutez une précision si le motif proposé ne correspond pas exactement.",
          ],
        },
        { note: "En cas de danger immédiat pour une personne, contactez d'abord les services d'urgence. Le signalement dans l'application ne remplace pas une intervention sur place." },
      ],
    },
  ],
};

export const legalDocs = [cgu, confidentialite, regles];
