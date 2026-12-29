/* ==========================================================================
   Guides pratiques.
   Chaque guide indique le chemin exact dans l'application : c'est ce que
   les gens cherchent réellement quand ils arrivent sur un site d'aide.

   Version sans paiement intégré : la transaction se conclut entre les
   personnes. Les guides « acheter » et « vendre » décrivent donc des
   précautions, et non une protection fournie par la plateforme.
   ========================================================================== */

export const guideAcheteur = {
  slug: 'guides/acheter/',
  title: 'Acheter en sécurité',
  category: 'Guides',
  updated: '29 décembre 2026',
  summary:
    "Vndach met en relation : le règlement et la remise se font entre vous et le vendeur. Voici comment repérer une annonce sérieuse, organiser une rencontre sûre, et l'erreur unique qui cause presque toutes les escroqueries.",
  sections: [
    {
      id: 'comprendre',
      title: 'Ce que fait Vndach, et ce qu\'il ne fait pas',
      blocks: [
        { p: "Vndach publie des annonces et vous permet d'écrire au vendeur. L'application ne prend pas votre argent, ne le conserve pas et ne le transmet pas. Il n'y a ni séquestre, ni code de validation, ni remboursement par la plateforme." },
        { warning: "Cela signifie qu'aucune somme ne peut être bloquée ni récupérée par Vndach. Votre protection, c'est de ne payer qu'au moment où vous recevez le bien, après l'avoir vérifié. C'est la règle qui compte le plus dans cette page." },
      ],
    },
    {
      id: 'reperer',
      title: 'Repérer une annonce sérieuse',
      blocks: [
        {
          steps: [
            "Ouvrez l'annonce et lisez la description en entier : une annonce sérieuse décrit l'état réel du bien, pas seulement ses qualités.",
            "Regardez les photographies : demandez-en d'autres, prises sur le moment, si elles ressemblent à des images de catalogue.",
            "Ouvrez le profil du vendeur : ancienneté du compte, autres annonces, cohérence de l'ensemble.",
            "Écrivez-lui dans la messagerie de l'application et posez des questions précises sur le bien.",
            "Comparez le prix à celui du marché : un écart important sur un bien recherché est un signal, pas une aubaine.",
          ],
        },
        { note: "Gardez les échanges dans la messagerie de l'application. S'il faut signaler le compte plus tard, ces messages restent consultables ; une conversation menée ailleurs ne laisse aucune trace exploitable." },
      ],
    },
    {
      id: 'rencontre',
      title: 'Organiser la rencontre',
      blocks: [
        {
          list: [
            "Proposez un lieu public et fréquenté, aux heures ouvrables : une place, une station, l'entrée d'un marché.",
            "Faites-vous accompagner si le montant est important.",
            "Prévenez un proche du lieu et de l'heure.",
            "Évitez les domiciles, les ruelles et les rendez-vous de nuit.",
            "Si le vendeur refuse toute rencontre et exige un paiement d'avance, renoncez : c'est le schéma d'escroquerie le plus courant.",
          ],
        },
      ],
    },
    {
      id: 'verifier',
      title: 'Vérifier avant de payer',
      blocks: [
        {
          steps: [
            "Examinez le bien à la lumière du jour, sous tous les angles.",
            "S'il est électronique, mettez-le en marche : écran, son, charge, connexions, appareil photo.",
            "Vérifiez les accessoires, la boîte, les numéros de série et, quand ils existent, la facture ou la garantie.",
            "Comparez avec la description de l'annonce, point par point.",
            "Ne réglez qu'ensuite, et contre remise effective du bien.",
          ],
        },
        { p: "Si le bien ne correspond pas, vous n'êtes tenu à rien : vous n'avez encore rien payé. Repartez, et signalez l'annonce si elle était trompeuse." },
      ],
    },
    {
      id: 'erreurs',
      title: 'Les trois erreurs à ne pas commettre',
      blocks: [
        { h3: "1. Payer avant d'avoir reçu" },
        { p: "Acompte « pour réserver », frais de livraison à régler d'avance, transfert « de confiance » : sous toutes ses formes, l'avance de fonds est le mode opératoire de la quasi-totalité des escroqueries. Un transfert est irréversible, et Vndach ne peut rien récupérer." },
        { h3: '2. Céder à la pression' },
        { p: "Départ imminent, urgence familiale, « un autre acheteur arrive » : l'urgence sert à empêcher la vérification. Une bonne affaire qui ne supporte pas dix minutes de réflexion n'en est pas une." },
        { h3: '3. Communiquer un code ou un mot de passe' },
        { p: "Aucun vendeur, aucun livreur et aucun service de Vndach n'a besoin d'un code reçu par SMS, d'un mot de passe ou d'un identifiant de connexion. Toute demande de ce type est une tentative de prise de contrôle de votre compte." },
      ],
    },
    {
      id: 'apres',
      title: "Si quelque chose s'est mal passé",
      blocks: [
        { p: "Signalez le compte : c'est ce qui permet de retirer l'annonce et de fermer le profil avant qu'il ne fasse d'autres victimes." },
        { path: "Profil du vendeur → menu « … » → Signaler le compte." },
        { warning: "Si vous avez perdu de l'argent, subi un vol ou une agression, déposez plainte auprès de la police ou de la gendarmerie. Le signalement dans l'application sanctionne un comportement ; il ne constitue pas une plainte et ne permet pas de récupérer une somme versée." },
      ],
    },
  ],
};

export const guideVendeur = {
  slug: 'guides/vendre/',
  title: 'Vendre sur la MarketPlace',
  category: 'Guides',
  updated: '29 décembre 2026',
  summary:
    "Publier une annonce, choisir qui la voit, organiser une remise sûre, se faire payer directement, et éviter les manquements qui entraînent un bannissement.",
  sections: [
    {
      id: 'publier',
      title: 'Publier une annonce',
      blocks: [
        {
          steps: [
            "Depuis le fil, appuyez sur le bouton « + » au centre de la barre inférieure.",
            "Choisissez « Vendre un produit ».",
            "Renseignez le nom, la description, le prix demandé, la devise et la catégorie.",
            "Ajoutez au moins une photographie réelle du bien — pas une image trouvée en ligne.",
            "Précisez votre zone et vos conditions de remise, puis publiez.",
          ],
        },
        { note: "Votre annonce est analysée avant diffusion, d'abord automatiquement par VndachAI. Une annonce incomplète ou douteuse met plus longtemps à paraître." },
      ],
    },
    {
      id: 'audience',
      title: 'Choisir qui voit votre annonce',
      blocks: [
        { p: "Par défaut, une annonce est diffusée auprès de vos abonnés et des comptes situés dans votre région. C'est généralement le meilleur réglage : un acheteur proche est un acheteur qui se déplace." },
        { p: "Vous pouvez élargir ou restreindre cette diffusion au moment de la publication, ou définir une valeur par défaut une fois pour toutes." },
        { path: "Paramètres → Publications → Valeurs par défaut (audience, zone cible, réactions masquées)." },
      ],
    },
    {
      id: 'prix',
      title: 'Annoncer un prix sincère',
      blocks: [
        { p: "Le prix affiché engage votre crédibilité. Si vous comptez facturer un transport ou une remise à domicile, dites-le dans l'annonce, pas au moment de la rencontre." },
        { warning: "Annoncer un prix puis en exiger un autre à la remise est un manquement sanctionné. C'est aussi le meilleur moyen de perdre une vente déjà conclue et de récolter un signalement." },
        { p: "Retirez l'annonce dès que le bien est vendu. Une annonce qui reste en ligne alors que le bien est parti fait perdre son temps à tout le monde et dégrade votre profil." },
      ],
    },
    {
      id: 'remise',
      title: 'Organiser la remise',
      blocks: [
        {
          list: [
            "Proposez un lieu public et fréquenté, aux heures ouvrables.",
            "Faites-vous accompagner si le montant est important.",
            "Apportez le bien complet : accessoires, boîte, facture ou garantie si vous les avez.",
            "Laissez l'acheteur vérifier et essayer le bien : un acheteur qui a vérifié ne revient pas se plaindre.",
            "Comptez la somme sur place, avant de vous séparer.",
          ],
        },
        { note: "Conservez vos propres traces : photographies du bien avant la remise, échanges dans la messagerie de l'application. Vndach n'émet aucun reçu, puisqu'aucune transaction ne passe par l'application." },
      ],
    },
    {
      id: 'paiement',
      title: 'Être payé',
      blocks: [
        { p: "Le règlement se fait directement entre l'acheteur et vous, selon ce que vous aurez convenu. Vndach n'encaisse rien, ne conserve rien et ne reverse rien." },
        { warning: "N'expédiez jamais un bien avant d'avoir été payé, et ne vous fiez pas à une capture d'écran de transfert présentée comme preuve : elle se falsifie en quelques secondes. Vérifiez la réception des fonds sur votre propre compte avant de vous dessaisir du bien." },
      ],
    },
    {
      id: 'bannissement',
      title: 'Ce qui entraîne un bannissement immédiat',
      blocks: [
        {
          list: [
            'produits de santé et médicaments ;',
            'produits cosmétiques dangereux, notamment les dépigmentants non homologués ;',
            'contrefaçons manifestes ;',
            'armes, drogues, substances interdites ;',
            "contenus pornographiques, prostitution, traite humaine, vente d'organes ;",
            "réclamer un acompte ou des frais à l'avance sans remettre le bien ;",
            "publier des annonces pour des biens que l'on ne possède pas.",
          ],
        },
      ],
    },
    {
      id: 'informel',
      title: 'Vous vendez sans NINEA ni RCCM',
      blocks: [
        { p: "C'est prévu : la MarketPlace est ouverte aux vendeurs formels comme informels. Publier une annonce ne vous confère pas la qualité de commerçant et ne préjuge pas de vos obligations fiscales éventuelles." },
        { note: "Vndach ne génère aucun reçu ni justificatif comptable dans cette version, puisque la transaction se conclut hors de l'application. Si vous avez besoin d'une trace écrite, établissez-la vous-même avec l'acheteur au moment de la remise." },
      ],
    },
  ],
};

export const guideConfidentialite = {
  slug: 'guides/confidentialite/',
  title: 'Régler sa confidentialité',
  category: 'Guides',
  updated: '9 octobre 2026',
  summary:
    "Tous les réglages qui déterminent qui voit votre profil, qui peut vous contacter et ce que les autres apprennent de votre activité, avec le chemin exact pour chacun.",
  sections: [
    {
      id: 'profil',
      title: 'Qui voit votre profil',
      blocks: [
        { p: "Un compte privé n'est visible que de vos abonnés. Les autres voient votre nom et votre photographie, mais ni vos publications, ni vos abonnés, ni vos stories. Ils peuvent demander à vous suivre, et vous acceptez ou refusez." },
        { path: "Paramètres → Confidentialité → Compte privé." },
        { p: "Indépendamment de cela, vous pouvez masquer certains éléments de votre profil." },
        {
          table: {
            head: ['Ce que vous masquez', 'Où'],
            rows: [
              ['Votre biographie', 'Paramètres → Confidentialité → Visibilité du profil'],
              ['Votre liste d\'abonnés', 'Paramètres → Confidentialité → Visibilité du profil'],
              ['Votre liste d\'abonnements', 'Paramètres → Confidentialité → Visibilité du profil'],
              ['Votre statut en ligne', 'Paramètres → Confidentialité → Statut en ligne'],
              ['Votre position', 'Paramètres → Confidentialité → Localisation'],
            ],
          },
        },
        { note: "Le statut en ligne est réciproque : si vous masquez le vôtre, vous ne verrez plus celui des autres." },
      ],
    },
    {
      id: 'contact',
      title: 'Qui peut vous contacter',
      blocks: [
        { p: "Vous pouvez restreindre les messages et les appels aux comptes qui vous suivent, à ceux que vous suivez, ou n'en accepter aucun." },
        {
          list: [
            "**Messages** : Paramètres → Confidentialité → Qui peut vous écrire. Les conversations déjà commencées continuent de fonctionner, sauf si vous en décidez autrement.",
            "**Appels** : Paramètres → Confidentialité → Appels audio et vidéo. Vous pouvez aussi refuser la vidéo tout en acceptant l'audio, et faire taire les appels de comptes inconnus.",
          ],
        },
      ],
    },
    {
      id: 'interactions',
      title: 'Commentaires, mentions et partages',
      blocks: [
        {
          table: {
            head: ['Réglage', 'Chemin'],
            rows: [
              ['Qui peut commenter vos publications', 'Paramètres → Confidentialité → Commentaires'],
              ['Masquer des mots dans les commentaires', 'Paramètres → Confidentialité → Commentaires → Mots masqués'],
              ['Qui peut vous mentionner', 'Paramètres → Confidentialité → Mentions'],
              ['Autoriser ou non le repost, les réponses, le téléchargement', 'Paramètres → Confidentialité → Partage'],
              ['Qui peut répondre à vos stories', 'Paramètres → Confidentialité → Stories'],
              ['Voir une story sans apparaître dans les vues', 'Paramètres → Confidentialité → Stories'],
            ],
          },
        },
        { p: "Un commentaire contenant un mot que vous avez masqué n'est pas supprimé : il reste visible de son auteur seul, qui n'est pas informé du filtrage. C'est volontaire — cela évite l'escalade." },
      ],
    },
    {
      id: 'comptes',
      title: 'Bloquer, mettre en sourdine',
      blocks: [
        {
          list: [
            "**Sourdine** : vous ne voyez plus les publications d'un compte, mais il ne le sait pas et peut toujours vous contacter.",
            "**Blocage** : plus aucun contact possible dans les deux sens.",
          ],
        },
        { path: "Paramètres → Confidentialité → Comptes bloqués / Comptes en sourdine." },
      ],
    },
    {
      id: 'donnees',
      title: 'Vos données',
      blocks: [
        {
          table: {
            head: ['Action', 'Chemin'],
            rows: [
              ['Voir ce que vous avez consulté', 'Paramètres → Historique de vues'],
              ['Effacer cet historique', 'Paramètres → Historique de vues → Effacer'],
              ['Gérer les sujets suivis et les contenus rejetés', 'Paramètres → Centres d\'intérêt'],
              ['Voir les appareils connectés', 'Paramètres → Sécurité → Sessions'],
              ['Supprimer votre compte', 'Paramètres → Sécurité → Supprimer mon compte'],
            ],
          },
        },
        { note: "Effacer votre historique de consultation ne modifie pas les compteurs de vues des publications : ils appartiennent à leurs auteurs." },
      ],
    },
  ],
};

export const guideData = {
  slug: 'guides/donnees-mobiles/',
  title: 'Maîtriser sa consommation de données',
  category: 'Guides',
  updated: '9 octobre 2026',
  summary:
    "Vndach est conçu pour fonctionner avec un forfait limité. Voici les quatre réglages qui déterminent ce que l'application télécharge, et ce qu'ils économisent réellement.",
  sections: [
    {
      id: 'constat',
      title: 'Ce qui consomme',
      blocks: [
        {
          table: {
            head: ['Élément', 'Poids approximatif'],
            rows: [
              ['Une photographie', '100 à 500 Ko'],
              ['Une minute de vidéo', '5 à 15 Mo'],
              ['Une minute d\'appel audio', 'environ 500 Ko'],
              ['Une minute d\'appel vidéo', '5 à 10 Mo'],
              ['Une heure de navigation sans vidéo', '10 à 30 Mo'],
            ],
          },
        },
      ],
    },
    {
      id: 'lecture',
      title: '1. La lecture automatique des vidéos',
      blocks: [
        { p: "Par défaut, les vidéos du fil ne démarrent seules qu'en Wi-Fi. C'est le réglage le plus important : une vidéo qui se lance toute seule à chaque passage consomme sans que vous l'ayez demandé." },
        { path: "Paramètres → Lecture automatique." },
        { p: "Trois choix : jamais, en Wi-Fi uniquement, ou toujours. En mode « jamais », les vidéos restent accessibles d'un appui." },
      ],
    },
    {
      id: 'medias',
      title: '2. Le téléchargement des médias reçus',
      blocks: [
        { p: "Dans les conversations, une photographie ou une vidéo reçue reste une vignette tant que vous ne l'ouvrez pas. Rien n'est téléchargé sans votre appui." },
        { path: "Paramètres → Téléchargement des médias." },
        { p: "Vous pouvez régler séparément les photographies et les vidéos, et choisir le mode Wi-Fi pour n'automatiser que lorsque c'est gratuit." },
      ],
    },
    {
      id: 'economiseur',
      title: "3. L'économiseur de données",
      blocks: [
        { p: "Il plafonne la qualité des vidéos et désactive le préchargement, même en Wi-Fi. Utile si vous partagez une connexion ou si le réseau est lent." },
        { path: "Paramètres → Lecture automatique → Économiseur de données." },
      ],
    },
    {
      id: 'notifications',
      title: '4. Les notifications',
      blocks: [
        { p: "Les notifications consomment peu, mais elles réveillent l'appareil et déclenchent des synchronisations. Les restreindre allonge l'autonomie autant qu'elle économise des données." },
        { path: "Paramètres → Notifications, puis Par réseau et Ne pas déranger." },
      ],
    },
  ],
};

export const guideSignaler = {
  slug: 'guides/signaler/',
  title: 'Signaler un problème',
  category: 'Guides',
  updated: '29 décembre 2026',
  summary:
    "Contenu choquant, arnaque, harcèlement, compte piraté : à qui s'adresser, comment, et ce qui se passe ensuite.",
  sections: [
    {
      id: 'contenu',
      title: 'Un contenu ou un compte',
      blocks: [
        {
          steps: [
            "Ouvrez la publication, le profil ou la conversation.",
            "Appuyez sur le menu « … ».",
            "Choisissez « Signaler » et le motif le plus proche.",
            "Précisez si nécessaire : un signalement détaillé est traité plus vite.",
          ],
        },
        { p: "Le signalement est anonyme. La personne signalée n'apprend pas qui l'a signalée." },
      ],
    },
    {
      id: 'arnaque',
      title: "Une tentative d'arnaque",
      blocks: [
        { p: "Signalez immédiatement tout compte qui réclame un acompte ou des frais avant toute remise, qui annonce un bien qu'il ne possède pas, ou qui vous demande un code reçu par SMS, un mot de passe ou un identifiant de connexion." },
        { warning: "N'envoyez jamais d'argent avant d'avoir reçu et vérifié le bien. Un transfert est irréversible, et Vndach ne détenant aucun fonds, la plateforme ne peut ni le bloquer ni le récupérer." },
        { p: "Conservez les échanges : une conversation tenue dans la messagerie de l'application reste consultable et appuie votre signalement." },
      ],
    },
    {
      id: 'litige',
      title: 'Un désaccord avec un vendeur ou un acheteur',
      blocks: [
        { p: "La transaction s'étant conclue entre vous, le désaccord se règle d'abord entre vous : reprenez contact et exposez précisément ce qui ne correspond pas à ce qui avait été convenu." },
        { p: "Si l'autre partie ne répond pas ou refuse, signalez le compte. Vndach peut retirer l'annonce et sanctionner le profil, mais ne peut ni arbitrer le différend, ni contraindre à un remboursement, ni récupérer une somme versée." },
        { warning: "Pour une somme perdue, un bien non remis ou un faux manifeste, la seule voie efficace est le dépôt de plainte auprès de la police ou de la gendarmerie. Présentez-y vos échanges, l'annonce et tout justificatif de versement." },
      ],
    },
    {
      id: 'compte',
      title: 'Un compte piraté',
      blocks: [
        {
          steps: [
            "Changez votre mot de passe depuis Paramètres → Sécurité.",
            "Déconnectez les autres appareils depuis Paramètres → Sécurité → Sessions.",
            "Vérifiez que votre numéro de téléphone et votre adresse e-mail n'ont pas été modifiés.",
            "Si vous ne pouvez plus accéder au compte, écrivez au support depuis l'adresse e-mail associée.",
          ],
        },
      ],
    },
    {
      id: 'urgence',
      title: 'Une situation urgente',
      blocks: [
        { warning: "Si une personne est en danger immédiat, contactez d'abord les services d'urgence. Un signalement dans l'application ne déclenche pas d'intervention sur place." },
        { p: "Les contenus impliquant un mineur ou une menace crédible contre une personne sont traités en priorité absolue et signalés aux autorités compétentes." },
      ],
    },
  ],
};

export const guides = [
  guideAcheteur,
  guideVendeur,
  guideConfidentialite,
  guideData,
  guideSignaler,
];
