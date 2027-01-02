import { Garment } from '../types';

export const HISTORICAL_GARMENTS: Garment[] = [
  {
    id: 'GAR_VERTUGADIN',
    name: 'Vertugadin',
    category: 'structures',
    periodIds: ['PER_RENAISSANCE'],
    century: 16,
    audience: ['femme'],
    eraDates: 'vers 1530 – 1610',
    definition: 'Sous-structure conique ou cylindrique portée sous les jupes pour leur donner une forme géométrique évasée et rigide sans s\'affaisser.',
    anatomicalRole: 'Élargit et projette la partie inférieure du corps en créant un contraste saisissant avec la finesse du buste conique.',
    constructionDetails: 'Constitué d\'une jupe de toile forte ou coutil renforcée de cerceaux concentriques en osier, canne de jonc, fil de laiton ou cordes de chanvre cousues dans des coulisses. Il existe le vertugadin espagnol (conique en entonnoir) et le vertugadin français en tambour (bourrelet horizontal formant plateau aux hanches).',
    materials: ['Toile de lin d\'Hollande', 'Coutils', 'Joncs', 'Osier', 'Fanons de baleine'],
    socialContext: 'Symbole de prestige aristocratique et de majesté à la cour des Valois. Le port du vertugadin empêchait la femme de s\'asseoir sur des chaises ordinaires, imposant des plians ou carreaux au sol. Sa diffusion suscite des critiques morales et des satires imprimées, comme le Blason des basquines et vertugales publié à Lyon en 1563. Il se porte avec le corps piqué ou baleiné (voir Corps à baleines) qui donne au buste sa forme conique.',
    evolution: 'Apparu en Espagne sous le nom de verdugado vers 1470, il gagne la France sous François Ier : c\'est une influence étrangère, adaptée par la cour de France. Il s\'hypertrophie sous Henri III ; dans les années 1580–1610 s\'impose une variante plus française, le vertugadin en tambour ou en roue, parfois complété d\'un simple bourrelet rembourré noué à la taille (le « hausse-cul »). Il disparaît progressivement sous Louis XIII vers 1615 au profit de simples jupons superposés.',
    silhouetteEffect: 'Crée une jupe conique rigide triangulaire ou un plateau horizontal en tambour soulignant la verticalité du torse.',
    images: [
      {
        id: 'IMG_GAR_VERTUGADIN',
        title: 'Anne de Danemark en vertugadin en tambour (vers 1611–1614)',
        author: 'Marcus Gheeraerts le Jeune',
        year: 'vers 1611–1614',
        institution: 'Royal Collection / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Anne_of_Denmark_Gheeraerts.jpg',
        imageUrl: '/images/historical/vertugadin_wiki.jpg',
        caption: 'Portrait attribué à Marcus Gheeraerts le Jeune montrant l\'ampleur en tambour du vertugadin hérité de la Renaissance.',
        type: 'patrimoine'
      },
      {
        id: 'IMG_GAR_VERTUGADIN_SCHEMA',
        title: 'Schéma anatomique du vertugadin espagnol et français',
        author: 'Modor (modèle pédagogique d\'après sources patrimoniales)',
        year: '2026',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/vertugadin_schema.svg',
        caption: 'Coupe pédagogique comparant l\'armature conique (vertugadin espagnol) et le plateau horizontal (vertugadin en tambour).',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_RACINET', 'SRC_BRUNA_DESSOUS', 'SRC_LELOIR']
  },
  {
    id: 'GAR_FRAISE',
    name: 'Fraise',
    category: 'accessoires',
    periodIds: ['PER_RENAISSANCE'],
    century: 16,
    audience: ['femme', 'homme'],
    eraDates: 'vers 1550 – 1625',
    definition: 'Collerette blanche plissée ou tuyautée portée autour du cou par les femmes et les hommes, faite de fine toile de lin empesée à l\'amidon.',
    anatomicalRole: 'Encadre et isole la tête comme sur un plateau, forçant un port de tête altier et hiératique.',
    constructionDetails: 'Ruban de fine batiste ou toile de lin plié en godrons réguliers en forme de huit (tuyaux d\'orgue), fixé sur un tour de cou rigide et gaufré au fer chaud après trempage dans l\'empoi (amidon de blé).',
    materials: ['Batiste de lin', 'Linon', 'Dentelle au fuseau', 'Amidon de blé'],
    socialContext: 'Marqueur suprême de noblesse, portée par les hommes comme par les femmes : Henri III et ses favoris en arborent de très larges, assorties au pourpoint et au haut-de-chausses (voir Pourpoint). Son entretien exigeait un personnel spécialisé (les blanchisseuses empeseuses). Elle interdisait tout travail manuel et tout mouvement précipité.',
    evolution: 'Petite ruche modeste froncée sous François Ier, elle croît démesurément sous Henri III et Catherine de Médicis pour devenir la « roue de meule » ou « fraise à confusion ». Remplacée vers 1625 en France par le col plat en dentelle rabattu sur les épaules (col Médicis ou rabat). Elle se maintient plus longtemps ailleurs, notamment chez les notables âgés des Provinces-Unies, tandis qu\'en Espagne Philippe IV l\'interdit en 1623 au profit de la golilla, un col rigide plus simple.',
    silhouetteEffect: 'Élargit horizontalement la base du cou et met en valeur la blancheur du teint et les perles des coiffures.',
    images: [
      {
        id: 'IMG_GAR_FRAISE',
        title: 'Élisabeth d\'Autriche portant une fraise tuyautée (vers 1571)',
        author: 'François Clouet',
        year: 'vers 1571',
        institution: 'Musée du Louvre / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fran%C3%A7ois_Clouet_-_Elisabeth_of_Austria_(ca._1571)_-_Google_Art_Project.jpg',
        imageUrl: '/images/historical/fraise_renaissance.jpg',
        caption: 'Portrait d\'Élisabeth d\'Autriche par François Clouet montrant la fraise tuyautée à godrons empesés vers 1571.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BOCHER', 'SRC_LELOIR', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_CORPS_BALEINE',
    name: 'Corps à baleines',
    category: 'structures',
    periodIds: ['PER_RENAISSANCE', 'PER_BAROQUE_LOUIS_XIV', 'PER_ROCOCO_XVIII'],
    century: 17,
    audience: ['femme'],
    eraDates: 'XVIe – fin XVIIIe siècle (vers 1550 – 1789)',
    definition: 'Sous-vêtement rigide armé de fanons de baleine resserrant le buste, aplatissant la poitrine et forçant les épaules en arrière.',
    anatomicalRole: 'Maintient la colonne vertébrale droite, aplatit le diaphragme et projette la gorge au-dessus d\'un décolleté plongeant.',
    constructionDetails: 'Deux ou trois épaisseurs de coutil et toile de lin cousues ensemble, percées de dizaines de coulisses verticales et obliques dans lesquelles sont insérés des fanons de baleine de quelques millimètres. Un busc d\'acier, d\'os gravé ou de buis est glissé au centre devant.',
    materials: ['Coutil fort', 'Fanons de baleine boréale', 'Busc d\'ivoire ou acier', 'Rubans de laçage de soie'],
    socialContext: 'Imposé dès la plus tendre enfance aux jeunes filles de la noblesse pour leur « former la taille » et leur inculquer la tenue morale et corporelle requise à la cour ; les jeunes garçons portent eux aussi un corps dans leur première enfance. Sa confection relève des tailleurs de corps, un métier masculin, même après la création de la corporation des couturières en 1675. À Versailles, le « grand corps » baleiné est obligatoire avec le grand habit de cour. Il est critiqué dans la seconde moitié du XVIIIe siècle par les médecins et par Rousseau (Émile, 1762), au nom de la santé et de la nature.',
    evolution: 'D\'abord corsage piqué rigide à la Renaissance, il devient le grand corps de cour baleiné sous Louis XIV, puis le corps à baleines rococo à laçage dorsal sous Louis XV. Au XVIIIe siècle, on dit « corps » pour la pièce fortement baleinée et « corset » pour un corsage plus léger, peu ou pas baleiné ; le mot « corset » ne désigne le sous-vêtement armé qu\'au XIXe siècle (voir Corset). Abandonné sous la Révolution de 1789, au profit des silhouettes libres du Directoire.',
    silhouetteEffect: 'Transforme le torse féminin en un cône parfait sans courbure naturelle, dégageant les clavicules.',
    images: [
      {
        id: 'IMG_GAR_CORPS',
        title: 'Corps à baleines en soie brochée et coutil armé',
        author: 'Anonyme (atelier parisien)',
        year: '1700–1750',
        institution: 'Musée Carnavalet / Paris Musées',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Corps_d%27habit_de_cour,_1920.1.1870(1).jpg',
        imageUrl: '/images/historical/corps_baleine_mad.jpg',
        caption: 'Corps à baleines de la première moitié du XVIIIe siècle présentant les coulisses à fanons et les œillets de laçage.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DESSOUS', 'SRC_STEELE', 'SRC_MAD_PARIS', 'SRC_GALLIERA']
  },
  {
    id: 'GAR_POURPOINT',
    name: 'Pourpoint',
    category: 'vestes',
    periodIds: ['PER_RENAISSANCE', 'PER_BAROQUE_LOUIS_XIV'],
    century: 16,
    audience: ['homme'],
    eraDates: 'XIVe siècle – vers 1670 (apogée vers 1540 – 1650)',
    definition: 'Vêtement masculin du buste, ajusté et rembourré, couvrant le torse jusqu’à la taille ou aux hanches ; son nom vient du verbe « pourpoindre » (piquer, matelasser), rappelant son origine de gambison porté sous l’armure.',
    anatomicalRole: 'Moule et redresse le torse masculin, élargit la poitrine par le rembourrage et sert de point d’attache au haut-de-chausses, lacé à sa ceinture par des aiguillettes.',
    constructionDetails: 'Corps doublé de toile et rembourré de bourre, de coton ou de crin, parfois raidi de buscs ou d’entoilages ; fermeture devant par une rangée serrée de petits boutons ou d’agrafes ; basques courtes à la taille ; manches souvent rapportées et attachées aux emmanchures par des aiguillettes ; étoffe de dessus fréquemment taillée de crevés ou de taillades laissant paraître la doublure.',
    materials: ['Satin et taffetas de soie', 'Velours', 'Toile de lin (doublure)', 'Bourre de coton ou crin', 'Galons et broderies d’or'],
    socialContext: 'Pièce maîtresse du costume masculin de la cour des Valois puis des premiers Bourbons, portée par toutes les classes sous des formes plus ou moins riches. Il se porte avec la fraise ou, au XVIIe siècle, avec le col rabattu (rabat). Sa forme dite « en cosse de pois », bombée et pointue sur le ventre, est caractéristique des années 1570–1590, sous Henri III.',
    evolution: 'Vêtement d’origine militaire attesté dès le XIVe siècle, il devient au XVIe siècle un vêtement civil commun à l’Europe, dont les variations françaises suivent les modes espagnole puis française. Sous Louis XIII, il raccourcit, remonte la taille et s’ouvre de longues basques ; vers 1660, devenu très court au point de laisser voir la chemise, il est porté avec la rhingrave. Il est supplanté vers 1670 par l’association de la veste et du justaucorps.',
    silhouetteEffect: 'Torse rigide et bombé, taille marquée en pointe sur le ventre, épaules élargies par les mancherons ou les bourrelets d’emmanchure.',
    images: [
      {
        id: 'IMG_GAR_POURPOINT',
        title: 'Pourpoint (tröja) à basques en soie brun-violet brodée d’or (années 1620)',
        author: 'Baltzar Dinet (tailleur de la cour de Suède)',
        year: 'années 1620',
        institution: 'Livrustkammaren (Stockholm) / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tr%C3%B6ja_-_Livrustkammaren_-_2673.tif',
        imageUrl: '/images/historical/pourpoint_livrustkammaren_1620.jpg',
        caption: 'Pourpoint conservé à la Livrustkammaren (photographie ancienne en noir et blanc) : boutonnage serré devant, courtes basques et galons obliques. Pièce suédoise représentative de la mode européenne du temps de Louis XIII.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_LELOIR', 'SRC_RACINET']
  },
  {
    id: 'GAR_HAUT_DE_CHAUSSES',
    name: 'Haut-de-chausses',
    category: 'pantalons',
    periodIds: ['PER_RENAISSANCE', 'PER_BAROQUE_LOUIS_XIV'],
    century: 16,
    audience: ['homme'],
    eraDates: 'vers 1520 – 1670',
    definition: 'Vêtement masculin couvrant le bas du corps de la taille jusqu’au haut des cuisses ou aux genoux, partie supérieure des anciennes chausses ; on le nomme aussi « trousses » (forme courte et bouffante) ou « grègues » (forme plus ample et plus longue).',
    anatomicalRole: 'Arrondit les hanches et le haut des cuisses par un volume bouffant, tout en dégageant les jambes moulées par les bas-de-chausses, devenus les « bas ».',
    constructionDetails: 'Culotte bouffante doublée et garnie de bourre, souvent recouverte de bandes d’étoffe verticales (taillades) laissant voir une doublure contrastée ; attachée à la ceinture du pourpoint par des aiguillettes ; braguette saillante jusque vers la fin du XVIe siècle ; les trousses courtes se prolongent parfois de canons ajustés jusqu’au genou.',
    materials: ['Velours de soie', 'Satin', 'Taffetas (doublure)', 'Bourre ou crin', 'Galons d’or et d’argent'],
    socialContext: 'Élément central de l’élégance de cour sous les derniers Valois : les trousses très courtes, portées avec des bas de soie, mettent en valeur la jambe, critère de beauté masculine. Les grègues plus longues et moins rembourrées sont préférées pour l’usage quotidien et dans les milieux moins fortunés.',
    evolution: 'Né de la séparation des chausses médiévales en deux pièces (haut et bas), il suit au XVIe siècle des modes largement partagées en Europe, avec une forte influence espagnole. Il s’allonge et s’assouplit sous Henri IV et Louis XIII ; vers 1655–1670, la rhingrave, sorte de jupe-culotte très ample ornée de rubans, en est l’ultime avatar avant l’adoption de la culotte.',
    silhouetteEffect: 'Volume sphérique ou en citrouille aux hanches, contrastant avec la finesse des jambes ; associé au pourpoint, il compose une silhouette masculine en sablier inversé.',
    images: [
      {
        id: 'IMG_GAR_HAUT_DE_CHAUSSES',
        title: 'Charles IX en pied, en pourpoint et trousses à taillades',
        author: 'François Clouet',
        year: 'inscription datée 1563 (à l’origine 1569)',
        institution: 'Kunsthistorisches Museum (Vienne) / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fran%C3%A7ois_Clouet_-_Portrait_of_King_Charles_IX_of_France,_full_portrait.jpg',
        imageUrl: '/images/historical/haut_de_chausses_charles_ix_clouet.jpg',
        caption: 'Portrait en pied de Charles IX par François Clouet : trousses courtes et bouffantes à bandes verticales, bas de soie blancs, pourpoint et petite fraise.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_LELOIR', 'SRC_RACINET']
  },
  {
    id: 'GAR_JUSTAUCORPS',
    name: 'Justaucorps',
    category: 'vestes',
    periodIds: ['PER_BAROQUE_LOUIS_XIV', 'PER_ROCOCO_XVIII'],
    century: 17,
    audience: ['homme'],
    eraDates: 'vers 1665 – 1730',
    definition: 'Habit masculin long, descendant jusqu’aux genoux et « juste au corps » au buste, porté sur la veste et la culotte ; il est l’ancêtre direct de l’habit à la française.',
    anatomicalRole: 'Enveloppe le corps des épaules aux genoux en épousant le buste, puis s’évase en basques amples qui élargissent la silhouette sous la taille.',
    constructionDetails: 'Coupe en quatre pans principaux, fendue au dos et sur les côtés pour monter à cheval ; plis rassemblés dans les coutures latérales et maintenus par un bouton ; boutonnage sur toute la hauteur du devant ; grandes poches basses à rabats ; manches terminées par de larges parements retroussés ; pas de col.',
    materials: ['Drap de laine fin', 'Velours de soie', 'Brocart et soie façonnée', 'Boutons de passementerie ou de métal', 'Broderies d’or et d’argent'],
    socialContext: 'Le « justaucorps à brevet », bleu doublé de rouge et brodé d’or et d’argent, est réservé vers les années 1660 à un cercle restreint de courtisans autorisés par un brevet royal : il illustre l’usage politique du vêtement par Louis XIV. Plus largement, le justaucorps devient la tenue de référence de l’homme de qualité à la cour comme à la ville.',
    evolution: 'Issu en partie de la casaque militaire, il s’impose vers 1665–1670 au moment où le pourpoint disparaît ; un mouvement comparable, l’adoption de la veste longue, s’observe à la même époque en Angleterre. Diffusé dans toute l’Europe par l’influence de la cour de France, il s’allège et se resserre au XVIIIe siècle pour devenir l’habit à la française.',
    silhouetteEffect: 'Silhouette masculine en trapèze : épaules naturelles, buste ajusté, basques évasées jusqu’aux genoux, laissant voir la culotte et les bas.',
    images: [
      {
        id: 'IMG_GAR_JUSTAUCORPS',
        title: 'Femme en manteau et homme en justaucorps (estampe de costume)',
        author: 'Anonyme',
        year: 'entre 1683 et 1733',
        institution: 'Rijksmuseum (Amsterdam) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vrouw_in_manteau_en_man_in_justaucorps,_RP-P-2009-2066.jpg',
        imageUrl: '/images/historical/justaucorps_estampe_rijksmuseum.jpg',
        caption: 'Estampe de mode : derrière la dame coiffée à la Fontange, l’homme en perruque in-folio porte un justaucorps boutonné, un jabot et des manchettes.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_BNF_GALLICA', 'SRC_LELOIR']
  },
  {
    id: 'GAR_ROBE_MANTOUE',
    name: 'Robe mantoue',
    category: 'robes',
    periodIds: ['PER_BAROQUE_LOUIS_XIV', 'PER_ROCOCO_XVIII'],
    century: 17,
    audience: ['femme'],
    eraDates: 'vers 1675 – 1720 (survivance en Angleterre comme robe de cour)',
    definition: 'Robe féminine de dessus, ouverte devant et drapée sur le corps, appelée « manteau » dans les sources françaises de la fin du XVIIe siècle et « mantua » en anglais ; le terme « mantoue » en est la forme francisée moderne.',
    anatomicalRole: 'Couvre le buste et les épaules en s’ouvrant sur une pièce d’estomac et une jupe visible devant, tandis que l’arrière se relève en drapé et en traîne.',
    constructionDetails: 'Taillée d’un seul tenant des épaules à l’ourlet, sans couture de taille ; ajustée au dos par des plis cousus ou épinglés ; pans de devant ouverts et retroussés en arrière pour former un drapé qui laisse voir la doublure ; portée sur un corps baleiné, une pièce d’estomac et un jupon assorti ou contrasté.',
    materials: ['Soies brochées et lampas', 'Fils d’argent et d’or', 'Taffetas (doublure)', 'Dentelle (engageantes)'],
    socialContext: 'D’abord tenue de déshabillé plus confortable que le grand habit, elle devient la robe de ville et de réception de l’élite dans les dernières décennies du règne de Louis XIV, tandis que le grand habit reste exigé pour les cérémonies de Versailles.',
    evolution: 'Création française de la fin du XVIIe siècle, rapidement adoptée en Angleterre où elle prend le nom de mantua, l’origine de ce mot étant discutée (francisation probable de « manteau » plutôt que référence aux soieries de Mantoue). En France, elle cède la place vers 1715–1720 à la robe volante puis à la robe à la française ; en Angleterre, une version très codifiée reste la robe de cour jusqu’au milieu du XVIIIe siècle.',
    silhouetteEffect: 'Silhouette pyramidale : buste conique, drapé relevé sur les hanches à l’arrière, traîne au sol ; volumes concentrés derrière, annonçant les paniers.',
    images: [
      {
        id: 'IMG_GAR_ROBE_MANTOUE',
        title: 'Manteau (mantua) en soie brochée de fils métalliques (vers 1708)',
        author: 'Anonyme (Grande-Bretagne)',
        year: 'vers 1708',
        institution: 'The Metropolitan Museum of Art (Costume Institute) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mantua_MET_DT6539.jpg',
        imageUrl: '/images/historical/robe_mantoue_met_1708.jpg',
        caption: 'Mantua britannique conservée au Met : pans ouverts sur la jupe, manches courtes à revers et longue traîne, forme directement issue du « manteau » parisien de la fin du XVIIe siècle.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_QUICHERAT', 'SRC_BRUNA_DEMEY']
  },
  {
    id: 'GAR_GRAND_HABIT',
    name: 'Grand habit de cour',
    category: 'robes',
    periodIds: ['PER_BAROQUE_LOUIS_XIV', 'PER_ROCOCO_XVIII'],
    century: 17,
    audience: ['femme'],
    eraDates: 'vers 1670 – 1789',
    definition: 'Tenue de cérémonie féminine obligatoire à la cour de France pour les présentations, bals et grandes réceptions, composée d’un corps baleiné visible, d’une jupe sur paniers et d’une longue traîne détachable (la queue ou bas de robe).',
    anatomicalRole: 'Enserre le buste dans un corps rigide à large décolleté qui dégage les épaules, puis élargit démesurément les hanches par le panier de cour.',
    constructionDetails: 'Le grand corps, fortement baleiné et lacé au dos, est recouvert de la même étoffe que la jupe et non porté dessous comme sous-vêtement ; manches courtes garnies de plusieurs rangs de dentelle (engageantes) ; jupe très ample sur un grand panier ; traîne indépendante attachée à la taille, dont la longueur suit le rang de la personne.',
    materials: ['Soies brochées de Lyon', 'Drap d’or et d’argent', 'Dentelles d’Alençon et de Bruxelles', 'Fanons de baleine', 'Pierreries et broderies'],
    socialContext: 'Instrument de l’étiquette versaillaise : son port est imposé lors des présentations à la cour et des cérémonies, et la longueur de la traîne traduit la hiérarchie. Coûteux et contraignant, il est critiqué dès le XVIIIe siècle ; on ne le porte plus qu’aux occasions officielles, les robes à la française et à l’anglaise servant au quotidien.',
    evolution: 'Fixé sous Louis XIV, il conserve jusqu’en 1789 un corps baleiné à l’ancienne alors que la mode évolue, ce qui le rend de plus en plus archaïque. La Révolution le fait disparaître ; le « grand habit de cour » rétabli sous le Premier Empire est une tenue différente, à taille haute et manteau de cour attaché aux épaules.',
    silhouetteEffect: 'Buste conique très plat, épaules dégagées, hanches projetées latéralement par le grand panier, traîne étirée au sol.',
    images: [
      {
        id: 'IMG_GAR_GRAND_HABIT',
        title: 'Marie-Antoinette en grand habit de cour (1775)',
        author: 'Jean-Baptiste André Gautier-Dagoty',
        year: '1775',
        institution: 'Château de Versailles / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Marie-Antoinette%3B_koningin_der_Fransen.jpg',
        imageUrl: '/images/historical/grand_habit_marie_antoinette_gautier_dagoty.jpg',
        caption: 'La reine en grand habit de soie bleue semée de fleurs de lys : corps baleiné à large décolleté, engageantes de dentelle, jupe sur grand panier et manteau royal doublé d’hermine.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_GALLIERA', 'SRC_BRUNA_DESSOUS']
  },
  {
    id: 'GAR_PERRUQUE_IN_FOLIO',
    name: 'Perruque in-folio',
    category: 'coiffures',
    periodIds: ['PER_BAROQUE_LOUIS_XIV'],
    century: 17,
    audience: ['homme'],
    eraDates: 'vers 1670 – 1715',
    definition: 'Grande perruque masculine à longues boucles qui tombent sur les épaules et la poitrine, avec deux masses hautes au-dessus du front ; son surnom vient du plus grand format de livre, l’in-folio.',
    anatomicalRole: 'Encadre et grandit le visage, élargit les épaules et cache entièrement les cheveux naturels, souvent coupés court ou rasés en dessous.',
    constructionDetails: 'Mèches de cheveux humains, parfois mêlées de crin ou de poil de chèvre, nouées une à une sur une coiffe de toile ou de filet (la monture) ; boucles frisées au fer et fixées par cuisson ; hauteur accentuée sur le devant par deux touffes séparées par une raie ; l’ensemble peut peser plus d’un kilogramme.',
    materials: ['Cheveux humains', 'Crin et poil de chèvre', 'Toile ou filet (monture)', 'Pommade et poudre'],
    socialContext: 'Signe de rang adopté par Louis XIV et imposé par l’exemple à la cour, aux magistrats et aux bourgeois aisés. Les perruquiers forment à Paris une corporation reconnue en 1673, et le commerce des cheveux devient une véritable industrie.',
    evolution: 'Venue des perruques de Louis XIII et de la jeunesse de Louis XIV, qui compensent une calvitie ou imitent une chevelure abondante, elle atteint son volume maximal vers 1690–1710. Sous la Régence, elle se raccourcit, se poudre en blanc et cède la place à la perruque nouée en catogan ou à bourse du XVIIIe siècle.',
    silhouetteEffect: 'Tête et épaules monumentales, verticalité solennelle de la silhouette masculine, effet de majesté accentué par les talons rouges et le justaucorps.',
    images: [
      {
        id: 'IMG_GAR_PERRUQUE_IN_FOLIO',
        title: 'Louis XIV, roi de France, par Hyacinthe Rigaud (1701)',
        author: 'Hyacinthe Rigaud',
        year: '1701',
        institution: 'Musée du Louvre / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hyacinthe_Rigaud_-_Louis_XIV,_roi_de_France_(1638-1715).jpg',
        imageUrl: '/images/historical/perruque_in_folio_rigaud_1701.jpg',
        caption: 'Le portrait officiel du roi en grand costume royal : la perruque in-folio brune, haute sur le front et déployée en boucles sur les épaules, couronne la figure du souverain.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_LELOIR', 'SRC_RACINET']
  },
  {
    id: 'GAR_FONTANGE',
    name: 'Coiffure à la Fontange',
    category: 'coiffures',
    periodIds: ['PER_BAROQUE_LOUIS_XIV'],
    century: 17,
    audience: ['femme'],
    eraDates: 'vers 1680 – 1710',
    definition: 'Coiffure féminine haute formée d’un bonnet à plusieurs rangs de dentelle ou de mousseline empesée dressés en éventail au-dessus du front ; elle porte le nom de la duchesse de Fontanges, favorite de Louis XIV.',
    anatomicalRole: 'Allonge la tête et le cou vers le haut, en contrepoint de la robe mantoue et de sa traîne.',
    constructionDetails: 'Petit bonnet ajusté sur le chignon, prolongé devant par des rangs de dentelle plissés et soutenus par une armature de fil de laiton (la « commode ») ; longs pans de dentelle (barbes) retombant sur la nuque ou les épaules ; boucles de cheveux disposées sur le front.',
    materials: ['Dentelle de Valenciennes ou de Malines', 'Mousseline et linon empesés', 'Fil de laiton', 'Rubans'],
    socialContext: 'Selon le récit traditionnel, rapporté avec des variantes, Mlle de Fontanges aurait improvisé la coiffure en nouant ses cheveux d’une jarretière lors d’une chasse en 1680, et le roi l’aurait trouvée à son goût. La mode gagne toutes les classes aisées d’Europe et devient l’objet des satires des moralistes.',
    evolution: 'D’abord simple nœud de rubans, elle s’élève progressivement jusqu’à de hauts échafaudages de dentelle vers 1700. Louis XIV aurait exprimé son déplaisir à plusieurs reprises, mais c’est la mode venue d’Angleterre qui la fait abandonner vers 1710–1715 au profit des coiffures basses de la Régence.',
    silhouetteEffect: 'Silhouette féminine verticale et pyramidale, la tête prolongée par une crête de dentelle qui répond aux volumes rejetés à l’arrière de la robe.',
    images: [
      {
        id: 'IMG_GAR_FONTANGE',
        title: 'Quatre têtes de femmes coiffées à la Fontange (1703)',
        author: 'Bernard Picart',
        year: '1703',
        institution: 'Rijksmuseum (Amsterdam, RP-P-1944-436) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vier_vrouwenhoofden_in_verschillende_standen,_met_fontange_Studiebladen_met_modeverschijnselen_(serietitel),_RP-P-1944-436.jpg',
        imageUrl: '/images/historical/fontange_rijksmuseum_1703.jpg',
        caption: 'Planche d’études de mode : quatre têtes vues sous des angles différents montrent les rangs de dentelle dressés au-dessus du front et les barbes tombant sur les épaules.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_RACINET', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_TALONS_ROUGES',
    name: 'Souliers à talons rouges',
    category: 'chaussures',
    periodIds: ['PER_BAROQUE_LOUIS_XIV', 'PER_ROCOCO_XVIII'],
    century: 17,
    audience: ['femme', 'homme'],
    eraDates: 'vers 1660 – 1789',
    definition: 'Souliers de cour dont le talon et souvent la tranche de la semelle sont teints ou recouverts de rouge ; à Versailles, ce détail signale l’appartenance à la noblesse présentée à la cour, et l’expression « talon rouge » finit par désigner le courtisan lui-même.',
    anatomicalRole: 'Rehausse le pied et cambre la jambe, mise en valeur par le bas de soie et la culotte ; chez les femmes, le talon haut et fin dépasse sous la jupe.',
    constructionDetails: 'Empeigne pointue ou carrée selon les décennies, en cuir, en soie brochée ou brodée ; languette haute et quartiers fermés par une boucle ou des rubans ; talon de bois couvert de cuir ou de soie rouge, droit et massif chez les hommes, haut et cintré chez les femmes (futur talon Louis).',
    materials: ['Soie brochée ou brodée', 'Cuir de veau ou de chevreau', 'Bois (talon)', 'Teinture rouge', 'Boucles d’argent ou de strass'],
    socialContext: 'Louis XIV, qui en porte dès les années 1660 comme le montre le portrait de Rigaud, en fait un privilège de fait réservé à la cour. Le détail est un code visible du rang, au même titre que la longueur des traînes ou la richesse des galons.',
    evolution: 'Apparu sous le jeune Louis XIV, il reste la marque du courtisan pendant tout le XVIIIe siècle. Associé à l’aristocratie, il disparaît avec la Révolution. Le motif est repris au XXe siècle par le chausseur Christian Louboutin pour ses semelles rouges (1992), sans lien direct de fabrication.',
    silhouetteEffect: 'Jambe allongée et cambrée, posture de danse et de représentation, couleur vive qui attire le regard vers le pied.',
    images: [
      {
        id: 'IMG_GAR_TALONS_ROUGES',
        title: 'Paire de souliers à talons rouges en soie brodée (1690–1700)',
        author: 'Anonyme (France)',
        year: '1690 – 1700',
        institution: 'The Metropolitan Museum of Art (Costume Institute) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Shoes_MET_DT2630.jpg',
        imageUrl: '/images/historical/talons_rouges_met_1690.jpg',
        caption: 'Souliers féminins français de la fin du règne de Louis XIV : empeigne pointue en soie brodée de fleurs et talons hauts recouverts de rouge.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_QUICHERAT', 'SRC_LELOIR']
  },
  {
    id: 'GAR_ROBE_FRANCAISE',
    name: 'Robe à la française',
    category: 'robes',
    periodIds: ['PER_ROCOCO_XVIII'],
    century: 18,
    audience: ['femme'],
    eraDates: 'vers 1720 – 1780',
    definition: 'Robe emblématique du XVIIIe siècle européen caractérisée par de grands plis doubles au dos (plis Watteau) flottant gracieusement jusqu\'au sol.',
    anatomicalRole: 'Habille le panier latéral tout en offrant une liberté majestueuse de draperie à l\'arrière.',
    constructionDetails: 'Se compose du manteau de robe (avec plis plats au dos partant de l\'encolure), d\'une jupe coordonnée ouverte sur le devant et d\'une pièce d\'estomac richement garnie d\'échelles de rubans épinglée au corps baleiné.',
    materials: ['Soie façonnée de Lyon', 'Taffetas glacé', 'Damas fleuri', 'Dentelle de Valenciennes', 'Gaze d\'or'],
    socialContext: 'Considérée dans toutes les cours d\'Europe comme le summum du goût et du raffinement aristocratique parisien.',
    evolution: 'Issue de la robe battante de la Régence (1715-1725), elle s\'affine sous Louis XV pour devenir le costume de cérémonie privilégié de la haute société.',
    silhouetteEffect: 'Largeur spectaculaire vue de face sur les hanches, minceur de profil et somptueuse traîne ondulante au dos.',
    images: [
      {
        id: 'IMG_GAR_ROBE_FR',
        title: 'Robe à la française en soie peinte aux motifs floraux',
        author: 'Atelier européen (cliché The MET)',
        year: 'vers 1770',
        institution: 'The Metropolitan Museum of Art (Costume Institute)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Robe_%C3%A0_la_Fran%C3%A7aise_MET_DT4364.jpg',
        imageUrl: '/images/historical/robe_francaise_detail.jpg',
        caption: 'Vue dorsale des plis Watteau et des manchettes à pagode d\'une robe à la française vers 1770.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_ROBE_ANGLAISE',
    name: 'Robe à l\'anglaise',
    category: 'robes',
    periodIds: ['PER_ROCOCO_XVIII'],
    century: 18,
    audience: ['femme'],
    eraDates: 'vers 1770 – 1795',
    definition: 'Robe ajustée dont le corsage au dos est baleiné et cousu au corps, marquant fermement la cambrure des reins sans pli flottant.',
    anatomicalRole: 'Souligne la finesse de la cambrure dorsale et recentre le volume sur l\'arrière.',
    constructionDetails: 'Le corsage est coupé avec des coutures cintrées ajustées au corps baleiné par des coutures plaquées, la jupe étant cousue à la taille en plis serrés dits plis d\'orgue.',
    materials: ['Indiennes de coton imprimées', 'Pékin de soie', 'Taffetas de Florence', 'Mousseline'],
    socialContext: 'Influence de l\'anglomanie et du retour à la nature prôné par Jean-Jacques Rousseau, privilégiant une aisance accrue lors des promenades campagnardes.',
    evolution: 'Popularisée en France dans les années 1770, elle supplante la robe à la française pour le quotidien avant de mener à la robe chemise.',
    silhouetteEffect: 'Taille naturelle bien marquée, dos ajusté et hanches plus doucement arrondies que sur les grands paniers de cour.',
    images: [
      {
        id: 'IMG_GAR_ROBE_ANG',
        title: 'Robe à l\'anglaise (vers 1785)',
        author: 'Claire H. (photographie)',
        year: 'vers 1785 (photo 2008)',
        institution: 'Exposition patrimoniale / Wikimedia Commons',
        license: 'CC BY-SA 2.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Robe_%C3%A0_l%27Anglaise.jpg',
        imageUrl: '/images/historical/robe_anglaise_galliera.jpg',
        caption: 'Dos ajusté et découpes cintrées caractéristiques de la robe à l\'anglaise vers 1785.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_PANIER',
    name: 'Panier',
    category: 'structures',
    periodIds: ['PER_ROCOCO_XVIII'],
    century: 18,
    audience: ['femme'],
    eraDates: 'vers 1715 – 1785',
    definition: 'Armature sous-jacente faite de cerceaux de baleine ou d\'osier étendant la jupe transversalement sur les deux côtés tout en maintenant le ventre plat.',
    anatomicalRole: 'Projette les hanches latéralement jusqu\'à parfois plus d\'un mètre de chaque côté sans augmenter le volume avant-arrière.',
    constructionDetails: 'Deux paniers séparés (paniers à coudes) attachés par une ceinture de ruban à la taille, munis d\'ouvertures pour passer les mains et accéder aux poches intérieures nouées sous la jupe.',
    materials: ['Fanon de baleine', 'Osier', 'Coutil de lin', 'Rubans de tresse'],
    socialContext: 'Indispensable pour porter la robe à la française. Les carrosses et les portes des châteaux royaux durent être élargis pour permettre le passage des grandes dames en paniers de cour.',
    evolution: 'D\'abord cloche ronde (panier à guéridon) vers 1718, il devient ovale puis panier double à coudes articulé, avant d\'être abandonné lors de la Révolution de 1789.',
    silhouetteEffect: 'Proportion frontale monumentale et silhouette de profil ultra-plate.',
    images: [
      {
        id: 'IMG_GAR_PANIER',
        title: 'Paniers à coudes du XVIIIe siècle (vers 1750)',
        author: 'The Metropolitan Museum of Art',
        year: 'vers 1750',
        institution: 'The Metropolitan Museum of Art (Costume Institute)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Panniers_1.jpg',
        imageUrl: '/images/historical/panier_wiki.jpg',
        caption: 'Armature de paniers du XVIIIe siècle projetant latéralement les hanches sous la robe à la française.',
        type: 'patrimoine'
      },
      {
        id: 'IMG_GAR_PANIER_SCHEMA',
        title: 'Schéma géométrique des paniers à coudes et de cour',
        author: 'Modor (modèle pédagogique d\'après sources patrimoniales)',
        year: '2026',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/panier_schema.svg',
        caption: 'Comparaison structurelle de face et de profil mettant en évidence la projection latérale et la finesse antéro-postérieure.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_BRUNA_DESSOUS', 'SRC_RACINET', 'SRC_GALLIERA']
  },
  {
    id: 'GAR_TRICORNE',
    name: 'Tricorne',
    category: 'coiffures',
    periodIds: ['PER_BAROQUE_LOUIS_XIV', 'PER_ROCOCO_XVIII', 'PER_REVOLUTION_DIRECTOIRE'],
    century: 18,
    audience: ['homme'],
    eraDates: 'vers 1690 – 1790',
    definition: 'Chapeau masculin dont le large bord est relevé et fixé en trois côtés, formant un triangle vu de dessus ; on disait à l’époque simplement « chapeau » ou chapeau à trois cornes, le mot « tricorne » étant plus tardif.',
    anatomicalRole: 'Protège la tête tout en dégageant le visage et la perruque ; porté bas sur le front ou, à la cour, souvent tenu sous le bras pour ne pas déranger la coiffure poudrée.',
    constructionDetails: 'Calotte ronde basse en feutre de castor ou de laine ; bord large relevé en trois pans retenus par des ganses, des boutons ou des agrafes ; bordure de galon d’or ou d’argent, parfois de plumes ; cocarde ou bouton sur le côté gauche.',
    materials: ['Feutre de castor', 'Feutre de laine', 'Galons d’or ou d’argent', 'Plumes d’autruche (bordure)', 'Ganses de soie'],
    socialContext: 'Couvre-chef universel des hommes au XVIIIe siècle, du gentilhomme au paysan, et des soldats. La matière (castor ou laine) et la richesse du galon distinguent les rangs. Le geste de le porter sous le bras, appelé chapeau « bras », fait partie du savoir-vivre de cour.',
    evolution: 'Né vers la fin du XVIIe siècle du chapeau à larges bords dont on relève les côtés, il domine tout le XVIIIe siècle. À partir des années 1780, il est concurrencé par le bicorne et par le chapeau rond à l’anglaise, ancêtre du haut-de-forme, et disparaît avec la Révolution, sauf dans les uniformes.',
    silhouetteEffect: 'Silhouette masculine horizontale et anguleuse au sommet, qui répond aux basques évasées de l’habit à la française.',
    images: [
      {
        id: 'IMG_GAR_TRICORNE',
        title: 'Tricorne en feutre bordé de galon (milieu du XVIIIe siècle)',
        author: 'Anonyme (Italie)',
        year: 'milieu du XVIIIe siècle',
        institution: 'The Metropolitan Museum of Art (Costume Institute) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tricorne_MET_260003.jpg',
        imageUrl: '/images/historical/tricorne_met_xviiie.jpg',
        caption: 'Tricorne italien conservé au Met : bord de feutre noir relevé en trois cornes et bordé d’un galon argenté, forme commune à toute l’Europe du XVIIIe siècle.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_LELOIR', 'SRC_RACINET']
  },
  {
    id: 'GAR_CULOTTE',
    name: 'Culotte à la française',
    category: 'pantalons',
    periodIds: ['PER_BAROQUE_LOUIS_XIV', 'PER_ROCOCO_XVIII', 'PER_REVOLUTION_DIRECTOIRE', 'PER_XIX_EMPIRE'],
    century: 18,
    audience: ['homme'],
    eraDates: 'vers 1670 – 1830 (survivance dans le costume de cour et les livrées)',
    definition: 'Vêtement masculin ajusté couvrant les jambes de la taille jusqu’aux genoux, où il se ferme par des boutons et une jarretière à boucle ; on dit aussi « culotte courte ». Portée avec des bas de soie, elle forme avec la veste et l’habit le costume masculin de l’Ancien Régime.',
    anatomicalRole: 'Gaine les cuisses et s’arrête sous le genou pour mettre en valeur le mollet, gainé par le bas ; elle allonge visuellement la jambe sous les basques de l’habit.',
    constructionDetails: 'Fond ample et taille haute fermée au dos par un laçage ou une patte réglable ; jambes étroites taillées en biais ou dans le droit-fil ; fermeture devant à braguette boutonnée, puis à pont (rabat boutonné) dans la seconde moitié du XVIIIe siècle ; fente latérale sous le genou close par des boutons et une bande à boucle.',
    materials: ['Drap de laine', 'Soie façonnée assortie à l’habit', 'Velours', 'Daim ou peau (équitation)', 'Boucles d’argent ou de métal doré'],
    socialContext: 'Signe distinctif de l’homme bien né, de la noblesse et de la bourgeoisie aisée, opposé aux longs pantalons des travailleurs et des marins. C’est en référence à ce vêtement que les militants révolutionnaires parisiens se désignent comme « sans-culottes » en 1792.',
    evolution: 'Elle succède vers 1670 au haut-de-chausses et à la rhingrave et accompagne le justaucorps puis l’habit à la française. Contestée sous la Révolution, elle reste portée sous le Consulat et l’Empire dans les tenues habillées et de cour, avant que le pantalon long ne s’impose dans le vestiaire masculin des années 1820–1830. Elle subsiste ensuite dans le grand costume de cour, les livrées et certains uniformes.',
    silhouetteEffect: 'Jambe masculine dévoilée sous le genou, mollet mis en valeur, contraste entre le volume des basques et la ligne étroite des jambes.',
    images: [
      {
        id: 'IMG_GAR_CULOTTE',
        title: 'Habit, culotte et veste à manches en soie façonnée à fond blanc (vers 1740–1765)',
        author: 'Anonyme',
        year: 'vers 1740 – 1765',
        institution: 'Rijksmuseum (Amsterdam) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pak_jas,_kniebroek_en_mouwvest_Kniebroek,_nauwsluitend,_met_klepsluiting_en_bandjes_met_gespsluiting_onder_de_knie,_van_een_complex_zijden_weefsel_met_een_wit_fond_waarop_(oorspronkelijk)_zwarte_en_goudgele_bloemen_met_,_BK-NM-8553.jpg',
        imageUrl: '/images/historical/culotte_rijksmuseum_1750.jpg',
        caption: 'Ensemble masculin du milieu du XVIIIe siècle présenté sur mannequin : la culotte ajustée, fermée par un rabat et des pattes à boucle sous le genou, est taillée dans la même soie que l’habit.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_LELOIR', 'SRC_MET_COSTUME']
  },
  {
    id: 'GAR_HABIT_FRANCAISE',
    name: 'Habit à la française',
    category: 'vestes',
    periodIds: ['PER_ROCOCO_XVIII', 'PER_REVOLUTION_DIRECTOIRE'],
    century: 18,
    audience: ['homme'],
    eraDates: 'vers 1730 – 1790 (puis habit de cour et habit de cérémonie)',
    definition: 'Costume masculin en trois pièces — habit, veste (ou gilet) et culotte —, souvent taillés dans la même étoffe ; le mot « habit » désigne aussi la seule pièce de dessus, longue et boutonnée, qui succède au justaucorps.',
    anatomicalRole: 'Dessine un buste étroit aux épaules effacées, ouvert sur la veste, et des basques qui s’écartent progressivement vers l’arrière pour dégager les cuisses.',
    constructionDetails: 'Habit à dos fendu, plis rassemblés aux hanches derrière, poches à rabats et parements de manches ; devants de plus en plus coupés en biais à partir des années 1760–1770 ; col droit apparu vers 1760–1770 ; boutons garnissant toute la hauteur du devant mais rarement fermés. Les broderies, parfois réalisées « à disposition » avant la coupe, ornent les bords des devants, les rabats et les parements.',
    materials: ['Soies façonnées de Lyon', 'Velours ciselé', 'Drap de laine fin', 'Fils d’or, d’argent et paillettes', 'Boutons brodés ou en métal'],
    socialContext: 'Tenue de l’homme de qualité, de la cour de Versailles aux salons parisiens ; l’« habit habillé » de soie brodée est exigé à la cour, tandis que le drap uni est réservé à la ville. Les tailleurs parisiens et les fabriques lyonnaises en font un produit de luxe exporté dans toute l’Europe.',
    evolution: 'Création française dérivée du justaucorps, l’habit s’affine tout au long du XVIIIe siècle sous l’influence croissante de l’anglomanie, qui impose des étoffes plus sobres. Après 1789, il se maintient comme tenue de cérémonie ; ses formes se figent ensuite dans l’habit de cour et dans des costumes officiels comme l’habit vert des académiciens.',
    silhouetteEffect: 'Silhouette masculine verticale et élancée : épaules étroites et tombantes, poitrine bombée par la veste, basques en retrait laissant voir la culotte.',
    images: [
      {
        id: 'IMG_GAR_HABIT_FRANCAISE',
        title: 'Habit à la française : habit, veste et culotte en soie brodée (1774–1792)',
        author: 'Anonyme (France)',
        year: '1774 – 1792',
        institution: 'The Metropolitan Museum of Art (Costume Institute, C.I.61.13.2a–c) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Suit_MET_DT207687.jpg',
        imageUrl: '/images/historical/habit_francaise_met.jpg',
        caption: 'Costume masculin français de la fin du règne de Louis XVI : habit à devants fuyants et col droit, veste brodée assortie et culotte de soie.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_QUICHERAT', 'SRC_BRUNA_DEMEY']
  },
  {
    id: 'GAR_GILET_BRODE',
    name: 'Gilet brodé',
    category: 'vestes',
    periodIds: ['PER_ROCOCO_XVIII', 'PER_REVOLUTION_DIRECTOIRE'],
    century: 18,
    audience: ['homme'],
    eraDates: 'vers 1700 – 1800 (veste à manches, puis gilet sans manches à partir des années 1770)',
    definition: 'Vêtement masculin porté sous l’habit, appelé « veste » au XVIIIe siècle tant qu’il garde ses manches et ses basques, puis « gilet » lorsqu’il se raccourcit à la taille et perd ses manches ; ses devants visibles sont souvent richement brodés.',
    anatomicalRole: 'Couvre et galbe le buste entre la chemise et l’habit, bombe la poitrine et forme le seul panneau de couleur visible dans l’ouverture de l’habit.',
    constructionDetails: 'Devants en étoffe précieuse, brodés aux bords, aux poches et aux rabats ; dos et, pour la veste, manches taillés dans une étoffe plus simple (toile ou flanelle), puisqu’ils sont cachés par l’habit ; dos réglé par des liens ; boutonnage serré sur le devant. La veste descend à mi-cuisse vers 1730 ; le gilet s’arrête à la taille à la fin du siècle.',
    materials: ['Satin de soie', 'Soie façonnée ou brochée', 'Fils de soie polychromes', 'Toile de lin ou flanelle (dos et manches)', 'Boutons brodés'],
    socialContext: 'Pièce de fantaisie du costume masculin, où s’exprime le goût personnel par la couleur et la broderie. Des devants brodés à disposition étaient vendus prêts à être assemblés par le tailleur. Sous la Révolution, certains gilets portent des motifs ou des devises politiques.',
    evolution: 'La veste longue apparaît avec le justaucorps vers 1670 ; elle raccourcit progressivement au XVIIIe siècle et perd ses manches pour devenir le gilet, terme courant à la fin du siècle. Le gilet se maintient au XIXe siècle comme troisième pièce du costume masculin.',
    silhouetteEffect: 'Accent décoratif vertical au centre du corps, buste bombé, taille allongée par les pointes des devants.',
    images: [
      {
        id: 'IMG_GAR_GILET_BRODE',
        title: 'Veste à manches en satin crème brodé de semis floraux (1770)',
        author: 'Anonyme',
        year: '1770',
        institution: 'Rijksmuseum (Amsterdam) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vest_van_cr%C3%A8me_satijn,_met_geborduurd_floraal_strooimotief_in_bruin,_cr%C3%A8me_en_groen_en_fijne_bloem-_en_bladranken_in_br,_BK-NM-4472.jpg',
        imageUrl: '/images/historical/gilet_brode_rijksmuseum_1770.jpg',
        caption: 'Veste masculine de 1770 : devants de satin brodés de fleurettes et de rinceaux, manches et dos en flanelle blanche, cachés sous l’habit.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_LELOIR', 'SRC_MAD_PARIS', 'SRC_MET_COSTUME']
  },
  {
    id: 'GAR_REDINGOTE_MASCULINE',
    name: 'Redingote masculine',
    category: 'manteaux',
    periodIds: ['PER_ROCOCO_XVIII', 'PER_REVOLUTION_DIRECTOIRE', 'PER_XIX_EMPIRE'],
    century: 18,
    audience: ['homme'],
    eraDates: 'vers 1725 – 1820 (généralisée vers 1780)',
    definition: 'Vêtement de dessus masculin, long et ample, à grand col rabattu et souvent croisé ; le mot est une francisation de l’anglais « riding coat » (habit pour monter à cheval).',
    anatomicalRole: 'Protège tout le corps du froid et de la pluie, des épaules aux mollets, tout en permettant de monter à cheval grâce à sa fente arrière.',
    constructionDetails: 'Taille légèrement marquée, longues basques fendues au dos, grand col rabattu, revers larges et double boutonnage ; certaines redingotes portent un ou plusieurs collets superposés sur les épaules. Elle est taillée dans un drap de laine épais et peu orné.',
    materials: ['Drap de laine', 'Ratine', 'Velours (col)', 'Doublure de serge ou de soie', 'Boutons de métal ou de corne'],
    socialContext: 'D’abord vêtement de voyage et d’équitation, elle devient avec l’anglomanie des années 1770–1780 une tenue de ville élégante et simple, associée aux idées libérales venues d’Angleterre. Les Incroyables du Directoire en portent des versions aux revers et aux cols démesurés.',
    evolution: 'Influence anglaise adaptée en France vers 1725, elle se généralise dans les années 1780. Au XIXe siècle, elle devient la redingote de ville ajustée, distincte de l’habit à queue. Elle a inspiré la redingote féminine (voir Redingote féminine).',
    silhouetteEffect: 'Silhouette masculine longue et sobre, épaules élargies par le col et les revers, volume tombant jusqu’aux mollets.',
    images: [
      {
        id: 'IMG_GAR_REDINGOTE_MASCULINE',
        title: 'Journal de la Mode et du Goût, 25 janvier 1791, planches 1 et 2',
        author: 'Anonyme (gravure de mode)',
        year: '1791',
        institution: 'Rijksmuseum (Amsterdam) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Het_eerste_modetijdschrift_Journal_de_la_Mode_et_du_Go%C3%BBt,_25_janvier_1791,_34e_cahier,_pl._1_en_2,_RP-P-2009-2241.jpg',
        imageUrl: '/images/historical/redingote_masculine_1791.jpg',
        caption: 'Gravure de mode parisienne : à gauche, un homme vu de dos en redingote brun foncé à col de velours bleu ciel, culotte noire et chapeau haut.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BNF_GALLICA', 'SRC_QUICHERAT', 'SRC_LELOIR']
  },
  {
    id: 'GAR_PANTALON_SANS_CULOTTE',
    name: 'Pantalon de sans-culotte',
    category: 'pantalons',
    periodIds: ['PER_REVOLUTION_DIRECTOIRE'],
    century: 18,
    audience: ['homme'],
    eraDates: 'vers 1792 – 1795',
    definition: 'Pantalon masculin long et droit, emprunté au vêtement des travailleurs et des marins, revendiqué par les révolutionnaires parisiens qui se nomment « sans-culottes » parce qu’ils ne portent pas la culotte courte des classes aisées.',
    anatomicalRole: 'Couvre la jambe entière jusqu’à la cheville, sans ajustement au genou, et laisse une liberté de mouvement propre au travail manuel.',
    constructionDetails: 'Jambes droites et assez larges taillées dans une toile ou un drap ordinaire, souvent rayé ; ceinture simple à boutons ou à liens. Il se porte avec la carmagnole (veste courte), une chemise ouverte, le bonnet rouge et des sabots.',
    materials: ['Toile de lin ou de chanvre', 'Coton rayé', 'Drap de laine grossier'],
    socialContext: 'Pendant la Révolution, et surtout en 1792–1794, ce costume populaire devient un signe d’engagement politique dans les sections parisiennes. Il s’agit d’une revendication d’appartenance au peuple, plus que d’un vêtement dessiné : sa portée est d’abord symbolique.',
    evolution: 'Le pantalon long existait bien avant 1789 chez les marins, les artisans et les paysans. Son usage politique décline après la chute de Robespierre (1794). Le pantalon long gagne ensuite tout le vestiaire masculin au début du XIXe siècle et remplace la culotte dans les années 1820–1830.',
    silhouetteEffect: 'Ligne masculine continue de la taille aux chevilles, sans rupture au genou, en rupture visuelle avec la culotte et les bas.',
    images: [
      {
        id: 'IMG_GAR_PANTALON_SANS_CULOTTE',
        title: 'Le chanteur Simon Chenard en costume de sans-culotte (vers 1792)',
        author: 'Louis-Léopold Boilly',
        year: 'vers 1792',
        institution: 'Musée Carnavalet — Histoire de Paris / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Louis-L%C3%A9opold_Boilly_Le_chanteur_Simon_Chenard_en_costume_de_sans-culotte.jpg',
        imageUrl: '/images/historical/sans_culotte_boilly_chenard.jpg',
        caption: 'Portrait peint par Boilly à l’occasion de la fête de la libération de la Savoie (14 octobre 1792) : pantalon long, carmagnole, gilet rayé, bonnet et sabots, drapeau « Liberté ou la mort ».',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_BRUNA_DEMEY', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_FRAC',
    name: 'Frac',
    category: 'vestes',
    periodIds: ['PER_REVOLUTION_DIRECTOIRE', 'PER_XIX_EMPIRE', 'PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE'],
    century: 19,
    audience: ['homme'],
    eraDates: 'vers 1785 – 1850 (tenue de jour), puis habit de soirée',
    definition: 'Habit masculin court devant et prolongé derrière par deux basques étroites (les « queues ») ; le mot, attesté en français à la fin du XVIIIe siècle, vient de l’anglais « frock ». On l’appelle aussi habit à queue.',
    anatomicalRole: 'Dégage le ventre et les cuisses par des devants coupés à la taille, tout en allongeant la silhouette au dos par les basques qui descendent jusqu’aux genoux.',
    constructionDetails: 'Devants coupés horizontalement ou en biais à hauteur de taille ; dos étroit prolongé de deux basques fendues ; haut col montant rabattu et larges revers ; boutonnage croisé ou droit, souvent porté ouvert sur le gilet ; manches longues et ajustées.',
    materials: ['Drap de laine fin', 'Velours (col)', 'Boutons de métal doré ou recouverts', 'Doublure de soie'],
    socialContext: 'Vêtement de l’homme élégant du Directoire à la monarchie de Juillet, porté avec gilet, cravate et culotte puis pantalon. La couleur reste admise jusque vers 1830–1840 ; ensuite, le frac noir devient l’« habit noir » de soirée, uniforme de la bourgeoisie et des dandys.',
    evolution: 'Né en Angleterre de l’habit de cheval et adopté en France avec l’anglomanie des années 1780, il remplace l’habit à la française comme tenue de jour. Peu à peu supplanté le jour par la redingote puis la jaquette, il devient au milieu du XIXe siècle la tenue de cérémonie du soir, encore portée aujourd’hui avec le nœud papillon blanc.',
    silhouetteEffect: 'Torse court et bombé, taille marquée, jambes allongées : silhouette masculine en V, verticalité accentuée par les basques.',
    images: [
      {
        id: 'IMG_GAR_FRAC',
        title: 'Costume Parisien, 10 août 1810 : gilet croisé et pantalon de nankin rayé',
        author: 'Anonyme (Journal des Dames et des Modes)',
        year: '1810',
        institution: 'Rijksmuseum (Amsterdam) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Journal_des_Dames_et_des_Modes,_Costume_Parisien,_10_ao%C3%BBt_1810,_(1079)_Gilet_crois%C3%A9_(..),_RP-P-2009-2411.jpg',
        imageUrl: '/images/historical/frac_costume_parisien_1810.jpg',
        caption: 'Gravure de mode parisienne du Premier Empire : homme en frac à haut col, gilet croisé à revers et pantalon rayé de nankin.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BNF_GALLICA', 'SRC_RACINET', 'SRC_LELOIR']
  },
  {
    id: 'GAR_HAUT_DE_FORME',
    name: 'Chapeau haut-de-forme',
    category: 'coiffures',
    periodIds: ['PER_REVOLUTION_DIRECTOIRE', 'PER_XIX_EMPIRE', 'PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE'],
    century: 19,
    audience: ['homme'],
    eraDates: 'vers 1790 – 1914 (puis tenue de cérémonie)',
    definition: 'Chapeau masculin à haute calotte cylindrique et à bord étroit légèrement relevé sur les côtés ; appelé aussi « tuyau de poêle » ou, en soie, « huit-reflets ».',
    anatomicalRole: 'Allonge considérablement la silhouette et donne à l’homme une stature verticale et rigide.',
    constructionDetails: 'Carcasse de feutre ou de toile gommée, couverte de feutre de castor puis, à partir des années 1840, de peluche de soie lustrée ; bord étroit relevé et cintré ; ruban de gros-grain à la base de la calotte ; coiffe intérieure de soie et cuir de tour de tête. Le chapeau claque, repliable par un ressort, est breveté par Antoine Gibus dans les années 1830–1840.',
    materials: ['Feutre de castor', 'Peluche de soie', 'Gros-grain', 'Cuir (tour de tête)', 'Gomme laque'],
    socialContext: 'Emblème de la bourgeoisie du XIXe siècle et de la respectabilité masculine, porté le jour avec la redingote ou la jaquette et le soir avec l’habit noir. Il est aussi le chapeau du dandy, du banquier et du politicien dans la caricature.',
    evolution: 'Il dérive du chapeau rond à haute calotte porté en Angleterre et en France à la fin du XVIIIe siècle (les Incroyables du Directoire en exagèrent la forme). La peluche de soie remplace le castor vers 1840. Après 1918, il est réservé aux cérémonies et à l’équitation.',
    silhouetteEffect: 'Verticalité extrême de la silhouette masculine, prolongée de la tête aux pieds par la ligne sombre de la redingote et du pantalon.',
    images: [
      {
        id: 'IMG_GAR_HAUT_DE_FORME',
        title: 'Chapeau haut-de-forme en feutre (vers 1835)',
        author: 'Anonyme (États-Unis)',
        year: 'vers 1835',
        institution: 'The Metropolitan Museum of Art (Costume Institute, 21.387) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Top_hat_MET_21.387_CP1.jpg',
        imageUrl: '/images/historical/haut_de_forme_met_1835.jpg',
        caption: 'Haut-de-forme américain des années 1830 en feutre à poil long : calotte haute légèrement évasée et bord étroit, forme portée alors des deux côtés de l’Atlantique.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_LELOIR', 'SRC_BRUNA_DEMEY']
  },
  {
    id: 'GAR_ROBE_EMPIRE',
    name: 'Robe Empire',
    category: 'robes',
    periodIds: ['PER_REVOLUTION_DIRECTOIRE', 'PER_XIX_EMPIRE'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1795 – 1820',
    definition: 'Robe tubulaire en tissu léger caractérisée par une taille coupée très haut, immédiatement sous la poitrine, et une jupe droite fluide.',
    anatomicalRole: 'Allonge les jambes à l\'extrême et libère l\'estomac et la taille naturelle de toute contrainte métallique.',
    constructionDetails: 'Corsage très court de quelques centimètres, à encolure basse carrée ou ronde, avec petites manches ballons bouffantes, jupe cousue à fronces sous le décolleté.',
    materials: ['Mousseline de coton blanc des Indes', 'Percale', 'Linon', 'Satin de soie', 'Velours impérial'],
    socialContext: 'Inspirée de la statuaire grecque et romaine antique, elle symbolise la rupture avec l\'Ancien Régime et l\'avènement de la modernité républicaine puis napoléonienne.',
    evolution: 'Née de la robe-chemise sous le Directoire, enrichie de broderies dorées sous Napoléon Ier, elle s\'alourdit et s\'abaisse progressivement après 1815.',
    silhouetteEffect: 'Ligne pure en colonne antique, drapé fluide et mouvements du corps perceptibles sous le tissu.',
    images: [
      {
        id: 'IMG_GAR_ROBE_EMP',
        title: 'Portrait de Félicité-Louise de Durfort en robe Empire (1808)',
        author: 'Merry-Joseph Blondel',
        year: '1808',
        institution: 'Collections publiques / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Merry-Joseph_Blondel_-_Felicite-Louise-Julie-Constance_de_Durfort.jpg',
        imageUrl: '/images/historical/robe_empire_met.jpg',
        caption: 'Portrait peint par Merry-Joseph Blondel en 1808 illustrant la robe taille haute à petites manches ballon du Premier Empire.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_RACINET']
  },
  {
    id: 'GAR_MANCHE_GIGOT',
    name: 'Manche gigot',
    category: 'corsages',
    periodIds: ['PER_XIX_ROMANTISME', 'PER_XIX_FIN_SIECLE'],
    century: 19,
    audience: ['femme'],
    eraDates: '1825–1836 puis 1892–1897',
    definition: 'Manche démesurément bouffante aux épaules et au bras supérieur, se rétrécissant brutalement à partir du coude pour s\'ajuster étroitement jusqu\'au poignet.',
    anatomicalRole: 'Élargit horizontalement la carrure des épaules pour accentuer optiquement l\'extrême finesse de la taille de guêpe.',
    constructionDetails: 'Taillée en fuseau avec un empiècement immense de tissu froncé à la tête d\'emmanchure, maintenue gonflée par des coussins d\'épaule amovibles en crin ou des arceaux de baleine.',
    materials: ['Soie taffetas', 'Mérinos de Reims', 'Mousseline empesée', 'Crin de cheval de rembourrage'],
    socialContext: 'Emblème de la mode romantique sous Charles X puis de la parisienne conquérante de la fin du siècle célébrée par la caricature et les affiches de Chéret.',
    evolution: 'Culmine vers 1832-1835 avant de s\'effondrer, puis réapparaît de manière spectaculaire dans les années 1890 pour équilibrer la silhouette sans tournure.',
    silhouetteEffect: 'Carrure impressionnante créant une silhouette en sablier parfait.',
    images: [
      {
        id: 'IMG_GAR_GIGOT',
        title: 'Portrait familial montrant les manches gigot de 1835',
        author: 'Ferdinand Georg Waldmüller',
        year: '1835',
        institution: 'Österreichische Galerie Belvedere (Vienne)',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ferdinand_Georg_Waldm%C3%BCller_-_Der_Notar_Dr._Josef_August_Eltz_mit_seiner_Gattin_Caroline,_geb._Schaumburg,_und_den_acht_Kindern_in_Ischl_-_2567_-_%C3%96sterreichische_Galerie_Belvedere.jpg',
        imageUrl: '/images/historical/manche_gigot_detail.jpg',
        caption: 'Peinture de Ferdinand Georg Waldmüller (1835) documentant le volume sphérique des manches gigot romantiques.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_RACINET', 'SRC_GALLIERA', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_CAPOTE_ROMANTIQUE',
    name: 'Capote romantique',
    category: 'coiffures',
    periodIds: ['PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1820 – 1860',
    definition: 'Chapeau féminin à passe (bord avant) très profonde qui encadre le visage, noué sous le menton par de larges rubans ; la capote se distingue de la capeline, chapeau à bord large et souple porté surtout à la campagne et au bord de la mer.',
    anatomicalRole: 'Entoure et protège le visage comme un écrin, limite la vue de côté et met en valeur l’ovale du visage et la coiffure à bandeaux.',
    constructionDetails: 'Carcasse de sparterie, de carton ou de fil de laiton couverte de soie, de paille tressée ou de crêpe ; passe allongée vers l’avant ; fond (calotte) rejeté en arrière au-dessus du chignon ; bavolet, volant de tissu qui couvre la nuque ; rubans larges et fleurs artificielles.',
    materials: ['Paille d’Italie tressée', 'Soie et satin', 'Sparterie', 'Fil de laiton', 'Rubans de soie', 'Fleurs artificielles'],
    socialContext: 'Chapeau de la femme respectable et pudique de la monarchie de Juillet et du Second Empire, porté dehors en toutes saisons. Les modistes parisiennes, installées notamment rue de la Paix et rue Richelieu, en font une spécialité recherchée dans toute l’Europe.',
    evolution: 'La capote naît sous l’Empire et prend sa forme la plus profonde vers 1830–1845. Sous la crinoline, elle se réduit et recule sur l’arrière de la tête, avant d’être remplacée vers 1865–1870 par de petits chapeaux posés en avant sur des chignons élevés.',
    silhouetteEffect: 'Visage enfermé dans une ellipse de tissu, tête petite et inclinée, en accord avec les épaules tombantes et la manche à gigot romantiques.',
    images: [
      {
        id: 'IMG_GAR_CAPOTE_ROMANTIQUE',
        title: 'Capote en soie (1830–1835)',
        author: 'Anonyme (États-Unis ou Europe)',
        year: '1830 – 1835',
        institution: 'The Metropolitan Museum of Art (Costume Institute) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bonnet_MET_DT1696.jpg',
        imageUrl: '/images/historical/capote_romantique_met_1830.jpg',
        caption: 'Capote des années 1830, d’origine américaine ou européenne selon le Met : passe profonde tendue de soie à nervures et calotte cylindrique rejetée en arrière.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_BOTTINES',
    name: 'Bottines',
    category: 'chaussures',
    periodIds: ['PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1830 – 1914',
    definition: 'Chaussures montantes qui couvrent la cheville et le bas du mollet, fermées par un laçage, une rangée de boutons ou des soufflets élastiques ; la chaussure de ville féminine par excellence du XIXe siècle.',
    anatomicalRole: 'Maintient et cache la cheville, que la pudeur bourgeoise interdit de montrer lorsque la jupe se soulève.',
    constructionDetails: 'Tige haute en étoffe (faille, satin, drap de laine) ou en cuir fin, doublée de toile ; fermeture latérale à lacets, puis à boutons (crochet à boutonner) ou à côtés élastiques à partir des années 1840 ; bout carré puis pointu ; talon plat jusque vers 1850, puis talon Louis de plus en plus haut.',
    materials: ['Faille et satin de soie', 'Chevreau glacé', 'Drap de laine', 'Boutons de jais ou de nacre', 'Élastique (soufflets)'],
    socialContext: 'Portée de jour pour la promenade et les visites, assortie à la toilette chez les élégantes. La fabrication se mécanise à partir des années 1850 avec la machine à coudre, et la bottine de confection gagne les classes moyennes.',
    evolution: 'Elle succède sous la Restauration aux escarpins plats de l’Empire, trop fragiles pour la rue. Le talon réapparaît vers 1850–1860 et les boutons dominent sous la IIIe République. Après 1914, le raccourcissement des jupes et le bas de soie la font céder la place aux souliers bas.',
    silhouetteEffect: 'Pied étroit et cheville fine, prolongés par une petite pointe visible sous l’ourlet de la jupe.',
    images: [
      {
        id: 'IMG_GAR_BOTTINES',
        title: 'Bottine en faille de soie bleue à boutons (vers 1869)',
        author: 'Anonyme, cordonnier-bottier',
        year: 'vers 1869',
        institution: 'Palais Galliera, musée de la Mode de la Ville de Paris (1969.91.12) / Paris Musées / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bottine,_1969.91.12.jpg',
        imageUrl: '/images/historical/bottine_galliera_1869.jpg',
        caption: 'Bottine parisienne de la fin du Second Empire : tige montante en faille bleue fermée par une rangée de boutons, bout fin et talon Louis.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_LELOIR', 'SRC_BRUNA_DEMEY']
  },
  {
    id: 'GAR_CRINOLINE',
    name: 'Crinoline cage',
    category: 'structures',
    periodIds: ['PER_XIX_CRINOLINE'],
    century: 19,
    audience: ['femme'],
    eraDates: '1856 – 1868',
    definition: 'Jupon-cage composé de lames d\'acier flexibles suspendues par des rubans de tresse, conférant à la jupe du Second Empire son volume en dôme géant.',
    anatomicalRole: 'Soutient des jupes de 2 à 3 mètres de circonférence sans peser sur les hanches, laissant les jambes libres de bouger à l\'intérieur de la cloche.',
    constructionDetails: 'Brevetée dès avril 1856 par R. C. Milliet à Besançon puis perfectionnée par Auguste Person (dit Tavernier) et industrialisée par W. S. Thomson, tandis que Charles Frederick Worth en consacre l\'usage dans la haute couture. Entre 10 et 30 cercles d\'acier laminé à ressorts, reliés verticalement par des bandes de coutil.',
    materials: ['Acier trempé laminé', 'Rubans de coton fort', 'Rivets métalliques', 'Toile de coutil'],
    socialContext: 'Triomphe de la métallurgie industrielle appliquée à la mode. Objet d\'un engouement mondial et de milliers de caricatures raillant les difficultés d\'accès aux calèches.',
    evolution: 'Remplace les lourds jupons de crin (crinoline primitive) en 1856. Devient circulaire géante vers 1860, puis s\'aplatit devant pour rejeter le volume en arrière vers 1867, enfantant la tournure.',
    silhouetteEffect: 'Dôme géant sphérique ou cloche pyramidale monumentale équilibrant le petit corsage pigeonnant.',
    images: [
      {
        id: 'IMG_GAR_CRINOLINE',
        title: 'Crinoline cage en acier flexible (années 1860)',
        author: 'Atelier non identifié (cliché The MET)',
        year: 'années 1860',
        institution: 'The Metropolitan Museum of Art (Costume Institute)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cage_crinoline_MET_1976.208.9_S.jpg',
        imageUrl: '/images/historical/crinoline_cage_archive.jpg',
        caption: 'Crinoline cage d\'acier flexible conservée au Metropolitan Museum of Art (années 1860), chef-d\'œuvre d\'ingénierie textile du Second Empire.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_BRUNA_DESSOUS', 'SRC_MET_COSTUME']
  },
  {
    id: 'GAR_ROBE_BAL_CRINOLINE',
    name: 'Robe de bal à crinoline',
    category: 'robes',
    periodIds: ['PER_XIX_CRINOLINE'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1855 – 1868',
    definition: 'Toilette féminine du soir du Second Empire, à corsage décolleté sur les épaules et jupe immense portée sur la crinoline cage (voir Crinoline, qui désigne la structure et non la robe).',
    anatomicalRole: 'Dégage largement les épaules et la gorge, affine la taille par un corsage pointu et donne à la jupe un volume en dôme qui peut dépasser plusieurs mètres de circonférence.',
    constructionDetails: 'Corsage baleiné à pointe devant, encolure bateau garnie d’une berthe de dentelle ou de tulle, manches très courtes ; jupe montée à fronces ou à plis sur la taille, recouverte de volants étagés de tulle, de tarlatane ou de gaze, parsemés de nœuds et de fleurs artificielles ; souvent livrée avec un second corsage montant pour le jour.',
    materials: ['Tulle de soie', 'Tarlatane', 'Taffetas et moire', 'Dentelle de Chantilly ou d’Alençon', 'Fleurs artificielles'],
    socialContext: 'Emblème des bals des Tuileries et de la « fête impériale » autour de l’impératrice Eugénie. Les couturiers parisiens comme Charles Frederick Worth et Émile Pingat en font des pièces de prestige ; les teintes claires sont choisies pour briller à la lumière du gaz et des bougies.',
    evolution: 'Elle naît de la superposition de jupons des années 1840 et atteint son ampleur maximale avec la crinoline cage brevetée en 1856–1857. À partir de 1865–1868, le volume se déplace vers l’arrière et annonce la tournure.',
    silhouetteEffect: 'Silhouette en sablier extrême : épaules nues, taille fine, jupe en coupole sphérique au sol.',
    images: [
      {
        id: 'IMG_GAR_ROBE_BAL_CRINOLINE',
        title: 'Robe de bal par Émile Pingat (vers 1860)',
        author: 'Émile Pingat',
        year: 'vers 1860',
        institution: 'The Metropolitan Museum of Art (Costume Institute, C.I.69.33.1a, b) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ball_gown_MET_260130.jpg',
        imageUrl: '/images/historical/robe_bal_crinoline_pingat_met.jpg',
        caption: 'Robe de bal parisienne du couturier Émile Pingat : corsage décolleté à berthe, jupe en dôme couverte de volants de tulle sur crinoline.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_BRUNA_DESSOUS']
  },
  {
    id: 'GAR_TOURNURE',
    name: 'Tournure (ou faux-cul)',
    category: 'structures',
    periodIds: ['PER_XIX_TOURNURE'],
    century: 19,
    audience: ['femme'],
    eraDates: '1869 – 1889',
    definition: 'Sous-structure portée à la ceinture projetant l\'arrière de la jupe vers l\'extérieur tout en laissant le devant et les flancs strictement plats.',
    anatomicalRole: 'Accentue la cambrure lombaire et sert de promontoire aux drapés en cascade de la robe à traîne.',
    constructionDetails: 'Demi-cerceaux d\'acier cintrés en demi-lune assemblés sur un panneau arrière de coutil ou coussin de crin matelassé, muni de cordons intérieurs permettant de régler la cambrure.',
    materials: ['Demi-arceaux d\'acier à ressorts', 'Crin de cheval tressé', 'Coutil', 'Rubans de réglage'],
    socialContext: 'Caractéristique de la femme bourgeoise sous la IIIe République. Sa démarche chaloupée et sa cambrure artificielle fascinaient les peintres impressionnistes.',
    evolution: 'Première tournure souple (1869-1876), éclipsée par le corset cuirasse étroit (1877-1882), puis seconde tournure rigide en angle droit (1883-1888) avant son abandon soudain en 1889.',
    silhouetteEffect: 'Profil sinueux en S : buste penché vers l\'avant, reins cambrés et projection arrière spectaculaire.',
    images: [
      {
        id: 'IMG_GAR_TOURNURE',
        title: 'Structure de tournure et robe à faux-cul (vers 1885)',
        author: 'Auteur anonyme',
        year: 'vers 1885',
        institution: 'Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bustle_c._1885.jpg',
        imageUrl: '/images/historical/tournure_wiki.jpg',
        caption: 'La tournure à demi-arceaux d\'acier projetant le volume du drapé en arrière (vers 1885).',
        type: 'patrimoine'
      },
      {
        id: 'IMG_GAR_TOURNURE_SCHEMA',
        title: 'Schéma mécanique de la tournure et de la cambrure en S',
        author: 'Modor (modèle pédagogique d\'après sources patrimoniales)',
        year: '2026',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/tournure_schema.svg',
        caption: 'Vue de profil montrant la projection dorsale en demi-arceaux d\'acier et la ligne frontale droite des années 1880.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_BRUNA_DESSOUS', 'SRC_RACINET']
  },
  {
    id: 'GAR_ROBE_PRINCESSE',
    name: 'Robe princesse',
    category: 'robes',
    periodIds: ['PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1870 – 1910 (apogée vers 1878 – 1882)',
    definition: 'Robe féminine coupée d’une seule pièce des épaules à l’ourlet, sans couture à la taille, grâce à de longues découpes verticales ; on parle aussi de « ligne princesse » ou de coupe princesse.',
    anatomicalRole: 'Moule le buste, la taille et les hanches d’un seul jet et allonge le corps, en suivant étroitement le corset cuirasse.',
    constructionDetails: 'Panneaux verticaux cousus des épaules ou des emmanchures jusqu’à l’ourlet (coutures dites princesse), qui assurent l’ajustement sans pinces ni couture de taille ; fermeture devant ou dos à boutons ; jupe étroite prolongée d’une traîne, garnie de plissés, de ruchés et de volants dans le bas.',
    materials: ['Faille et satin de soie', 'Soie brochée', 'Cachemire de laine', 'Dentelle (garnitures)'],
    socialContext: 'Toilette de jour, de réception ou de dîner de la bourgeoisie aisée. Sa coupe exige un corset long et un tailleur ou une couturière expérimentés : elle est un signe d’élégance moderne autour de 1880.',
    evolution: 'Création parisienne souvent attribuée à Charles Frederick Worth ; son nom est traditionnellement associé à Alexandra, princesse de Galles, sans que ce lien soit établi avec certitude. Elle domine la mode autour de 1878–1882, au moment du corset cuirasse, puis survit comme principe de coupe dans les robes de la Belle Époque et dans la couture du XXe siècle.',
    silhouetteEffect: 'Silhouette longue et fuselée, sans rupture à la taille, ventre plat, volume rejeté vers le bas et l’arrière de la jupe.',
    images: [
      {
        id: 'IMG_GAR_ROBE_PRINCESSE',
        title: 'Robe de réception de coupe princesse (1878–1880)',
        author: 'Mabalu (photographie) ; anonyme (robe)',
        year: '1878 – 1880 (robe) ; 2014 (photographie)',
        institution: 'Victoria and Albert Museum (Londres) / Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Princess_line_dress,_1878.jpg',
        imageUrl: '/images/historical/robe_princesse_vam_1878.jpg',
        caption: 'Robe de coupe princesse exposée au Victoria and Albert Museum : panneaux continus des épaules aux hanches, devant plissé et ruché, garnitures de dentelle.',
        credit: 'Photographie : Mabalu, CC BY-SA 4.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_MET_COSTUME', 'SRC_BRUNA_DEMEY']
  },
  {
    id: 'GAR_CORSET',
    name: 'Corset',
    category: 'corsets',
    periodIds: ['PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910', 'PER_XX_1940_1950', 'PER_XX_1950_1960', 'PER_XX_1980_1990'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1820 – 1910 (puis réinterprétations)',
    definition: 'Sous-vêtement féminin armé de baleines et fermé par un laçage dorsal, destiné à affiner la taille, soutenir la gorge et sculpter les contours du tronc.',
    anatomicalRole: 'Modèle artificiellement la taille anatomique, affine le tour de taille jusqu\'à 45 cm et soutient la poitrine selon les canons de chaque décennie.',
    constructionDetails: 'Panneaux de coutil assemblés en biais pour épouser les formes, baleines d\'acier ou fanons insérés dans chaque couture, busc avant muni de crochets métalliques (invention de 1829) et œillets renforcés au dos.',
    materials: ['Coutil anglais', 'Baleines d\'acier trempé', 'Busc métallique à pitons', 'Soie satinée', 'Lacet de tresse'],
    socialContext: 'Objet d\'intenses débats médicaux et moraux au XIXe siècle, accusé de comprimer le foie et la rate tout en étant exigé par la bienséance bourgeoise la plus rigide. Sa fabrication s\'industrialise : le corset tissé sans couture breveté par Jean Werly à Bar-le-Duc en 1839 et la confection en série le mettent à la portée des classes moyennes et populaires.',
    evolution: 'Corset court Empire, corset romantique en sablier, corset Second Empire, corset cuirasse, puis corset droitier de la Belle Époque supprimé par Paul Poiret en 1906, avant d\'être réinterprété en guêpière et bustier au XXe siècle. Le terme « corset » succède au XIXe siècle au « corps » de l\'Ancien Régime (voir Corps à baleines). Le corset long dit cuirasse (vers 1875–1885) accompagne la robe princesse, et le corset droit devant de 1900, souvent attribué à la corsetière Inès Gaches-Sarraute, impose la silhouette en S.',
    silhouetteEffect: 'Affine impitoyablement la taille naturelle et redresse le buste.',
    images: [
      {
        id: 'IMG_GAR_CORSET',
        title: 'Corset taille de guêpe en satin noir brodé de la Maison Léoty (1891)',
        author: 'Maison Léoty',
        year: '1891',
        institution: 'The Metropolitan Museum of Art (Costume Institute)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Corset_MET_DT200606.jpg',
        imageUrl: '/images/historical/corset_1890_galliera.jpg',
        caption: 'Corset de 1891 en satin noir brodé (Maison Léoty), busc métallique avant et laçage au dos.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_STEELE', 'SRC_BRUNA_DESSOUS', 'SRC_GALLIERA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_JUPON',
    name: 'Jupon',
    category: 'jupons',
    periodIds: ['PER_BAROQUE_LOUIS_XIV', 'PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE', 'PER_XX_1940_1950', 'PER_XX_1950_1960'],
    century: 19,
    audience: ['femme'],
    eraDates: 'Tous siècles (apogée XIXe et années 1950)',
    definition: 'Jupe de dessous en tissu souple ou empesé portée sous la robe pour lui donner du gonflant, la préserver et réchauffer le corps.',
    anatomicalRole: 'Amortit les angles des armatures métalliques ou procure seul une ampleur vaporeuse.',
    constructionDetails: 'Composé de plusieurs volants froncés ou plissés superposés, garnis d\'entre-deux de broderie anglaise ou de dentelle, taille coulissée à cordon.',
    materials: ['Batiste de lin', 'Taffetas de soie froufroutant', 'Nylon', 'Organdi de coton'],
    socialContext: 'Objet érotique et poétique de la littérature du XIXe siècle (le « frou-frou » du jupon de soie célébré par Maupassant). Dans les milieux populaires, le jupon de laine ou de futaine, souvent visible sous une jupe relevée pour le travail, sert d\'abord à tenir chaud.',
    evolution: 'Superposé par dizaines sous Louis XIV et dans les années 1840, il est alors raidi par une étoffe de crin et de lin, la « crinoline », qui donne son nom à la cage d\'acier de 1856. Réduit à un rôle protecteur sous la crinoline cage, où il masque les cerceaux sous la robe de bal (voir Robe de bal à crinoline), il renaît en nylon sous le New Look des années 1950.',
    silhouetteEffect: 'Donne une silhouette vaporeuse et une démarche musicale rythmée par le froissement de la soie.',
    images: [
      {
        id: 'IMG_GAR_JUPON',
        title: 'Jupon à volants brodés en coton (1855–1865)',
        author: 'Atelier du XIXe siècle (cliché The MET)',
        year: '1855–1865',
        institution: 'The Metropolitan Museum of Art (Costume Institute)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Petticoat_MET_50.10.17_CP4.jpg',
        imageUrl: '/images/historical/jupon_dentelle.jpg',
        caption: 'Jupon en coton et broderie anglaise (1855–1865) conservé au Metropolitan Museum of Art.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_LELOIR']
  },
  {
    id: 'GAR_COSTUME_TROIS_PIECES',
    name: 'Costume trois-pièces',
    category: 'vestes',
    periodIds: ['PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['homme'],
    eraDates: 'vers 1860 – 1910 (puis costume masculin standard du XXe siècle)',
    definition: 'Costume masculin composé d’un veston, d’un gilet et d’un pantalon taillés dans la même étoffe, appelé en français « complet » ou « complet-veston ».',
    anatomicalRole: 'Habille le corps de façon continue et uniforme des épaules aux chevilles, sans basques, en effaçant la taille au profit d’une ligne droite.',
    constructionDetails: 'Veston court sans couture de taille, s’arrêtant aux hanches, à revers crantés et trois ou quatre boutons ; gilet droit à boutons, dos en doublure ; pantalon droit à pont puis à braguette boutonnée ; poches plaquées ou passepoilées.',
    materials: ['Cheviotte et tweed de laine', 'Drap peigné', 'Flanelle', 'Doublure de serge ou de satin', 'Boutons de corne'],
    socialContext: 'D’abord tenue de campagne, de voyage ou de matinée, jugée trop familière pour les visites, il gagne la ville chez les jeunes hommes et les employés à la fin du XIXe siècle. Les maisons de confection et les grands magasins en font le vêtement de la bourgeoisie et des classes moyennes.',
    evolution: 'Le veston dérive de la veste ample anglaise (lounge ou sack coat) des années 1850–1860 : c’est une influence anglaise adaptée par les tailleurs parisiens. L’assortiment des trois pièces se généralise dans les années 1870–1880 ; après 1918, le complet supplante la jaquette et la redingote et devient le costume masculin de référence.',
    silhouetteEffect: 'Silhouette masculine rectangulaire et sobre, épaules naturelles, taille peu marquée, verticalité continue de la veste au pantalon.',
    images: [
      {
        id: 'IMG_GAR_COSTUME_TROIS_PIECES',
        title: 'Complet en cheviotte grise : veston, gilet et pantalon (1912–1915)',
        author: 'Jens Mohr (photographie) ; tailleur anonyme',
        year: '1912 – 1915',
        institution: 'Hallwylska museet (Stockholm) / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:KOSTYM_(kavaj-)_Best%C3%A5ende_av_kavaj,_v%C3%A4st_och_byxor_-_Hallwylska_museet_-_89323.tif',
        imageUrl: '/images/historical/costume_trois_pieces_hallwyl_1912.jpg',
        caption: 'Costume trois-pièces en cheviotte gris chiné ayant appartenu à Walther von Hallwyl : veston à revers crantés, gilet assorti et pantalon droit, coupe européenne du début du XXe siècle.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DEMEY', 'SRC_LELOIR', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_JAQUETTE',
    name: 'Jaquette',
    category: 'vestes',
    periodIds: ['PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['homme'],
    eraDates: 'vers 1870 – 1914 (puis tenue de cérémonie)',
    definition: 'Habit masculin de jour, boutonné à la taille, dont les devants s’arrondissent en s’écartant vers deux basques arrière ; c’est l’équivalent de l’anglais « morning coat ».',
    anatomicalRole: 'Marque la taille par un seul point de boutonnage, puis dégage les cuisses par une courbe continue des devants vers les basques.',
    constructionDetails: 'Veste ajustée à couture de taille, un à trois boutons ; devants taillés en arrondi fuyant ; dos à deux basques avec boutons décoratifs à la taille ; revers crantés ou châle ; portée avec un gilet droit ou croisé et un pantalon rayé ou assorti.',
    materials: ['Drap et cheviotte de laine', 'Vigogne', 'Doublure de soie', 'Boutons de corne ou recouverts'],
    socialContext: 'Tenue habillée de la journée pour les visites, les affaires, les courses ou les mariages ; elle se porte avec le haut-de-forme. Elle remplace la redingote comme vêtement de jour élégant à la fin du XIXe siècle.',
    evolution: 'Issue de l’habit de cheval anglais aux devants coupés en biais, elle s’impose en France sous la IIIe République. Concurrencée après 1918 par le complet-veston, elle reste la tenue de cérémonie de jour (mariages, courses hippiques, réceptions officielles).',
    silhouetteEffect: 'Silhouette masculine élancée en ogive : taille marquée, devants fuyants en courbe et basques allongeant la jambe.',
    images: [
      {
        id: 'IMG_GAR_JAQUETTE',
        title: 'Jaquette, gilet et pantalon en cheviotte peignée bleu-vert sombre',
        author: 'Jens Mohr (photographie) ; tailleur anonyme',
        year: 'fin XIXe – début XXe siècle (date non précisée par le musée)',
        institution: 'Hallwylska museet (Stockholm) / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:KOSTYM_(jaquette-)_Best%C3%A5ende_av_jaquette,_v%C3%A4st_och_byxor_-_Hallwylska_museet_-_89322.tif',
        imageUrl: '/images/historical/jaquette_hallwyl.jpg',
        caption: 'Costume à jaquette ayant appartenu à Walther von Hallwyl : devants arrondis fuyant vers les basques, gilet et pantalon assortis, boutons de corne.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DEMEY', 'SRC_LELOIR', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_SMOKING_MASCULIN',
    name: 'Smoking masculin',
    category: 'vestes',
    periodIds: ['PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['homme'],
    eraDates: 'vers 1850 (veste d’intérieur) – vers 1890 (veste de dîner)',
    definition: 'Veste masculine du soir sans basques, à revers de soie, portée avec un pantalon à galon ; le mot français « smoking » est un emprunt tronqué à l’anglais « smoking jacket », la veste d’intérieur dans laquelle on fumait. À ne pas confondre avec Le Smoking féminin d’Yves Saint Laurent (1966).',
    anatomicalRole: 'Offre une alternative courte et plus libre à l’habit à queue, en couvrant le buste jusqu’aux hanches.',
    constructionDetails: 'Veste coupée comme un veston, à un bouton ; revers en châle ou en pointe parementés de satin ou de gros-grain ; pantalon assorti à galon de soie sur la couture extérieure ; porté avec chemise à plastron, nœud papillon noir et gilet ou ceinture. La veste d’intérieur qui l’a précédé, en velours ou en laine, était souvent ornée de brandebourgs et doublée ou ouatinée.',
    materials: ['Drap de laine noir ou bleu nuit', 'Satin ou gros-grain de soie (revers)', 'Velours (veste d’intérieur)', 'Galons de soie'],
    socialContext: 'D’abord vêtement privé, porté au fumoir pour protéger l’habit de l’odeur du tabac, il devient pour les dîners entre hommes ou en petit comité une tenue du soir moins solennelle que l’habit noir, réservé aux bals et aux soirées officielles.',
    evolution: 'Influence anglaise : la veste d’intérieur apparaît au milieu du XIXe siècle ; selon une tradition souvent citée, le prince de Galles aurait commandé une veste de dîner sans basques à son tailleur londonien vers 1865, mais cette datation reste discutée. Le mot « smoking » désigne en France la tenue de dîner à la fin du XIXe siècle, et elle se diffuse largement au XXe siècle.',
    silhouetteEffect: 'Silhouette masculine nocturne courte et nette, contraste du noir et du blanc, revers brillants accrochant la lumière.',
    images: [
      {
        id: 'IMG_GAR_SMOKING_MASCULIN',
        title: 'Veste d’intérieur (smoking jacket) en laine bordée de soie (1854–1857)',
        author: 'Anonyme (États-Unis)',
        year: '1854 – 1857',
        institution: 'The Metropolitan Museum of Art (Costume Institute, C.I.63.7.1) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Smoking_jacket_MET_C.I.63.7.1_F.jpg',
        imageUrl: '/images/historical/smoking_jacket_met_1855.jpg',
        caption: 'Smoking jacket américaine du milieu du XIXe siècle, ancêtre direct du smoking : veste d’intérieur en laine bleue bordée de soie, doublure matelassée rouge.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_BRUNA_DEMEY', 'SRC_LELOIR']
  },
  {
    id: 'GAR_CHAPEAU_MELON',
    name: 'Chapeau melon',
    category: 'coiffures',
    periodIds: ['PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910', 'PER_XX_1920_1930'],
    century: 19,
    audience: ['homme'],
    eraDates: 'vers 1850 – 1950',
    definition: 'Chapeau masculin de feutre rigide à calotte arrondie en demi-sphère et à bord étroit roulé ; appelé « bowler » ou « derby » dans le monde anglophone.',
    anatomicalRole: 'Protège la tête des chocs et des intempéries par une coque dure, plus bas et plus stable que le haut-de-forme.',
    constructionDetails: 'Feutre de laine ou de poil de lapin durci à la gomme laque et moulé sur une forme ronde ; bord étroit relevé sur les côtés ; ruban et nœud de gros-grain ; coiffe de soie ou de satin à l’intérieur et cuir de tour de tête.',
    materials: ['Feutre de poil', 'Gomme laque', 'Gros-grain', 'Taffetas de soie (coiffe)', 'Cuir'],
    socialContext: 'D’abord chapeau de travail, de chasse ou de campagne, il devient au tournant du siècle le chapeau de ville de l’employé, du commerçant et du bourgeois en complet-veston. Moins solennel que le haut-de-forme, il est un marqueur des classes moyennes urbaines.',
    evolution: 'Selon la tradition, il aurait été conçu à Londres vers 1849 par les chapeliers Thomas et William Bowler pour la maison Lock & Co., afin de protéger la tête des gardes-chasse. Adopté en France sous le Second Empire, il est omniprésent de 1880 aux années 1930, puis recule devant le feutre mou et la tête nue.',
    silhouetteEffect: 'Silhouette masculine trapue et ronde au sommet, en accord avec la ligne droite et sans basques du costume trois-pièces.',
    images: [
      {
        id: 'IMG_GAR_CHAPEAU_MELON',
        title: 'Chapeau melon de la maison Besson Frères (vers 1865)',
        author: 'Besson Frères, chapeliers',
        year: 'vers 1865',
        institution: 'Palais Galliera, musée de la Mode de la Ville de Paris (1987.119.15) / Paris Musées / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chapeau_melon,_1987.119.15.jpg',
        imageUrl: '/images/historical/chapeau_melon_besson_galliera_1865.jpg',
        caption: 'Chapeau melon français du Second Empire en feutre brun, ruban et nœud de gros-grain : calotte en demi-sphère et bord étroit roulé.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_LELOIR', 'SRC_BRUNA_DEMEY']
  },
  {
    id: 'GAR_CHAPEAU_BELLE_EPOQUE',
    name: 'Chapeau géant Belle Époque',
    category: 'coiffures',
    periodIds: ['PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 20,
    audience: ['femme'],
    eraDates: 'vers 1900 – 1914 (apogée vers 1908 – 1912)',
    definition: 'Très grand chapeau féminin à large bord, posé sur une coiffure gonflée et chargé de plumes d’autruche, d’aigrettes, de fleurs ou parfois d’oiseaux entiers.',
    anatomicalRole: 'Élargit considérablement la tête et équilibre la poitrine projetée vers l’avant par le corset droit et la silhouette en S.',
    constructionDetails: 'Carcasse de sparterie ou de fil de laiton couverte de velours, de feutre ou de paille ; bord de 40 à 60 cm de diamètre, parfois plus ; garniture abondante de plumes d’autruche frisées, d’aigrettes ou de fleurs ; tenu par de longues épingles à chapeau plantées à travers le chignon.',
    materials: ['Velours et taffetas de soie', 'Sparterie et fil de laiton', 'Plumes d’autruche', 'Aigrettes', 'Épingles à chapeau'],
    socialContext: 'Pièce maîtresse des grandes modistes parisiennes (Caroline Reboux, Marcelle Demay, Lewis), il s’affiche aux courses de Longchamp et dans les salons. Son commerce de plumes alimente la chasse massive d’oiseaux sauvages, ce qui suscite dès cette époque des campagnes de protection des oiseaux.',
    evolution: 'Le bord s’élargit à partir de 1900 et atteint son ampleur maximale vers 1908–1912, en même temps que la ligne plus droite de Paul Poiret. La Première Guerre mondiale, les cheveux courts puis le chapeau cloche des années 1920 le font disparaître.',
    silhouetteEffect: 'Silhouette en entonnoir renversé : tête immense, taille fine et jupe étroite vers le bas, ou équilibre de la silhouette en S.',
    images: [
      {
        id: 'IMG_GAR_CHAPEAU_BELLE_EPOQUE',
        title: 'Grand chapeau à plumes d’autruche de Marcelle Demay (1910–1914)',
        author: 'Marcelle Demay, modiste',
        year: '1910 – 1914',
        institution: 'Palais Galliera, musée de la Mode de la Ville de Paris (2008.29.80) / Paris Musées / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chapeau,_2008.29.80.jpg',
        imageUrl: '/images/historical/chapeau_belle_epoque_demay_galliera_1910.jpg',
        caption: 'Chapeau parisien de la modiste Marcelle Demay : large bord de velours noir entièrement couvert de plumes d’autruche frisées.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_BRUNA_DEMEY', 'SRC_STEELE']
  },
  {
    id: 'GAR_RICHELIEU_DERBY',
    name: 'Richelieu et derby',
    category: 'chaussures',
    periodIds: ['PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910', 'PER_XX_1920_1930'],
    century: 19,
    audience: ['femme', 'homme'],
    eraDates: 'vers 1870 – aujourd’hui',
    definition: 'Chaussures basses lacées sur le cou-de-pied. Dans le richelieu (oxford en anglais), les quartiers sont cousus sous l’empeigne et le laçage est fermé ; dans le derby (blücher), les quartiers sont cousus par-dessus et le laçage est ouvert.',
    anatomicalRole: 'Maintient le pied par le laçage tout en dégageant la cheville, plus souple et plus pratique que la bottine.',
    constructionDetails: 'Cuir de veau ou de box ; richelieu : œillets percés dans les quartiers qui se rejoignent sous l’empeigne ; derby : rabats libres posés sur l’empeigne ; semelle cousue (cousu trépointe Goodyear à partir de la fin du XIXe siècle) ; variantes perforées dites « brogues ».',
    materials: ['Cuir de veau', 'Box-calf', 'Cuir verni (soirée)', 'Semelle de cuir', 'Lacets de coton ciré'],
    socialContext: 'D’abord chaussure d’été ou de sport pour les hommes, le richelieu devient la chaussure de ville du complet-veston. Les femmes l’adoptent pour le sport et la marche à la Belle Époque, puis dans les années 1920.',
    evolution: 'Les deux formes s’affirment dans la seconde moitié du XIXe siècle et remplacent peu à peu la bottine dans le vestiaire masculin entre 1900 et 1920. L’origine du nom « richelieu » en français reste discutée. Elles restent les chaussures masculines de référence au XXe siècle.',
    silhouetteEffect: 'Pied net et allongé, cheville dégagée sous le pantalon droit ; sobriété en accord avec le costume trois-pièces.',
    images: [
      {
        id: 'IMG_GAR_RICHELIEU_DERBY',
        title: 'Paire d’oxfords (richelieus) en cuir (vers 1890)',
        author: 'A. Alexander (chausseur, New York)',
        year: 'vers 1890',
        institution: 'The Metropolitan Museum of Art (Costume Institute, 71.34.14a-b) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Oxfords_MET_71.34.14a-b_CP2.jpg',
        imageUrl: '/images/historical/richelieu_oxfords_met_1890.jpg',
        caption: 'Oxfords américains des années 1890, usés par le port : chaussure basse lacée à quartiers cousus sous l’empeigne, la forme appelée richelieu en France.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_BRUNA_DEMEY', 'SRC_LELOIR']
  },
  {
    id: 'GAR_ROBE_BELLE_EPOQUE',
    name: 'Robe Belle Époque',
    category: 'robes',
    periodIds: ['PER_XX_1900_1910'],
    century: 20,
    audience: ['femme'],
    eraDates: '1900 – 1908',
    definition: 'Robe de jour ou du soir incarnant la silhouette sinueuse en S, rehaussée de cols guimpe baleinés et de mousselines brodées.',
    anatomicalRole: 'Épouse la cambrure serpentine imposée par le corset droitier sans découpe de taille heurtée.',
    constructionDetails: 'Bustier baleiné intégré doublé de soie, col montant en dentelle maintenu par de fines baleines de celluloïd, jupe évasée au sol en forme de corolle de lys avec traîne légère.',
    materials: ['Dentelle d\'Irlande', 'Mousseline de soie plissée', 'Satin duchesse', 'Tulle perlé'],
    socialContext: 'Parure d\'apparat de la haute société internationale séjournant à Paris, Cannes ou Deauville pendant la Belle Époque.',
    evolution: 'Disparaît avec la révolution orientale de Paul Poiret qui abolit le corset et taille haute dès 1906-1908.',
    silhouetteEffect: 'Ligne serpentine en S, décolleté pigeonnier haut et jupe corolle fleurie.',
    images: [
      {
        id: 'IMG_GAR_BELLE_EP',
        title: 'Robe de bal Belle Époque par Jacques Doucet (vers 1902)',
        author: 'Jacques Doucet',
        year: 'vers 1902',
        institution: 'The Metropolitan Museum of Art (Costume Institute)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Ball_gown_MET_67.110.182a-b_threequarter_front_CP4.jpg',
        imageUrl: '/images/historical/robe_belle_epoque_detail.jpg',
        caption: 'Robe de bal de la Maison Jacques Doucet (vers 1902) ornée de dentelles et applications Belle Époque.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_ROBE_GARCONNE',
    name: 'Robe garçonne',
    category: 'robes',
    periodIds: ['PER_XX_1920_1930'],
    century: 20,
    audience: ['femme'],
    eraDates: '1922 – 1929',
    definition: 'Robe droite tubulaire sans corset, caractérisée par une taille basse posée sur les hanches et une longueur écourtée au genou.',
    anatomicalRole: 'Efface les courbes féminines traditionnelles (poitrine et hanches) au profit d\'une allure androgyne élancée.',
    constructionDetails: 'Deux pans droits de tissu assemblés sans pinces de poitrine, bretelles simples ou manches courtes, taille soulignée d\'une ceinture souple retombant lâchement.',
    materials: ['Jersey de laine souple', 'Crêpe de Chine', 'Satin marocain', 'Mousseline'],
    socialContext: 'Manifeste de la femme émancipée de l\'après-guerre (la garçonne), libre de ses mouvements, dansant le tango et conduisant des automobiles.',
    evolution: 'Instituée par Gabrielle Chanel et Jean Patou, elle règne sans rivale pendant toutes les Années Folles avant le retour du glamour galbé des années 1930.',
    silhouetteEffect: 'Ligne verticale tubulaire, allure juvénile et jambes libérées.',
    images: [
      {
        id: 'IMG_GAR_GARCONNE',
        title: 'Louise Brooks en robe droite des Années Folles (vers 1925)',
        author: 'George Grantham Bain (Studio Bain)',
        year: 'vers 1925',
        institution: 'Library of Congress / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Louise_Brooks_ggbain_32453u_crop.jpg',
        imageUrl: '/images/historical/robe_garconne_1925.jpg',
        caption: 'Portrait de Louise Brooks (vers 1925) incarnant la silhouette garçonne à coupe droite et carré court.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_CHAPEAU_CLOCHE',
    name: 'Chapeau cloche',
    category: 'coiffures',
    periodIds: ['PER_XX_1920_1930'],
    century: 20,
    audience: ['femme'],
    eraDates: 'vers 1920 – 1932',
    definition: 'Chapeau féminin de feutre ou de paille à calotte profonde et arrondie qui emboîte la tête jusqu’aux sourcils, avec un bord très étroit ou rabattu ; son nom vient de sa forme de cloche.',
    anatomicalRole: 'Enveloppe étroitement le crâne et la nuque, couvre le front et oblige à baisser légèrement le menton pour voir.',
    constructionDetails: 'Feutre souple moulé sur une forme ou paille cousue en spirale ; calotte haute et ronde, bord étroit plongeant ou relevé d’un côté ; décor plat de ruban, d’applications de feutre découpé, de broderie ou d’une broche ; conçu pour être porté sur des cheveux coupés court.',
    materials: ['Feutre de laine ou de poil', 'Paille', 'Ruban de gros-grain', 'Applications de feutre', 'Broches'],
    socialContext: 'Inséparable de la coupe à la garçonne et de la femme moderne des années folles, qui travaille, conduit et fait du sport. Les maisons parisiennes comme Caroline Reboux, Jeanne Lanvin ou Paul Poiret en font un accessoire de couture.',
    evolution: 'Annoncé dès la fin des années 1900 par des modistes comme Caroline Reboux, il s’impose après 1920 avec les cheveux courts et atteint sa forme la plus enveloppante vers 1925–1928. Au début des années 1930, il cède la place à de petits chapeaux inclinés posés sur des cheveux plus longs.',
    silhouetteEffect: 'Tête petite et ronde, presque casquée, prolongeant la ligne tubulaire et sans taille de la robe garçonne.',
    images: [
      {
        id: 'IMG_GAR_CHAPEAU_CLOCHE',
        title: 'Chapeau cloche de Paul Poiret (vers 1923)',
        author: 'Paul Poiret',
        year: 'vers 1923',
        institution: 'The Metropolitan Museum of Art (Costume Institute, 67.110.26) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cloche_MET_67.110.26_CP3.jpg',
        imageUrl: '/images/historical/chapeau_cloche_poiret_met_1923.jpg',
        caption: 'Cloche parisienne de Paul Poiret en feutre brun, calotte profonde et bord étroit, décorée d’une frise en zigzag de feutre clair appliqué.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_BRUNA_DEMEY']
  },
  {
    id: 'GAR_ROBE_CHARLESTON',
    name: 'Robe charleston',
    category: 'robes',
    periodIds: ['PER_XX_1920_1930'],
    century: 20,
    audience: ['femme'],
    eraDates: '1924 – 1929',
    definition: 'Robe festive courte sans manches, constellée de franges de soie ou de rangs de perles de verre s\'animant au rythme saccadé du jazz.',
    anatomicalRole: 'Accompagne et démultiplie visuellement les mouvements rapides des jambes et du bassin lors de la danse.',
    constructionDetails: 'Fond de mousseline ou de crêpe droit sur lequel sont brodées au point de Beauvais des milliers de perles de verre ou cousus des volants étagés de franges libres.',
    materials: ['Perles de verre de Murano', 'Tubes de jais', 'Franges de soie', 'Mousseline'],
    socialContext: 'Symbole des nuits parisiennes et new-yorkaises des Années Folles, associée aux musiques de Duke Ellington et aux danses de Joséphine Baker.',
    evolution: 'Apogée entre 1925 et 1928, elle reste l\'icône indétrônable de la décennie dans l\'imaginaire collectif.',
    silhouetteEffect: 'Scintillante et dynamique, fluide en mouvement.',
    images: [
      {
        id: 'IMG_GAR_CHARLESTON',
        title: 'Robe du soir en dentelle dorée et lamé à taille basse (1927–1929)',
        author: 'Museum Rotterdam',
        year: '1927–1929',
        institution: 'Museum Rotterdam',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Halflange_mouwloze_avondjapon_van_goudkant_en_lam%C3%A9_in_de_rok_uitlopend_tot_een_koperrode_kleur,_met_een_verlaagde_taille,_objectnr_20846(1).JPG',
        imageUrl: '/images/historical/robe_charleston_perles.jpg',
        caption: 'Robe de cocktail sans manches à taille abaissée et dégradé cuivré de la fin des Années Folles (1927–1929).',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_ROBE_EN_BIAIS',
    name: 'Robe en biais',
    category: 'robes',
    periodIds: ['PER_XX_1930_1940'],
    century: 20,
    audience: ['femme'],
    eraDates: '1928 – 1939',
    definition: 'Robe coupée dans le biais du tissu (à 45 degrés du droit-fil), permettant à l\'étoffe de s\'étirer naturellement et d\'épouser les courbes sans armature.',
    anatomicalRole: 'Moule le corps comme une seconde peau liquide en suivant chaque mouvement respiratoire et locomoteur.',
    constructionDetails: 'Chef-d\'œuvre de coupe géométrique inventé par Madeleine Vionnet sur une figurine articulée en bois de 80 cm, sans agrafe ni fermeture à glissière.',
    materials: ['Crêpe romain de soie', 'Satin lourd face mate et brillante', 'Jersey de soie'],
    socialContext: 'Considérée par les historiens du costume comme la plus haute prouesse technique de l\'histoire de la haute couture française.',
    evolution: 'Triomphe dans les années 1930 pour les tenues de soirée hollywoodiennes et parisiennes, elle inspire John Galliano et Alexander McQueen dans les années 1990.',
    silhouetteEffect: 'Fluide, sculpturale et serpentine, sublimant la ligne du dos nu.',
    images: [
      {
        id: 'IMG_GAR_BIAIS',
        title: 'Robe du soir en tulle de soie brodé par Madeleine Vionnet (1931)',
        author: 'Mabalu (photographie) / Madeleine Vionnet',
        year: '1931 (photo 2015)',
        institution: 'Archives exposition / Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vionnet_evening_gown,_embroidered_silk_net,_1931.jpg',
        imageUrl: '/images/historical/robe_biais_vionnet.jpg',
        caption: 'Robe du soir de Madeleine Vionnet (1931) révélant le drapé fluide en plein biais et le travail de broderie.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_GALLIERA']
  },
  {
    id: 'GAR_NEW_LOOK',
    name: 'Silhouette New Look (Tailleur Bar)',
    category: 'robes',
    periodIds: ['PER_XX_1940_1950', 'PER_XX_1950_1960'],
    century: 20,
    audience: ['femme'],
    eraDates: '1947 – 1957',
    definition: 'Ensemble révolutionnaire créé par Christian Dior le 12 février 1947 : veste cintrée à basques capitonnées et jupe corolle ultra-ample descendant à mi-mollet.',
    anatomicalRole: 'Sculpte une silhouette d\'une féminité triomphante : taille minuscule, poitrine haute et hanches généreuses.',
    constructionDetails: 'Veste Bar en shantung de soie avec rembourrage aux basques pour modeler les hanches, associée à une jupe plissée circulaire pouvant mobiliser jusqu\'à 12 mètres de lainage noir ou davantage selon les modèles.',
    materials: ['Shantung de soie grège', 'Drap de laine peignée noir', 'Taffetas de soie', 'Tulle raide'],
    socialContext: 'Choc esthétique mondial salué par Carmel Snow (« It\'s quite a revolution, dear Christian, your dresses have such a new look ! »). Réponse joyeuse et fastueuse à l\'austérité de la guerre.',
    evolution: 'Définit toute la décennie 1950 avant que la jeunesse des années 1960 ne rejette son carcan corset.',
    silhouetteEffect: 'Sablier corolle parfait : buste cintré, taille de guêpe et jupe épanouie comme une fleur.',
    images: [
      {
        id: 'IMG_GAR_NEWLOOK',
        title: 'Robe en soie rose de Christian Dior illustrant la silhouette New Look (printemps 1948)',
        author: 'Laura Blanchard (photographie) / Christian Dior',
        year: '1948 (exposition 2018)',
        institution: 'Philadelphia Museum of Art / Wikimedia Commons',
        license: 'CC BY-SA 2.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pink_silk_dress_by_Christian_Dior,_Paris,_Spring_1948.jpg',
        imageUrl: '/images/historical/dior_bar_archive.jpg',
        caption: 'Création de Christian Dior (printemps 1948) illustrant les volumes New Look : épaules adoucies, taille cintrée et ampleur corolle.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_MAD_PARIS', 'SRC_MET_COSTUME']
  },
  {
    id: 'GAR_STILETTO',
    name: 'Escarpin à talon aiguille',
    category: 'chaussures',
    periodIds: ['PER_XX_1950_1960', 'PER_XX_1980_1990'],
    century: 20,
    audience: ['femme'],
    eraDates: 'vers 1952 – aujourd’hui',
    definition: 'Escarpin féminin à talon très haut et très fin, appelé « stiletto » d’après le petit poignard italien ; le talon aiguille est rendu possible par une tige d’acier insérée dans le talon.',
    anatomicalRole: 'Hausse le talon de 8 à 12 cm, cambre fortement le pied, projette le bassin et modifie la démarche.',
    constructionDetails: 'Empeigne décolletée en pointe ; talon fin en plastique ou en bois armé d’une tige métallique fixée à la cambrure ; bonbout étroit en métal ou en caoutchouc ; cambrion d’acier dans la semelle pour supporter le poids.',
    materials: ['Cuir verni ou chevreau', 'Satin et soie (soirée)', 'Acier (tige et cambrion)', 'Plastique injecté'],
    socialContext: 'Symbole de la féminité glamour des années 1950, associé au New Look et aux stars de cinéma. Il est critiqué pour l’inconfort et les dégâts sur les parquets, puis adopté dans les années 1980 comme attribut du pouvoir au travail.',
    evolution: 'Son invention est disputée entre plusieurs bottiers : le Français Roger Vivier, qui crée des talons fins pour Christian Dior à partir de 1953–1954, et des fabricants italiens comme Salvatore Ferragamo. Il domine jusqu’au début des années 1960, recule devant les talons bas de la mode jeune, et revient en force à partir des années 1980.',
    silhouetteEffect: 'Jambe allongée, mollet tendu, cambrure accentuée et démarche oscillante ; complète la taille fine du New Look.',
    images: [
      {
        id: 'IMG_GAR_STILETTO',
        title: 'Paire d’escarpins rouges à talon aiguille « Corbeau » (2008–2009)',
        author: 'Corbeau (chausseur, Rotterdam) ; photographie Museum Rotterdam',
        year: '2008 – 2009',
        institution: 'Museum Rotterdam / Wikimedia Commons',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Paar_rode_pumps,_hoge_stiletto_hak,_%E2%80%9CCorbeau%E2%80%9D,_objectnr_87057-1-2.JPG',
        imageUrl: '/images/historical/stiletto_corbeau_museum_rotterdam.jpg',
        caption: 'Escarpins contemporains néerlandais en cuir verni rouge : bout pointu et talon aiguille, forme fixée dans les années 1950 et toujours produite aujourd’hui.',
        credit: 'Photographie : Museum Rotterdam, CC BY-SA 3.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DEMEY', 'SRC_MAD_PARIS', 'SRC_STEELE']
  },
  {
    id: 'GAR_BALLERINE',
    name: 'Ballerine',
    category: 'chaussures',
    periodIds: ['PER_XIX_ROMANTISME', 'PER_XX_1950_1960'],
    century: 20,
    audience: ['femme'],
    eraDates: 'vers 1830 – 1850 (soulier plat) ; 1956 – aujourd’hui (ballerine de ville)',
    definition: 'Chaussure féminine plate, décolletée et souple, inspirée du chausson de danse ; le mot désigne aussi les souliers plats en satin portés à l’époque romantique.',
    anatomicalRole: 'Laisse le pied à plat et libre, sans talon, tout en dégageant le cou-de-pied.',
    constructionDetails: 'Empeigne très basse en cuir souple, en satin ou en toile, souvent bordée d’un passepoil coulissant ou d’un petit nœud ; semelle fine cousue retournée (technique du cousu-retourné des chaussons de danse) ; pas de talon ou un talon de quelques millimètres.',
    materials: ['Satin de soie', 'Chevreau souple', 'Cuir verni', 'Semelle de cuir fine'],
    socialContext: 'Le soulier plat de satin est la chaussure d’intérieur et de bal des années 1830–1840, à l’époque où triomphe le ballet romantique. La ballerine de ville devient au milieu des années 1950 la chaussure de la jeunesse et de la danseuse, loin du talon aiguille.',
    evolution: 'Après les souliers plats de l’Empire et du Romantisme, le talon revient vers 1850. En 1956, la maison parisienne Repetto, fondée en 1947 par Rose Repetto pour fabriquer des chaussons de danse, crée pour Brigitte Bardot une ballerine de ville rouge, rendue célèbre par le film Et Dieu… créa la femme. Elle reste depuis un classique du vestiaire féminin.',
    silhouetteEffect: 'Silhouette naturelle et juvénile, démarche souple et ancrée au sol ; s’accorde aux jupes amples et aux pantalons étroits.',
    images: [
      {
        id: 'IMG_GAR_BALLERINE',
        title: 'Paire de ballerines en satin noir, maison À la Providence (vers 1842)',
        author: 'À la Providence, chausseur',
        year: 'vers 1842',
        institution: 'Palais Galliera, musée de la Mode de la Ville de Paris / Paris Musées / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Paire_de_ballerines,_Paris_Mus%C3%A9es_20230903114530.jpg',
        imageUrl: '/images/historical/ballerines_galliera_1842.jpg',
        caption: 'Ballerines parisiennes de l’époque romantique en satin noir, empeigne ornée d’une rosette : soulier plat et décolleté, ancêtre de la ballerine moderne.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_BRUNA_DEMEY', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_TAILLEUR_FEMININ',
    name: 'Tailleur féminin',
    category: 'vestes',
    periodIds: ['PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910', 'PER_XX_1910_1920', 'PER_XX_1920_1930', 'PER_XX_1930_1940', 'PER_XX_1940_1950', 'PER_XX_1950_1960', 'PER_XX_1960_1970', 'PER_XX_1970_1980', 'PER_XX_1980_1990', 'PER_XX_1990_2000', 'PER_XXI_2000_2010', 'PER_XXI_2010_2020', 'PER_XXI_2020_PRESENT'],
    century: 19,
    audience: ['femme'],
    eraDates: '1885 à nos jours',
    definition: 'Ensemble coordonné comprenant une veste de coupe tailleur et une jupe (puis un pantalon), adapté de la tradition sartoriale masculine pour les femmes.',
    anatomicalRole: 'Confère une stature digne, structurée et professionnelle adaptée aux activités citadines.',
    constructionDetails: 'Veste à revers d\'entoilage piqué au point de chausson, découpes princesse épousant la taille, doublure de soie et jupe à plis creux ou droite.',
    materials: ['Drap de laine peignée', 'Tweed écossais', 'Gabardine de laine', 'Flanelle', 'Serge'],
    socialContext: 'Instrument historique d\'émancipation permettant aux femmes de voyager, travailler dans les bureaux et circuler librement dans l\'espace public. Pendant les deux guerres mondiales, il devient la tenue des femmes qui remplacent les hommes au travail ; sous l\'Occupation, les restrictions de tissu imposent des jupes courtes et des vestes ajustées aux épaules carrées.',
    evolution: 'Tailleur trotteur des années 1890 par Redfern, tailleur souple en jersey de Chanel (1920), tailleur aux épaules rembourrées et à jupe courte des années 1940 (restrictions de tissu), veste Bar du New Look de Dior (1947), tailleur en tweed gansé de Chanel (1954, fiche distincte), tailleur-pantalon de Saint Laurent (1967) et power suit des années 1980, tailleur-pantalon contemporain.',
    silhouetteEffect: 'Ligne sobre, élégante, nette et fonctionnelle.',
    images: [
      {
        id: 'IMG_GAR_TAILLEUR',
        title: 'Tailleur féminin en laine et soie par Gabrielle Chanel (vers 1955)',
        author: 'Daderot (photographie) / Gabrielle Chanel',
        year: 'vers 1955 (photo 2016)',
        institution: 'Musée de la mode (Montréal) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Suit_by_Coco_Chanel,_c._1955,_wool,_silk_-_Mus%C3%A9e_de_la_mode_-_Montreal,_Canada_-_DSC07028.jpg',
        imageUrl: '/images/historical/tailleur_chanel_1954.jpg',
        caption: 'Tailleur Chanel vers 1955 conservé au Musée de la mode de Montréal : coupe droite souple et ganse structurant l\'ensemble.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_SMOKING_FEMININ',
    name: 'Smoking féminin',
    category: 'vestes',
    periodIds: ['PER_XX_1960_1970', 'PER_XX_1970_1980'],
    century: 20,
    audience: ['femme'],
    eraDates: '1966 à nos jours',
    definition: 'Costume du soir d\'homme transposé pour la femme par Yves Saint Laurent en 1966, composé d\'un smoking en grain de poudre à revers de satin et pantalon coordonné.',
    anatomicalRole: 'Allonge la jambe et confère une autorité sculpturale défiant les conventions de genre.',
    constructionDetails: 'Veste de coupe masculine à revers crantés en satin de soie noir brillant, pantalon droit à pli marqué et galon de satin le long de la couture externe.',
    materials: ['Grain de poudre de laine noire', 'Satin de soie duchesse', 'Mousseline transparente pour le chemisier'],
    socialContext: 'Scandale initial : des restaurants huppés refusèrent l\'entrée aux femmes vêtues du smoking YSL. Il devient le symbole de la femme puissante et libre.',
    evolution: 'Revisité dans chaque collection Saint Laurent jusqu\'à son défilé rétrospectif de 2002, il demeure une pièce permanente de la garde-robe féminine mondiale.',
    silhouetteEffect: 'Ligne androgyne noire affûtée, chic souverain et élégance intemporelle.',
    images: [
      {
        id: 'IMG_GAR_SMOKING',
        title: 'Le Smoking pour femme par Yves Saint Laurent (exposé au de Young Museum)',
        author: 'David Hilowitz (photographie) / Yves Saint Laurent',
        year: '1966 (photo 2011)',
        institution: 'Fine Arts Museums of San Francisco (de Young Museum)',
        license: 'CC BY 2.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Yves_St_Laurent_le_smoking_at_deYoung_Museum_San_Francisco.jpg',
        imageUrl: '/images/historical/ysl_smoking_1966.jpg',
        caption: 'Ensemble smoking féminin d\'Yves Saint Laurent (1966) présenté en exposition au de Young Museum de San Francisco.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_MINI_JUPE',
    name: 'Mini-jupe',
    category: 'jupes',
    periodIds: ['PER_XX_1960_1970', 'PER_XXI_2000_2010'],
    century: 20,
    audience: ['femme'],
    eraDates: '1962 à nos jours',
    definition: 'Jupe très courte s\'arrêtant au moins 15 centimètres au-dessus des genoux, symbole éclatant de la révolution des mœurs des années 1960.',
    anatomicalRole: 'Dévoile les cuisses et libère totalement la foulée de la femme.',
    constructionDetails: 'Coupe droite ou légèrement trapèze, montée sur une ceinture simple ou taille basse, portée obligatoirement avec des collants opaques.',
    materials: ['Gabardine de laine', 'Vinyle ciré brillant', 'Denim', 'Jersey synthétique', 'Cuir suédé'],
    socialContext: 'Créée par Mary Quant à Londres et propulsée en haute couture par André Courrèges à Paris en 1964. Elle incarne l\'émancipation corporelle et sexuelle de la jeunesse.',
    evolution: 'Scandale planétaire à ses débuts, puis adoptée universellement. Concurrencée par la maxi-jupe dans les années 70 avant de revenir dans la pop culture des années 2000.',
    silhouetteEffect: 'Silhouette juvénile, élancée et énergique.',
    images: [
      {
        id: 'IMG_GAR_MINIJUPE',
        title: 'Robe courte et manteau par André Courrèges (vers 1966)',
        author: 'RISD Museum / André Courrèges',
        year: 'vers 1966',
        institution: 'Rhode Island School of Design (RISD) Museum',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Andr%C3%A9_Courr%C3%A8ges_dress_and_coat,_c.1966.jpg',
        imageUrl: '/images/historical/courreges_minijupe_1965.jpg',
        caption: 'Silhouette courte architecturale d\'André Courrèges (vers 1966) illustrant la ligne géométrique au-dessus du genou.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_BOTTES_GO_GO',
    name: 'Bottes go-go',
    category: 'chaussures',
    periodIds: ['PER_XX_1960_1970'],
    century: 20,
    audience: ['femme'],
    eraDates: 'vers 1964 – 1970',
    definition: 'Bottes féminines blanches ou de couleur, à mi-mollet, à talon plat ou bas et à bout arrondi, liées à la mode futuriste des années 1960 ; le nom anglais vient des danseuses « go-go » des discothèques.',
    anatomicalRole: 'Couvre la jambe sous le genou laissé nu par la minijupe, en allongeant visuellement la jambe sans talon haut.',
    constructionDetails: 'Tige droite en chevreau blanc, en cuir verni ou en matière synthétique (vinyle, PVC) ; fermeture à glissière ou à enfiler ; bout carré ou arrondi ; talon plat ou bottier bas ; petites découpes ou languettes décoratives.',
    materials: ['Chevreau blanc', 'Cuir verni', 'Vinyle et PVC', 'Fermetures à glissière'],
    socialContext: 'Accessoire de la jeunesse et de la mode « yé-yé », porté avec la minijupe et la robe trapèze. Il rompt avec l’escarpin à talon aiguille et affirme une féminité active et moderne.',
    evolution: 'André Courrèges présente en 1964 des bottes blanches plates dans sa collection « Moon Girl », souvent citées comme point de départ de la mode ; Pierre Cardin et les créateurs londoniens en proposent des versions proches. Copiées en masse, elles déclinent au début des années 1970 et reviennent périodiquement dans la mode rétro.',
    silhouetteEffect: 'Silhouette jeune et graphique : jambes droites, contraste du blanc et des couleurs vives, ensemble géométrique avec la minijupe.',
    images: [
      {
        id: 'IMG_GAR_BOTTES_GO_GO',
        title: 'Bottes go-go en chevreau blanc d’André Courrèges (1965)',
        author: 'Mabalu (photographie) ; André Courrèges (création)',
        year: '1965 (bottes) ; 2015 (photographie)',
        institution: 'Victoria and Albert Museum (Londres) / Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Go-go_boots_by_Andre_Courreges,_1965.jpg',
        imageUrl: '/images/historical/bottes_go_go_courreges_1965.jpg',
        caption: 'Bottes plates de Courrèges exposées au Victoria and Albert Museum : tige droite à mi-mollet en chevreau blanc, petite languette à la cheville.',
        credit: 'Photographie : Mabalu, CC BY-SA 4.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_STEELE', 'SRC_BRUNA_DEMEY']
  },
  {
    id: 'GAR_PANTALON_PATTE_ELEPHANT',
    name: 'Pantalon pattes d\'éléphant (flare)',
    category: 'pantalons',
    periodIds: ['PER_XX_1970_1980', 'PER_XXI_2000_2010'],
    century: 20,
    audience: ['femme', 'homme'],
    eraDates: '1968 – 1978 (puis revivals)',
    definition: 'Pantalon ajusté sur les hanches et les cuisses, s\'évasant largement en trompette à partir du genou jusqu\'à dissimuler les chaussures.',
    anatomicalRole: 'Équilibre les proportions et allonge la silhouette lorsqu\'il est associé à des semelles compensées.',
    constructionDetails: 'Coupe évasée à pinces ou sans pinces, taille moyenne ou haute, ourlet large recouvrant le cou-de-pied.',
    materials: ['Denim brut', 'Velours côtelé', 'Gabardine de tergal', 'Jersey lurex'],
    socialContext: 'Issu de l\'uniforme des marins militaires et adopté par la culture hippie et disco, il incarne l\'esprit de liberté et le refus des conformismes bourgeois.',
    evolution: 'Incontournable des années 1970, il refait des apparitions cycliques sous l\'appellation « bootcut » dans les années 2000 et 2020.',
    silhouetteEffect: 'Ligne fluide en cloche inversée vers le bas.',
    images: [
      {
        id: 'IMG_GAR_PATTE_ELEPH',
        title: 'Pantalon flare pattes d\'éléphant en denim Wrangler (1970–1990)',
        author: 'Museum Rotterdam / Wrangler',
        year: '1970–1990',
        institution: 'Museum Rotterdam',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Spijkerbroek_van_blauw_katoenen_denim_met_wijd_uitlopende_pijpen,_%E2%80%9CWrangler%E2%80%9D,_objectnr_25676.JPG',
        imageUrl: '/images/historical/flare_pants_70s.jpg',
        caption: 'Jean en denim bleu à jambes largement évasées conservé au Museum Rotterdam.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_TAILLEUR_ANNEES_80',
    name: 'Tailleur Power Dressing (années 1980)',
    category: 'vestes',
    periodIds: ['PER_XX_1980_1990'],
    century: 20,
    audience: ['femme'],
    eraDates: '1980 – 1989',
    definition: 'Veste de tailleur d\'affaires aux épaules démesurément élargies par d\'épaisses épaulettes en mousse, cintrée à la taille et portée sur jupe étroite ou pantalon fuseau.',
    anatomicalRole: 'Construit une carrure athlétique masculine imposante pour asseoir l\'autorité professionnelle des femmes cadres.',
    constructionDetails: 'Épaulettes semi-rigides de plusieurs centimètres d\'épaisseur cousues aux têtes de manches, col cranté plongeant, boutons dorés opulents.',
    materials: ['Laine peignée lourde', 'Gabardine de laine', 'Cuir d\'agneau plongé', 'Soie taffetas'],
    socialContext: 'Symbole de l\'accession des femmes aux postes de direction financière et politique dans les années 1980.',
    evolution: 'Défini par Claude Montana, Thierry Mugler et Giorgio Armani, il s\'adoucit radicalement au début des années 1990 avec le minimalisme.',
    silhouetteEffect: 'Silhouette en V spectaculaire (épaules larges et taille fine).',
    images: [
      {
        id: 'IMG_GAR_TAILLEUR_80S',
        title: 'Tailleur-pantalon structuré par Yves Saint Laurent Rive Gauche (1980)',
        author: 'RISD Museum / Yves Saint Laurent Rive Gauche',
        year: '1980',
        institution: 'Rhode Island School of Design (RISD) Museum',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:1980_Yves_Saint_Laurent_RIve_Gauche_black_satin_pantsuit,_gold_guipure_lace_trim_02.jpg',
        imageUrl: '/images/historical/montana_power_suit_1984.jpg',
        caption: 'Tailleur-pantalon noir structuré d\'Yves Saint Laurent Rive Gauche (1980), témoin de l\'affirmation de la carrure dès l\'ouverture de la décennie.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_BASKETS',
    name: 'Baskets',
    category: 'chaussures',
    periodIds: ['PER_XX_1970_1980', 'PER_XX_1980_1990', 'PER_XXI_2000_2010', 'PER_XXI_2010_2020'],
    century: 20,
    audience: ['femme', 'homme'],
    eraDates: 'vers 1917 (chaussure de sport) – aujourd’hui (chaussure de ville)',
    definition: 'Chaussures de sport à semelle de caoutchouc et à tige de toile ou de cuir, appelées « baskets » en France d’après le basket-ball et « sneakers » en anglais.',
    anatomicalRole: 'Amortit le pas et protège le pied par une semelle souple et adhérente, tout en maintenant la cheville dans les modèles montants.',
    constructionDetails: 'Tige de toile de coton ou de cuir, lacée par des œillets métalliques ; semelle de caoutchouc vulcanisé collée et cuite avec la tige ; bout renforcé ; versions montantes avec protège-cheville ; plus tard semelles techniques en mousse injectée et en matériaux synthétiques.',
    materials: ['Toile de coton', 'Caoutchouc vulcanisé', 'Cuir', 'Mousses synthétiques (EVA)', 'Textiles techniques'],
    socialContext: 'D’abord chaussure de gymnastique, de basket-ball et de tennis, elle devient dans les années 1970–1980 un signe d’appartenance aux cultures de la rue (hip-hop, skate) puis, au XXIe siècle, un objet de collection et de luxe porté avec le costume.',
    evolution: 'La semelle vulcanisée se développe au XIXe siècle ; la Converse All Star apparaît aux États-Unis en 1917. En France, la marque Spring Court (1936) et plus tard les grands équipementiers popularisent la chaussure de sport. Après 2000, les maisons de couture en font un pilier de leurs collections.',
    silhouetteEffect: 'Silhouette décontractée et dynamique, pied massif et arrondi, en rupture avec la chaussure de ville traditionnelle.',
    images: [
      {
        id: 'IMG_GAR_BASKETS',
        title: 'Baskets montantes en toile blanche (Converse All Star)',
        author: 'Magnus D (photographie)',
        year: '2010 (photographie)',
        institution: 'Flickr / Wikimedia Commons',
        license: 'CC BY 2.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Converse_All_Star_High_White_(4649858686).jpg',
        imageUrl: '/images/historical/baskets_converse_all_star.jpg',
        caption: 'Paire de baskets montantes en toile, modèle américain créé en 1917 et resté presque inchangé : tige lacée, semelle et bout de caoutchouc.',
        credit: 'Photographie : Magnus D, CC BY 2.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_STEELE', 'SRC_BRUNA_DEMEY']
  },
  {
    id: 'GAR_TABI',
    name: 'Bottines Tabi',
    category: 'chaussures',
    periodIds: ['PER_XX_1980_1990', 'PER_XX_1990_2000', 'PER_XXI_2010_2020'],
    century: 20,
    audience: ['femme'],
    eraDates: '1988 – aujourd’hui',
    definition: 'Bottines à bout fendu qui séparent le gros orteil des autres doigts, créées par Martin Margiela pour sa maison parisienne ; elles reprennent la forme des chaussettes japonaises tabi.',
    anatomicalRole: 'Épouse la forme du pied en isolant le gros orteil, sur un talon bottier rond, et laisse une empreinte en sabot fendu.',
    constructionDetails: 'Tige de cuir, de daim ou de toile montant à la cheville ; bout divisé en deux loges ; talon cylindrique bas ou moyen ; fermeture par fermeture à glissière arrière ou crochets inspirés des tabi japonais.',
    materials: ['Cuir et daim', 'Cuir verni', 'Toile', 'Talon de bois ou de cuir empilé'],
    socialContext: 'Emblème de la mode conceptuelle parisienne née à la fin des années 1980 autour des créateurs belges et japonais. Pour le premier défilé de Margiela, les mannequins auraient trempé les semelles dans la peinture rouge pour laisser l’empreinte de la forme sur le podium.',
    evolution: 'Présentées dans la première collection de la Maison Martin Margiela (défilé de 1988 pour le printemps-été 1989), elles restent un modèle permanent de la maison et connaissent un regain de popularité dans les années 2010, au point d’être largement imitées.',
    silhouetteEffect: 'Pied graphique et étrange, qui détourne la chaussure classique et attire le regard vers le bas de la silhouette.',
    images: [
      {
        id: 'IMG_GAR_TABI',
        title: 'Bottines Tabi en daim brun portées',
        author: 'Hajinishere (photographie)',
        year: '2023 (photographie)',
        institution: 'Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tabi_shoes_modern_(margiela).png',
        imageUrl: '/images/historical/tabi_margiela.jpg',
        caption: 'Bottines Tabi de Maison Margiela en daim brun, vues portées : le bout fendu sépare nettement le gros orteil.',
        credit: 'Photographie : Hajinishere, CC BY-SA 4.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_FHCM', 'SRC_STEELE']
  },
  {
    id: 'GAR_PANTALETTE',
    name: 'Pantalette',
    category: 'sous-vetements',
    periodIds: ['PER_XIX_EMPIRE', 'PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE'],
    century: 19,
    audience: ['femme', 'enfant'],
    eraDates: 'vers 1800 – 1870',
    definition: 'Pantalon de dessous en toile de lin ou de coton, long jusqu’aux chevilles ou à mi-mollet, terminé par des volants ou de la broderie blanche qui dépassent parfois sous la robe des fillettes.',
    anatomicalRole: 'Couvre les jambes sous les jupons légers de l’Empire puis sous la crinoline, pour la pudeur et la chaleur ; chez les fillettes, la partie brodée reste volontairement visible sous la jupe courte.',
    constructionDetails: 'Deux jambes indépendantes nouées à la taille par un cordon ou réunies par une ceinture boutonnée, l’entrejambe restant ouvert ; ourlets garnis de plis religieuse, de broderie anglaise ou de dentelle. Les « fausses pantalettes » n’étaient que des manchons noués au genou.',
    materials: ['Toile de lin', 'Percale et calicot de coton', 'Broderie anglaise', 'Dentelle de coton mécanique'],
    socialContext: 'Longtemps jugé indécent pour les femmes parce qu’il rappelait le vêtement masculin, le pantalon de dessous s’impose avec les robes transparentes du Directoire et de l’Empire, puis devient la règle sous la crinoline, qui découvre les jambes quand elle bascule.',
    evolution: 'Héritière des caleçons de la Renaissance portés par quelques femmes de cour, la pantalette raccourcit au genou à la fin du XIXe siècle pour devenir la culotte fendue puis fermée, ancêtre de la culotte moderne.',
    silhouetteEffect: 'Invisible chez l’adulte ; chez l’enfant, elle ajoute sous la jupe une bordure blanche festonnée caractéristique des gravures de mode romantiques.',
    images: [
      {
        id: 'IMG_GAR_PANTALETTE',
        title: 'Pantalette brodée, relevé à l’aquarelle de l’Index of American Design (vers 1937)',
        author: 'Edith Towner',
        year: 'vers 1937 (relevé d’un modèle du XIXe siècle)',
        institution: 'National Gallery of Art, Washington (Index of American Design)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Edith_Towner,_Pantalette,_c._1937,_NGA_13412.jpg',
        imageUrl: '/images/historical/pantalette_nga_1937.jpg',
        caption: 'Pantalette de coton à jambes séparées et ourlets festonnés, relevée d’après un modèle américain du XIXe siècle : la coupe est la même que celle portée en France.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DESSOUS', 'SRC_GALLIERA', 'SRC_LELOIR']
  },
  {
    id: 'GAR_CHEMISE_DE_JOUR',
    name: 'Chemise de jour',
    category: 'sous-vetements',
    periodIds: [
      'PER_REVOLUTION_DIRECTOIRE',
      'PER_XIX_EMPIRE',
      'PER_XIX_ROMANTISME',
      'PER_XIX_CRINOLINE',
      'PER_XIX_TOURNURE',
      'PER_XIX_FIN_SIECLE'
    ],
    century: 19,
    audience: ['femme'],
    eraDates: 'XVIe siècle – vers 1910 (forme XIXe : 1790 – 1910)',
    definition: 'Premier vêtement posé sur la peau, longue tunique de lin ou de coton à manches courtes portée de jour sous le corset ; on la distingue de la chemise de nuit, plus longue et à manches longues.',
    anatomicalRole: 'Protège le corset et la robe de la transpiration, absorbe la sueur et se lave facilement, alors que les robes de soie ne se lavent presque jamais.',
    constructionDetails: 'Coupe géométrique en rectangles et goussets pour ne perdre aucun tissu ; encolure large froncée par une coulisse ou rabattue en décolleté carré, petites manches, longueur au genou. Marquée d’initiales brodées au point de croix pour le trousseau.',
    materials: ['Toile de lin blanchie', 'Percale et calicot de coton', 'Batiste', 'Broderie blanche'],
    socialContext: 'Pièce centrale du trousseau que les jeunes filles brodaient à leurs initiales ; la blancheur et le nombre de chemises disaient la respectabilité du foyer. Son lavage régulier marque une nouvelle idée de l’hygiène « par le linge ».',
    evolution: 'Présente depuis le Moyen Âge, elle se raccourcit au XIXe siècle, s’orne de dentelle à la Belle Époque, puis est remplacée vers 1910–1920 par la combinaison et la chemise-culotte (le « teddy »).',
    silhouetteEffect: 'Invisible sous le corset, elle lisse la peau et évite les frottements des baleines ; son décolleté suit celui de la robe.',
    images: [
      {
        id: 'IMG_GAR_CHEMISE_DE_JOUR',
        title: 'Chemise de coton à manches courtes (vers 1790–1810)',
        author: 'Atelier anonyme (cliché The MET)',
        year: 'vers 1790 – 1810',
        institution: 'The Metropolitan Museum of Art (Costume Institute)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chemise_MET_65.273.1_front_CP4.jpg',
        imageUrl: '/images/historical/chemise_de_jour_met_1800.jpg',
        caption: 'Chemise de jour américaine de l’époque du Directoire et de l’Empire : encolure froncée et petites manches, identique aux modèles français.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DESSOUS', 'SRC_MET_COSTUME', 'SRC_LELOIR']
  },
  {
    id: 'GAR_CACHE_CORSET',
    name: 'Cache-corset',
    category: 'sous-vetements',
    periodIds: ['PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1860 – 1915',
    definition: 'Petit corsage de lingerie en coton blanc, boutonné devant, porté par-dessus le corset pour en masquer les baleines et le laçage sous les corsages ajustés ou transparents.',
    anatomicalRole: 'Couvre le haut du corset et la poitrine, lisse les reliefs des baleines et des agrafes sous le corsage de la robe et protège celle-ci de l’usure du corset.',
    constructionDetails: 'Corsage sans baleines, cintré par des pinces ou des fronces, court à la taille ; encolure ronde ou carrée bordée d’entre-deux de dentelle ou de broderie, parfois passés de rubans ; petites manches ou emmanchures nues.',
    materials: [
      'Percale et batiste de coton',
      'Broderie anglaise',
      'Entre-deux de dentelle de Valenciennes',
      'Rubans de soie'
    ],
    socialContext: 'Signe de la multiplication des dessous à la fin du XIXe siècle, il participe du raffinement de la lingerie blanche vendue par les grands magasins parisiens et présentée dans leurs catalogues.',
    evolution: 'Né avec les corsets longs du Second Empire, il devient très décoré avec le corset droit de 1900, puis disparaît quand le soutien-gorge et la combinaison remplacent le corset après 1915.',
    silhouetteEffect: 'Adoucit la ligne en « S » de 1900 et donne au buste le volume arrondi « en pigeon » sous les blouses légères.',
    images: [
      {
        id: 'IMG_GAR_CACHE_CORSET',
        title: 'Cache-corset de coton à encolure brodée (années 1870)',
        author: 'Atelier anonyme (cliché The MET)',
        year: 'années 1870',
        institution: 'The Metropolitan Museum of Art (Costume Institute)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Corset_cover_MET_1973.195.21_F.jpg',
        imageUrl: '/images/historical/cache_corset_met_1870.jpg',
        caption: 'Cache-corset américain boutonné devant, à encolure garnie de broderie : la même pièce figure dans les catalogues de lingerie parisiens.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DESSOUS', 'SRC_MET_COSTUME', 'SRC_GALLIERA']
  },
  {
    id: 'GAR_SOUTIEN_GORGE',
    name: 'Soutien-gorge moderne',
    category: 'sous-vetements',
    periodIds: ['PER_XX_1900_1910', 'PER_XX_1910_1920', 'PER_XX_1920_1930', 'PER_XX_1930_1940', 'PER_XX_1950_1960'],
    century: 20,
    audience: ['femme'],
    eraDates: '1889 (corselet-gorge) – aujourd’hui',
    definition: 'Sous-vêtement qui soutient la poitrine par des bonnets et des bretelles, indépendamment de la taille ; il remplace peu à peu le corset dans le premier quart du XXe siècle.',
    anatomicalRole: 'Porte le poids de la poitrine par les épaules au lieu de la comprimer depuis la taille, ce qui libère l’abdomen et la respiration.',
    constructionDetails: 'D’abord simple bandeau de tissu à bretelles (années 1910–1920) qui aplatit la poitrine pour la ligne garçonne, il reçoit des bonnets coupés vers 1930, des tailles standardisées, puis des armatures et des tissus élastiques après 1945.',
    materials: [
      'Batiste et tulle de coton',
      'Satin et crêpe de soie',
      'Dentelle',
      'Tissus élastiques (Lastex, puis élasthanne)'
    ],
    socialContext: 'La corsetière parisienne Herminie Cadolle présente en 1889 un corset coupé en deux dont la partie haute, le « bien-être », annonce le soutien-gorge. Poiret, qui libère la silhouette du corset vers 1906, en fait dessiner par l’atelier Martine ; la pénurie de métal de 1914–1918 accélère son adoption.',
    evolution: 'Aplatissant dans les années 1920, galbé dans les années 1930, pointu « obus » dans les années 1950, il est symboliquement rejeté par certaines féministes vers 1970, puis décliné en modèles sans armature, push-up et brassières de sport.',
    silhouetteEffect: 'Dessine la poitrine indépendamment de la taille : plate en 1925, haute et ronde en 1935, conique en 1955.',
    images: [
      {
        id: 'IMG_GAR_SOUTIEN_GORGE',
        title: 'Soutien-gorge brodé, attribué à Paul Poiret et à l’atelier Martine (vers 1920)',
        author: 'Attribué à Paul Poiret, couturier, et à l’atelier Martine, brodeur',
        year: 'vers 1920',
        institution: 'Palais Galliera, musée de la Mode de la Ville de Paris (Paris Musées)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Soutien-gorge,_2005.8.12(2).jpg',
        imageUrl: '/images/historical/soutien_gorge_poiret_galliera_1920.jpg',
        caption: 'Soutien-gorge souple en coton blanc, sans armature, orné d’une fleur appliquée : la forme bandeau des années 1920 ne cherche pas à galber la poitrine.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DESSOUS', 'SRC_GALLIERA', 'SRC_STEELE']
  },
  {
    id: 'GAR_GAINE_ELASTIQUE',
    name: 'Gaine élastique',
    category: 'sous-vetements',
    periodIds: ['PER_XX_1920_1930', 'PER_XX_1930_1940', 'PER_XX_1950_1960', 'PER_XX_1960_1970'],
    century: 20,
    audience: ['femme'],
    eraDates: 'vers 1920 – 1970',
    definition: 'Sous-vêtement en tissu élastique qui maintient les hanches et le ventre, avec des jarretelles pour tenir les bas ; le corselet (ou gaine-combiné) y ajoute un soutien-gorge d’une seule pièce.',
    anatomicalRole: 'Aplatit le ventre et lisse les hanches sans comprimer la taille comme le corset, et tient les bas grâce à quatre ou six jarretelles.',
    constructionDetails: 'Tube de tricot ou de tissu élastique renforcé de panneaux de satin ou de coutil, parfois de quelques baleines souples ; enfilé ou fermé par des agrafes ; jarretelles réglables en bas.',
    materials: [
      'Caoutchouc tissé puis fil Lastex',
      'Satin de coton',
      'Tricot de nylon élastique',
      'Élasthanne (après 1960)'
    ],
    socialContext: 'Elle accompagne le passage du corset au « maintien » : la femme des années 1930 à 1960 ne sort pas sans gaine, achetée en mercerie ou en grand magasin, et les publicités promettent une silhouette mince sans souffrance.',
    evolution: 'Née de l’arrivée du caoutchouc tissé dans les années 1910–1920, elle s’allonge en corselet dans les années 1930–1950, puis recule quand le collant remplace les bas et que la mode de 1968 rejette les sous-vêtements contraignants.',
    silhouetteEffect: 'Hanches lisses et ventre plat, qui permettent la jupe droite et la robe fourreau des années 1950.',
    images: [
      {
        id: 'IMG_GAR_GAINE_ELASTIQUE',
        title: 'Corselet (gaine-combiné) en tissu élastique blanc (années 1960)',
        author: 'Fabricant anonyme',
        year: '1960 – 1970',
        institution: 'Amsterdam Museum',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Corselet,_objectnr_KA_20278.tif',
        imageUrl: '/images/historical/gaine_corselet_amsterdam_1960.jpg',
        caption: 'Corselet néerlandais associant soutien-gorge et gaine élastique, avec ses jarretelles : un modèle courant en France à la même époque.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DESSOUS', 'SRC_STEELE', 'SRC_GALLIERA']
  },
  {
    id: 'GAR_GUEPIERE',
    name: 'Guêpière',
    category: 'sous-vetements',
    periodIds: ['PER_XX_1940_1950', 'PER_XX_1950_1960'],
    century: 20,
    audience: ['femme'],
    eraDates: '1945 – années 1950 (reprises jusqu’à aujourd’hui)',
    definition: 'Corselet court et baleiné, sans bretelles, qui serre la taille entre la poitrine et les hanches pour donner la « taille de guêpe » du New Look ; à ne pas confondre avec le corset du XIXe siècle, plus long et lacé.',
    anatomicalRole: 'Réduit le tour de taille de quelques centimètres et soutient la poitrine par des bonnets intégrés, tout en laissant les hanches libres sous la jupe ample.',
    constructionDetails: 'Tulle, satin ou tricot élastique tendus sur des baleines fines en acier ou en plastique ; bonnets galbés, dos plongeant fermé par des agrafes, jarretelles possibles.',
    materials: ['Tricot de nylon élastique', 'Satin et tulle', 'Dentelle', 'Baleines d’acier ou de rilsan'],
    socialContext: 'Marcel Rochas est crédité de sa création en 1945 ; Christian Dior la rend indispensable en 1947 avec le New Look, dont la taille très fine exige une gaine. Aux États-Unis, la marque Warner’s la vend sous le nom de « Merry Widow » à partir de 1952.',
    evolution: 'Pièce de base des années 1950, elle disparaît du vestiaire courant dans les années 1960 avant de revenir comme lingerie de séduction, puis comme vêtement de dessus chez les créateurs des années 1980 et 1990.',
    silhouetteEffect: 'Taille de guêpe et poitrine haute, contraste maximal avec la jupe corolle.',
    images: [
      {
        id: 'IMG_GAR_GUEPIERE',
        title: 'Corselet sans bretelles en tricot de nylon et dentelle (années 1950)',
        author: 'Fabricant anonyme (cliché MoMu)',
        year: 'vers 1950 – 1958',
        institution: 'MoMu – Musée de la mode d’Anvers',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Corselet_(ST656_3_01)-_Kostuum_-_Onderkleding_-_MoMu_Antwerp.jpg',
        imageUrl: '/images/historical/guepiere_momu_1950.jpg',
        caption: 'Corselet belge des années 1950, baleiné et à bonnets de dentelle, qui couvre le buste de la poitrine à la taille comme une guêpière.',
        credit: 'MoMu – Fashion Museum Antwerp, CC BY-SA 4.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DESSOUS', 'SRC_MAD_PARIS', 'SRC_GALLIERA']
  },
  {
    id: 'GAR_BAS_NYLON',
    name: 'Bas Nylon',
    category: 'sous-vetements',
    periodIds: ['PER_XX_1940_1950', 'PER_XX_1950_1960'],
    century: 20,
    audience: ['femme'],
    eraDates: '1940 (États-Unis), 1945 (France) – années 1960',
    definition: 'Bas fins en fibre synthétique polyamide, tenus par des jarretelles, qui remplacent le bas de soie ; les bas « diminués », tricotés à plat puis cousus, gardent une couture verticale à l’arrière de la jambe.',
    anatomicalRole: 'Voile la jambe d’un film transparent et régulier, du pied jusqu’à mi-cuisse où la jarretelle le retient.',
    constructionDetails: 'Tricot à mailles très fines (mesurées en deniers) ; le bas « entièrement diminué » est tricoté à plat en forme puis fermé par une couture, d’où la ligne arrière et le talon renforcé ; le bas sans couture, tricoté en rond, s’impose vers 1960.',
    materials: ['Polyamide 6.6 (Nylon, DuPont, 1938)', 'Polyamide 6 (Perlon, Rilsan)', 'Revers et pied renforcés'],
    socialContext: 'Commercialisés aux États-Unis en 1940, ils manquent en Europe pendant la guerre : les Françaises se dessinent une fausse couture au crayon sur les jambes. À la Libération, les bas nylon apportés par les soldats américains deviennent un symbole de modernité.',
    evolution: 'Produits en France dès la fin des années 1940 (Rhodiaceta fabrique le polyamide à Lyon), ils sont remplacés dans les années 1960 par le collant ; la couture arrière revient ensuite comme signe rétro.',
    silhouetteEffect: 'Jambe lisse et brillante, allongée par la couture verticale, avec la jupe mi-mollet et l’escarpin des années 1950.',
    images: [
      {
        id: 'IMG_GAR_BAS_NYLON',
        title: 'Bas nylon à couture entièrement diminués de la marque française Cervin',
        author: 'Stéphane Perruchon (photographie)',
        year: '2011 (photographie)',
        institution: 'Wikimedia Commons',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cervin-bas-nylon-couture.jpg',
        imageUrl: '/images/historical/bas_nylon_cervin.jpg',
        caption: 'Bas nylon à couture arrière fabriqués selon la technique du bas diminué, telle qu’elle était pratiquée dans les années 1950.',
        credit: 'Photographie : Stéphane Perruchon, CC BY-SA 3.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DESSOUS', 'SRC_STEELE', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_COLLANT',
    name: 'Collant',
    category: 'sous-vetements',
    periodIds: ['PER_XX_1960_1970', 'PER_XX_1970_1980', 'PER_XXI_2020_PRESENT'],
    century: 20,
    audience: ['femme'],
    eraDates: 'années 1960 – aujourd’hui',
    definition: 'Bas et culotte réunis en une seule pièce de tricot extensible, du pied à la taille, qui rend inutiles le porte-jarretelles et la gaine.',
    anatomicalRole: 'Couvre les deux jambes et le bassin d’un même tricot, sans jarretelles ni interruption, ce qui permet les jupes très courtes.',
    constructionDetails: 'Deux jambes tricotées en rond sur métier circulaire, réunies par un empiècement culotte et un gousset de coton, avec une ceinture élastique ; voile (10 à 20 deniers) ou opaque (40 deniers et plus).',
    materials: [
      'Polyamide',
      'Élasthanne (Lycra, à partir de 1959)',
      'Coton pour le gousset',
      'Laine ou coton pour les collants opaques'
    ],
    socialContext: 'Longtemps réservé à la danse et au spectacle, il devient indispensable avec la mini-jupe de Mary Quant et de Courrèges au milieu des années 1960 ; des marques françaises de grande diffusion comme Dim le rendent bon marché et présent dans tous les supermarchés.',
    evolution: 'Presque universel dans les années 1970, il se décline ensuite en couleurs, motifs, résilles et collants de maintien ; les années 2020 cherchent des collants plus résistants et recyclés, pour répondre à la critique d’un produit jetable.',
    silhouetteEffect: 'Jambe continue et colorée, qui prolonge la mini-jupe et donne son graphisme à la silhouette des années 1960.',
    images: [
      {
        id: 'IMG_GAR_COLLANT',
        title: 'Collant voile en tricot ajouré blanc (photographie de 2022)',
        author: 'Tobias ToMar Maier (photographie)',
        year: '2022 (photographie)',
        institution: 'Wikimedia Commons',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Knitted_folklike_sheer_to_waist_net_tights_with_ajour_pattern_in_the_colour_white.jpg',
        imageUrl: '/images/historical/collant_tricot.jpg',
        caption: 'Collant actuel porté, montrant la continuité du tricot du pied jusqu’à la ceinture (modèle allemand).',
        credit: 'Photographie : Tobias ToMar Maier, CC BY-SA 3.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DESSOUS', 'SRC_MAD_PARIS', 'SRC_STEELE']
  },
  {
    id: 'GAR_CARMAGNOLE',
    name: 'Carmagnole',
    category: 'vestes',
    periodIds: ['PER_REVOLUTION_DIRECTOIRE'],
    century: 18,
    audience: ['homme'],
    eraDates: 'vers 1792 – 1795',
    definition: 'Veste courte de drap à larges revers et à col rabattu, portée par les ouvriers et artisans, que les sans-culottes parisiens adoptent comme signe d’appartenance révolutionnaire ; le mot désigne aussi la chanson et la ronde de 1792.',
    anatomicalRole: 'Couvre le buste jusqu’à la taille ou aux hanches sans les longues basques de l’habit aristocratique, ce qui laisse les bras et les jambes libres pour le travail.',
    constructionDetails: 'Veste droite à une ou deux rangées de boutons, col rabattu et revers larges, manches étroites, sans basques ; souvent en drap grossier bleu, brun ou rayé. Elle se porte avec le pantalon de sans-culotte, le gilet, le bonnet rouge et les sabots.',
    materials: ['Drap de laine ordinaire', 'Toile de chanvre ou de coton rayée', 'Boutons de corne ou de métal'],
    socialContext: 'Le nom viendrait des ouvriers piémontais de Carmagnola venus travailler en France. En 1792–1794, porter la carmagnole, le pantalon et le bonnet rouge affiche l’égalité et l’opposition à la culotte et à l’habit de l’Ancien Régime ; même les jeunes bourgeois « muscadins » en reprennent la coupe avec des tissus fins.',
    evolution: 'Vêtement d’ouvrier avant 1789, elle devient politique sous la Terreur puis perd ce sens après Thermidor (1794) ; sa coupe courte annonce la veste d’ouvrier et le bourgeron du XIXe siècle.',
    silhouetteEffect: 'Silhouette masculine courte et droite, sans basques, qui rompt avec l’habit à la française.',
    images: [
      {
        id: 'IMG_GAR_CARMAGNOLE',
        title: 'Projets de costumes et « muscadin en carmagnole », gouache découpée (1789–1794)',
        author: 'Jean-Baptiste Lesueur',
        year: 'entre 1789 et 1794',
        institution: 'Musée Carnavalet – Histoire de Paris (Paris Musées)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Trois_projets_de_costumes_masculins_et_muscadin_en_carmagnole._D.9089.jpg',
        imageUrl: '/images/historical/carmagnole_lesueur_carnavalet.jpg',
        caption: 'Au centre droit, le « muscadin en carmagnole » : veste courte bleue à revers, gilet clair et pantalon ; à droite, un officier municipal proclame une loi.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_RACINET', 'SRC_QUICHERAT', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_BLOUSE_OUVRIERE',
    name: 'Blouse ouvrière et paysanne',
    category: 'vestes',
    periodIds: ['PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['homme'],
    eraDates: 'vers 1800 – 1914',
    definition: 'Ample sarrau de toile bleue, enfilé par la tête et froncé à l’encolure, porté par-dessus les vêtements par les paysans, rouliers, maquignons et ouvriers ; on l’appelle aussi biaude ou blaude selon les régions.',
    anatomicalRole: 'Protège les vêtements de la poussière et des salissures tout en laissant les bras libres, grâce à l’ampleur des fronces sur les épaules et des manches montées bas.',
    constructionDetails: 'Rectangles de toile assemblés sans pinces ; empiècement d’épaules et poignets froncés, souvent rehaussés de broderies blanches au point de chaînette ; fente d’encolure fermée par un ou deux boutons. La blouse du dimanche, lustrée et brodée, se distingue de celle du travail.',
    materials: ['Toile de coton ou de lin teinte à l’indigo', 'Toile de chanvre', 'Fil blanc de broderie'],
    socialContext: 'Au XIXe siècle, la blouse bleue est l’uniforme du peuple : les « blouses » s’opposent aux « habits noirs » de la bourgeoisie dans la presse et la caricature, et les insurgés de 1830, 1848 et 1871 sont souvent figurés en blouse. Les peintres réalistes, de Courbet à Cézanne, la représentent sur leurs modèles paysans.',
    evolution: 'Née du sarrau rural, elle gagne les villes avec les ouvriers venus des campagnes ; elle recule après 1900 au profit du bleu de travail en deux pièces, mais survit dans la blouse d’écolier et la blouse d’atelier.',
    silhouetteEffect: 'Silhouette ample et trapézoïdale, bleue, qui gomme la taille.',
    images: [
      {
        id: 'IMG_GAR_BLOUSE_OUVRIERE',
        title: 'Les Joueurs de cartes, Paul Cézanne (1890–1892)',
        author: 'Paul Cézanne',
        year: '1890 – 1892',
        institution: 'Barnes Foundation, Philadelphie / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cezanne_The_Card_Players_Barnes.jpg',
        imageUrl: '/images/historical/blouse_cezanne_joueurs_de_cartes.jpg',
        caption: 'Paysans provençaux peints par Cézanne : plusieurs portent la blouse ou la veste de travail bleues et le chapeau de feutre.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_RACINET', 'SRC_LELOIR', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_BLEU_DE_TRAVAIL',
    name: 'Bleu de travail',
    category: 'vestes',
    periodIds: ['PER_XX_1900_1910', 'PER_XX_1910_1920', 'PER_XX_1920_1930', 'PER_XX_1930_1940', 'PER_XX_1950_1960'],
    century: 20,
    audience: ['homme'],
    eraDates: 'vers 1850 – aujourd’hui (apogée 1900 – 1970)',
    definition: 'Ensemble de travail en toile de coton bleue, formé d’une veste droite à poches plaquées et d’un pantalon ou d’une salopette, porté par les ouvriers de l’industrie, les artisans et les mécaniciens.',
    anatomicalRole: 'Couvre tout le corps d’une toile solide et lavable, avec des poches pour les outils, sans gêner les gestes du travail.',
    constructionDetails: 'Veste courte à col chemise ou col cranté, boutonnage droit et trois ou quatre poches plaquées ; pantalon droit à poche à mètre ; coutures doublées et surpiquées ; toile sergée teinte à l’indigo puis aux colorants de synthèse.',
    materials: ['Toile de coton sergée (moleskine, « bleu de Chine »)', 'Coutil', 'Boutons de métal ou de corozo'],
    socialContext: 'Produit en série par des fabricants comme Adolphe Lafont à Lyon (maison fondée en 1844), le bleu devient l’uniforme du monde ouvrier ; il est au premier plan des grèves et des photographies du Front populaire en 1936. L’expression « col bleu » désigne encore les ouvriers.',
    evolution: 'Il remplace la blouse au tournant du XXe siècle, se diversifie en combinaison et en salopette, puis devient dans les années 1980 et 2010 une source d’inspiration pour la mode (veste de travail, « workwear »).',
    silhouetteEffect: 'Silhouette droite et pratique, bleue de la tête aux pieds.',
    images: [
      {
        id: 'IMG_GAR_BLEU_DE_TRAVAIL',
        title: 'Veste et pantalon bleus de travail (1950–1960), exposition du Musée de La Poste',
        author: 'FreCha (photographie)',
        year: '1950 – 1960 (photographie 2026)',
        institution: 'Musée de La Poste, Paris / Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Veste_et_pantalon_bleus.jpg',
        imageUrl: '/images/historical/bleus_de_travail_musee_poste.jpg',
        caption: 'Bleu de travail français des années 1950 en toile de coton, présenté dans l’exposition « Sous toutes les coutures. Le vêtement de travail ».',
        credit: 'Photographie : FreCha, CC BY-SA 4.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_STEELE', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_CASQUETTE_OUVRIERE',
    name: 'Casquette ouvrière (gavroche)',
    category: 'coiffures',
    periodIds: ['PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910', 'PER_XX_1910_1920', 'PER_XX_1920_1930', 'PER_XX_1930_1940'],
    century: 20,
    audience: ['homme', 'enfant'],
    eraDates: 'vers 1880 – 1950',
    definition: 'Casquette de drap à calotte plate ou en huit pans et à courte visière rigide, coiffure quotidienne des ouvriers, des titis parisiens et des coureurs cyclistes ; on la nomme aussi gavroche ou casquette de poulbot.',
    anatomicalRole: 'Couvre le haut du crâne et protège les yeux par sa visière, sans les bords larges du chapeau, ce qui la rend pratique à l’atelier et dans la foule.',
    constructionDetails: 'Calotte formée de huit triangles réunis par un bouton central, ou d’une pièce plate plus ou moins bouffante, montée sur un bandeau ; visière cartonnée recouverte de drap ; souvent en tweed ou en drap de laine.',
    materials: ['Drap de laine', 'Tweed et chevron', 'Velours côtelé', 'Carton pour la visière'],
    socialContext: 'Au tournant du siècle, la casquette signale l’ouvrier, comme le chapeau melon l’employé et le haut-de-forme le bourgeois. Elle coiffe les grévistes de 1936 et les gamins de Paris des cartes postales ; le nom de Gavroche vient du personnage des Misérables (1862).',
    evolution: 'Elle décline après 1950, quand la tête nue s’impose, puis revient en accessoire de style rétro dans les années 2010.',
    silhouetteEffect: 'Tête petite et ronde, visière basse sur les yeux : l’allure du titi parisien.',
    images: [
      {
        id: 'IMG_GAR_CASQUETTE_OUVRIERE',
        title: 'Casquette de type gavroche en tweed (photographie de 2015)',
        author: 'Nicolas Buffler (photographie)',
        year: '2015 (photographie)',
        institution: 'Wikimedia Commons',
        license: 'CC BY 2.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Casquette_de_type_Gavroche_sur_un_porte-manteau_(16187219968).jpg',
        imageUrl: '/images/historical/casquette_gavroche.jpg',
        caption: 'Casquette actuelle à huit pans et bouton central, qui reprend la forme de la casquette ouvrière du début du XXe siècle.',
        credit: 'Photographie : Nicolas Buffler, CC BY 2.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_BNF_GALLICA', 'SRC_STEELE']
  },
  {
    id: 'GAR_MARINIERE',
    name: 'Marinière',
    category: 'corsages',
    periodIds: ['PER_XIX_CRINOLINE', 'PER_XX_1910_1920', 'PER_XX_1920_1930', 'PER_XX_1980_1990'],
    century: 19,
    audience: ['femme', 'homme'],
    eraDates: '1858 – aujourd’hui',
    definition: 'Tricot de coton ou de laine à rayures horizontales bleues et blanches et à encolure bateau, d’abord sous-vêtement réglementaire des matelots de la Marine nationale, devenu un classique du vestiaire français.',
    anatomicalRole: 'Couvre le buste et les bras d’un tricot près du corps, chaud et souple, qui se porte sous la vareuse ou seul.',
    constructionDetails: 'Tricot jersey à rayures tissées dans la maille ; encolure bateau sans boutons, manches longues ou trois-quarts ; le modèle réglementaire de 1858 est décrit avec vingt et une rayures blanches et vingt ou vingt et une bleues.',
    materials: ['Jersey de coton', 'Tricot de laine', 'Rayures bleu marine et blanc écru'],
    socialContext: 'Adoptée par décret en 1858 pour les marins bretons, elle est portée par les pêcheurs puis par les estivants des stations balnéaires. Coco Chanel la porte à Deauville dans les années 1910–1920 ; Jean Paul Gaultier en fait sa signature en 1983.',
    evolution: 'Vêtement de travail de marin, elle devient vêtement de vacances, puis symbole de l’élégance « à la française » et de la mode unisexe ; des fabricants bretons comme Saint James et Armor Lux la produisent toujours.',
    silhouetteEffect: 'Buste graphique rayé, épaules élargies par l’encolure bateau.',
    images: [
      {
        id: 'IMG_GAR_MARINIERE',
        title: 'Marinière de la Marine nationale française',
        author: 'Claude Truong-Ngoc (photographie)',
        year: '2012 (photographie)',
        institution: 'Wikimedia Commons',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Marini%C3%A8re_de_la_Marine_nationale.JPG',
        imageUrl: '/images/historical/mariniere_marine_nationale.jpg',
        caption: 'Marinière réglementaire à encolure bateau et rayures bleues et blanches, encore portée par les marins français.',
        credit: 'Photographie : Claude Truong-Ngoc, CC BY-SA 3.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_GALLIERA', 'SRC_STEELE']
  },
  {
    id: 'GAR_COSTUME_BAIN_LAINE',
    name: 'Costume de bain en laine',
    category: 'robes',
    periodIds: ['PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910', 'PER_XX_1910_1920', 'PER_XX_1920_1930', 'PER_XX_1930_1940'],
    century: 19,
    audience: ['femme', 'homme'],
    eraDates: 'vers 1860 – 1940',
    definition: 'Tenue de bain en tricot ou en serge de laine : pour les femmes, une robe courte sur un pantalon bouffant, avec bas et souliers de bain ; pour les hommes, puis pour tous, un maillot d’une pièce à bretelles.',
    anatomicalRole: 'Couvre presque tout le corps pour respecter la pudeur sur la plage tout en permettant d’entrer dans l’eau ; la laine garde un peu de chaleur, mais s’alourdit une fois mouillée.',
    constructionDetails: 'Version féminine des années 1890 : corsage à col marin et manches courtes ou bouffantes, jupe au genou et culotte resserrée sous le genou, galons blancs décoratifs. Dans les années 1920, le maillot une pièce en tricot de laine côtelé, échancré aux bras, s’impose.',
    materials: ['Serge et flanelle de laine', 'Tricot de laine côtelé', 'Galons de coton blanc'],
    socialContext: 'Les bains de mer, recommandés par les médecins, se développent à Dieppe, Trouville, Biarritz puis sur la Côte d’Azur ; des cabines roulantes permettent d’entrer dans l’eau sans être vu. Avec les congés payés de 1936, la plage devient un loisir populaire.',
    evolution: 'La robe de bain raccourcit et s’allège jusqu’au maillot une pièce des années 1920 ; les fibres élastiques des années 1930 remplacent la laine, puis le bikini de 1946 bouleverse les règles.',
    silhouetteEffect: 'Silhouette encore habillée et marine, avec jupe courte et culotte bouffante, avant le corps dévoilé du XXe siècle.',
    images: [
      {
        id: 'IMG_GAR_COSTUME_BAIN_LAINE',
        title: 'Costume de bain féminin en laine à col marin (1890–1895)',
        author: 'Atelier anonyme (cliché The MET)',
        year: '1890 – 1895',
        institution: 'The Metropolitan Museum of Art (Costume Institute)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Bathing_suit_MET_1975.227.6_B.jpg',
        imageUrl: '/images/historical/costume_bain_laine_met_1890.jpg',
        caption: 'Costume de bain américain en laine noire : robe courte à col marin et culotte resserrée sous le genou, comme sur les plages normandes.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_STEELE']
  },
  {
    id: 'GAR_TENUE_TENNIS',
    name: 'Tenue de tennis féminine (Lenglen)',
    category: 'robes',
    periodIds: ['PER_XX_1910_1920', 'PER_XX_1920_1930'],
    century: 20,
    audience: ['femme'],
    eraDates: '1919 – années 1930',
    definition: 'Robe de sport blanche, sans manches et plissée, s’arrêtant sous le genou, portée avec un bandeau de tête par la championne française Suzanne Lenglen, qui rompt avec le corset et la jupe longue des joueuses d’avant 1914.',
    anatomicalRole: 'Libère les bras, les épaules et les jambes pour courir et frapper, sans corset ni jupon.',
    constructionDetails: 'Robe ou ensemble jupe plissée et chemisier sans manches en crêpe de soie ou en coton blanc, ceinture basse ; bandeau de tulle ou de soie noué sur la tête, bas roulés sous le genou, chaussures de toile.',
    materials: ['Crêpe de soie blanc', 'Toile de coton', 'Jersey', 'Tulle de soie pour le bandeau'],
    socialContext: 'À Wimbledon en 1919, Suzanne Lenglen fait scandale par sa tenue courte et ses bras nus ; à partir de 1921, elle est habillée par Jean Patou, qui ouvre ensuite une boutique de sport. Elle incarne la femme moderne et sportive des Années folles.',
    evolution: 'La jupe de tennis raccourcit encore dans les années 1930 (short de l’Américaine Alice Marble, jupe au-dessus du genou), tandis que le blanc reste obligatoire à Wimbledon.',
    silhouetteEffect: 'Silhouette droite et mobile, jambes et bras dégagés, proche de la ligne garçonne.',
    images: [
      {
        id: 'IMG_GAR_TENUE_TENNIS',
        title: 'Suzanne Lenglen en tenue de tennis, illustration de son livre « Le Tennis » (1925)',
        author: 'Suzanne Lenglen (livre, photographie anonyme)',
        year: 'vers 1925',
        institution: 'Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Lenglen_-_Le_Tennis_(page_10_crop).jpg',
        imageUrl: '/images/historical/tenue_tennis_lenglen.jpg',
        caption: 'Suzanne Lenglen en robe blanche à ceinture basse et bandeau, sur le court : la tenue qui a libéré le corps des joueuses.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_BNF_GALLICA', 'SRC_STEELE']
  },
  {
    id: 'GAR_POLO_LACOSTE',
    name: 'Polo (chemise Lacoste)',
    category: 'corsages',
    periodIds: ['PER_XX_1930_1940', 'PER_XX_1950_1960', 'PER_XX_1980_1990', 'PER_XXI_2010_2020'],
    century: 20,
    audience: ['femme', 'homme'],
    eraDates: 'fin des années 1920 (modèle) – 1933 (commercialisation) – aujourd’hui',
    definition: 'Chemise de sport en maille piquée de coton, à manches courtes, col souple et patte boutonnée, mise au point par le joueur de tennis français René Lacoste et ornée du crocodile brodé, l’un des premiers logos visibles sur un vêtement.',
    anatomicalRole: 'Laisse respirer le corps grâce à la maille aérée, libère les bras par les manches courtes et protège la nuque du soleil par le col relevable.',
    constructionDetails: 'Tricot « petit piqué » de coton ; col tricoté côtelé, patte de boutonnage à deux ou trois boutons, manches courtes à bord-côte, dos plus long que le devant pour rester rentré dans le pantalon.',
    materials: ['Maille petit piqué de coton', 'Col et bords-côtes tricotés', 'Crocodile brodé'],
    socialContext: 'Surnommé « l’Alligator » puis « le Crocodile » par la presse, René Lacoste porte sur les courts, à la fin des années 1920, une chemise en maille à manches courtes au lieu de la chemise tissée à manches longues. En 1933, il fonde avec le bonnetier André Gillier la société qui la commercialise en « petit piqué ».',
    evolution: 'Vêtement de tennis, puis de golf et de loisirs, le polo devient dans les années 1980 un signe du style « BCBG », puis est adopté par la culture hip-hop et le streetwear.',
    silhouetteEffect: 'Silhouette sportive et décontractée, entre chemise et tee-shirt.',
    images: [
      {
        id: 'IMG_GAR_POLO_LACOSTE',
        title: 'Polo Lacoste en petit piqué bleu clair (années 1990)',
        author: 'Quercus acuta (photographie)',
        year: 'années 1990 (photographie 2025)',
        institution: 'Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Vintage_90%27s_Lacoste_Polo_Shirt.jpg',
        imageUrl: '/images/historical/polo_lacoste_1990.jpg',
        caption: 'Polo Lacoste des années 1990, avec son col tricoté, sa patte à deux boutons et le crocodile brodé sur la poitrine.',
        credit: 'Photographie : Quercus acuta, CC BY-SA 4.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_FHCM', 'SRC_STEELE']
  },
  {
    id: 'GAR_JEAN_BAGGY',
    name: 'Jean baggy',
    category: 'pantalons',
    periodIds: ['PER_XX_1990_2000', 'PER_XXI_2000_2010', 'PER_XXI_2020_PRESENT'],
    century: 21,
    audience: ['femme', 'homme'],
    eraDates: 'années 1990 – 2000, retour dans les années 2020',
    definition: 'Jean très large et porté bas sur les hanches, venu de la culture hip-hop américaine, qui devient dans les années 1990–2000 l’uniforme des banlieues françaises et des amateurs de skate et de rap.',
    anatomicalRole: 'Laisse flotter les jambes dans un volume très ample ; la taille descend sous les hanches et l’entrejambe tombe bas, ce qui découvre le caleçon.',
    constructionDetails: 'Toile denim lourde, jambes droites très larges, taille surdimensionnée resserrée par une ceinture ; poches et surpiqûres décoratives, parfois logos brodés sur les poches arrière ; longueur qui tombe en accordéon sur la basket.',
    materials: ['Denim de coton brut ou délavé', 'Surpiqûres contrastées', 'Rivets et boutons métalliques'],
    socialContext: 'Associé aux rappeurs et aux marques américaines (Ecko, FUBU) puis françaises de streetwear, il affiche une appartenance générationnelle et urbaine, et suscite dans les années 2000 des débats sur la tenue des jeunes à l’école.',
    evolution: 'Détrôné vers 2005 par le jean slim, il revient au début des années 2020 avec la nostalgie des années 1990 et le goût des volumes amples.',
    silhouetteEffect: 'Bas du corps massif et flottant, taille abaissée, silhouette en « A » inversé avec un tee-shirt ample.',
    images: [
      {
        id: 'IMG_GAR_JEAN_BAGGY',
        title: 'Jean baggy noir de la marque Ecko Unlimited (vers 2008)',
        author: 'Ecko Unlimited (fabricant)',
        year: 'vers 2008',
        institution: 'Collection muséale néerlandaise / Wikimedia Commons',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Zwarte_korte_jeans,_baggy_fit_model,_merk_Ecko_Unlimited,_objectnr_86904-2(1).JPG',
        imageUrl: '/images/historical/jean_baggy_ecko.jpg',
        caption: 'Jean baggy court en denim noir, surpiqûres décoratives sur les poches : un modèle typique du streetwear des années 2000.',
        credit: 'Photographie de collection, CC BY-SA 3.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_STEELE', 'SRC_FHCM']
  },
  {
    id: 'GAR_PANTALON_CARGO',
    name: 'Pantalon cargo',
    category: 'pantalons',
    periodIds: ['PER_XX_1990_2000', 'PER_XXI_2000_2010', 'PER_XXI_2020_PRESENT'],
    century: 21,
    audience: ['femme', 'homme'],
    eraDates: 'années 1990 – 2000, retour dans les années 2020',
    definition: 'Pantalon de toile à larges poches plaquées à soufflet sur les cuisses, issu du treillis militaire, devenu une pièce de mode décontractée et unisexe.',
    anatomicalRole: 'Laisse une grande liberté de mouvement et permet de porter des objets sur les cuisses sans sac.',
    constructionDetails: 'Toile de coton sergée ou ripstop, coupe droite ou ample ; poches à soufflet fermées par un rabat boutonné ou à pression sur les côtés des cuisses ; parfois genoux renforcés et chevilles serrées par un cordon.',
    materials: ['Sergé de coton', 'Toile ripstop', 'Boutons-pression'],
    socialContext: 'Né du battledress britannique et du treillis américain, il passe des surplus militaires au vestiaire des jeunes, des skateurs et de la musique électronique, puis à la mode féminine du début des années 2000.',
    evolution: 'Démodé après 2005, il revient dans les années 2020 en version féminine taille basse ou large, dans la vague de nostalgie des années 2000.',
    silhouetteEffect: 'Silhouette utilitaire et volumineuse aux hanches et aux cuisses.',
    images: [
      {
        id: 'IMG_GAR_PANTALON_CARGO',
        title: 'Pantalon cargo kaki à poches plaquées',
        author: 'Ocdp (photographie)',
        year: '2013 (photographie)',
        institution: 'Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cargo_pants_001.jpg',
        imageUrl: '/images/historical/pantalon_cargo.jpg',
        caption: 'Pantalon cargo vert olive suspendu, avec ses poches à rabat sur les cuisses héritées du treillis militaire.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_STEELE', 'SRC_FHCM']
  },
  {
    id: 'GAR_JEAN_TAILLE_BASSE',
    name: 'Jean taille basse',
    category: 'pantalons',
    periodIds: ['PER_XXI_2000_2010'],
    century: 21,
    audience: ['femme'],
    eraDates: 'vers 1996 – 2008',
    definition: 'Jean ajusté dont la ceinture descend très bas sous le nombril, parfois au ras des hanches, pièce emblématique de la mode féminine du début des années 2000.',
    anatomicalRole: 'Dégage le ventre et le haut des hanches, souvent associé à un haut court ; il épouse les fesses et les cuisses avant de s’évaser ou de rester droit.',
    constructionDetails: 'Montant très court (souvent moins de 20 cm), ceinture étroite, denim extensible avec élasthanne ; jambes bootcut ou évasées, délavages et effets usés.',
    materials: ['Denim de coton avec élasthanne', 'Délavages et effets usés', 'Rivets et ceinture cloutée'],
    socialContext: 'Lancé par le pantalon « bumster » d’Alexander McQueen (1996), il envahit les magasins au tournant du siècle et marque l’esthétique des chanteuses pop et de la télévision des années 2000.',
    evolution: 'Remplacé vers 2008–2010 par le jean taille haute, il revient brièvement dans les années 2020 avec la mode dite « Y2K ».',
    silhouetteEffect: 'Buste allongé, ventre découvert, hanches soulignées.',
    images: [
      {
        id: 'IMG_GAR_JEAN_TAILLE_BASSE',
        title: 'Jean taille basse porté au milieu des années 2000',
        author: 'Dániel Bagó (photographie)',
        year: '2006',
        institution: 'Wikimedia Commons',
        license: 'CC BY-SA 2.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Low-rise_jeans_in_the_mid-2000s.jpg',
        imageUrl: '/images/historical/jean_taille_basse_2000s.jpg',
        caption: 'Jean délavé à taille très basse et haut court, vus de dos : la silhouette typique de 2006.',
        credit: 'Photographie : Dániel Bagó, CC BY-SA 2.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_STEELE', 'SRC_MAD_PARIS', 'SRC_FHCM']
  },
  {
    id: 'GAR_COSTUME_SLIM',
    name: 'Costume slim',
    category: 'vestes',
    periodIds: ['PER_XXI_2000_2010', 'PER_XXI_2010_2020'],
    century: 21,
    audience: ['homme'],
    eraDates: '2001 – années 2010',
    definition: 'Costume masculin très étroit, à épaules naturelles, veste courte aux revers fins et pantalon cigarette, popularisé par Hedi Slimane chez Dior Homme au début des années 2000.',
    anatomicalRole: 'Serre le corps au plus près, sans rembourrage d’épaules, et raccourcit la veste et le pantalon pour allonger la silhouette.',
    constructionDetails: 'Veste à un ou deux boutons, emmanchures hautes, revers étroits, taille cintrée et basques courtes ; pantalon à taille basse et jambe étroite coupée au-dessus de la chaussure ; cravate fine.',
    materials: ['Laine peignée légère', 'Mohair', 'Doublure de soie ou de viscose'],
    socialContext: 'Né de l’influence du rock et de la jeunesse londonienne, le costume de Dior Homme (2001–2007) impose un corps masculin mince et jeune ; la grande distribution le diffuse partout dans les années 2010.',
    evolution: 'À partir de la fin des années 2010, il cède la place aux costumes plus amples et aux coupes fluides.',
    silhouetteEffect: 'Silhouette verticale, fine et nerveuse, à l’opposé des épaules larges des années 1980.',
    images: [
      {
        id: 'IMG_GAR_COSTUME_SLIM',
        title: 'Schéma pédagogique du costume slim',
        author: 'Modor (schéma original)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/costume_slim_schema.svg',
        caption: 'Schéma original Modor : épaules étroites, veste courte cintrée, revers et cravate fins, pantalon cigarette.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_FHCM', 'SRC_MAD_PARIS', 'SRC_STEELE']
  },
  {
    id: 'GAR_STREETWEAR_LUXE',
    name: 'Streetwear de luxe',
    category: 'vestes',
    periodIds: ['PER_XXI_2010_2020', 'PER_XXI_2020_PRESENT'],
    century: 21,
    audience: ['femme', 'homme'],
    eraDates: 'années 2010 – aujourd’hui',
    definition: 'Rencontre des codes vestimentaires de la rue (sweat à capuche, baskets, parka, logos) et des maisons de luxe parisiennes, qui en font des pièces de défilé vendues au prix de la couture.',
    anatomicalRole: 'Privilégie les volumes amples et confortables, les superpositions et les vêtements de sport portés en ville.',
    constructionDetails: 'Sweats, tee-shirts et vestes oversize, parkas techniques, pantalons de survêtement ; logos et messages imprimés, collaborations entre marques ; fabrication de luxe et séries limitées.',
    materials: ['Molleton de coton', 'Nylon technique', 'Cuir', 'Impressions et broderies de logos'],
    socialContext: 'Balenciaga sous Demna (2015–2025) et Louis Vuitton homme sous Virgil Abloh (2018–2021) font entrer la culture hip-hop, le skate et les baskets dans les défilés parisiens ; la collaboration Louis Vuitton × Supreme de 2017 en est un symbole.',
    evolution: 'Dominant dans les années 2010, le mouvement se poursuit dans les années 2020, concurrencé par le retour d’une élégance plus classique (« quiet luxury »).',
    silhouetteEffect: 'Silhouette ample et décontractée, centrée sur la basket et le logo.',
    images: [
      {
        id: 'IMG_GAR_STREETWEAR_LUXE',
        title: 'Virgil Abloh à la Paris Fashion Week automne-hiver 2019',
        author: 'Myles Kalus Anak Jihem (photographie)',
        year: '2019',
        institution: 'Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Virgil_Abloh_Paris_Fashion_Week_Autumn_Winter_2019.jpg',
        imageUrl: '/images/historical/streetwear_luxe_abloh_2019.jpg',
        caption: 'Virgil Abloh, directeur artistique de Louis Vuitton homme, en parka militaire doublée orange et tee-shirt : l’allure streetwear du luxe parisien.',
        credit: 'Photographie : Myles Kalus Anak Jihem, CC BY-SA 4.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_FHCM', 'SRC_MAD_PARIS', 'SRC_STEELE']
  },
  {
    id: 'GAR_CHIQUITO',
    name: 'Sac Le Chiquito (Jacquemus)',
    category: 'accessoires',
    periodIds: ['PER_XXI_2010_2020', 'PER_XXI_2020_PRESENT'],
    century: 21,
    audience: ['femme'],
    eraDates: '2018 – aujourd’hui',
    definition: 'Sac miniature en cuir à poignée unique, présenté par Simon Porte Jacquemus dans sa collection « La Bomba » (printemps-été 2018) puis décliné en très petits formats, devenu l’un des accessoires les plus photographiés des réseaux sociaux.',
    anatomicalRole: 'Se tient entre deux doigts ou au creux de la main ; il contient à peine une carte ou un rouge à lèvres.',
    constructionDetails: 'Petit sac trapèze en cuir lisse ou grainé, poignée rigide, rabat ou fermeture à pression, plaque métallique portant le nom de la marque ; existe en « mini » et en « micro ».',
    materials: ['Cuir de veau lisse ou grainé', 'Plaque de métal doré', 'Doublure de cuir'],
    socialContext: 'Pensé autant pour l’image que pour l’usage, il illustre la place d’Instagram dans la mode des années 2010 : un objet immédiatement reconnaissable, drôle, et plus abordable qu’un vêtement de créateur.',
    evolution: 'Son succès lance la mode des sacs miniatures chez d’autres maisons et fait de Jacquemus une marque connue dans le monde entier.',
    silhouetteEffect: 'Contraste ludique entre une silhouette souvent ample et un accessoire minuscule.',
    images: [
      {
        id: 'IMG_GAR_CHIQUITO',
        title: 'Schéma pédagogique du sac Le Chiquito',
        author: 'Modor (schéma original)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/chiquito_schema.svg',
        caption: 'Schéma original Modor : sac trapèze à poignée unique, à l’échelle d’une main (environ 12 cm).',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_FHCM', 'SRC_MAD_PARIS', 'SRC_GALLIERA']
  },
  {
    id: 'GAR_PIECE_UPCYCLEE',
    name: 'Pièce upcyclée',
    category: 'robes',
    periodIds: ['PER_XXI_2010_2020', 'PER_XXI_2020_PRESENT'],
    century: 21,
    audience: ['femme', 'homme'],
    eraDates: 'années 2000 – aujourd’hui',
    definition: 'Vêtement neuf fabriqué à partir de textiles existants — chutes de production, vêtements anciens, linge de maison — pour réduire les déchets de la mode ; on parle aussi de « surcyclage ».',
    anatomicalRole: 'Sa forme dépend des matériaux récupérés ; il assemble souvent des morceaux de tissus différents.',
    constructionDetails: 'Patchwork de pièces découpées, réemploi de chutes de fabrication ou de vêtements démontés, coutures apparentes ; chaque pièce est souvent unique ou produite en petite série.',
    materials: ['Chutes de production', 'Vêtements et linge anciens', 'Textiles techniques récupérés'],
    socialContext: 'Annoncé par les expériences de Martin Margiela dans les années 1990, le mouvement prend de l’ampleur avec la prise de conscience écologique : en France, Marine Serre en fait une méthode industrielle (« Regen ») et la loi anti-gaspillage de 2020 interdit la destruction des invendus.',
    evolution: 'D’abord marginal, il est repris par les grandes maisons et les enseignes dans les années 2020, avec le risque d’un simple argument de communication.',
    silhouetteEffect: 'Silhouette composite, marquée par les contrastes de matières et de motifs.',
    images: [
      {
        id: 'IMG_GAR_PIECE_UPCYCLEE',
        title: 'Robe « Unity » de From Somewhere, faite de chutes de maillots Speedo (2012)',
        author: 'Orsola de Castro et Rebecca Jayne Taylor (From Somewhere)',
        year: '2012',
        institution: 'RISD Museum, Providence / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:2012_From_Somewhere_%22Unity_dress%22_made_using_Speedo_Fastskin_offcuts_02.jpg',
        imageUrl: '/images/historical/piece_upcyclee_from_somewhere_2012.jpg',
        caption: 'Robe longue assemblée à partir de chutes de tissu technique de maillots de bain : un exemple de surcyclage (marque londonienne).',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_GALLIERA', 'SRC_FHCM']
  },
  {
    id: 'GAR_COSTUME_NON_GENRE',
    name: 'Costume fluide non genré',
    category: 'vestes',
    periodIds: ['PER_XXI_2020_PRESENT'],
    century: 21,
    audience: ['femme', 'homme'],
    eraDates: 'années 2010 – aujourd’hui',
    definition: 'Costume ample et souple, coupé selon le même patron pour toutes les personnes, qui efface les différences traditionnelles entre tailleur féminin et costume masculin.',
    anatomicalRole: 'Ne marque ni la taille, ni les épaules, ni la poitrine : le vêtement tombe librement autour du corps.',
    constructionDetails: 'Veste longue non cintrée à épaules tombantes, pantalon large à taille haute et plis ; tailles communes plutôt que rayons femme et homme ; tissus fluides.',
    materials: ['Laine froide fluide', 'Crêpe', 'Lin et coton lavés'],
    socialContext: 'Héritier du smoking féminin d’Yves Saint Laurent (1966) et des créateurs japonais des années 1980, il répond aux débats des années 2010–2020 sur l’identité de genre ; plusieurs maisons parisiennes présentent des défilés mixtes.',
    evolution: 'Il s’inscrit dans une tendance durable aux coupes amples et au vestiaire partagé.',
    silhouetteEffect: 'Silhouette verticale et ample, qui ne souligne aucune forme du corps.',
    images: [
      {
        id: 'IMG_GAR_COSTUME_NON_GENRE',
        title: 'Schéma pédagogique du costume fluide non genré',
        author: 'Modor (schéma original)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/costume_fluide_schema.svg',
        caption: 'Schéma original Modor : veste longue sans cintrage, épaules tombantes, pantalon large à taille haute.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_FHCM', 'SRC_MAD_PARIS', 'SRC_STEELE']
  },
  {
    id: 'GAR_ROBE_POLONAISE',
    name: 'Robe à la polonaise',
    category: 'robes',
    periodIds: ['PER_ROCOCO_XVIII'],
    century: 18,
    audience: ['femme'],
    eraDates: 'vers 1772 – 1785',
    definition: 'Robe de la fin du règne de Louis XV et du début de celui de Louis XVI dont la jupe de dessus est relevée en trois pans bouffants par des cordons ou des boucles intérieures, laissant voir un jupon plus court, souvent d’une autre couleur.',
    anatomicalRole: 'Dégage les pieds et les chevilles pour la marche tout en donnant du volume aux hanches et à l’arrière, sans recourir aux grands paniers de cour.',
    constructionDetails: 'Corsage ajusté, fermé devant ou ouvert sur une pièce d’estomac, manches en sabot ou aux coudes ; jupe de dessus coupée d’une pièce avec le corsage dans le dos et relevée par deux ou trois cordons coulissés dans des anneaux cousus à l’intérieur ; jupon à la cheville, souvent garni de volants. De petits paniers ou un « cul » rembourré soutiennent les bouillonnés.',
    materials: [
      'Taffetas de soie peint ou broché',
      'Toile de coton imprimée (indienne)',
      'Lin',
      'Cordons et rubans de soie'
    ],
    socialContext: 'Mode de la promenade et de la campagne, appréciée pour sa liberté de mouvement, elle accompagne le goût pour la vie champêtre dans l’entourage de Marie-Antoinette. Son nom reprend la mode des références exotiques ou politiques (partage de la Pologne en 1772) sans lien prouvé avec un costume polonais.',
    evolution: 'Elle succède à la robe retroussée dans les poches, puis cède la place vers 1785 à la robe à l’anglaise et à la lévite, plus simples ; le principe de la jupe relevée revient en 1870 avec la robe « polonaise » à tournure du Second Empire finissant.',
    silhouetteEffect: 'Silhouette courte et vive, aux trois bouillonnés arrondis sur les hanches et l’arrière.',
    images: [
      {
        id: 'IMG_GAR_ROBE_POLONAISE',
        title: 'Robe à la polonaise en coton imprimé, France (vers 1780)',
        author: 'Anonyme (France)',
        year: 'vers 1780',
        institution: 'The Metropolitan Museum of Art, New York (Costume Institute) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Robe_%C3%A0_la_Polonaise_MET_1976.146ab_TQ.jpg',
        imageUrl: '/images/historical/robe_polonaise_met_1976.jpg',
        caption: 'Robe française conservée au Met (inv. 1976.146a–b) : la jupe de dessus relevée forme des bouillonnés au-dessus d’un jupon clair.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_LELOIR', 'SRC_QUICHERAT']
  },
  {
    id: 'GAR_LEVITE',
    name: 'Lévite',
    category: 'robes',
    periodIds: ['PER_ROCOCO_XVIII'],
    century: 18,
    audience: ['femme'],
    eraDates: 'vers 1779 – 1790',
    definition: 'Robe-redingote ample et enveloppante, à col châle ou à revers et à longues manches, souvent serrée à la taille par une écharpe, qui introduit une mode d’intérieur plus confortable à la fin de l’Ancien Régime.',
    anatomicalRole: 'Enveloppe le corps d’une seule pièce fluide, fermée devant, sans pièce d’estomac ni paniers importants ; elle laisse le buste moins contraint que la robe à la française.',
    constructionDetails: 'Robe croisée ou fermée devant, à grand col rabattu ou à revers, manches longues et étroites, jupe ample avec une légère traîne ; le dos garde parfois des plis plats. Une ceinture ou une écharpe nouée marque la taille. Les gravures de la « Gallerie des Modes » décrivent la lévite « simple », « à la turque » ou « à queue de singe ».',
    materials: ['Taffetas et satin de soie unis', 'Mousseline et toile de coton', 'Écharpes de soie ou de gaze'],
    socialContext: 'Son nom évoque les vêtements des lévites (prêtres) de la tragédie « Athalie » de Racine, jouée en 1779. Portée par Marie-Antoinette pendant sa grossesse, elle diffuse l’idée d’une robe ample et sans contrainte, dans l’esprit des écrits de Rousseau sur le naturel.',
    evolution: 'Avec la robe-chemise (gaulle) et la redingote féminine, elle prépare la simplification des années 1790 ; son ampleur et sa ceinture haute annoncent la robe de l’Empire.',
    silhouetteEffect: 'Silhouette longue et enveloppante, moins large aux hanches, marquée d’une ceinture.',
    images: [
      {
        id: 'IMG_GAR_LEVITE',
        title: 'Lévite simple vue par derrière, « Gallerie des Modes et Costumes Français » (1780)',
        author: 'Gallerie des Modes et Costumes Français (éd. Esnauts et Rapilly)',
        year: '1780',
        institution: 'Rijksmuseum, Amsterdam / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gallerie_des_Modes_et_Costumes_Fran%C3%A7ais,_1780,_jj_197_L%C3%A9vite_simple_vue_par_derri%C3%A8r_(..),_RP-P-2009-2113.jpg',
        imageUrl: '/images/historical/levite_gallerie_modes_1780.jpg',
        caption: 'Gravure de mode coloriée : la lévite vue de dos, longue et unie, serrée à la taille par une écharpe.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BNF_GALLICA', 'SRC_LELOIR', 'SRC_RACINET']
  },
  {
    id: 'GAR_ROBE_BAL_ROMANTIQUE',
    name: 'Robe de bal romantique',
    category: 'robes',
    periodIds: ['PER_XIX_ROMANTISME'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1825 – 1845',
    definition: 'Robe du soir de la Restauration et de la monarchie de Juillet, au large décolleté dégageant les épaules, aux manches courtes bouffantes et à la jupe évasée en cloche, raccourcie à la cheville pour la danse.',
    anatomicalRole: 'Élargit les épaules et les hanches pour faire paraître la taille, revenue à sa place naturelle, très fine ; la jupe courte laisse voir les escarpins et les pas de danse.',
    constructionDetails: 'Corsage baleiné décolleté « en bateau », souvent drapé en biais sur la poitrine (berthe) ; manches « à gigot » ou « béret » soutenues de coussinets ; jupe froncée sur plusieurs jupons empesés, garnie de fleurs, de rubans ou de volants de tulle. Se porte avec un corset, des gants longs, un éventail et une coiffure « à la girafe » ornée de fleurs.',
    materials: ['Gaze et tulle de soie', 'Satin et crêpe', 'Mousseline brodée', 'Fleurs artificielles et rubans'],
    socialContext: 'Les bals de la cour, de l’Opéra et des salons bourgeois rythment la saison mondaine ; la valse et le galop, danses rapides, demandent une jupe plus courte. Les revues comme « La Mode » ou le « Petit Courrier des Dames » diffusent chaque semaine des gravures de toilettes de bal.',
    evolution: 'Les manches gigot s’effondrent vers 1836, le décolleté descend sur les épaules et la jupe s’allonge et s’élargit jusqu’à la crinoline de 1856 (voir la robe de bal à crinoline).',
    silhouetteEffect: 'Silhouette en sablier horizontal : épaules et jupe larges, taille de guêpe.',
    images: [
      {
        id: 'IMG_GAR_ROBE_BAL_ROMANTIQUE',
        title: 'Toilette de bal, « La Mode », planche 105 (1830)',
        author: 'La Mode (revue)',
        year: '1830',
        institution: 'Rijksmuseum, Amsterdam / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:La_Mode,_1830,_Pl._105_Toilette_de_Bal,_RP-P-2009-3027.jpg',
        imageUrl: '/images/historical/toilette_bal_la_mode_1830.jpg',
        caption: 'Gravure de mode de 1830 : robe de bal à manches bouffantes et jupe en cloche raccourcie, aux côtés d’un cavalier en habit.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BNF_GALLICA', 'SRC_MAD_PARIS', 'SRC_RACINET']
  },
  {
    id: 'GAR_CHEMISE_GARIBALDI',
    name: 'Chemise Garibaldi',
    category: 'corsages',
    periodIds: ['PER_XIX_CRINOLINE'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1860 – 1870',
    definition: 'Corsage féminin ample en laine ou en mérinos, souvent rouge, aux manches bouffantes resserrées aux poignets, inspiré des chemises rouges des volontaires de Giuseppe Garibaldi et porté avec une jupe séparée.',
    anatomicalRole: 'Couvre le buste d’une pièce souple, blousante au-dessus de la ceinture, sans baleines ; elle permet de dissocier le haut et le bas de la tenue de jour.',
    constructionDetails: 'Corsage coupé droit, froncé à l’encolure et à la taille, boutonné devant ; col petit ou rond, manches amples montées bas et resserrées par un poignet ; garni de soutaches ou de galons noirs. Se porte rentré dans une jupe à crinoline, avec une ceinture ou une petite veste « zouave ».',
    materials: [
      'Mérinos ou flanelle de laine rouge',
      'Cachemire de laine',
      'Soutache et galons noirs',
      'Boutons de jais ou de métal'
    ],
    socialContext: 'L’expédition des Mille (1860) rend Garibaldi très populaire en France et en Angleterre ; les femmes adoptent sa chemise rouge comme tenue de jour pratique et à la mode, pour la campagne, les bains de mer ou la maison. C’est l’un des premiers « hauts » féminins indépendants de la robe.',
    evolution: 'Elle ouvre la voie à la blouse et au chemisier, qui s’imposent à la fin du siècle avec le chemisier de la « Gibson girl » (voir cette fiche).',
    silhouetteEffect: 'Haut ample et blousant, rouge vif, au-dessus d’une jupe large et sombre.',
    images: [
      {
        id: 'IMG_GAR_CHEMISE_GARIBALDI',
        title: 'Garibaldi et Anita défendant Rome en 1849, illustration de Tancredi Scarpelli (vers 1929)',
        author: 'Tancredi Scarpelli',
        year: 'vers 1929',
        institution: 'Wikimedia Commons (illustration de « Storia d’Italia », Nerbini)',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Garibaldi_and_his_wife,_Anita,_defending_Rome_in_1849.jpg',
        imageUrl: '/images/historical/garibaldi_chemise_rouge_scarpelli.jpg',
        caption: 'Illustration rétrospective : Garibaldi et ses volontaires en chemise rouge, modèle du corsage féminin à la mode vers 1860.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_STEELE', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_ROBE_DE_VISITE',
    name: 'Robe de visite',
    category: 'robes',
    periodIds: ['PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1850 – 1890',
    definition: 'Toilette d’après-midi, fermée et à manches longues, portée pour les visites de politesse, les « jours » où l’on reçoit et les sorties en voiture ; plus riche que la robe du matin, elle reste plus couverte que la robe du soir.',
    anatomicalRole: 'Couvre le cou, les bras et la gorge tout en affirmant la silhouette de l’époque : crinoline puis tournure à l’arrière.',
    constructionDetails: 'Corsage montant, baleiné et boutonné, souvent prolongé en basques ; manches longues garnies aux poignets ; jupe drapée ou volantée, avec une légère traîne. On l’accompagne d’un chapeau, de gants, d’un manteau court ou d’un mantelet et d’une ombrelle. L’exemple du Met, par Émile Pingat (vers 1872), associe soie brune et ornements de passementerie.',
    materials: ['Faille et taffetas de soie', 'Velours', 'Passementerie, franges et nœuds'],
    socialContext: 'Sous le Second Empire et la IIIe République, la journée d’une femme de la bourgeoisie est découpée en toilettes : robe du matin, de promenade, de visite, de dîner, de bal. La robe de visite montre son rang sans ostentation ; les grands couturiers (Worth, Pingat) en font une spécialité.',
    evolution: 'La distinction se simplifie au début du XXe siècle avec le tailleur et la « robe d’après-midi », ancêtre de la robe de cocktail.',
    silhouetteEffect: 'Silhouette fermée et élégante, volume reporté à l’arrière dans les années 1870.',
    images: [
      {
        id: 'IMG_GAR_ROBE_DE_VISITE',
        title: 'Robe de visite par Émile Pingat (vers 1872)',
        author: 'Émile Pingat',
        year: 'vers 1872',
        institution: 'The Metropolitan Museum of Art, New York (Costume Institute) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Visiting_dress_MET_25.200ab_F.jpg',
        imageUrl: '/images/historical/robe_visite_pingat_1872.jpg',
        caption: 'Robe de visite parisienne en soie brune et or, garnie de franges et de nœuds, de la maison Pingat.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_STEELE']
  },
  {
    id: 'GAR_ROBE_DE_PROMENADE',
    name: 'Robe de promenade',
    category: 'robes',
    periodIds: ['PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1850 – 1900',
    definition: 'Toilette de jour destinée à la marche dans les rues, les jardins publics et les nouveaux boulevards, plus courte et plus solide que la robe de visite, souvent accompagnée d’une jaquette assortie.',
    anatomicalRole: 'Laisse les pieds libres pour marcher (jupe au ras du sol ou à la cheville) tout en couvrant entièrement le corps, selon la bienséance de l’époque.',
    constructionDetails: 'Corsage montant et ajusté ou jaquette courte, boutonnage devant ; jupe sans traîne, parfois relevée par des cordons intérieurs pour éviter la boue ; garnitures de galons et de soutaches. Se porte avec bottines, chapeau, gants et ombrelle. L’exemple du Met, signé Pingat (vers 1888), montre une robe à tournure en lainage sombre brodé.',
    materials: ['Lainages (cachemire, serge, drap léger)', 'Faille de soie', 'Galons et broderies de soutache'],
    socialContext: 'Les grands travaux d’Haussmann créent des trottoirs, des squares et des boulevards où l’on se montre ; la promenade devient une activité mondaine. Les revues de mode proposent des « toilettes de promenade » distinctes des toilettes de maison ou de soirée.',
    evolution: 'Elle se raccourcit et se simplifie avec le costume tailleur (années 1880–1890), qui finit par la remplacer.',
    silhouetteEffect: 'Silhouette nette et pratique, au volume modéré à l’arrière.',
    images: [
      {
        id: 'IMG_GAR_ROBE_DE_PROMENADE',
        title: 'Robe de promenade par Émile Pingat (vers 1888)',
        author: 'Émile Pingat',
        year: 'vers 1888',
        institution: 'The Metropolitan Museum of Art, New York (Costume Institute) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Promenade_dress_MET_70.53.1_(2440).jpeg',
        imageUrl: '/images/historical/robe_promenade_pingat_1888.jpg',
        caption: 'Robe de promenade parisienne à tournure, en lainage sombre richement brodé.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_CHEMISIER_GIBSON',
    name: 'Chemisier « Gibson girl »',
    category: 'corsages',
    periodIds: ['PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1890 – 1910',
    definition: 'Chemisier féminin à col montant ou col marin et manches bouffantes, rentré dans une jupe unie en cloche, popularisé par les dessins de la « Gibson girl » de l’illustrateur américain Charles Dana Gibson et adopté par les jeunes femmes actives en France comme ailleurs.',
    anatomicalRole: 'Sépare le haut et le bas de la tenue ; le chemisier blousant sur le devant accentue la poitrine portée en avant par le corset « droit devant » des années 1900.',
    constructionDetails: 'Chemisier en coton ou en lin blanc, plastron plissé ou à entre-deux de dentelle, col montant baleiné ou col marin, manches gigot puis bouffantes aux poignets ; cravate ou nœud ; jupe en cloche évasée au bas, souvent en lainage sombre, tenue par une ceinture.',
    materials: ['Batiste et linon de coton', 'Lin', 'Dentelle et broderie anglaise', 'Jupe en serge ou en cheviotte'],
    socialContext: 'Associée aux employées de bureau, vendeuses, institutrices et étudiantes, la tenue chemisier-jupe est pratique, peu coûteuse et se lave facilement ; elle accompagne la pratique de la bicyclette et du tennis. Elle incarne l’image de la « femme nouvelle » de la Belle Époque.',
    evolution: 'Héritier de la chemise Garibaldi, le chemisier devient une pièce de base du vestiaire féminin ; il se simplifie après 1910 et se porte avec le tailleur.',
    silhouetteEffect: 'Buste blousant en S, taille fine, jupe évasée en corolle.',
    images: [
      {
        id: 'IMG_GAR_CHEMISIER_GIBSON',
        title: 'Jeune femme en chemisier à col marin et jupe sombre, photographie de Charles Elliott Gill (années 1910)',
        author: 'Charles Elliott Gill',
        year: 'années 1910',
        institution: 'Missouri State Archives / Wikimedia Commons',
        license: 'No restrictions',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Historic_Fashion_-_1910s_-_49233107183.jpg',
        imageUrl: '/images/historical/chemisier_shirtwaist_1910s.jpg',
        caption: 'Coiffure « Gibson girl », chemisier à col marin et cravate, jupe sombre : la tenue chemisier-jupe des jeunes femmes actives.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_STEELE', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_ROBE_DELPHOS',
    name: 'Robe Delphos',
    category: 'robes',
    periodIds: ['PER_XX_1900_1910', 'PER_XX_1910_1920', 'PER_XX_1920_1930', 'PER_XX_1930_1940'],
    century: 20,
    audience: ['femme'],
    eraDates: 'brevet 1909 – vers 1950',
    definition: 'Robe-colonne en soie finement plissée, créée par Mariano Fortuny (voir sa fiche créateur) et son épouse Henriette Negrin à Venise, inspirée du chiton de l’« Aurige de Delphes » ; elle tombe droit, sans corset, et se vend en France dans la boutique Fortuny de Paris.',
    anatomicalRole: 'Épouse le corps sans le contraindre : le plissé élastique s’adapte à la morphologie et dessine la silhouette, sans aucun baleinage.',
    constructionDetails: 'Plusieurs lés de satin ou de taffetas de soie plissés selon un procédé breveté par Fortuny (1909), cousus en tube, resserrés à l’encolure et aux emmanchures par un cordon de soie ; perles de verre de Murano aux coutures latérales pour lester le tissu. La robe se roule en écheveau pour être rangée et reprend ses plis.',
    materials: ['Satin et taffetas de soie plissés et teints', 'Perles de verre de Murano', 'Cordons de soie'],
    socialContext: 'Portée d’abord comme robe d’intérieur par des femmes d’avant-garde (artistes, danseuses comme Isadora Duncan, collectionneuses), elle devient une robe du soir recherchée ; Marcel Proust la fait porter à Albertine dans « À la recherche du temps perdu ».',
    evolution: 'Fabriquée presque sans changement jusqu’à la mort de Fortuny (1949), elle inspire les plissés de Madame Grès et, plus tard, les « Pleats Please » d’Issey Miyake.',
    silhouetteEffect: 'Silhouette en colonne antique, longue, souple et lumineuse.',
    images: [
      {
        id: 'IMG_GAR_ROBE_DELPHOS',
        title: 'Robe Delphos de Mariano Fortuny, exposition « Jazz Age », Cleveland Museum of Art',
        author: 'Tim Evanson (photographie)',
        year: 'début du XXe siècle (photographie 2017)',
        institution: 'Cleveland Museum of Art / Wikimedia Commons',
        license: 'CC BY-SA 2.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Delphos_dress_-_Mariano_Fortuny_(38691635635).jpg',
        imageUrl: '/images/historical/robe_delphos_fortuny.jpg',
        caption: 'Robe Delphos en soie plissée, tombant en colonne, lestée de perles de verre sur les côtés.',
        credit: 'Photographie : Tim Evanson, CC BY-SA 2.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_STEELE']
  },
  {
    id: 'GAR_EVENTAIL',
    name: 'Éventail',
    category: 'accessoires',
    periodIds: ['PER_BAROQUE_LOUIS_XIV', 'PER_ROCOCO_XVIII', 'PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE'],
    century: 18,
    audience: ['femme'],
    eraDates: 'XVIIe – XIXe siècle (apogée au XVIIIe)',
    definition: 'Accessoire pliant tenu à la main pour s’éventer, formé d’une feuille peinte montée sur des brins (éventail plié) ou de lames rigides reliées par un ruban (éventail brisé) ; il est aussi un objet de parure et de contenance.',
    anatomicalRole: 'Prolonge le geste de la main et encadre le visage ; il rafraîchit dans les salons surchauffés et permet de masquer ou de souligner une expression.',
    constructionDetails: 'Monture de brins et de deux panaches en ivoire, nacre, écaille, os ou bois, sculptés, ajourés ou dorés, réunis par une rivure ; feuille de papier, de vélin (peau) ou de soie, peinte à la gouache de scènes galantes, mythologiques ou d’actualité, pailletée ou brodée. L’éventail brisé, tout en lames, est souvent en ivoire ou en corne repercée.',
    materials: [
      'Ivoire, nacre, écaille et os',
      'Vélin, papier ou soie peints',
      'Paillettes et dorure',
      'Rivure de métal ou de pierre'
    ],
    socialContext: 'Les éventaillistes parisiens forment une corporation à partir de 1678 ; au XVIIIe siècle, Paris est le grand centre européen de l’éventail, qui fait partie de toute toilette de cour, de bal ou de théâtre. Le « langage de l’éventail », codes de séduction souvent cités, est surtout une invention des marchands du XIXe siècle.',
    evolution: 'Il accompagne les toilettes du XIXe siècle (maison Duvelleroy, fondée à Paris en 1827), se fait éventail de plumes à la Belle Époque, puis devient un objet publicitaire ou de souvenir au XXe siècle.',
    silhouetteEffect: 'Accessoire d’animation du geste, qui met en valeur la main, le poignet et le visage.',
    images: [
      {
        id: 'IMG_GAR_EVENTAIL',
        title: 'Éventail plié français peint d’un paysage (XVIIIe siècle)',
        author: 'Anonyme (France)',
        year: 'XVIIIe siècle',
        institution: 'The Metropolitan Museum of Art, New York (Costume Institute) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fan_MET_CI55.43.21.jpg',
        imageUrl: '/images/historical/eventail_met_xviii.jpg',
        caption: 'Éventail plié : feuille peinte d’un paysage animé, montée sur des brins ajourés.',
        type: 'patrimoine'
      },
      {
        id: 'IMG_GAR_EVENTAIL_ASSIGNATS',
        title: 'Feuille d’éventail aux assignats républicains (vers 1795)',
        author: 'Anonyme (France)',
        year: 'vers 1795',
        institution: 'The Metropolitan Museum of Art, New York (Drawings and Prints) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fan_Design_with_Republican_Assignats_(French_Revolutionary_Money)_MET_DP881198.jpg',
        imageUrl: '/images/historical/eventail_assignats_met_1795.jpg',
        caption: 'Feuille d’éventail imprimée, non montée, couverte d’assignats, le papier-monnaie de la Révolution : l’éventail se fait aussi objet d’actualité politique.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_LELOIR', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_CHALE_CACHEMIRE',
    name: 'Châle cachemire',
    category: 'accessoires',
    periodIds: ['PER_XIX_EMPIRE', 'PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1798 – 1875',
    definition: 'Grand châle carré ou long en laine fine, tissé ou brodé du motif de « palme » (boteh) venu du Cachemire, d’abord importé d’Inde puis fabriqué en France ; il est l’accessoire indispensable de la garde-robe féminine pendant trois quarts de siècle.',
    anatomicalRole: 'Couvre les épaules et les bras nus des robes de l’Empire, puis enveloppe la silhouette large des robes à crinoline, qu’aucun manteau ajusté ne peut couvrir.',
    constructionDetails: 'Les châles indiens sont tissés à la main en duvet de chèvre du Cachemire. Les fabricants de Paris, Lyon et Nîmes les imitent sur le métier Jacquard, en laine et soie, avec des palmes de plus en plus grandes ; le châle long (environ 3,5 × 1,6 m) se plie en deux, le châle carré en triangle. Une frange termine les bords.',
    materials: [
      'Duvet de chèvre du Cachemire (châles indiens)',
      'Laine fine mérinos',
      'Soie (chaîne des châles français)'
    ],
    socialContext: 'Rapporté par les officiers de l’expédition d’Égypte (1798–1801), il devient une passion de l’impératrice Joséphine, qui en réunit une importante collection. Cadeau de mariage obligé de la bourgeoisie du XIXe siècle, un vrai cachemire vaut une fortune ; il se transmet de mère en fille.',
    evolution: 'Il disparaît vers 1870–1875 : la tournure, qui projette le volume vers l’arrière, s’accorde mal avec le châle, remplacé par les jaquettes et les mantelets ajustés. Le motif de palme survit sous le nom de « paisley ».',
    silhouetteEffect: 'Drapé coloré qui enveloppe les épaules et se déploie en triangle dans le dos.',
    images: [
      {
        id: 'IMG_GAR_CHALE_CACHEMIRE',
        title: 'Châle long à rayures et palmes, probablement français (1860–1875)',
        author: 'Anonyme (probablement France)',
        year: '1860 – 1875',
        institution: 'The Metropolitan Museum of Art, New York (Costume Institute) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Shawl_MET_84.114.3_CP4.jpg',
        imageUrl: '/images/historical/chale_cachemire_met_1860.jpg',
        caption: 'Châle long tissé à motifs de palmes en bandes, typique de la production française imitant les châles du Cachemire.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_MAD_PARIS', 'SRC_RACINET']
  },
  {
    id: 'GAR_RETICULE',
    name: 'Réticule',
    category: 'accessoires',
    periodIds: ['PER_REVOLUTION_DIRECTOIRE', 'PER_XIX_EMPIRE', 'PER_XIX_ROMANTISME'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1795 – 1840',
    definition: 'Petit sac à main souple, fermé par une coulisse et porté au poignet, qui apparaît lorsque les robes étroites du Directoire et de l’Empire ne permettent plus de cacher des poches sous la jupe ; on le surnomme par moquerie « ridicule ».',
    anatomicalRole: 'Remplace les poches nouées à la taille sous la robe : mouchoir, flacon de sels, éventail ou carnet de bal se portent désormais à la main.',
    constructionDetails: 'Sac en forme de bourse, de losange, de lanterne ou d’urne, monté sur un cordon coulissant ; en soie brodée, en tricot de perles, en filet, en velours peint, parfois orné de glands et de franges. Les femmes le confectionnent souvent elles-mêmes et l’assortissent à leur toilette.',
    materials: ['Soie et satin brodés', 'Perles de verre tricotées', 'Filet de soie ou de coton', 'Cordons et glands'],
    socialContext: 'Les robes-chemises de mousseline, transparentes et près du corps, rendent impossibles les poches traditionnelles. Le réticule rend visible un objet autrefois caché et devient un accessoire de mode à part entière, souvent moqué dans les caricatures des « Merveilleuses ».',
    evolution: 'Il annonce le sac à main moderne ; au milieu du XIXe siècle, il cède la place à l’aumônière à fermoir métallique et au sac de voyage, puis aux sacs de cuir des maroquiniers.',
    silhouetteEffect: 'Petit volume suspendu au poignet, qui ne rompt pas la ligne étroite de la robe.',
    images: [
      {
        id: 'IMG_GAR_RETICULE',
        title: 'Réticule en forme de lanterne (premier quart du XIXe siècle)',
        author: 'Anonyme (Grande-Bretagne)',
        year: 'premier quart du XIXe siècle',
        institution: 'The Metropolitan Museum of Art, New York (Costume Institute) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Reticule_MET_82.164.1_CP4.jpg',
        imageUrl: '/images/historical/reticule_met_1800s.jpg',
        caption: 'Réticule britannique en forme de lanterne, suspendu à un ruban, semblable aux modèles portés en France sous l’Empire.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_LELOIR', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_OMBRELLE',
    name: 'Ombrelle',
    category: 'accessoires',
    periodIds: ['PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1820 – 1914',
    definition: 'Petit parasol élégant, à manche souvent articulé ou pliant, destiné à protéger du soleil le teint des femmes lors des promenades, en voiture découverte ou aux bains de mer.',
    anatomicalRole: 'Protège le visage et les épaules du soleil : au XIXe siècle, un teint clair distingue les femmes aisées de celles qui travaillent en plein air.',
    constructionDetails: 'Baleines fines en métal ou en baleine, couverture de soie, de dentelle ou de tulle, souvent doublée ; manche en ivoire, en bois sculpté ou en métal, parfois articulé (ombrelle « marquise ») pour incliner la toile. Les parapluiers-ombrelliers parisiens déposent de nombreux brevets de mécanismes.',
    materials: [
      'Soie et taffetas',
      'Dentelle de Chantilly ou de Bruxelles',
      'Ivoire, nacre, bois précieux',
      'Baleines d’acier'
    ],
    socialContext: 'Elle accompagne la promenade mondaine au bois de Boulogne, les courses et les plages de Normandie ; les peintres impressionnistes, comme Claude Monet, en font un motif. Elle est aussi un accessoire de coquetterie, assorti à la robe.',
    evolution: 'Elle décline après la Première Guerre mondiale, lorsque le bronzage devient à la mode dans les années 1920–1930.',
    silhouetteEffect: 'Dôme léger au-dessus de la silhouette, qui encadre le visage d’ombre et de dentelle.',
    images: [
      {
        id: 'IMG_GAR_OMBRELLE',
        title: 'Ombrelle française en dentelle noire (années 1860)',
        author: 'Anonyme (France)',
        year: 'années 1860',
        institution: 'The Metropolitan Museum of Art, New York (Costume Institute) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Parasol_MET_DP272976.jpg',
        imageUrl: '/images/historical/ombrelle_met_1860s.jpg',
        caption: 'Ombrelle du Second Empire vue de dessus : couverture de dentelle noire à motifs floraux rayonnants.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_STEELE']
  },
  {
    id: 'GAR_CARRE_SOIE',
    name: 'Carré de soie',
    category: 'accessoires',
    periodIds: ['PER_XX_1930_1940', 'PER_XX_1950_1960', 'PER_XX_1960_1970'],
    century: 20,
    audience: ['femme'],
    eraDates: '1937 – aujourd’hui',
    definition: 'Foulard carré en twill de soie imprimé, d’environ 90 cm de côté, dont Hermès lance le premier modèle en 1937 ; il devient l’un des accessoires emblématiques de l’élégance française.',
    anatomicalRole: 'Se noue au cou, sur la tête, autour du poignet ou à l’anse d’un sac ; il protège la coiffure et le cou et apporte une touche de couleur à une tenue sobre.',
    constructionDetails: 'Twill de soie épais, imprimé au cadre (une couleur par écran, parfois plus de trente écrans pour un modèle) à partir d’un dessin original ; bords roulottés et cousus à la main. Les motifs (chevaux, attelages, blasons, voyages) sont signés par des artistes.',
    materials: ['Twill de soie', 'Encres d’impression au cadre', 'Fil de soie pour le roulotté'],
    socialContext: 'Le foulard se porte pour conduire une voiture découverte, pour le voyage ou à la ville ; les stars et les reines le rendent célèbre dans les années 1950–1960. Il est aussi un cadeau et un objet de collection.',
    evolution: 'Les formats se multiplient (carrés de 70 et 140 cm, « twilly ») ; le carré reste un signe de reconnaissance sociale et un support de création graphique.',
    silhouetteEffect: 'Tache de couleur nouée au visage ou au cou, qui structure une tenue sobre.',
    images: [
      {
        id: 'IMG_GAR_CARRE_SOIE',
        title: 'Schéma pédagogique du carré de soie',
        author: 'Modor (schéma original)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/schema_carre_soie.svg',
        caption: 'Schéma original Modor : carré d’environ 90 cm, bordure encadrée et ourlet roulotté ; aucun dessin commercial n’est reproduit.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_FHCM', 'SRC_STEELE']
  },
  {
    id: 'GAR_SAC_255',
    name: 'Sac 2.55',
    category: 'accessoires',
    periodIds: ['PER_XX_1950_1960', 'PER_XX_1960_1970', 'PER_XX_1980_1990'],
    century: 20,
    audience: ['femme'],
    eraDates: 'février 1955 – aujourd’hui',
    definition: 'Sac à rabat en cuir matelassé, porté à l’épaule grâce à une chaîne de métal entrelacée de cuir, créé par Gabrielle Chanel en février 1955 (d’où son nom) ; il libère les mains des femmes.',
    anatomicalRole: 'Se porte à l’épaule ou en bandoulière, au lieu d’être tenu à la main ou au bras comme la plupart des sacs élégants de l’époque.',
    constructionDetails: 'Cuir d’agneau ou jersey matelassé en losanges cousus, inspiré, selon la tradition de la maison, des vestes des garçons d’écurie ; double rabat, fermoir rectangulaire dit « Mademoiselle », poche secrète et doublure bordeaux. La chaîne reste le trait le plus reconnaissable. Karl Lagerfeld ajoute dans les années 1980 le fermoir aux deux C entrelacés.',
    materials: [
      'Cuir d’agneau ou de veau matelassé',
      'Jersey de laine ou de soie',
      'Chaîne de métal doré ou argenté',
      'Doublure de cuir bordeaux'
    ],
    socialContext: 'Créé lors du retour de Chanel (voir sa fiche créateur) à la couture après 1954, il répond à son idée d’une mode pratique pour les femmes actives. Il devient un symbole du luxe parisien et un objet très contrefait.',
    evolution: 'Réédité et décliné sans cesse, il prend le nom de « Classique » ; le modèle de 1955 est réédité à l’identique en 2005 pour son cinquantenaire.',
    silhouetteEffect: 'Petit volume rectangulaire porté à l’épaule, qui laisse les mains libres.',
    images: [
      {
        id: 'IMG_GAR_SAC_255',
        title: 'Schéma pédagogique du sac matelassé à chaîne',
        author: 'Modor (schéma original)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/schema_sac_matelasse.svg',
        caption: 'Schéma original Modor : sac à rabat matelassé, chaîne entrelacée de cuir et fermoir rectangulaire.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_STEELE', 'SRC_FHCM']
  },
  {
    id: 'GAR_SAC_KELLY',
    name: 'Sac Kelly',
    category: 'accessoires',
    periodIds: ['PER_XX_1930_1940', 'PER_XX_1950_1960', 'PER_XX_1960_1970'],
    century: 20,
    audience: ['femme'],
    eraDates: '1935 – aujourd’hui (nom officiel en 1977)',
    definition: 'Sac à main trapézoïdal en cuir, à poignée unique, rabat et fermoir à sangles et cadenas, dessiné par Hermès dans les années 1930 d’après un sac de sellier, et rebaptisé en hommage à Grace Kelly.',
    anatomicalRole: 'Se tient à la main ou au creux du bras par sa poignée unique ; sa forme rigide protège son contenu comme une petite valise.',
    constructionDetails: 'Cuir de veau, de crocodile ou d’autruche cousu main au point sellier par un seul artisan ; base trapézoïdale rigide, rabat maintenu par deux sangles passant dans un fermoir tournant, petit cadenas et clochette porte-clés. Il existe en version « retournée » (souple) et « sellier » (coutures apparentes).',
    materials: [
      'Cuir de veau box, crocodile ou autruche',
      'Fil de lin ciré',
      'Fermoir et cadenas plaqués or ou palladium'
    ],
    socialContext: 'En 1956, l’actrice Grace Kelly, devenue princesse de Monaco, est photographiée tenant le sac devant son ventre, pour dissimuler sa grossesse ; la photographie fait le tour du monde et le public l’appelle « sac Kelly », nom adopté officiellement par Hermès en 1977.',
    evolution: 'Il inspire le Birkin (1984) et reste un symbole de la maroquinerie de luxe française, fabriquée dans les ateliers de la maison.',
    silhouetteEffect: 'Volume géométrique et rigide tenu à la main, signe d’élégance classique.',
    images: [
      {
        id: 'IMG_GAR_SAC_KELLY',
        title: 'Sac Kelly d’Hermès en crocodile rouge',
        author: 'Herry Lawford (photographie)',
        year: '2011 (photographie)',
        institution: 'Wikimedia Commons',
        license: 'CC BY 2.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Red_Crocodile_Kelly_Bag.jpg',
        imageUrl: '/images/historical/sac_kelly_crocodile.jpg',
        caption: 'Sac Kelly en crocodile rouge : rabat, sangles et fermoir tournant, petit cadenas.',
        credit: 'Photographie : Herry Lawford, CC BY 2.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_STEELE', 'SRC_FHCM']
  },
  {
    id: 'GAR_GANTS_GLACES',
    name: 'Gants glacés',
    category: 'accessoires',
    periodIds: ['PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['femme', 'homme'],
    eraDates: 'vers 1820 – 1914',
    definition: 'Gants de peau très fine (chevreau ou agneau) au côté fleur lustré, d’où leur nom, portés par les hommes et les femmes élégants ; les gants longs de soirée montent jusqu’au coude ou au-dessus.',
    anatomicalRole: 'Gainent la main et l’avant-bras comme une seconde peau ; ne jamais sortir sans gants est une règle de bienséance pour les deux sexes.',
    constructionDetails: 'Peau de chevreau ou d’agneau tannée, teinte et lustrée, coupée au calibre puis cousue à la main ou à la machine ; les gants longs ferment au poignet par des boutons de nacre (gants « à boutons ») et se mesurent en « boutons » ; trois nervures décorent le dos.',
    materials: ['Chevreau et agneau glacés', 'Peau de suède (côté chair)', 'Boutons de nacre', 'Fil de soie'],
    socialContext: 'Grenoble et Millau sont au XIXe siècle les capitales françaises de la ganterie, dont la production est exportée dans le monde entier ; les grands magasins parisiens comme le Bon Marché les vendent en grandes quantités. L’expression « prendre des gants » vient de cette politesse.',
    evolution: 'Les gants longs du soir restent de mise jusqu’aux années 1950–1960 ; leur usage quotidien disparaît ensuite, sauf pour la conduite et le froid.',
    silhouetteEffect: 'Main et avant-bras lisses et clairs, qui allongent le bras dans les toilettes décolletées.',
    images: [
      {
        id: 'IMG_GAR_GANTS_GLACES',
        title: 'Gants longs de soirée vendus par le Bon Marché (1885)',
        author: 'Au Bon Marché, Paris',
        year: '1885',
        institution: 'The Metropolitan Museum of Art, New York (Costume Institute) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Evening_gloves_MET_55.233.3a-b_CP1.jpg',
        imageUrl: '/images/historical/gants_soiree_bon_marche_1885.jpg',
        caption: 'Paire de gants longs de soirée en peau claire du grand magasin parisien Au Bon Marché.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_LELOIR']
  },
  {
    id: 'GAR_JUPE_ENTRAVEE',
    name: 'Jupe entravée',
    category: 'jupes',
    periodIds: ['PER_XX_1910_1920'],
    century: 20,
    audience: ['femme'],
    eraDates: 'vers 1910 – 1914',
    definition: 'Jupe longue si étroite au niveau des chevilles ou des mollets qu’elle oblige à marcher à tout petits pas ; lancée à Paris vers 1910, elle est associée à Paul Poiret (voir sa fiche créateur), qui libère le buste du corset mais « entrave » les jambes.',
    anatomicalRole: 'Serre les jambes sous le genou, parfois au moyen d’un lien intérieur, au point d’empêcher les grandes enjambées et de rendre difficile la montée en tramway ou en voiture.',
    constructionDetails: 'Jupe droite très resserrée au bas, parfois drapée ou fendue, souvent surmontée d’une tunique courte ou d’une tunique « abat-jour » évasée ; certaines portent à l’intérieur une bande ou une jarretière reliant les deux jambes pour éviter de déchirer le tissu.',
    materials: ['Satin et charmeuse de soie', 'Taffetas', 'Lainages fins', 'Lien intérieur de ruban'],
    socialContext: 'Moquée dans les caricatures et les courses organisées « en jupe entravée », elle révèle les paradoxes de l’émancipation féminine : au moment où les suffragettes réclament le droit de vote, la mode impose une contrainte spectaculaire. Les gravures de George Barbier dans le « Journal des dames et des modes » en fixent l’image.',
    evolution: 'Elle disparaît avec la Première Guerre mondiale : le travail des femmes impose des jupes plus larges et plus courtes. La jupe étroite revient avec la jupe crayon des années 1950.',
    silhouetteEffect: 'Silhouette étroite en forme de toupie inversée, évasée en haut et resserrée aux chevilles.',
    images: [
      {
        id: 'IMG_GAR_JUPE_ENTRAVEE',
        title: 'Costumes parisiens n° 91, George Barbier, « Journal des dames et des modes » (1913)',
        author: 'George Barbier',
        year: '1913',
        institution: 'Wikimedia Commons (Journal des dames et des modes)',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Costumes_Parisiens_No.91_George_Barbier,_1913.JPG',
        imageUrl: '/images/historical/jupe_entravee_barbier_1913.jpg',
        caption: 'Robe de taffetas gris à jupe très étroite aux chevilles, gilet de satin et col de linon.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BNF_GALLICA', 'SRC_MAD_PARIS', 'SRC_STEELE']
  },
  {
    id: 'GAR_TRENCH',
    name: 'Trench-coat',
    category: 'manteaux',
    periodIds: ['PER_XX_1910_1920', 'PER_XX_1940_1950', 'PER_XX_1970_1980'],
    century: 20,
    audience: ['femme', 'homme'],
    eraDates: '1914 – aujourd’hui',
    definition: 'Imperméable croisé en gabardine de coton, à col cranté, pattes d’épaule, rabat d’épaule (« gun flap ») et ceinture, porté par les officiers britanniques dans les tranchées (« trenches ») de la Première Guerre mondiale, d’où son nom.',
    anatomicalRole: 'Protège de la pluie et du vent du cou aux genoux ; la ceinture, les rabats et le col relevable ferment le vêtement contre les intempéries.',
    constructionDetails: 'Double boutonnage, rabat devant l’épaule droite, empiècement dans le dos pour écouler l’eau, pattes de poignet, ceinture à anneaux en D (à l’origine pour accrocher du matériel), doublure amovible. La gabardine, toile de coton serrée et imperméabilisée, est mise au point par Thomas Burberry en 1879 ; Aquascutum revendique aussi la paternité du modèle.',
    materials: ['Gabardine de coton', 'Boutons de corne ou de cuir', 'Boucles et anneaux de métal'],
    socialContext: 'Adopté par les civils après 1918, il devient le manteau des reporters, des détectives et des héros de cinéma (Humphrey Bogart dans « Casablanca », 1942) ; en France, il habille aussi bien les hommes que les femmes.',
    evolution: 'Resté presque inchangé depuis un siècle, il est réinterprété par les créateurs (Saint Laurent, Burberry) et constitue une pièce de base du vestiaire mixte.',
    silhouetteEffect: 'Silhouette longue, ceinturée et militaire, aux épaules nettes.',
    images: [
      {
        id: 'IMG_GAR_TRENCH',
        title: 'Le trench-coat, dessin documentaire du thésaurus AAT',
        author: 'David Ring',
        year: '2015',
        institution: 'Getty Art & Architecture Thesaurus / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Trench_coat.tif',
        imageUrl: '/images/historical/trench_coat_aat_drawing.jpg',
        caption: 'Dessin : imperméable croisé à col, ceinture, rabats et nombreuses poches.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_STEELE', 'SRC_MAD_PARIS', 'SRC_FHCM']
  },
  {
    id: 'GAR_ROBE_JERSEY',
    name: 'Robe en jersey',
    category: 'robes',
    periodIds: ['PER_XX_1910_1920', 'PER_XX_1920_1930'],
    century: 20,
    audience: ['femme'],
    eraDates: 'vers 1916 – 1930',
    definition: 'Robe droite et souple en jersey, maille jusque-là réservée aux sous-vêtements masculins, que Gabrielle Chanel (voir sa fiche créateur) utilise dès 1916 pour une mode simple, confortable et sans corset.',
    anatomicalRole: 'Suit le corps sans le contraindre ; la maille s’étire avec les mouvements, ce qui permet de marcher, de conduire ou de faire du sport.',
    constructionDetails: 'Robe ou ensemble à coupe droite, encolure ronde ou en V, taille basse marquée par une ceinture lâche, jupe sous le genou ; poches plaquées, parfois garnitures de fourrure ou de galons. Le jersey, difficile à travailler car il se déforme, demande des coupes simples.',
    materials: ['Jersey de laine (fabricant Rodier)', 'Jersey de soie', 'Galons et boutons simples'],
    socialContext: 'En pleine guerre, le manque de tissus et le travail des femmes favorisent les vêtements pratiques. Le magazine américain « Harper’s Bazaar » publie en 1916 une robe en jersey de Chanel, qui se fait connaître à Deauville et à Biarritz par ses tenues sport-chic.',
    evolution: 'Le jersey devient l’une des matières de la garçonne, puis du tailleur Chanel ; il revient en force avec la robe portefeuille des années 1970 et le prêt-à-porter.',
    silhouetteEffect: 'Silhouette droite, souple et sans taille marquée.',
    images: [
      {
        id: 'IMG_GAR_ROBE_JERSEY',
        title: 'Schéma pédagogique de la robe en jersey',
        author: 'Modor (schéma original)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/schema_robe_jersey.svg',
        caption: 'Schéma original Modor : robe droite en maille souple, taille basse, jupe raccourcie.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_STEELE', 'SRC_GALLIERA']
  },
  {
    id: 'GAR_PETITE_ROBE_NOIRE',
    name: 'Petite robe noire',
    category: 'robes',
    periodIds: ['PER_XX_1920_1930', 'PER_XX_1950_1960', 'PER_XX_1960_1970'],
    century: 20,
    audience: ['femme'],
    eraDates: '1926 – aujourd’hui',
    definition: 'Robe courte, simple et noire, sans ornement, que le « Vogue » américain d’octobre 1926 compare à la Ford T : un modèle que toutes les femmes peuvent porter. Elle est associée à Gabrielle Chanel, qui en fait un symbole d’élégance moderne.',
    anatomicalRole: 'Couvre le corps d’une ligne droite et sobre, longueur au genou ; sa simplicité permet de l’adapter du jour au soir par les accessoires.',
    constructionDetails: 'Robe droite en crêpe de Chine, en jersey ou en laine, à manches longues et étroites, taille basse, parfois plis ou découpes en biais ; aucune broderie. Au fil du siècle, elle devient fourreau, robe de cocktail en satin, robe sans manches.',
    materials: ['Crêpe de Chine', 'Jersey de laine ou de soie', 'Satin et velours (versions du soir)'],
    socialContext: 'Jusque-là, le noir est la couleur du deuil et des domestiques ; la petite robe noire en fait une couleur chic et démocratique, reproduite par la confection. Elle est reprise par Dior, Balenciaga, Givenchy (Audrey Hepburn dans « Diamants sur canapé », 1961) et Saint Laurent.',
    evolution: 'Elle devient un classique intemporel, « la robe à avoir » de tout vestiaire féminin ; chaque époque en propose sa version.',
    silhouetteEffect: 'Silhouette noire graphique et épurée, qui met en valeur les bijoux et le visage.',
    images: [
      {
        id: 'IMG_GAR_PETITE_ROBE_NOIRE',
        title: 'Schéma pédagogique de la petite robe noire',
        author: 'Modor (schéma original)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/schema_petite_robe_noire.svg',
        caption: 'Schéma original Modor : robe droite noire à manches longues, taille basse, longueur sous le genou.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_STEELE', 'SRC_GALLIERA']
  },
  {
    id: 'GAR_ROBE_DE_STYLE',
    name: 'Robe de style',
    category: 'robes',
    periodIds: ['PER_XX_1920_1930'],
    century: 20,
    audience: ['femme'],
    eraDates: 'vers 1918 – 1930',
    definition: 'Robe du soir ou d’après-midi des années 1920 à corsage droit et taille basse, et à jupe ample et évasée soutenue par de petits paniers ou des jupons, inspirée des robes du XVIIIe siècle ; Jeanne Lanvin (voir sa fiche créateur) en est la grande spécialiste.',
    anatomicalRole: 'Offre une alternative romantique à la robe droite de la garçonne : le buste reste plat, mais la jupe s’arrondit sur les hanches.',
    constructionDetails: 'Corsage sans manches ou à petites manches, droit et lâche ; jupe froncée ou plissée, tenue par des paniers légers en crin ou en baleines, des jupons de tulle ou de taffetas ; ornements de broderies, de perles, de rubans et de fleurs appliquées.',
    materials: [
      'Taffetas et faille de soie',
      'Tulle et organdi',
      'Velours',
      'Broderies de perles et de fils métalliques'
    ],
    socialContext: 'Elle convient aux jeunes filles et aux femmes qui ne souhaitent pas adopter la silhouette tubulaire ; elle est portée pour les bals, les mariages et les réceptions. Les couleurs pastel et le « bleu Lanvin » la caractérisent.',
    evolution: 'Elle disparaît avec le retour de la taille naturelle vers 1930, mais son idée d’une jupe volumineuse revient avec le New Look de 1947.',
    silhouetteEffect: 'Buste droit et jupe arrondie en corolle sur les hanches.',
    images: [
      {
        id: 'IMG_GAR_ROBE_DE_STYLE',
        title: 'Robe de style de Jeanne Lanvin (automne-hiver 1924–1925)',
        author: 'Jeanne Lanvin',
        year: '1924 – 1925',
        institution: 'The Metropolitan Museum of Art, New York (Costume Institute) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Robe_de_Style_MET_DP144193.jpg',
        imageUrl: '/images/historical/robe_de_style_lanvin_1924.jpg',
        caption: 'Robe de style Lanvin claire à jupe ample, nœud de velours noir et broderies argentées.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_MAD_PARIS', 'SRC_GALLIERA']
  },
  {
    id: 'GAR_PYJAMA_PLAGE',
    name: 'Pyjama de plage',
    category: 'pantalons',
    periodIds: ['PER_XX_1920_1930', 'PER_XX_1930_1940'],
    century: 20,
    audience: ['femme'],
    eraDates: 'vers 1925 – 1939',
    definition: 'Ensemble de plage composé d’un pantalon très large et d’un haut ou d’une veste légère, porté par les femmes sur la Côte d’Azur, au Lido ou à Deauville : c’est l’une des premières occasions où le pantalon féminin est socialement admis.',
    anatomicalRole: 'Couvre les jambes d’un pantalon fluide, évasé comme une jupe, qui protège du soleil et permet de marcher ou de s’asseoir sur le sable sans gêne.',
    constructionDetails: 'Pantalon taille haute très ample, parfois en biais, haut sans manches ou boléro ; cotonnades imprimées, rayures, jersey ou crêpe ; accessoires : chapeau à large bord, lunettes de soleil, sandales.',
    materials: ['Cotonnade imprimée ou rayée', 'Jersey', 'Crêpe de soie ou de rayonne'],
    socialContext: 'Le développement des vacances de la haute société sur la Riviera en été, puis des congés payés de 1936, popularise les tenues de loisirs. Les couturiers (Chanel, Patou, Schiaparelli) proposent des pyjamas de plage, qui choquent encore hors des plages.',
    evolution: 'Il prépare l’adoption du pantalon féminin de ville, qui ne se généralise qu’après 1960, et réapparaît dans le pantalon palazzo des années 1970.',
    silhouetteEffect: 'Silhouette longue et fluide, aux jambes larges comme une jupe.',
    images: [
      {
        id: 'IMG_GAR_PYJAMA_PLAGE',
        title: 'Femme posant au bord de la mer en pyjama de plage (années 1930)',
        author: 'Anonyme',
        year: 'entre 1930 et 1940',
        institution: 'State Library of Queensland / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:StateLibQld_1_197511_Woman_posing_at_the_seaside_in_her_beach_pyjamas,_1930-1940.jpg',
        imageUrl: '/images/historical/pyjama_plage_statelibqld.jpg',
        caption: 'Pantalon très large et veste légère : la mode du pyjama de plage se diffuse bien au-delà de la France dans les années 1930.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_STEELE', 'SRC_MAD_PARIS', 'SRC_FHCM']
  },
  {
    id: 'GAR_BLOUSON_AVIATEUR',
    name: 'Blouson d’aviateur',
    category: 'vestes',
    periodIds: ['PER_XX_1930_1940', 'PER_XX_1940_1950', 'PER_XX_1980_1990'],
    century: 20,
    audience: ['femme', 'homme'],
    eraDates: 'vers 1920 – aujourd’hui',
    definition: 'Veste courte en cuir portée par les pilotes dans des cockpits ouverts et non chauffés, souvent doublée et à col de mouton retourné, devenue après 1945 un classique du vestiaire civil.',
    anatomicalRole: 'Protège le buste, le cou et les bras du froid et du vent en altitude, sans gêner les mouvements dans le cockpit grâce à sa longueur à la taille.',
    constructionDetails: 'Cuir de chèvre, de cheval ou de mouton, doublure chaude ; fermeture éclair ou boutonnage croisé, col de mouton ou de fourrure, taille et poignets resserrés (tricot ou pattes), poches plaquées ou en biais. Les armées de l’air codifient des modèles (A-2 américain de 1931, B-3 en mouton retourné).',
    materials: [
      'Cuir de chèvre, de cheval ou de mouton',
      'Mouton retourné (peau lainée)',
      'Bord-côte de laine',
      'Fermeture éclair métallique'
    ],
    socialContext: 'Les aviateurs de l’Aéropostale et les héros de l’aviation comme Charles Lindbergh (traversée de l’Atlantique en 1927) rendent le blouson célèbre ; après la guerre, il devient l’emblème de la jeunesse rebelle au cinéma et le « perfecto » de la moto en dérive.',
    evolution: 'Le blouson d’aviateur inspire le bomber en nylon (MA-1, années 1950) et reste une pièce emblématique de la mode masculine puis mixte.',
    silhouetteEffect: 'Carrure épaisse et taille resserrée, silhouette courte et virile.',
    images: [
      {
        id: 'IMG_GAR_BLOUSON_AVIATEUR',
        title: 'Blouson d’aviateur en cuir d’Abercrombie & Fitch porté par Charles Lindbergh (années 1940)',
        author: 'Abercrombie & Fitch',
        year: 'probablement années 1940',
        institution: 'Digital Public Library of America (DPLA) / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Brown_Leather_Double_Breasted_Flight_Jacket_Belonging_to_Charles_Lindbergh_-_DPLA_-_cb7f8df8477f3c68022081ec8c3e5282_(page_10).jpg',
        imageUrl: '/images/historical/blouson_aviateur_lindbergh.jpg',
        caption: 'Blouson de vol croisé en cuir brun, l’un des nombreux blousons portés par l’aviateur Charles Lindbergh.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_STEELE', 'SRC_MET_COSTUME', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_COSTUME_ZAZOU',
    name: 'Costume zazou',
    category: 'vestes',
    periodIds: ['PER_XX_1940_1950'],
    century: 20,
    audience: ['homme'],
    eraDates: 'vers 1940 – 1945',
    definition: 'Tenue provocante des jeunes amateurs de jazz swing du Paris de l’Occupation : veste longue à épaules larges, pantalon étroit et court, chaussures à semelles épaisses, parapluie toujours fermé ; le nom vient, selon l’explication la plus courante, du refrain « zazou » de la chanson « Je suis swing » de Johnny Hess (fin des années 1930).',
    anatomicalRole: 'Exagère les proportions : veste très longue qui descend presque aux genoux, pantalon resserré qui laisse voir les chaussettes blanches, cheveux longs gominés.',
    constructionDetails: 'Veste à carreaux ou à rayures, très longue, à épaules rembourrées et col haut ; pantalon étroit « tuyau de poêle » raccourci ; cravate fine, chemise à col haut ; chaussures à semelles compensées. Les jeunes femmes zazous portent jupes courtes, vestes longues, épaules carrées et lunettes noires.',
    materials: [
      'Lainages à carreaux ou rayés',
      'Tissus de remplacement (fibres artificielles)',
      'Semelles de liège ou de bois'
    ],
    socialContext: 'En pleine pénurie de tissu et sous le contrôle de la propagande de Vichy, l’excès vestimentaire des zazous est une provocation. La presse collaborationniste mène contre eux en 1942 une campagne de « chasse aux zazous » ; en juin 1942, quand l’étoile jaune est imposée aux juifs, certains jeunes non juifs arborent par défi une étoile marquée « Zazou » ou « Swing », geste qui peut valoir l’arrestation.',
    evolution: 'Inspiré du « zoot suit » des jeunes Afro-Américains et Mexicains-Américains, il disparaît à la Libération mais annonce les cultures jeunes qui s’expriment par le vêtement (rockers, yéyés, punks).',
    silhouetteEffect: 'Veste longue et large sur un pantalon étroit : une silhouette en trapèze inversé.',
    images: [
      {
        id: 'IMG_GAR_COSTUME_ZAZOU',
        title: 'Costume zazou typique, dessin colorisé (2021)',
        author: 'Jnl (dessin original) et contributeur de Wikimedia Commons (colorisation)',
        year: '2021',
        institution: 'Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Zazou_in_color.svg',
        imageUrl: '/images/historical/costume_zazou_illustration.jpg',
        caption: 'Illustration moderne : veste longue à carreaux, pantalon étroit, chaussures épaisses et parapluie fermé.',
        credit: 'Illustration : contributeurs de Wikimedia Commons, CC BY-SA 4.0',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_STEELE', 'SRC_BNF_GALLICA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_BIKINI',
    name: 'Bikini',
    category: 'sous-vetements',
    periodIds: ['PER_XX_1940_1950', 'PER_XX_1950_1960', 'PER_XX_1960_1970'],
    century: 20,
    audience: ['femme'],
    eraDates: '1946 – aujourd’hui',
    definition: 'Maillot de bain deux-pièces très réduit, découvrant le nombril, présenté par l’ingénieur Louis Réard le 5 juillet 1946 à la piscine Molitor à Paris et nommé d’après l’atoll de Bikini, où les États-Unis venaient d’effectuer des essais nucléaires.',
    anatomicalRole: 'Couvre seulement la poitrine et le bas du bassin, laissant le ventre et le dos nus au soleil et à l’eau.',
    constructionDetails: 'Soutien-gorge à triangles noués, culotte basse échancrée ; le modèle de Réard est en coton imprimé d’un motif de coupures de journaux. Quelques semaines plus tôt, Jacques Heim (voir sa fiche créateur) avait lancé l’« Atome », deux-pièces moins échancré.',
    materials: ['Coton imprimé', 'Laine tricotée puis maille élastique (Lastex, élasthanne)', 'Nylon'],
    socialContext: 'Aucun mannequin n’accepte de le présenter : c’est une danseuse du Casino de Paris, Micheline Bernardini, qui le porte. Longtemps jugé indécent et interdit sur certaines plages, il triomphe grâce au cinéma (Brigitte Bardot dans les années 1950, Ursula Andress en 1962).',
    evolution: 'Il devient le maillot féminin le plus répandu dans les années 1960–1970, puis se décline en monokini, string ou trikini.',
    silhouetteEffect: 'Corps presque nu, silhouette dessinée par le bronzage.',
    images: [
      {
        id: 'IMG_GAR_BIKINI',
        title: 'Schéma pédagogique du bikini',
        author: 'Modor (schéma original)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/schema_bikini.svg',
        caption: 'Schéma original Modor : soutien-gorge triangulaire et culotte basse découvrant le nombril.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_STEELE', 'SRC_BRUNA_DESSOUS', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_TAILLEUR_CHANEL',
    name: 'Tailleur Chanel',
    category: 'vestes',
    periodIds: ['PER_XX_1950_1960', 'PER_XX_1960_1970', 'PER_XX_1980_1990'],
    century: 20,
    audience: ['femme'],
    eraDates: '1954 – aujourd’hui',
    definition: 'Tailleur en tweed composé d’une veste droite sans col, bordée d’un galon, et d’une jupe droite au genou, présenté par Gabrielle Chanel (voir sa fiche créateur) lors de son retour à la couture en 1954 ; il devient l’uniforme de l’élégance féminine des années 1960.',
    anatomicalRole: 'Laisse le corps libre : la veste, sans rembourrage ni entoilage rigide, tombe droit, et la jupe permet de marcher et de s’asseoir avec aisance.',
    constructionDetails: 'Veste courte et droite en tweed souple, sans col, fermée par des boutons bijoux ; galon tressé sur les bords, quatre poches plaquées, manches montées haut pour lever les bras ; une chaînette cousue à l’intérieur de l’ourlet alourdit la veste pour qu’elle tombe parfaitement. La doublure de soie, matelassée à la veste, est assortie au chemisier.',
    materials: [
      'Tweed de laine souple (filatures écossaises puis françaises)',
      'Galon tressé',
      'Doublure de soie',
      'Boutons de métal ou bijoux',
      'Chaînette de métal'
    ],
    socialContext: 'Accueilli froidement à Paris en 1954, il triomphe aux États-Unis et chez les femmes actives. Il est porté par les actrices et les femmes de chefs d’État (Jacqueline Kennedy) ; ses copies habillent des millions de femmes dans les années 1960.',
    evolution: 'Repris par Karl Lagerfeld à partir de 1983, qui en joue dans chaque collection, il reste l’un des vêtements les plus identifiables de la mode française. La fiche du tailleur féminin retrace l’histoire générale du genre.',
    silhouetteEffect: 'Silhouette droite et souple, épaules naturelles, veste courte sur jupe au genou.',
    images: [
      {
        id: 'IMG_GAR_TAILLEUR_CHANEL',
        title: 'Tailleur haute couture de Chanel (1965), collection Adnan Ege Kutay',
        author: 'Chanel (photographie Titit)',
        year: '1965',
        institution: 'Collection Adnan Ege Kutay / Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Chanel_Haute_Couture_suit,_1965.jpg',
        imageUrl: '/images/historical/tailleur_chanel_1965.jpg',
        caption: 'Tailleur en lainage crème bordé de galon marine : veste droite sans col et jupe au genou.',
        credit: 'Photographie : Titit, CC BY-SA 4.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_GALLIERA', 'SRC_STEELE']
  },
  {
    id: 'GAR_ROBE_SAC',
    name: 'Robe-sac',
    category: 'robes',
    periodIds: ['PER_XX_1950_1960', 'PER_XX_1960_1970'],
    century: 20,
    audience: ['femme'],
    eraDates: '1957 – vers 1965',
    definition: 'Robe droite et ample qui ne marque ni la taille ni les hanches, lancée en 1957 par Cristóbal Balenciaga (voir sa fiche créateur) et Hubert de Givenchy ; elle rompt avec la taille serrée du New Look.',
    anatomicalRole: 'Éloigne le tissu du corps : la robe tombe des épaules et se resserre légèrement au genou, sans définir la taille.',
    constructionDetails: 'Coupe droite ou légèrement en tonneau, emmanchures et encolure simples, parfois manches trois-quarts ; le volume est soutenu par la tenue de la laine épaisse ou du bouclé ; longueur au genou ou juste en dessous.',
    materials: ['Lainage bouclé', 'Crêpe de laine', 'Gazar et soie épaisse'],
    socialContext: 'Critiquée à sa sortie (les hommes la jugent sans séduction), elle marque un tournant vers une mode plus abstraite et plus libre pour le corps. Elle annonce la robe trapèze de Saint Laurent pour Dior (1958) et les robes droites des années 1960.',
    evolution: 'Simplifiée, elle devient la robe droite courte des années 1960 (robe « chemise ») ; ses volumes inspirent les créateurs japonais des années 1980.',
    silhouetteEffect: 'Silhouette en tonneau, sans taille ni hanches.',
    images: [
      {
        id: 'IMG_GAR_ROBE_SAC',
        title: 'Robe-sac ou robe chemise de Cristóbal Balenciaga en lainage bouclé noir (1957)',
        author: 'Cristóbal Balenciaga',
        year: '1957',
        institution: 'RISD Museum, Providence / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:1957_Balenciaga_chemise_or_sack_dress,_black_boucl%C3%A9_wool_01.jpg',
        imageUrl: '/images/historical/robe_sac_balenciaga_1957.jpg',
        caption: 'Robe-sac de Balenciaga en bouclé noir : aucune taille marquée, volume éloigné du corps.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_STEELE']
  },
  {
    id: 'GAR_JUPE_CRAYON',
    name: 'Jupe crayon',
    category: 'jupes',
    periodIds: ['PER_XX_1950_1960', 'PER_XX_1980_1990'],
    century: 20,
    audience: ['femme'],
    eraDates: 'vers 1947 – aujourd’hui',
    definition: 'Jupe droite et étroite, coupée près du corps et terminée au genou ou juste en dessous, associée à la ligne « H » et aux tailleurs de Christian Dior après 1947 ; elle forme avec le tailleur la tenue de bureau classique.',
    anatomicalRole: 'Moule les hanches et les cuisses et rétrécit légèrement vers le genou ; une fente ou un pli creux au dos permet de marcher.',
    constructionDetails: 'Jupe droite à pinces, ceinture montée, fermeture au dos ; fente ou pli creux ; lainage, tweed ou crêpe doublés ; longueur au genou.',
    materials: ['Lainage et flanelle', 'Tweed', 'Crêpe', 'Cuir (versions des années 1980)'],
    socialContext: 'Symbole de la féminité des années 1950, portée avec le cardigan ou la veste ajustée, elle devient dans les années 1980 l’élément du « power suit » des femmes cadres.',
    evolution: 'Elle reste une base du vestiaire professionnel féminin ; elle a pour ancêtre la jupe entravée de 1910, beaucoup plus contraignante.',
    silhouetteEffect: 'Silhouette fine et verticale, hanches soulignées.',
    images: [
      {
        id: 'IMG_GAR_JUPE_CRAYON',
        title: 'La jupe crayon, dessin documentaire du thésaurus AAT',
        author: 'David Ring',
        year: '2014',
        institution: 'Getty Art & Architecture Thesaurus / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pencil_skirt.jpg',
        imageUrl: '/images/historical/jupe_crayon_aat_drawing.jpg',
        caption: 'Dessin : jupe droite étroite à pinces et ceinture, vue de face et de dos.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_STEELE', 'SRC_MAD_PARIS', 'SRC_FHCM']
  },
  {
    id: 'GAR_JEAN_DENIM',
    name: 'Jean en denim',
    category: 'pantalons',
    periodIds: ['PER_XX_1950_1960', 'PER_XX_1960_1970', 'PER_XX_1970_1980'],
    century: 20,
    audience: ['femme', 'homme'],
    eraDates: '1873 – aujourd’hui (en France après 1945)',
    definition: 'Pantalon en toile de coton sergée bleue (denim), renforcé de rivets de cuivre, breveté aux États-Unis en 1873 par Levi Strauss et Jacob Davis pour les mineurs et ouvriers, puis adopté par la jeunesse du monde entier.',
    anatomicalRole: 'Couvre les jambes d’une toile très résistante ; il se porte près du corps et se façonne à la morphologie avec le temps.',
    constructionDetails: 'Toile de coton sergée, chaîne teinte à l’indigo et trame écrue ; cinq poches (dont une petite poche à montre), rivets aux points de tension, surpiqûres orange, empiècement dans le dos, braguette à boutons ou fermeture éclair, étiquette de cuir. Le nom « denim » viendrait de la « serge de Nîmes ».',
    materials: [
      'Denim de coton teint à l’indigo',
      'Rivets de cuivre',
      'Fil de coton orange',
      'Étiquette de cuir ou de carton'
    ],
    socialContext: 'Il arrive en France avec les soldats américains de 1944, puis devient, avec le cinéma (James Dean, Marlon Brando), le vêtement de la jeunesse rebelle. Dans les années 1960–1970, filles et garçons le portent ; la marque française Newman, puis les créateurs, s’en emparent.',
    evolution: 'Pattes d’éléphant, délavé, déchiré, baggy, taille basse ou slim : chaque décennie le réinvente (voir les fiches du jean baggy et du jean taille basse).',
    silhouetteEffect: 'Silhouette décontractée et mixte, couleur bleue devenue universelle.',
    images: [
      {
        id: 'IMG_GAR_JEAN_DENIM',
        title: 'Jean Levi’s en denim de coton blanchi, à jambes droites (1975–1995)',
        author: 'Levi Strauss & Co.',
        year: 'entre 1975 et 1995',
        institution: 'Collection muséale néerlandaise / Wikimedia Commons',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Spijkerbroek_van_gebleekt_blauw_katoenen_denim,_rechte_pijpen,_%E2%80%9CLevi%E2%80%99s%E2%80%9D,_objectnr_25678.JPG',
        imageUrl: '/images/historical/jean_levis_droit.jpg',
        caption: 'Jean Levi’s à cinq poches et jambes droites, en denim blanchi par l’usage.',
        credit: 'Photographie : collection muséale néerlandaise, CC BY-SA 3.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_STEELE', 'SRC_MAD_PARIS', 'SRC_MET_COSTUME']
  },
  {
    id: 'GAR_CABAN',
    name: 'Caban',
    category: 'manteaux',
    periodIds: ['PER_XX_1950_1960', 'PER_XX_1960_1970'],
    century: 20,
    audience: ['femme', 'homme'],
    eraDates: 'XIXe siècle – aujourd’hui (mode civile après 1960)',
    definition: 'Manteau court et croisé en drap de laine bleu marine épais, à larges revers et boutons d’ancre, porté par les marins de la Marine nationale, puis adopté par la mode civile, masculine et féminine.',
    anatomicalRole: 'Couvre le buste jusqu’aux hanches : assez court pour monter aux mâts et grimper aux échelles, assez épais pour protéger du vent et des embruns.',
    constructionDetails: 'Double boutonnage (souvent six ou huit boutons), grand col à revers que l’on relève, poches verticales « manchon » pour se réchauffer les mains ; drap de laine feutré très dense, bleu marine.',
    materials: [
      'Drap de laine feutré',
      'Boutons de métal ou de corne gravés d’une ancre',
      'Doublure de satin ou de coton'
    ],
    socialContext: 'Vêtement réglementaire des marins, il est porté par les pêcheurs et les habitants des côtes de Bretagne et de Normandie. Yves Saint Laurent en fait une pièce de haute couture dans sa première collection sous son nom (1962), aux côtés de la marinière.',
    evolution: 'Pièce classique du vestiaire mixte, associé au style marin (voir la marinière), il est décliné chaque hiver par le prêt-à-porter.',
    silhouetteEffect: 'Silhouette courte, carrée et nette, aux revers larges.',
    images: [
      {
        id: 'IMG_GAR_CABAN',
        title: 'Caban civil moderne en drap de laine bleu marine',
        author: 'Kris Karlov',
        year: '2023',
        institution: 'Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Modern-Civilian-Peacoat.png',
        imageUrl: '/images/historical/caban_civil.jpg',
        caption: 'Caban croisé de confection civile, à larges revers : la coupe reprend celle du manteau des marins.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_STEELE', 'SRC_MAD_PARIS', 'SRC_FHCM']
  },
  {
    id: 'GAR_ROBE_DISQUES',
    name: 'Robe en disques métalliques',
    category: 'robes',
    periodIds: ['PER_XX_1960_1970'],
    century: 20,
    audience: ['femme'],
    eraDates: '1966 – vers 1970',
    definition: 'Mini-robe formée de plaques ou de disques de métal ou de plastique reliés par des anneaux, sans couture ni fil, présentée par Paco Rabanne (voir sa fiche créateur) dans sa collection « Douze robes importables en matériaux contemporains » (1966).',
    anatomicalRole: 'Habille le corps d’une cotte de mailles légère et mobile : la robe tombe droit et bouge à chaque pas, en laissant parfois voir la peau.',
    constructionDetails: 'Plaques carrées, rondes ou rectangulaires d’aluminium, de Rhodoïd ou de plastique, percées et assemblées à la pince par des anneaux métalliques ; encolure carrée, sans manches ; parfois doublée d’un fond de robe.',
    materials: ['Aluminium', 'Rhodoïd et plastiques', 'Anneaux de métal'],
    socialContext: 'L’ère spatiale et l’art optique inspirent la mode des années 1960 ; Coco Chanel qualifie Rabanne de « métallurgiste ». Ses robes habillent les héroïnes de science-fiction au cinéma (« Barbarella », 1968).',
    evolution: 'La technique de la maille métallique reste la signature de la maison Rabanne et revient régulièrement sur les podiums.',
    silhouetteEffect: 'Mini-robe droite, scintillante et articulée.',
    images: [
      {
        id: 'IMG_GAR_ROBE_DISQUES',
        title: 'Mini-robe en plaques d’aluminium mat de Paco Rabanne (Paris, 1967)',
        author: 'Paco Rabanne',
        year: '1967',
        institution: 'Rijksmuseum, Amsterdam / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Japon_bestaande_uit_matte_aluminium_platen_verbonden_met_dito_ogen,_BK-2019-13.jpg',
        imageUrl: '/images/historical/robe_rabanne_rijksmuseum_1967.jpg',
        caption: 'Mini-robe sans manches à encolure carrée, faite de plaques d’aluminium réunies par des anneaux (inv. BK-2019-13).',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_GALLIERA', 'SRC_STEELE']
  },
  {
    id: 'GAR_SAHARIENNE',
    name: 'Saharienne',
    category: 'vestes',
    periodIds: ['PER_XX_1960_1970', 'PER_XX_1970_1980'],
    century: 20,
    audience: ['femme', 'homme'],
    eraDates: '1968 – aujourd’hui (origine militaire coloniale)',
    definition: 'Veste-chemise en toile légère couleur kaki, à quatre poches plaquées, pattes d’épaule et ceinture, venue des uniformes coloniaux d’Afrique, qu’Yves Saint Laurent (voir sa fiche créateur) fait entrer dans la mode féminine en 1968.',
    anatomicalRole: 'Couvre le buste et les hanches d’une veste légère et respirante ; la ceinture marque la taille et les poches remplacent le sac.',
    constructionDetails: 'Toile de coton, de lin ou gabardine légère ; col chemise ou col ouvert, pattes d’épaule, quatre poches à soufflet et rabat, ceinture à nouer ou à boucle ; la version de Saint Laurent de 1968 est lacée sur le devant.',
    materials: [
      'Toile de coton ou gabardine légère',
      'Lin',
      'Boutons de corne ou de métal',
      'Ceinture de toile ou de cuir'
    ],
    socialContext: 'Associée aux explorateurs et aux reporters, elle entre dans la garde-robe des femmes en même temps que le pantalon et le smoking ; photographiée par Franco Rubartelli pour « Vogue » en 1968, elle incarne le goût du voyage et de la liberté.',
    evolution: 'Elle revient régulièrement dans les collections, dans l’esprit « safari » et le vestiaire mixte d’été.',
    silhouetteEffect: 'Silhouette ceinturée et fonctionnelle, couleur sable.',
    images: [
      {
        id: 'IMG_GAR_SAHARIENNE',
        title: 'Veste « Safari » de Saint Laurent Rive Gauche (1968), exposition du Museum at FIT',
        author: 'Yves Saint Laurent (photographie Eileen Costa)',
        year: '1968',
        institution: 'The Museum at FIT, New York / Wikimedia Commons',
        license: 'CC BY-SA 2.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Saint_Laurent_Rive_Gauche_%22Safari%22_jacket.jpg',
        imageUrl: '/images/historical/saharienne_saint_laurent_1968.jpg',
        caption: 'Saharienne kaki lacée devant, ceinturée d’une chaîne, exposée dans « YSL + Halston: Fashioning the 70s ».',
        credit: 'Photographie : Eileen Costa / The Museum at FIT, CC BY-SA 2.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_STEELE', 'SRC_FHCM']
  },
  {
    id: 'GAR_ROBE_BOHEME',
    name: 'Robe bohème',
    category: 'robes',
    periodIds: ['PER_XX_1960_1970', 'PER_XX_1970_1980'],
    century: 20,
    audience: ['femme'],
    eraDates: 'vers 1967 – 1979',
    definition: 'Robe longue et fluide, souvent imprimée de fleurs ou de motifs venus d’Inde, d’Afghanistan ou d’Europe de l’Est, portée par la jeunesse hippie et reprise par les créateurs parisiens des années 1970.',
    anatomicalRole: 'Couvre le corps jusqu’aux chevilles d’une étoffe légère et ample, sans corset ni soutien-gorge structuré.',
    constructionDetails: 'Robe longue à empiècement froncé, manches bouffantes ou évasées, taille haute ou libre ; cotonnades indiennes, voile, mousseline imprimée, broderies, dentelles anciennes et patchworks ; se porte avec gilets, châles, sandales et bijoux ethniques.',
    materials: [
      'Voile et cotonnades indiennes imprimées',
      'Mousseline de soie',
      'Broderies et dentelles',
      'Velours et brocarts de récupération'
    ],
    socialContext: 'Elle exprime le refus de la société de consommation et l’attrait pour les voyages vers l’Orient ; les créateurs (Yves Saint Laurent et sa collection « Ballets russes » de 1976, Karl Lagerfeld chez Chloé) la transforment en mode de luxe.',
    evolution: 'Le style « bohème chic » revient dans les années 2000 (Chloé, Isabel Marant) et dans le vintage.',
    silhouetteEffect: 'Silhouette longue et fluide, aux superpositions colorées.',
    images: [
      {
        id: 'IMG_GAR_ROBE_BOHEME',
        title: 'Schéma pédagogique de la robe bohème',
        author: 'Modor (schéma original)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/schema_robe_boheme.svg',
        caption: 'Schéma original Modor : robe longue fluide à empiècement froncé, manches évasées et galon brodé.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_STEELE', 'SRC_MAD_PARIS', 'SRC_FHCM']
  },
  {
    id: 'GAR_ROBE_BANDAGE',
    name: 'Robe bandage',
    category: 'robes',
    periodIds: ['PER_XX_1980_1990', 'PER_XX_1990_2000'],
    century: 20,
    audience: ['femme'],
    eraDates: '1989 – aujourd’hui',
    definition: 'Robe fourreau courte formée de bandes de maille élastique cousues à l’horizontale, créée par le couturier français Hervé Léger en 1989 ; elle sculpte la silhouette comme un corset.',
    anatomicalRole: 'Enserre le buste, la taille et les hanches : les bandes gainent et galbent le corps sans baleines.',
    constructionDetails: 'Bandes de tricot de viscose, de Lycra et de nylon, de largeurs différentes, assemblées horizontalement ou en biais ; fermeture à glissière au dos ; décolletés et bretelles variés.',
    materials: ['Maille de viscose et d’élasthanne (Lycra)', 'Nylon', 'Fermeture à glissière'],
    socialContext: 'Emblème de la mode sexy et des top-modèles des années 1990, elle est très copiée ; Hervé Léger perd l’usage de son nom après la vente de sa maison en 1998 et crée ensuite sous le nom d’Hervé L. Leroux.',
    evolution: 'Elle revient à la mode à la fin des années 2000, relancée par la marque américaine qui a repris le nom, et inspire les robes « bodycon ».',
    silhouetteEffect: 'Silhouette moulée en sablier, taille très marquée.',
    images: [
      {
        id: 'IMG_GAR_ROBE_BANDAGE',
        title: 'Schéma pédagogique de la robe bandage',
        author: 'Modor (schéma original)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/schema_robe_bandage.svg',
        caption: 'Schéma original Modor : robe fourreau faite de bandes de maille élastique cousues à l’horizontale.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_STEELE', 'SRC_MAD_PARIS', 'SRC_FHCM']
  },
  {
    id: 'GAR_VESTE_DECONSTRUITE',
    name: 'Veste déconstruite',
    category: 'vestes',
    periodIds: ['PER_XX_1980_1990', 'PER_XX_1990_2000', 'PER_XXI_2000_2010'],
    century: 20,
    audience: ['femme', 'homme'],
    eraDates: 'vers 1981 – années 2000',
    definition: 'Veste qui montre ce que la couture traditionnelle cache : coutures et fils de bâti apparents, bords non finis, épaules effondrées, doublure visible ; elle est associée aux créateurs japonais à Paris (Rei Kawakubo, Yohji Yamamoto, 1981) et à Martin Margiela (voir sa fiche créateur), qui débute en 1988.',
    anatomicalRole: 'Remet en cause la structure de la veste : elle tombe des épaules sans rembourrage et laisse le corps libre.',
    constructionDetails: 'Veste de tailleur dont on retire l’entoilage et les épaulettes, ou que l’on retourne ; coutures à l’extérieur, bords à vif, fils de bâti et marques de craie laissés, manches décousues ou rapportées ; parfois fabriquée à partir de vêtements anciens recyclés.',
    materials: [
      'Lainages et toiles de tailleur',
      'Doublures de coton ou de soie apparentes',
      'Fils de bâti blancs',
      'Vêtements de récupération'
    ],
    socialContext: 'Dans les années 1980, les défilés de Comme des Garçons et de Yohji Yamamoto, dominés par le noir, choquent la presse, qui parle de « look Hiroshima ». Margiela pousse plus loin la critique de la mode du luxe ; le mouvement est appelé « déconstructionniste » par analogie avec la philosophie de Jacques Derrida.',
    evolution: 'Les idées de la déconstruction (recyclage, réversibilité, pièce inachevée) nourrissent la mode contemporaine et l’upcycling (voir la fiche de la pièce upcyclée).',
    silhouetteEffect: 'Silhouette souple et asymétrique, à l’aspect volontairement inachevé.',
    images: [
      {
        id: 'IMG_GAR_VESTE_DECONSTRUITE',
        title: 'Veste « Artisanal » de Maison Margiela en tweed ancien recouvert de bandes de crêpe (automne-hiver 2005)',
        author: 'Maison Martin Margiela',
        year: '2005',
        institution: 'RISD Museum, Providence / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:2005_Autumn-Winter_Maison_Margiela_%27Artisanal%27_jacket,_vintage_tweed_covered_with_crepe_bandages_03.jpg',
        imageUrl: '/images/historical/veste_margiela_artisanal_2005.jpg',
        caption: 'Veste de la ligne « Artisanal » : un tweed ancien recouvert de bandes de crêpe aux bords vifs, coutures et fils apparents.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_STEELE', 'SRC_FHCM']
  },
  {
    id: 'GAR_COIFFE_BIGOUDENE',
    name: 'Coiffe bigoudène',
    category: 'coiffures',
    periodIds: ['PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910', 'PER_XX_1920_1930', 'PER_XX_1930_1940'],
    century: 20,
    audience: ['femme'],
    eraDates: 'vers 1830 – années 1950 (apogée de la hauteur vers 1930 – 1950)',
    definition: 'Haute coiffe de dentelle blanche portée par les femmes du pays Bigouden, autour de Pont-l’Abbé dans le sud du Finistère ; petite au XIXe siècle, elle grandit jusqu’à atteindre une trentaine de centimètres au milieu du XXe siècle.',
    anatomicalRole: 'Se pose droite sur le sommet de la tête, au-dessus d’un petit bonnet qui enserre le chignon ; des rubans (lacets) la fixent sous le menton ou sur les côtés.',
    constructionDetails: 'Dentelle, broderie ajourée ou organdi de coton amidonnés, montés sur un fond qui la tient verticale ; elle est repassée et amidonnée avant chaque sortie. Sa hauteur passe de quelques centimètres vers 1880 à 29 cm environ vers 1940 ; le musée bigouden de Pont-l’Abbé en conserve toute l’évolution.',
    materials: ['Organdi et tulle de coton', 'Broderie ajourée et dentelle', 'Amidon', 'Rubans de coton'],
    socialContext: 'En Bretagne, chaque « pays » a sa coiffe, qui révèle l’origine, l’âge et parfois le statut de celle qui la porte. La coiffe bigoudène, portée le dimanche et lors des pardons, devient après 1900 l’un des symboles de l’identité bretonne, popularisé par les cartes postales et le tourisme.',
    evolution: 'Son port quotidien disparaît après 1950 ; elle reste portée par les cercles celtiques lors des fêtes, comme le festival des Brodeuses de Pont-l’Abbé.',
    silhouetteEffect: 'Tour de dentelle blanche qui allonge verticalement la silhouette.',
    images: [
      {
        id: 'IMG_GAR_COIFFE_BIGOUDENE',
        title: 'Coiffe bigoudène de cérémonie en organdi de coton (vers 1940), musée bigouden de Pont-l’Abbé',
        author: 'Henri Moreau (photographie)',
        year: 'vers 1940 (photographie 2013)',
        institution: 'Musée bigouden, Pont-l’Abbé / Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:050_Coiffe_bigoud%C3%A8ne_de_c%C3%A9r%C3%A9monie_(vers_1940).JPG',
        imageUrl: '/images/historical/coiffe_bigoudene_1940.jpg',
        caption: 'Coiffe de cérémonie d’environ 29 cm de haut, en organdi brodé et ajouré.',
        credit: 'Photographie : Henri Moreau, CC BY-SA 4.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_RACINET', 'SRC_MAD_PARIS', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_COSTUME_ARLESIENNE',
    name: 'Costume d’Arlésienne',
    category: 'coiffures',
    periodIds: ['PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE', 'PER_XIX_FIN_SIECLE'],
    century: 19,
    audience: ['femme'],
    eraDates: 'XVIIIe siècle – aujourd’hui (costume codifié au XIXe siècle)',
    definition: 'Costume traditionnel des femmes du pays d’Arles, reconnaissable à sa coiffe posée haut sur le chignon et entourée d’un ruban, à son fichu de mousseline ou de dentelle plissé sur la poitrine (la « chapelle ») et à sa jupe longue de soie ou d’indienne.',
    anatomicalRole: 'Dégage la nuque et le cou en relevant les cheveux en chignon ; le fichu, épinglé en plis, couvre les épaules et forme un plastron.',
    constructionDetails: 'Coiffe « en ruban » : petit bonnet sur le chignon enroulé d’un large ruban de velours ou de soie ; fichu de tulle ou de mousseline, plissé et épinglé ; corsage ajusté à manches longues (le « casaquin »), jupe ample, tablier de soie ; bijoux (croix, chaîne d’or). Les jeunes filles « prennent le ruban » vers 15 ans.',
    materials: [
      'Velours et ruban de soie',
      'Tulle, dentelle et mousseline',
      'Soie et indiennes de Provence',
      'Bijoux d’or'
    ],
    socialContext: 'Le costume évolue avec la mode parisienne tout en gardant ses codes. À la fin du XIXe siècle, le poète Frédéric Mistral et le Museon Arlaten, qu’il fonde en 1896, en font un emblème de l’identité provençale ; chaque année, la fête du costume d’Arles perpétue la tradition.',
    evolution: 'Presque abandonné au quotidien après 1914, il est aujourd’hui porté lors des fêtes et par les reines d’Arles.',
    silhouetteEffect: 'Nuque dégagée, coiffe haute et fichu clair en triangle sur un corsage sombre.',
    images: [
      {
        id: 'IMG_GAR_COSTUME_ARLESIENNE',
        title: 'Portrait d’une Arlésienne en costume Louis-Philippe, Alexandre Hesse (vers 1842)',
        author: 'Alexandre Hesse',
        year: 'vers 1842',
        institution: 'Museon Arlaten, Arles / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Alexandre_Hesse_-_Portrait_d%27une_Arl%C3%A9sienne_02.jpg',
        imageUrl: '/images/historical/arlesienne_hesse_1842.jpg',
        caption: 'Coiffe enrubannée posée sur le chignon, fichu blanc plissé et corsage noir : le costume d’Arles sous la monarchie de Juillet.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_RACINET', 'SRC_BNF_GALLICA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_COIFFE_ALSACIENNE',
    name: 'Coiffe alsacienne à grand nœud',
    category: 'coiffures',
    periodIds: ['PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910', 'PER_XX_1910_1920'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1800 – 1920 (grand nœud à la fin du XIXe siècle)',
    definition: 'Bonnet de tête surmonté d’un immense nœud de ruban, noir ou de couleur, porté par les femmes de certains villages protestants et catholiques du nord de l’Alsace ; après 1871, il devient l’image même de l’Alsace annexée.',
    anatomicalRole: 'Couvre l’arrière de la tête d’un petit bonnet brodé ; le nœud, fixé sur le dessus, encadre le visage de ses deux grandes ailes.',
    constructionDetails: 'Bonnet (« Schlupfkapp ») de soie brodée ou de velours ; nœud de ruban de soie moirée, large de plusieurs dizaines de centimètres, raidi et monté sur une armature ; coloris différents selon la religion, l’âge et le village (noir chez les protestantes, couleurs chez les catholiques).',
    materials: ['Ruban de soie moirée', 'Velours et soie brodée', 'Armature de carton ou de fil de fer'],
    socialContext: 'Après l’annexion de l’Alsace par l’Empire allemand (1871), l’« Alsacienne » au grand nœud noir devient en France un symbole patriotique des provinces perdues, omniprésent dans les affiches, les chansons et les illustrations, comme celles de Hansi.',
    evolution: 'Son port quotidien cesse au début du XXe siècle ; elle reste le costume des fêtes folkloriques et une image touristique de l’Alsace.',
    silhouetteEffect: 'Grand nœud horizontal au-dessus de la tête, qui élargit la silhouette.',
    images: [
      {
        id: 'IMG_GAR_COIFFE_ALSACIENNE',
        title: 'Alsacienne en coiffe, carte illustrée de C. Liebich (1897)',
        author: 'C. Liebich',
        year: '1897',
        institution: 'Bibliothèque nationale et universitaire de Strasbourg (via Gallica) / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Alsacienne_en_coiffe_(TR)_-_btv1b10212740h.jpg',
        imageUrl: '/images/historical/alsacienne_coiffe_liebich_1897.jpg',
        caption: 'Jeune Alsacienne coiffée d’un grand nœud de ruban, châle à franges sur les épaules.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_RACINET', 'SRC_BNF_GALLICA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_VESTE_CUISINIER',
    name: 'Veste de cuisinier',
    category: 'vestes',
    periodIds: ['PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910', 'PER_XX_1950_1960'],
    century: 19,
    audience: ['femme', 'homme'],
    eraDates: 'XIXe siècle – aujourd’hui',
    definition: 'Veste blanche croisée à double boutonnage, portée avec la toque plissée, le pantalon pied-de-poule et le tablier, dont les grands chefs français du XIXe siècle font l’uniforme de la cuisine professionnelle.',
    anatomicalRole: 'Protège le buste et les bras des brûlures et des projections ; le double boutonnage permet de croiser la veste sur l’autre pan si le premier est taché.',
    constructionDetails: 'Veste en coton épais, col officier, double rangée de boutons (autrefois en tissu, pour résister à la chaleur), manches longues ; toque haute en coton plissé, tablier de toile noué à la taille, torchon à la ceinture. La hauteur de la toque distingue parfois la hiérarchie de la brigade.',
    materials: ['Coton épais blanc', 'Boutons de tissu ou de nacre', 'Toile de tablier'],
    socialContext: 'Marie-Antoine Carême, au début du XIXe siècle, donne son prestige au cuisinier, et on lui attribue la toque haute ; Auguste Escoffier organise la « brigade de cuisine » à la fin du siècle. Le blanc dit la propreté et le sérieux du métier.',
    evolution: 'La tenue reste presque inchangée ; un col bleu-blanc-rouge distingue les cuisiniers titulaires du titre de Meilleur ouvrier de France.',
    silhouetteEffect: 'Silhouette blanche et nette, couronnée de la toque.',
    images: [
      {
        id: 'IMG_GAR_VESTE_CUISINIER',
        title: 'Schéma pédagogique de la veste de cuisinier',
        author: 'Modor (schéma original)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/schema_veste_cuisinier.svg',
        caption: 'Schéma original Modor : veste blanche croisée, toque plissée et tablier de toile.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_RACINET', 'SRC_MAD_PARIS', 'SRC_STEELE']
  },
  {
    id: 'GAR_BLOUSE_BLANCHE',
    name: 'Blouse blanche',
    category: 'vestes',
    periodIds: ['PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910', 'PER_XX_1910_1920', 'PER_XX_1950_1960'],
    century: 20,
    audience: ['femme', 'homme'],
    eraDates: 'vers 1890 – aujourd’hui',
    definition: 'Longue blouse de coton blanc, boutonnée devant, portée par les médecins, les chirurgiens, les pharmaciens et les chercheurs ; elle devient à la fin du XIXe siècle le symbole des professions de santé et de la science.',
    anatomicalRole: 'Couvre les vêtements de la poitrine aux genoux ; elle se retire et se lave facilement, pour éviter de transporter les germes d’un malade à l’autre.',
    constructionDetails: 'Blouse droite en coton ou en toile blanche, boutonnage devant (ou au dos pour les blouses de chirurgien), col rabattu, manches longues, poches plaquées pour les instruments ; lavable et bouillie à haute température.',
    materials: ['Coton blanc', 'Toile de lin', 'Boutons de nacre ou de corozo'],
    socialContext: 'Les découvertes de Louis Pasteur et l’antisepsie transforment l’hôpital dans les années 1870–1890 : les médecins abandonnent la redingote noire pour le blanc, couleur de la propreté. Les laboratoires (Institut Pasteur, 1888) l’adoptent aussi.',
    evolution: 'Complétée au XXe siècle par la tenue de bloc opératoire verte ou bleue, elle reste l’image de la médecine ; « blouses blanches » désigne encore le personnel soignant.',
    silhouetteEffect: 'Silhouette longue et blanche, signe d’hygiène et d’autorité.',
    images: [
      {
        id: 'IMG_GAR_BLOUSE_BLANCHE',
        title: 'Schéma pédagogique de la blouse blanche',
        author: 'Modor (schéma original)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/schema_blouse_blanche.svg',
        caption: 'Schéma original Modor : blouse longue de coton blanc, boutonnée devant, à poches.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_MAD_PARIS', 'SRC_STEELE', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_ROBE_AVOCAT',
    name: 'Robe d’avocat',
    category: 'manteaux',
    periodIds: ['PER_XIX_EMPIRE', 'PER_XIX_ROMANTISME', 'PER_XIX_FIN_SIECLE', 'PER_XX_1950_1960'],
    century: 19,
    audience: ['femme', 'homme'],
    eraDates: 'Moyen Âge – aujourd’hui (rétablie en 1802)',
    definition: 'Longue robe noire ample à manches larges, portée au tribunal avec le rabat blanc et l’épitoge ; supprimée par la Révolution avec l’ordre des avocats (1790), elle est rétablie par l’arrêté des consuls du 2 nivôse an XI (23 décembre 1802) ; le décret du 14 décembre 1810 reconstitue l’ordre et réintroduit l’épitoge.',
    anatomicalRole: 'Couvre entièrement les vêtements de ville et efface l’individu derrière la fonction : tous les avocats sont égaux devant le tribunal.',
    constructionDetails: 'Robe de laine ou de soie noire, fermée devant par une rangée de petits boutons (traditionnellement 33), plis dans le dos, manches larges ; rabat de batiste blanc noué au cou ; épitoge sur l’épaule gauche, bordée d’hermine pour les docteurs en droit ; la toque, autrefois obligatoire, n’est presque plus portée.',
    materials: ['Laine ou soie noire', 'Batiste blanche (rabat)', 'Hermine ou fourrure blanche (épitoge)'],
    socialContext: 'Héritée des costumes ecclésiastiques et universitaires du Moyen Âge, la robe affirme l’indépendance du barreau. Les femmes peuvent porter la robe à partir de 1900, lorsque la loi leur ouvre la profession ; Jeanne Chauvin plaide la première en 1907.',
    evolution: 'Elle reste obligatoire à l’audience ; magistrats et professeurs portent des robes voisines, de couleurs différentes.',
    silhouetteEffect: 'Silhouette noire, longue et solennelle, éclairée du rabat blanc.',
    images: [
      {
        id: 'IMG_GAR_ROBE_AVOCAT',
        title: 'Schéma pédagogique de la robe d’avocat',
        author: 'Modor (schéma original)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/schema_robe_avocat.svg',
        caption: 'Schéma original Modor : robe noire à manches larges, rabat blanc et épitoge sur l’épaule gauche.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_RACINET', 'SRC_BNF_GALLICA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_COSTUME_MARIN',
    name: 'Costume marin d’enfant',
    category: 'vestes',
    periodIds: ['PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910', 'PER_XX_1920_1930'],
    century: 19,
    audience: ['enfant'],
    eraDates: 'vers 1846 – 1940',
    definition: 'Tenue d’enfant inspirée de l’uniforme des matelots : vareuse à grand col carré rabattu dans le dos, bordé de galons, cravate nouée et culotte courte ou jupe plissée, souvent accompagnée d’un béret à pompon ou d’un canotier.',
    anatomicalRole: 'Laisse à l’enfant une grande liberté de mouvement grâce à la vareuse ample et à la culotte courte, à une époque où les enfants portaient souvent des réductions de vêtements d’adultes.',
    constructionDetails: 'Vareuse de laine bleu marine ou de coton blanc, col marin carré à trois galons, plastron, cravate noire ; culotte courte pour les garçons, jupe plissée pour les filles ; bas et bottines. Le costume d’été est blanc, celui d’hiver bleu marine.',
    materials: ['Serge de laine bleu marine', 'Toile de coton blanche', 'Galons de coton', 'Cravate de soie noire'],
    socialContext: 'Lancée en 1846, quand la reine Victoria fait portraiturer le prince de Galles en petit matelot, la mode gagne toute l’Europe ; en France, elle habille les enfants de la bourgeoisie pour les photographies, les dimanches et les bains de mer jusqu’à l’entre-deux-guerres.',
    evolution: 'Le col marin passe dans la mode féminine (marinière, chemisier, costume de bain) et dans les uniformes scolaires, notamment au Japon.',
    silhouetteEffect: 'Petite silhouette nette, au col carré bien visible dans le dos.',
    images: [
      {
        id: 'IMG_GAR_COSTUME_MARIN',
        title: 'Enfant en costume marin sur le pas d’une porte, photographie de F. Holland Day (1906)',
        author: 'F. Holland Day',
        year: '1906',
        institution: 'Library of Congress, Washington / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:%22Chug%22_in_sailor_suit,_standing_in_doorway_LCCN93510314.jpg',
        imageUrl: '/images/historical/costume_marin_holland_day_1906.jpg',
        caption: 'Épreuve au platine rehaussée : un jeune garçon en vareuse à col marin et cravate, mode partagée par toute l’Europe et l’Amérique.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_STEELE', 'SRC_MAD_PARIS', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_TABLIER_ECOLIER',
    name: 'Tablier d’écolier',
    category: 'vestes',
    periodIds: ['PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910', 'PER_XX_1920_1930', 'PER_XX_1950_1960'],
    century: 20,
    audience: ['enfant'],
    eraDates: 'vers 1880 – années 1970',
    definition: 'Blouse de coton noire, grise ou à petits carreaux, boutonnée devant ou au dos, que portent les élèves des écoles primaires françaises de la IIIe République jusqu’aux années 1960–1970.',
    anatomicalRole: 'Couvre les vêtements du cou aux genoux pour les protéger de l’encre violette, de la craie et de l’usure ; les manches longues se resserrent aux poignets.',
    constructionDetails: 'Blouse droite en coton ou en satinette, encolure ronde ou petit col, poches plaquées, boutonnage devant pour les garçons, souvent au dos pour les filles ; lisérés de couleur, parfois brodés du prénom. On en change le lundi.',
    materials: ['Coton ou satinette noire ou grise', 'Vichy à petits carreaux', 'Boutons de corozo ou de plastique'],
    socialContext: 'Avec les lois Ferry (1881–1882) rendant l’école gratuite, laïque et obligatoire, le tablier efface les différences sociales entre enfants riches et pauvres et protège des vêtements coûteux à remplacer ; il devient l’image de l’école républicaine.',
    evolution: 'Il disparaît progressivement après 1968 ; il est parfois évoqué dans les débats sur l’uniforme scolaire.',
    silhouetteEffect: 'Petite silhouette uniforme et sombre, qui gomme les différences.',
    images: [
      {
        id: 'IMG_GAR_TABLIER_ECOLIER',
        title: 'Schéma pédagogique du tablier d’écolier',
        author: 'Modor (schéma original)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/schema_tablier_ecolier.svg',
        caption: 'Schéma original Modor : blouse d’école noire boutonnée, à poches plaquées.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_STEELE', 'SRC_MAD_PARIS', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_CAPE_RENAISSANCE',
    name: 'Cape courte',
    category: 'manteaux',
    periodIds: ['PER_RENAISSANCE'],
    century: 16,
    audience: ['homme'],
    eraDates: 'vers 1540 – 1620',
    definition: 'Cape circulaire ou en demi-cercle qui s’arrête aux hanches ou à mi-cuisse, portée par-dessus le pourpoint, souvent jetée sur une seule épaule ; à la mode « à l’espagnole », elle complète la tenue du gentilhomme jusque dans les salles du palais.',
    anatomicalRole: 'Couvre une épaule ou les deux et le haut du buste ; elle élargit la carrure et laisse libres les bras et l’épée.',
    constructionDetails: 'Pièce taillée en rond ou en demi-rond, parfois munie d’un petit collet montant ou d’un capuchon décoratif ; doublure contrastée (soie, fourrure), bords galonnés ; maintenue par des cordons noués sous le bras ou à l’épaule.',
    materials: [
      'Velours de soie',
      'Drap de laine fin',
      'Satin',
      'Doublure de soie ou de fourrure',
      'Galons d’or et d’argent'
    ],
    socialContext: 'Sous Henri II puis sous les derniers Valois, la cour de France adopte largement les modes venues d’Espagne : noir, pourpoint rembourré, fraise et cape courte. La cape se porte à l’intérieur comme à l’extérieur ; sa richesse et sa doublure, que le porteur laisse voir, signalent le rang.',
    evolution: 'Elle se raccourcit encore à la fin du XVIe siècle, puis s’allonge sous Louis XIII en manteau de cavalier ; le justaucorps la remplace comme pièce de dessus après 1665, mais la cape survit dans les costumes d’ordres de chevalerie et dans les tenues de pluie.',
    silhouetteEffect: 'Silhouette masculine élargie aux épaules et resserrée aux jambes, asymétrique quand la cape est jetée sur une épaule.',
    images: [
      {
        id: 'IMG_GAR_CAPE_RENAISSANCE',
        title: 'Bal des noces du duc de Joyeuse au Louvre (1581–1582)',
        author: 'Anonyme (école française)',
        year: 'vers 1581–1582',
        institution: 'Musée du Louvre, Paris / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Wedding_of_Duc_de_Joyeuse_with_Marguerite_de_Vaudemont_24_September_1581_French_school_1581_1582.jpg',
        imageUrl: '/images/historical/cape_bal_duc_de_joyeuse_1581.jpg',
        caption: 'À la cour d’Henri III, les gentilshommes portent la cape courte jetée sur une épaule, sur le pourpoint et les hauts-de-chausses, avec la fraise au cou.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_LELOIR', 'SRC_RACINET']
  },
  {
    id: 'GAR_RHINGRAVE',
    name: 'Rhingrave',
    category: 'pantalons',
    periodIds: ['PER_BAROQUE_LOUIS_XIV'],
    century: 17,
    audience: ['homme'],
    eraDates: 'vers 1655 – 1680',
    definition: 'Culotte masculine si large qu’elle ressemble à une jupe courte, froncée à la taille, garnie de rubans (les « galants ») et portée avec des canons de dentelle aux genoux ; son nom viendrait, selon la tradition, d’un rhingrave (comte du Rhin) de la maison de Salm.',
    anatomicalRole: 'Enveloppe les hanches et les cuisses dans un grand volume flottant qui tombe jusqu’au-dessus du genou, où les canons prennent le relais.',
    constructionDetails: 'Deux jambes très amples, ou une seule pièce en forme de jupe doublée d’une culotte de dessous ; fronces ou plis à la ceinture ; boucles de rubans en grappes à la taille et sur les côtés ; canons (volants de toile ou de dentelle) attachés sous le genou.',
    materials: [
      'Soie, taffetas ou drap fin',
      'Rubans de soie par dizaines de mètres',
      'Dentelle au point de France ou de Flandre (canons)',
      'Toile de lin'
    ],
    socialContext: 'Portée par le jeune Louis XIV et sa cour dans les années 1660, la rhingrave est le vêtement de l’apparat et de la danse : les rubans, changés au gré de la mode, coûtent cher et montrent la dépense. Molière s’en moque dans ses comédies, à travers les petits marquis chargés de rubans.',
    evolution: 'Vers 1675–1680, avec le justaucorps long, la culotte redevient étroite et ajustée au genou : c’est la culotte à la française, qui dure jusqu’à la Révolution.',
    silhouetteEffect: 'Silhouette masculine volumineuse au bassin, presque féminine aux yeux d’aujourd’hui, allongée par des bas clairs et des souliers à talons.',
    images: [
      {
        id: 'IMG_GAR_RHINGRAVE',
        title: 'Gerhard van Suchtelen en rhingrave (vers 1666)',
        author: 'Gerard ter Borch le Jeune',
        year: 'vers 1666',
        institution: 'National Gallery of Art, Washington / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gerard_ter_Borch_the_Younger,_Gerhard_van_Suchtelen,_c._1666,_NGA_195615.jpg',
        imageUrl: '/images/historical/rhingrave_ter_borch_suchtelen_1666.jpg',
        caption: 'Portrait hollandais montrant la rhingrave, culotte très ample en forme de jupe, portée avec un manteau court : la mode lancée à la cour de France gagne toute l’Europe du Nord. (Image non française.)',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_LELOIR', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_RABAT',
    name: 'Rabat (col rabattu)',
    category: 'accessoires',
    periodIds: ['PER_BAROQUE_LOUIS_XIV'],
    century: 17,
    audience: ['homme'],
    eraDates: 'vers 1620 – 1670 (survit chez les magistrats, avocats et ecclésiastiques)',
    definition: 'Grand col de lin blanc ou de dentelle qui se rabat à plat sur les épaules et la poitrine, au lieu de se dresser comme la fraise ; réduit à deux languettes blanches, il est encore porté avec la robe d’avocat (voir cette fiche).',
    anatomicalRole: 'Encadre le cou et dégage le visage ; il couvre le haut des épaules et la naissance du buste.',
    constructionDetails: 'Pièce de toile fine empesée, coupée en demi-cercle ou en rectangle, fermée sous le menton par des cordons à glands ; bordure de dentelle aux fuseaux ou à l’aiguille parfois très large ; assortie à des manchettes.',
    materials: [
      'Batiste et toile de lin',
      'Dentelle aux fuseaux de Flandre',
      'Point de Venise puis point de France',
      'Empois'
    ],
    socialContext: 'Vers 1620–1630, la fraise, rigide et encombrante, cède la place au col rabattu, plus commode avec les cheveux longs et les chapeaux à larges bords. La qualité de la dentelle révèle la fortune : Colbert crée en 1665 des manufactures royales de dentelle pour limiter les achats à Venise et en Flandre.',
    evolution: 'À partir des années 1670, la cravate de dentelle le remplace dans le costume civil ; le rabat se maintient dans le costume des gens de robe et du clergé, où il devient un simple insigne de deux bandes blanches.',
    silhouetteEffect: 'Ligne d’épaules horizontale et blanche, qui fait ressortir le visage et la chevelure.',
    images: [
      {
        id: 'IMG_GAR_RABAT',
        title: 'Portrait d’un homme au rabat, peut-être le comte d’Olonne (milieu du XVIIe siècle)',
        author: 'Anonyme',
        year: 'entre 1641 et 1681',
        institution: 'Rijksmuseum, Amsterdam (SK-A-3744) / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Portret_van_een_man,_misschien_Philippe_de_la_Tr%C3%A9mo%C3%AFlle_(geb._1596)._Graaf_van_Olonne_Rijksmuseum_SK-A-3744.jpeg',
        imageUrl: '/images/historical/rabat_portrait_olonne_rijksmuseum.jpg',
        caption: 'Grand col de toile blanche rabattu à plat sur le pourpoint noir, noué par deux glands : le rabat remplace la fraise dans la première moitié du XVIIe siècle.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_LELOIR', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_BOTTES_ENTONNOIR',
    name: 'Bottes à entonnoir',
    category: 'chaussures',
    periodIds: ['PER_BAROQUE_LOUIS_XIV'],
    century: 17,
    audience: ['homme'],
    eraDates: 'vers 1620 – 1670',
    definition: 'Bottes de cuir souple dont la tige s’évase au-dessus du genou en un large entonnoir, souvent rabattu en revers ; on les porte avec des bas de botte garnis de dentelle qui débordent du revers. Ce sont les bottes des cavaliers et des mousquetaires du règne de Louis XIII.',
    anatomicalRole: 'Enveloppent le pied et la jambe jusqu’au genou ; le revers évasé encadre le genou et laisse voir la dentelle des bas.',
    constructionDetails: 'Cuir de veau ou de vache souple, tige cousue, revers pouvant se relever à cheval pour protéger la cuisse ; talon carré et semelle débordante ; souvent munies d’une large soulette (pièce de cuir en papillon) qui porte l’éperon.',
    materials: [
      'Cuir de veau ou de vache',
      'Cuir de Russie',
      'Éperons de fer ou d’argent',
      'Bas de botte en toile et dentelle'
    ],
    socialContext: 'Sous Louis XIII, la botte n’est plus seulement une chaussure de voyage : les gentilshommes la gardent en ville et même à l’intérieur, pour affirmer leur état militaire. Les graveurs comme Abraham Bosse montrent des élégants bottés jusque dans les salons.',
    evolution: 'Après 1660, à la cour de Louis XIV, le soulier à talon et à boucle remplace la botte dans le costume civil ; la botte revient à la cavalerie, puis reprend une forme rigide et montante (bottes fortes) pour les postillons et les dragons.',
    silhouetteEffect: 'Jambes élargies au genou, démarche de cavalier, silhouette martiale en accord avec le chapeau à plumes et l’épée.',
    images: [
      {
        id: 'IMG_GAR_BOTTES_ENTONNOIR',
        title: 'Un Français l’épée à la main (vers 1635)',
        author: 'Abraham Bosse (dessin), Jean Leblond (éditeur)',
        year: 'vers 1635',
        institution: 'The Metropolitan Museum of Art, New York / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:A_Frenchman,_Sword_in_Hand_MET_DP818281.jpg',
        imageUrl: '/images/historical/bottes_entonnoir_bosse_1635.jpg',
        caption: 'Gentilhomme du règne de Louis XIII en bottes à revers évasés en entonnoir, avec genouillères de dentelle et éperons, chapeau à plumes et épée.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_LELOIR', 'SRC_MET_COSTUME']
  },
  {
    id: 'GAR_CHAPEAU_FEUTRE_PLUMES',
    name: 'Chapeau de feutre à plumes',
    category: 'coiffures',
    periodIds: ['PER_BAROQUE_LOUIS_XIV'],
    century: 17,
    audience: ['homme'],
    eraDates: 'vers 1620 – 1680',
    definition: 'Chapeau de feutre à larges bords souples, relevés d’un côté ou retombants, à calotte moyenne, orné d’une ou de plusieurs plumes d’autruche ; c’est le chapeau du gentilhomme et du mousquetaire sous Louis XIII et dans la jeunesse de Louis XIV.',
    anatomicalRole: 'Couvre la tête et ombrage le visage ; ses bords et ses plumes élargissent la silhouette au niveau des épaules.',
    constructionDetails: 'Feutre de poil de castor, foulé et mis en forme sur une tête de bois ; bord large parfois soutenu par une ganse ; cordon de chapeau, agrafe de bijou et plumes d’autruche fixées sur le côté ou rabattues sur le bord.',
    materials: ['Feutre de castor', 'Plumes d’autruche teintes', 'Cordon de soie ou d’or', 'Agrafe d’orfèvrerie'],
    socialContext: 'Le meilleur feutre est fait de poil de castor, importé notamment du Canada par le commerce des fourrures de la Nouvelle-France : le chapeau de castor est un produit de luxe. L’homme garde son chapeau à l’intérieur et le retire pour saluer, selon des règles de politesse très codifiées.',
    evolution: 'À partir des années 1670–1690, le bord est relevé sur trois côtés pour former le tricorne (voir cette fiche), plus commode avec la grande perruque ; le chapeau à larges bords ne survit que dans certains costumes régionaux et religieux.',
    silhouetteEffect: 'Silhouette panachée et large au sommet, qui équilibre les cheveux longs, le col rabattu et les bottes évasées.',
    images: [
      {
        id: 'IMG_GAR_CHAPEAU_FEUTRE_PLUMES',
        title: 'Un soldat en faction (XVIIe siècle)',
        author: 'Abraham Bosse',
        year: 'XVIIe siècle',
        institution: 'The Metropolitan Museum of Art, New York / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:A_Soldier_on_Duty_MET_DP818056.jpg',
        imageUrl: '/images/historical/chapeau_plumes_bosse_soldat.jpg',
        caption: 'Soldat coiffé d’un large chapeau de feutre à bord relevé, garni d’un panache de plumes d’autruche, tel qu’on le porte sous Louis XIII.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_LELOIR', 'SRC_RACINET']
  },
  {
    id: 'GAR_CRAVATE_STEINKERQUE',
    name: 'Cravate à la Steinkerque',
    category: 'accessoires',
    periodIds: ['PER_BAROQUE_LOUIS_XIV', 'PER_ROCOCO_XVIII'],
    century: 17,
    audience: ['homme', 'femme'],
    eraDates: 'vers 1692 – 1720',
    definition: 'Longue cravate de dentelle ou de mousseline nouée lâchement autour du cou, dont un pan est tordu puis passé dans une boutonnière du justaucorps ; elle doit son nom à la bataille de Steinkerque (3 août 1692), où, selon le récit du temps, des officiers français surpris se seraient habillés à la hâte.',
    anatomicalRole: 'Entoure le cou et descend sur la poitrine en un pan négligemment torsadé, fixé sur le devant du vêtement.',
    constructionDetails: 'Bande de dentelle, de mousseline ou de batiste d’environ un mètre et demi ; les extrémités sont souvent ornées de dentelle ; le pan est passé dans une boutonnière ou fixé par une épingle.',
    materials: ['Dentelle de Flandre ou point de France', 'Mousseline', 'Batiste', 'Épingle'],
    socialContext: 'Le mot « cravate » viendrait des cavaliers croates (Cravates) au service de la France au XVIIe siècle, qui portaient un foulard noué. La steinkerque transforme une anecdote militaire en mode : les femmes l’adoptent aussi avec leurs habits d’amazone, signe que la mode masculine circule vers les tenues féminines.',
    evolution: 'Elle cède la place au col (col-cravate plissé fermé à l’arrière) et au jabot dans le premier tiers du XVIIIe siècle, avant le retour de la cravate nouée sous le Directoire et au XIXe siècle.',
    silhouetteEffect: 'Détail de désinvolture étudiée sur une tenue par ailleurs très ordonnée, qui attire le regard vers le visage.',
    images: [
      {
        id: 'IMG_GAR_CRAVATE_STEINKERQUE',
        title: 'Mademoiselle de Loube en habit de chasse (vers 1692–1695)',
        author: 'Anonyme (estampe de mode parisienne)',
        year: 'vers 1692–1695',
        institution: 'Rijksmuseum, Amsterdam (RP-P-2005-97) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Franse_prenten_propageren_Franse_mode_Mejuffrouw_De_Loube_in_jachtkostuum_Mademoiselle_de_Loube,_Fille_d%27honneur_de_madame,_en_habit_de_Chasse._(titel_op_object),_RP-P-2005-97.jpg',
        imageUrl: '/images/historical/steinkerque_mlle_de_loube_1692.jpg',
        caption: 'Fille d’honneur de Madame en habit de chasse à la manière masculine, la cravate de dentelle passée négligemment dans une boutonnière : la steinkerque est portée aussi par les femmes.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_LELOIR', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_ROBE_DE_CHAMBRE',
    name: 'Robe de chambre masculine',
    category: 'manteaux',
    periodIds: ['PER_BAROQUE_LOUIS_XIV', 'PER_ROCOCO_XVIII'],
    century: 18,
    audience: ['homme'],
    eraDates: 'vers 1680 – 1800 (puis XIXe siècle)',
    definition: 'Longue robe ample et confortable, droite ou en forme de kimono, que l’homme porte chez lui le matin sur la chemise et la culotte pour recevoir, lire ou écrire ; taillée dans des soies ou des toiles peintes venues d’Asie, elle est aussi une pièce d’apparat domestique.',
    anatomicalRole: 'Couvre le corps des épaules aux chevilles sans le contraindre ; elle remplace l’habit ajusté dans l’intimité.',
    constructionDetails: 'Coupe en T ou en panneaux, larges manches, devant croisé fermé par une ceinture ou un cordon ; doublure de soie ou d’indienne contrastée ; souvent assortie d’un bonnet d’intérieur qui remplace la perruque.',
    materials: [
      'Damas et satin de soie',
      'Indiennes (toiles de coton peintes ou imprimées)',
      'Soies de Chine',
      'Doublure ouatinée pour l’hiver'
    ],
    socialContext: 'Recevoir en robe de chambre est un privilège de l’intimité et du rang. La mode des indiennes, que la France interdit à la fabrication et à l’importation de 1686 à 1759 pour protéger ses manufactures, n’empêche pas les élégants de s’en procurer. Diderot en fait un sujet littéraire dans ses « Regrets sur ma vieille robe de chambre » (vers 1768).',
    evolution: 'Elle reste au XIXe siècle la tenue d’intérieur de l’homme de lettres et du bourgeois, avant de se réduire à la veste d’intérieur et au peignoir.',
    silhouetteEffect: 'Silhouette longue et relâchée, à l’opposé de l’habit ajusté, qui suggère le loisir, l’étude et le confort.',
    images: [
      {
        id: 'IMG_GAR_ROBE_DE_CHAMBRE',
        title: 'Robe de chambre masculine en soie (vers 1730)',
        author: 'Anonyme (France)',
        year: 'vers 1730',
        institution: 'The Metropolitan Museum of Art, New York (C.I.53.74.7a–b) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Banyan_MET_C.I.53.74.7ab_F.jpg',
        imageUrl: '/images/historical/robe_de_chambre_met_1730.jpg',
        caption: 'Robe de chambre française en soie façonnée à motifs floraux, longue et ample, à porter chez soi sur la chemise et la veste.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_LELOIR', 'SRC_QUICHERAT']
  },
  {
    id: 'GAR_CHEMISE_JABOT',
    name: 'Chemise à jabot',
    category: 'corsages',
    periodIds: ['PER_ROCOCO_XVIII'],
    century: 18,
    audience: ['homme'],
    eraDates: 'vers 1700 – 1790',
    definition: 'Chemise d’homme en toile de lin blanche, longue et ample, dont l’ouverture du devant est garnie d’un volant de dentelle ou de mousseline, le jabot, et les poignets de manchettes ; seules ces parties se voient sous l’habit et la veste.',
    anatomicalRole: 'Premier vêtement sur la peau ; le jabot déborde sur la poitrine par l’ouverture de la veste, et les manchettes couvrent à moitié les mains.',
    constructionDetails: 'Coupe géométrique faite de rectangles et de goussets, sans pinces ; col étroit fermé par un bouton ou un col-cravate ; jabot froncé cousu le long de la fente du devant ; manchettes de dentelle cousues ou amovibles.',
    materials: [
      'Toile de lin fine (Cambrai, Laval)',
      'Batiste',
      'Dentelle aux fuseaux ou à l’aiguille',
      'Mousseline de coton'
    ],
    socialContext: 'La blancheur du linge est au XVIIIe siècle un signe de propreté et de rang : on change de chemise plutôt que de se laver à l’eau. Le nombre de chemises d’un trousseau et la finesse de la dentelle du jabot séparent nettement le gentilhomme de l’artisan.',
    evolution: 'Le jabot se réduit à la fin du siècle ; sous le Directoire et l’Empire, la cravate haute et le col montant de la chemise prennent le relais, avant la chemise empesée à plastron du XIXe siècle.',
    silhouetteEffect: 'Cascade de blanc sur la poitrine qui donne du relief au buste et contraste avec les étoffes colorées de l’habit.',
    images: [
      {
        id: 'IMG_GAR_CHEMISE_JABOT',
        title: 'Chemise d’homme à jabot (vers 1780)',
        author: 'Anonyme (France)',
        year: 'vers 1780',
        institution: 'The Metropolitan Museum of Art, New York (24.430) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Shirt_MET_24.430_CP4.jpg',
        imageUrl: '/images/historical/chemise_jabot_met_1780.jpg',
        caption: 'Chemise française de lin, longue et ample, à col montant et jabot de volants froncés sur la fente de poitrine, destiné à dépasser du gilet.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_LELOIR', 'SRC_BRUNA_DESSOUS']
  },
  {
    id: 'GAR_BICORNE',
    name: 'Bicorne',
    category: 'coiffures',
    periodIds: ['PER_REVOLUTION_DIRECTOIRE', 'PER_XIX_EMPIRE'],
    century: 19,
    audience: ['homme'],
    eraDates: 'vers 1790 – 1830 (puis uniformes de cérémonie)',
    definition: 'Chapeau de feutre noir dont le bord est relevé en deux pans formant un croissant, porté soit en bataille (les pointes sur les épaules), soit en colonne (une pointe devant) ; il succède au tricorne et devient, porté en bataille, la silhouette de Napoléon Ier.',
    anatomicalRole: 'Couvre le sommet de la tête ; ses deux pointes prolongent la tête vers les côtés ou vers l’avant et l’arrière.',
    constructionDetails: 'Feutre de castor ou de laine relevé en deux pans cousus ou agrafés ; cocarde tricolore fixée par une ganse et un bouton ; bords parfois galonnés d’or ou garnis de plumes pour les officiers généraux.',
    materials: [
      'Feutre de castor ou de laine',
      'Ganse et galon d’or ou de soie',
      'Cocarde de soie',
      'Plumes d’autruche (uniformes)'
    ],
    socialContext: 'Sous la Révolution, la cocarde tricolore sur le chapeau est un signe politique obligatoire pour les hommes. Napoléon porte un bicorne de feutre noir sans galon, « en bataille », qui contraste volontairement avec les chapeaux chargés de plumes de ses maréchaux ; plusieurs de ses chapeaux sont aujourd’hui conservés dans les musées.',
    evolution: 'Le haut-de-forme le remplace dans la vie civile après 1820 ; il reste la coiffure de cérémonie des officiers de marine, des diplomates, des académiciens et des élèves de l’École polytechnique.',
    silhouetteEffect: 'Silhouette horizontale et martiale au sommet, qui élargit la tête et accompagne l’habit à col montant.',
    images: [
      {
        id: 'IMG_GAR_BICORNE',
        title: 'Chapeau ayant appartenu à Napoléon Bonaparte (vers 1799–1804)',
        author: 'Photographie : Thesupermat',
        year: 'vers 1799–1804 (objet) ; 2011 (photographie)',
        institution: 'Musée de l’Armée, Paris / Wikimedia Commons',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Paris_-_Mus%C3%A9e_de_l%27Arm%C3%A9e_-_Chapeau_ayant_appartenu_%C3%A0_Napol%C3%A9on_Bonaparte.jpg',
        imageUrl: '/images/historical/bicorne_napoleon_musee_armee.jpg',
        caption: 'Bicorne de feutre noir de Napoléon Bonaparte : porté « en bataille », les pointes sur les épaules, il devient la silhouette la plus reconnaissable de l’Empire.',
        credit: 'Photographie : Thesupermat, CC BY-SA 3.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_LELOIR', 'SRC_RACINET', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_HABIT_COUR_EMPIRE',
    name: 'Habit de cour brodé (Empire et Restauration)',
    category: 'vestes',
    periodIds: ['PER_XIX_EMPIRE', 'PER_XIX_ROMANTISME'],
    century: 19,
    audience: ['homme'],
    eraDates: 'vers 1804 – 1830',
    definition: 'Habit masculin de cérémonie à col droit et basques, couvert de broderies d’or, d’argent ou de soie selon un dessin fixé par le rang ou la fonction, porté à la cour impériale puis royale avec culotte, bas de soie et épée ; c’est la version du XIXe siècle de l’habit à la française (voir cette fiche).',
    anatomicalRole: 'Ajusté au buste, échancré devant sous la taille et prolongé par des basques étroites derrière, il laisse voir le gilet et la culotte.',
    constructionDetails: 'Drap de laine ou velours de soie ; col montant droit et parements brodés, broderie courant le long des devants, des poches et des basques ; boutons de métal ciselés ; souvent porté avec un gilet de satin blanc brodé.',
    materials: ['Velours de soie', 'Drap de laine fin', 'Fils d’or et d’argent, paillettes', 'Satin de soie (gilet)'],
    socialContext: 'Napoléon rétablit en 1804 une cour et une étiquette inspirées de l’Ancien Régime : les dignitaires, chambellans et ministres portent des habits brodés dont la couleur et le motif sont réglementés. Les brodeurs lyonnais et parisiens en tirent une commande considérable. La Restauration garde cet usage.',
    evolution: 'Après 1830, l’habit de cour ne survit que dans les uniformes de cérémonie (habit vert des académiciens, tenues diplomatiques et préfectorales) ; la vie civile adopte l’habit noir sans ornement.',
    silhouetteEffect: 'Silhouette verticale et rigide, buste bombé par le col droit et les broderies, jambes mises en valeur par la culotte et les bas blancs.',
    images: [
      {
        id: 'IMG_GAR_HABIT_COUR_EMPIRE',
        title: 'Habit de cour français en velours brodé (vers 1810)',
        author: 'Anonyme (France)',
        year: 'vers 1810',
        institution: 'The Metropolitan Museum of Art, New York (83.51.1a–c) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Court_suit_MET_83.51.1a-c_front_CP4.jpg',
        imageUrl: '/images/historical/habit_cour_met_1810.jpg',
        caption: 'Habit, gilet et culotte de velours violet, couverts de broderies de soie polychrome aux bords, aux poches et aux parements : le grand habit que la cour impériale remet à l’honneur.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_LELOIR', 'SRC_GALLIERA']
  },
  {
    id: 'GAR_REDINGOTE_ROMANTIQUE',
    name: 'Redingote romantique cintrée',
    category: 'manteaux',
    periodIds: ['PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE'],
    century: 19,
    audience: ['homme'],
    eraDates: 'vers 1820 – 1850',
    definition: 'Redingote masculine de ville, très cintrée à la taille, à poitrine bombée et à jupe évasée descendant aux genoux, portée sur le gilet et le pantalon ; elle donne à l’homme de l’époque romantique la silhouette « en sablier » qu’on associe aux dandys.',
    anatomicalRole: 'Moule le buste et la taille comme un corsage, puis s’évase sur les hanches en une jupe qui couvre les cuisses.',
    constructionDetails: 'Corps séparé de la jupe par une couture à la taille (nouveauté de la coupe des années 1820) ; épaules hautes et manches gigot légères ; col à revers en M ; poitrine parfois ouatinée ; certains élégants portent dessous un corset ou une ceinture de maintien.',
    materials: [
      'Drap de laine fin (bleu, vert bouteille, brun)',
      'Col de velours',
      'Ouate de rembourrage',
      'Boutons de soie ou de métal'
    ],
    socialContext: 'Le dandy, venu d’Angleterre avec George Brummell, impose l’élégance par la coupe et la propreté plus que par l’ornement. À Paris, les « lions » et les « fashionables » des années 1830 rivalisent de taille fine ; les tailleurs parisiens deviennent réputés dans toute l’Europe.',
    evolution: 'Elle diffère de la redingote masculine du XVIIIe siècle (voir cette fiche), ample vêtement de dessus pour monter à cheval. À partir des années 1850, la taille se relâche, et la redingote devient la tenue de jour sobre du bourgeois, avant d’être remplacée par la jaquette et le veston.',
    silhouetteEffect: 'Silhouette masculine en sablier : épaules arrondies, poitrine bombée, taille serrée, jupe évasée.',
    images: [
      {
        id: 'IMG_GAR_REDINGOTE_ROMANTIQUE',
        title: 'Journal des Marchands-Tailleurs, décembre 1838',
        author: 'Anonyme (gravure de mode parisienne)',
        year: '1838',
        institution: 'Rijksmuseum, Amsterdam (RP-P-2009-3154) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Journal_des_Marchands-Tailleurs,_d%C3%A9cembre_1838,_No._19,_RP-P-2009-3154.jpg',
        imageUrl: '/images/historical/redingote_journal_tailleurs_1838.jpg',
        caption: 'Gravure d’un journal de tailleurs parisien : redingotes cintrées à taille marquée et jupe ample, l’une à grand col de fourrure, portées avec gilet, cravate et haut-de-forme.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_LELOIR', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_PANTALON_SOUS_PIEDS',
    name: 'Pantalon à sous-pieds',
    category: 'pantalons',
    periodIds: ['PER_XIX_EMPIRE', 'PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE'],
    century: 19,
    audience: ['homme'],
    eraDates: 'vers 1815 – 1850',
    definition: 'Pantalon long et collant, tendu par une bande de tissu ou de cuir, le sous-pied, qui passe sous la chaussure ; il remplace la culotte dans la tenue de ville et donne à la jambe une ligne lisse et sans pli.',
    anatomicalRole: 'Couvre la jambe de la taille à la cheville en la moulant ; le sous-pied empêche le bas de remonter et tend le tissu.',
    constructionDetails: 'Pont à l’avant (ouverture à rabat boutonné), taille haute tenue par des bretelles ; jambes étroites, parfois coupées dans le biais ; sous-pieds boutonnés à l’intérieur du bas.',
    materials: ['Drap de laine', 'Nankin (coton jaune) pour l’été', 'Casimir', 'Sous-pieds de cuir ou de drap'],
    socialContext: 'Longtemps marque des travailleurs et des sans-culottes, le pantalon devient sous la Restauration le vêtement de l’homme élégant ; la culotte ne se porte plus qu’à la cour et le soir. Les sous-pieds suppriment les plis, idéal de la coupe impeccable des dandys.',
    evolution: 'Vers 1850, les sous-pieds disparaissent et le pantalon s’élargit ; il devient le vêtement masculin universel, avec le pli de repassage au début du XXe siècle.',
    silhouetteEffect: 'Jambes longues et lisses, prolongeant la taille cintrée de la redingote.',
    images: [
      {
        id: 'IMG_GAR_PANTALON_SOUS_PIEDS',
        title: 'Journal des Marchands-Tailleurs, juin 1845',
        author: 'Anonyme (gravure de mode parisienne)',
        year: '1845',
        institution: 'Rijksmuseum, Amsterdam (RP-P-2009-3238) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Journal_des_Marchands_Tailleurs,_juin_1845,_No._97,_RP-P-2009-3238.jpg',
        imageUrl: '/images/historical/sous_pieds_journal_tailleurs_1845.jpg',
        caption: 'Pantalons clairs très ajustés, tendus jusqu’au cou-de-pied par la bride passée sous la chaussure, avec habit ou redingote courte : la ligne élégante des années 1840.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_LELOIR', 'SRC_BNF_GALLICA', 'SRC_MET_COSTUME']
  },
  {
    id: 'GAR_LAVALLIERE',
    name: 'Lavallière',
    category: 'accessoires',
    periodIds: ['PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['homme', 'femme'],
    eraDates: 'vers 1860 – 1914',
    definition: 'Cravate souple en soie nouée en un large nœud à deux boucles flottantes, portée par les artistes, les poètes et les étudiants ; son nom évoque Louise de La Vallière, favorite de Louis XIV, et elle s’oppose à la cravate serrée du bourgeois.',
    anatomicalRole: 'Se noue sous le col de la chemise et retombe sur la poitrine en deux boucles et deux pans.',
    constructionDetails: 'Large bande de soie souple (faille, foulard), de couleur sombre ou vive, nouée à la main ; parfois montée sur une bande de col avec attache.',
    materials: ['Soie (foulard, faille, crêpe)', 'Velours', 'Satin'],
    socialContext: 'À Montmartre et au Quartier latin, la lavallière, avec le chapeau à larges bords et les cheveux longs, signale l’artiste, le bohème ou l’anarchiste, en marge de la respectabilité bourgeoise. Les femmes l’adoptent avec le chemisier et le tailleur à la fin du siècle.',
    evolution: 'Elle décline après la Première Guerre mondiale devant la cravate étroite, mais reste un emblème de la bohème artistique et revient régulièrement dans la mode féminine (blouses à lavallière).',
    silhouetteEffect: 'Tache de couleur souple au cou, qui adoucit le costume sombre et le signe comme « artiste ».',
    images: [
      {
        id: 'IMG_GAR_LAVALLIERE',
        title: 'Portrait d’Eduard Agricola (Rome, 1835)',
        author: 'Leopold Pollak',
        year: '1835',
        institution: 'Bildindex der Kunst und Architektur / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Portr%C3%A4t_Eduard_Agricola,_gezeichnet_von_Leopold_Pollak,_Rom_1835.jpg',
        imageUrl: '/images/historical/lavalliere_agricola_pollak_1835.jpg',
        caption: 'Portrait dessiné d’un peintre au col ouvert et à la cravate souple nouée en grosse boucle : l’ancêtre romantique de la lavallière des artistes. (Image non française.)',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_LELOIR', 'SRC_BNF_GALLICA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_MACFARLANE',
    name: 'Macfarlane',
    category: 'manteaux',
    periodIds: ['PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['homme'],
    eraDates: 'vers 1860 – 1920',
    definition: 'Manteau masculin sans manches, muni d’une pèlerine qui couvre les épaules et les bras, avec de larges emmanchures fendues ; venu d’Écosse, où on l’appelle « Inverness », il se porte en voyage et le soir, sur l’habit.',
    anatomicalRole: 'Enveloppe le corps jusqu’aux genoux ; la pèlerine protège les épaules de la pluie tout en laissant les bras libres par les fentes.',
    constructionDetails: 'Corps de manteau sans manches, à emmanchures larges ; pèlerine cousue au col, de la longueur des bras ; col rabattu, fermeture par boutons ; tissu épais de laine, souvent à carreaux pour le voyage, noir pour le soir.',
    materials: ['Tweed et drap de laine', 'Loden', 'Doublure de soie ou de laine', 'Boutons de corne'],
    socialContext: 'Le nom français vient d’un nom écossais (il serait celui d’un tailleur ou d’un clan, l’étymologie exacte est discutée) et témoigne de l’anglomanie de la mode masculine. Le macfarlane accompagne le voyage en train et en voiture découverte ; la fiction populaire en habille les détectives.',
    evolution: 'Elle disparaît de la ville après la Première Guerre mondiale, mais reste un manteau de chasse et de campagne et un costume de théâtre.',
    silhouetteEffect: 'Silhouette en cloche aux épaules, sans ligne de bras, ample et enveloppante.',
    images: [
      {
        id: 'IMG_GAR_MACFARLANE',
        title: 'Manteau macfarlane (Inverness) en laine noire',
        author: 'Anonyme',
        year: 'fin du XIXe siècle',
        institution: 'Missouri History Museum, Saint-Louis (via DPLA) / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Man%27s_Black_Inverness_Cape_-_DPLA_-_74e87d0f292ab02f1e53aa44cc0cf7df_(page_1).jpg',
        imageUrl: '/images/historical/macfarlane_inverness_missouri.jpg',
        caption: 'Manteau droit sans manches apparentes, couvert d’une pèlerine courte qui protège les épaules et laisse passer les bras : la forme du macfarlane. (Pièce conservée aux États-Unis.)',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_LELOIR', 'SRC_MET_COSTUME', 'SRC_RACINET']
  },
  {
    id: 'GAR_CHAPEAU_CLAQUE',
    name: 'Chapeau claque (gibus)',
    category: 'coiffures',
    periodIds: ['PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE'],
    century: 19,
    audience: ['homme'],
    eraDates: 'vers 1835 – 1930',
    definition: 'Haut-de-forme de soirée dont la calotte se replie à plat grâce à un ressort intérieur, pour être glissé sous le bras ou sous le fauteuil au théâtre et à l’opéra ; on l’appelle aussi gibus, du nom du chapelier parisien Antoine Gibus, qui en fait breveter un modèle dans les années 1830.',
    anatomicalRole: 'Couvre la tête comme un haut-de-forme ; replié, il devient un disque plat qu’on tient à la main.',
    constructionDetails: 'Calotte de soie mate (faille ou mérinos) montée sur une armature de ressorts d’acier articulés ; fond et bord rigides ; on l’ouvre d’un coup sec, d’où le nom de « claque ».',
    materials: ['Faille de soie ou mérinos noir', 'Ressorts d’acier', 'Carton et bougran', 'Doublure de satin'],
    socialContext: 'Le haut-de-forme rigide (voir cette fiche) est encombrant dans les salles de spectacle ; le gibus répond à la vie mondaine du théâtre, de l’opéra et des bals. Il fait partie de la tenue de soirée avec l’habit noir, la cravate blanche et la cape.',
    evolution: 'Il disparaît avec l’habit de soirée dans l’entre-deux-guerres ; il est aujourd’hui un accessoire de spectacle et de magie.',
    silhouetteEffect: 'Même silhouette verticale que le haut-de-forme, mais mate et sombre.',
    images: [
      {
        id: 'IMG_GAR_CHAPEAU_CLAQUE',
        title: 'Chapeau claque parisien (vers 1870)',
        author: 'Anonyme (France)',
        year: 'vers 1870',
        institution: 'The Metropolitan Museum of Art, New York (C.I.50.5.2) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Opera_hat_MET_CI50.5.2.jpg',
        imageUrl: '/images/historical/chapeau_claque_met_1870.jpg',
        caption: 'Chapeau haut de forme en soie noire monté sur ressorts, vendu rue de Richelieu à Paris : d’un coup sec, il s’aplatit pour se glisser sous le bras ou sous le fauteuil.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_LELOIR', 'SRC_GALLIERA']
  },
  {
    id: 'GAR_CANNE',
    name: 'Canne de ville',
    category: 'accessoires',
    periodIds: ['PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['homme'],
    eraDates: 'XVIIe siècle – années 1920 (apogée au XIXe siècle)',
    definition: 'Bâton léger à pommeau, tenu à la main en promenade, accessoire d’élégance plus que soutien de la marche ; au XIXe siècle, aucun homme élégant ne sort sans canne, dont le pommeau d’or, d’argent, d’ivoire ou de porcelaine dit le goût et la fortune.',
    anatomicalRole: 'Prolonge le bras et rythme la marche ; elle occupe la main, que les gants laissent sinon inactive.',
    constructionDetails: 'Fût de jonc (rotin), d’ébène, de bois précieux ou de bambou, terminé par un embout de métal ; pommeau rapporté, ciselé ou sculpté ; certaines cannes « à système » cachent une épée, une montre, un flacon ou un siège.',
    materials: [
      'Jonc de Malacca et rotin',
      'Ébène et bois exotiques',
      'Pommeau d’or, d’argent, d’ivoire ou de porcelaine',
      'Embout de laiton ou de fer'
    ],
    socialContext: 'La canne prend la place de l’épée, que les civils cessent de porter après la Révolution : elle reste l’attribut de l’homme du monde. Le boulevard parisien, le « flâneur » de Baudelaire et le dandy l’exhibent ; les cannes à système traduisent le goût du XIXe siècle pour les inventions.',
    evolution: 'Elle disparaît de la tenue de ville après la Première Guerre mondiale, avec l’automobile et la marche pressée ; elle redevient un objet médical ou de collection.',
    silhouetteEffect: 'Ligne verticale supplémentaire qui accompagne le haut-de-forme et la redingote, et donne de l’assurance à la pose.',
    images: [
      {
        id: 'IMG_GAR_CANNE',
        title: 'Homme âgé tenant une canne à pommeau d’ivoire (années 1840)',
        author: 'Studio Plumbe (daguerréotype)',
        year: 'années 1840',
        institution: 'The Metropolitan Museum of Art, New York (DP700026) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:-Elderly_Man_Holding_Ivory-topped_Walking_Stick-_MET_DP700026.jpg',
        imageUrl: '/images/historical/canne_daguerreotype_met_1840.jpg',
        caption: 'Daguerréotype d’un homme en redingote et cravate blanche, la main posée sur le pommeau d’ivoire de sa canne, accessoire obligé du bourgeois du XIXe siècle. (Image américaine, recadrée sur la plaque.)',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_MAD_PARIS', 'SRC_LELOIR']
  },
  {
    id: 'GAR_BLAZER',
    name: 'Blazer',
    category: 'vestes',
    periodIds: ['PER_XX_1920_1930', 'PER_XX_1950_1960', 'PER_XX_1980_1990'],
    century: 20,
    audience: ['homme', 'femme'],
    eraDates: 'fin du XIXe siècle – aujourd’hui',
    definition: 'Veste droite ou croisée, le plus souvent bleu marine, à boutons de métal doré, portée avec un pantalon dépareillé ; issue des vestes de clubs d’aviron et de la marine britanniques, elle est la veste « habillée mais pas trop » du XXe siècle.',
    anatomicalRole: 'Couvre le buste et les hanches avec une carrure légèrement structurée, sans l’obligation du pantalon assorti.',
    constructionDetails: 'Coupe de veste de costume, mais en flanelle ou en serge de laine unie ; boutons de métal parfois gravés d’un écusson ; poches plaquées ou à rabats ; écusson de club ou d’école brodé sur la poche de poitrine.',
    materials: [
      'Serge ou flanelle de laine',
      'Boutons de laiton doré',
      'Doublure de soie ou de viscose',
      'Écusson brodé'
    ],
    socialContext: 'Son nom est souvent rattaché aux vestes rouges « flamboyantes » d’un club d’aviron de Cambridge ou à l’équipage du navire britannique HMS Blazer : les deux récits circulent, aucun n’est certain. En France, il devient l’uniforme du week-end et des écoles privées, puis un signe du style « BCBG » des années 1980.',
    evolution: 'Adopté par les femmes dès l’entre-deux-guerres, il est décliné par Chanel, puis par toutes les marques ; il reste une pièce de base du vestiaire mixte.',
    silhouetteEffect: 'Silhouette nette et décontractée, entre la veste de costume et la veste de sport.',
    images: [
      {
        id: 'IMG_GAR_BLAZER',
        title: 'Blazer bleu marine à boutons dorés (2004)',
        author: 'Dr. Meierhofer (autoportrait au retardateur)',
        year: '2004',
        institution: 'Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Blazer.JPG',
        imageUrl: '/images/historical/blazer_boutons_dores_2004.jpg',
        caption: 'Blazer droit bleu marine à boutons de métal doré, porté sur une chemise à carreaux et une cravate : la veste « habillée mais pas trop » du XXe siècle.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_LELOIR', 'SRC_BRUNA_DEMEY', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_DUFFLE_COAT',
    name: 'Duffle-coat',
    category: 'manteaux',
    periodIds: ['PER_XX_1940_1950', 'PER_XX_1950_1960', 'PER_XX_1960_1970'],
    century: 20,
    audience: ['homme', 'femme'],
    eraDates: 'années 1890 (usage militaire) – aujourd’hui',
    definition: 'Manteau court à capuche, en drap de laine épais, fermé par des bûchettes de bois ou de corne passées dans des brides de cordelette ; son nom vient de Duffel, ville des Flandres où l’on tissait ce drap, et il habille les marins de la Royal Navy pendant la Seconde Guerre mondiale.',
    anatomicalRole: 'Couvre le corps jusqu’à mi-cuisse, avec une capuche assez large pour passer sur une casquette.',
    constructionDetails: 'Drap de laine foulé, épais et doublé de carreaux ; empiècement d’épaules ; fermeture à quatre bûchettes et brides de corde ou de cuir, manipulables avec des gants ; grandes poches plaquées.',
    materials: [
      'Drap de laine foulé (duffel)',
      'Bûchettes de bois ou de corne',
      'Cordelette de chanvre ou cuir',
      'Doublure écossaise'
    ],
    socialContext: 'Après 1945, les surplus militaires britanniques sont vendus en masse : le duffle-coat devient le manteau des étudiants, des intellectuels et des jeunes de Saint-Germain-des-Prés dans les années 1950–1960, puis celui des écoliers.',
    evolution: 'Il reste un classique du vestiaire d’hiver pour tous les âges, régulièrement réinterprété par les créateurs.',
    silhouetteEffect: 'Silhouette droite et carrée, décontractée, qui évoque la mer et l’étudiant.',
    images: [
      {
        id: 'IMG_GAR_DUFFLE_COAT',
        title: 'Officier de la Royal Navy en duffle-coat (1942)',
        author: 'Photographe officiel de la Royal Navy',
        year: '1942',
        institution: 'Imperial War Museums, Londres / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:A_Royal_Navy_officer_using_a_sextant_aboard_a_destroyer_on_convoy_protection_duties,_1942._TR92.jpg',
        imageUrl: '/images/historical/duffle_coat_royal_navy_1942.jpg',
        caption: 'À bord d’un destroyer d’escorte, un officier en duffle-coat à capuche et fermeture à bûchettes : le manteau des marins avant de devenir celui des étudiants. (Image britannique.)',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DEMEY', 'SRC_LELOIR', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_BLOUSON_MOTARD',
    name: 'Blouson de motard (perfecto)',
    category: 'vestes',
    periodIds: ['PER_XX_1950_1960', 'PER_XX_1970_1980', 'PER_XX_1980_1990'],
    century: 20,
    audience: ['homme', 'femme'],
    eraDates: '1928 – aujourd’hui',
    definition: 'Blouson court en cuir noir, croisé, fermé par une fermeture éclair oblique, à col à revers boutonnés, ceinture à boucle et poches zippées ; le modèle créé par la marque américaine Schott en 1928 sous le nom de Perfecto a donné son nom à toute la famille.',
    anatomicalRole: 'S’arrête à la taille et épouse le buste ; la fermeture oblique superpose deux épaisseurs de cuir sur la poitrine contre le vent.',
    constructionDetails: 'Cuir de vachette ou de cheval épais ; fermeture éclair asymétrique ; épaulettes boutonnées ; poches à glissière, ceinture à boucle, manches zippées aux poignets.',
    materials: [
      'Cuir de vachette ou de cheval',
      'Fermetures éclair de métal',
      'Pressions et boucles de métal',
      'Doublure de coton matelassé'
    ],
    socialContext: 'Vêtement de motocycliste, il devient un symbole de révolte quand Marlon Brando le porte dans « L’Équipée sauvage » (1953). En France, il habille les « blousons noirs » de la fin des années 1950, les rockers, puis les punks des années 1970–1980.',
    evolution: 'Repris par les créateurs (Saint Laurent, Gaultier) et adopté par les femmes, il devient un basique de la mode, porté aussi bien sur une robe que sur un jean.',
    silhouetteEffect: 'Buste carré et court, allure rebelle, qui contraste avec un bas étroit.',
    images: [
      {
        id: 'IMG_GAR_BLOUSON_MOTARD',
        title: 'Blouson de motard en cuir noir, type Perfecto',
        author: 'Sand',
        year: '2006 (photographie)',
        institution: 'Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Perfecto01.jpg',
        imageUrl: '/images/historical/perfecto_blouson_cuir.jpg',
        caption: 'Blouson court en cuir noir à fermeture éclair oblique, col à revers pressionnés, poches zippées et ceinture à boucle.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DEMEY', 'SRC_LELOIR', 'SRC_STEELE']
  },
  {
    id: 'GAR_TEE_SHIRT',
    name: 'Tee-shirt',
    category: 'corsages',
    periodIds: ['PER_XX_1950_1960', 'PER_XX_1960_1970', 'PER_XX_1970_1980', 'PER_XXI_2000_2010'],
    century: 20,
    audience: ['homme', 'femme'],
    eraDates: 'début du XXe siècle (sous-vêtement) – aujourd’hui',
    definition: 'Haut en jersey de coton à manches courtes et encolure ronde, sans col ni boutons, dont la forme rappelle la lettre T ; sous-vêtement des marins et des soldats américains au début du XXe siècle, il devient après 1945 un vêtement de dessus porté par tous.',
    anatomicalRole: 'Couvre le buste et le haut des bras près du corps, sans aucune structure.',
    constructionDetails: 'Corps en jersey tubulaire ou en deux panneaux ; manches montées courtes ; encolure bordée d’une bande côtelée ; aucune fermeture ; souvent imprimé depuis les années 1960.',
    materials: ['Jersey de coton', 'Côtes de coton (encolure)', 'Encres de sérigraphie'],
    socialContext: 'Longtemps jugé indécent en dehors du sport et du travail, il est rendu désirable par le cinéma américain des années 1950 (Marlon Brando, James Dean). En France, il devient dans les années 1960–1970 un support de messages, de logos et de slogans, et le vêtement le plus produit au monde.',
    evolution: 'Il passe de la confection de masse au luxe : les créateurs (Saint Laurent, Agnès b., puis les maisons de streetwear) en font un objet de mode à part entière.',
    silhouetteEffect: 'Silhouette simple et décontractée, qui montre les bras et la forme du buste.',
    images: [
      {
        id: 'IMG_GAR_TEE_SHIRT_SCHEMA',
        title: 'Schéma du tee-shirt',
        author: 'Modor (modèle pédagogique d\'après sources patrimoniales)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/schema_tee_shirt.svg',
        caption: 'Schéma pédagogique : la forme en T, les manches courtes montées et l’encolure ronde côtelée d’un haut de jersey sans aucune fermeture.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_BRUNA_DEMEY', 'SRC_LELOIR', 'SRC_STEELE']
  },
  {
    id: 'GAR_VESTE_COL_MAO',
    name: 'Veste à col Mao',
    category: 'vestes',
    periodIds: ['PER_XX_1960_1970'],
    century: 20,
    audience: ['homme'],
    eraDates: 'vers 1964 – 1970 (puis retours réguliers)',
    definition: 'Veste masculine ajustée, boutonnée jusqu’au cou et fermée par un col droit sans revers, appelé col Mao ou col Nehru ; popularisée en Occident au milieu des années 1960, elle remplace la cravate dans une tenue qui se veut moderne.',
    anatomicalRole: 'Couvre le buste en le serrant près du corps ; le col droit encadre le cou sans cravate.',
    constructionDetails: 'Coupe étroite, épaules naturelles, boutonnage simple jusqu’au col ; col montant de 3 à 4 cm ; souvent sans poches apparentes ; parfois en tissus colorés ou en velours.',
    materials: ['Drap de laine', 'Gabardine', 'Velours côtelé', 'Soie sauvage'],
    socialContext: 'Le col droit vient des vestes indiennes (achkan, portée par Jawaharlal Nehru) et de la tunique chinoise popularisée sous Sun Yat-sen puis Mao Zedong. Pierre Cardin, qui explore une mode masculine futuriste, contribue à la lancer à Paris ; les Beatles et les vedettes de la télévision la portent.',
    evolution: 'Très marquée par les années 1966–1968, elle disparaît rapidement puis revient périodiquement dans les costumes de créateurs et de cérémonie.',
    silhouetteEffect: 'Silhouette verticale, lisse et sans cravate, qui suggère la modernité et le voyage.',
    images: [
      {
        id: 'IMG_GAR_VESTE_COL_MAO_SCHEMA',
        title: 'Schéma de la veste à col Mao',
        author: 'Modor (modèle pédagogique d\'après sources patrimoniales)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/schema_veste_col_mao.svg',
        caption: 'Schéma pédagogique : veste étroite boutonnée jusqu’au cou, fermée par un col droit sans revers qui remplace la cravate.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_BRUNA_DEMEY', 'SRC_MAD_PARIS', 'SRC_LELOIR']
  },
  {
    id: 'GAR_BERET_BASQUE',
    name: 'Béret basque',
    category: 'coiffures',
    periodIds: ['PER_XIX_FIN_SIECLE', 'PER_XX_1930_1940', 'PER_XX_1940_1950'],
    century: 20,
    audience: ['homme', 'femme'],
    eraDates: 'XIXe siècle – aujourd’hui',
    definition: 'Coiffure ronde et plate en laine tricotée puis feutrée, sans bord ni visière, garnie d’une petite queue au sommet ; traditionnelle des bergers des Pyrénées occidentales, elle devient au XXe siècle un symbole, parfois caricatural, du Français.',
    anatomicalRole: 'Couvre le sommet de la tête et se porte incliné sur le côté ou enfoncé jusqu’aux oreilles.',
    constructionDetails: 'Tricot circulaire de laine feutré, teint (noir, bleu, rouge), bordé d’un cuir intérieur ; le « cabillou », petite queue au sommet, est la trace de la fin du tricot.',
    materials: ['Laine mérinos tricotée et feutrée', 'Bande de cuir', 'Doublure de satin'],
    socialContext: 'Bien qu’appelé « basque », il est fabriqué industriellement surtout en Béarn, autour d’Oloron-Sainte-Marie, dès le XIXe siècle. L’armée l’adopte (chasseurs alpins, troupes blindées), les ouvriers et les paysans en font leur coiffure de tous les jours, et les artistes et les résistants le popularisent.',
    evolution: 'Le béret décline comme coiffure quotidienne après les années 1960, mais reste une coiffure militaire et un accessoire de mode féminine régulièrement remis au goût du jour.',
    silhouetteEffect: 'Tête ronde et basse, silhouette familière et populaire.',
    images: [
      {
        id: 'IMG_GAR_BERET_BASQUE',
        title: 'Groupe d’ouvriers sandaliers à Mauléon (vers 1909)',
        author: 'Anonyme (carte postale)',
        year: 'vers 1909',
        institution: 'Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Maul%C3%A9on-Groupe_d%27Ouvriers_Sandaliers_(cropped).jpg',
        imageUrl: '/images/historical/beret_ouvriers_mauleon_1909.jpg',
        caption: 'Ouvriers des ateliers d’espadrilles de Mauléon, en Soule, presque tous coiffés du béret : la coiffure quotidienne des travailleurs du Sud-Ouest.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_RACINET', 'SRC_BRUNA_DEMEY', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_ESPADRILLES',
    name: 'Espadrilles',
    category: 'chaussures',
    periodIds: ['PER_XIX_FIN_SIECLE', 'PER_XX_1930_1940', 'PER_XX_1970_1980'],
    century: 20,
    audience: ['homme', 'femme'],
    eraDates: 'XIXe siècle (production industrielle) – aujourd’hui',
    definition: 'Chaussures de toile à semelle de corde de jute tressée et cousue, légères et bon marché, portées par les travailleurs du Sud-Ouest et de Catalogne, puis par les vacanciers ; Mauléon, en Soule, en devient la capitale française à la fin du XIXe siècle.',
    anatomicalRole: 'Protège la plante du pied par une semelle souple ; la toile couvre le dessus du pied, parfois maintenue par des rubans noués à la cheville.',
    constructionDetails: 'Tresse de jute enroulée en spirale puis cousue pour former la semelle, parfois doublée de caoutchouc ; empeigne de toile de coton cousue à la main sur la semelle ; lacets de coton croisés sur la cheville pour les modèles traditionnels.',
    materials: ['Jute tressé', 'Toile de coton', 'Caoutchouc vulcanisé', 'Fil de lin ou de coton'],
    socialContext: 'Les ateliers de Mauléon emploient des ouvrières venues d’Espagne, les « hirondelles », qui passent chaque saison les Pyrénées pour y coudre les espadrilles. La chaussure des mineurs, des paysans et des soldats devient celle des congés payés et des plages après 1936.',
    evolution: 'Dans les années 1970, Yves Saint Laurent commande une espadrille à talon compensé : elle entre dans la mode de luxe et revient chaque été.',
    silhouetteEffect: 'Pied léger et plat, allure de vacances et de simplicité.',
    images: [
      {
        id: 'IMG_GAR_ESPADRILLES',
        title: 'Espadrilles de lin rouge brodé (années 1950)',
        author: 'Museum Rotterdam',
        year: 'années 1950',
        institution: 'Museum Rotterdam / Wikimedia Commons',
        license: 'CC BY-SA 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Espadrilles_van_rood_linnen_geborduurd_met_geel,_wit_en_groen,_rijgveter_door_het_linnen,_touwzool_met_daaromheen_een_leren_rand,_objectnr_62631-1-2.JPG',
        imageUrl: '/images/historical/espadrilles_museum_rotterdam_1950.jpg',
        caption: 'Espadrilles à semelle de corde tressée et empeigne de lin rouge brodé, avec les longs lacets qui se croisent sur la cheville, selon le modèle traditionnel des Pyrénées.',
        credit: 'Photographie : Museum Rotterdam, CC BY-SA 3.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_RACINET', 'SRC_BRUNA_DEMEY', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_MOCASSINS',
    name: 'Mocassins',
    category: 'chaussures',
    periodIds: ['PER_XX_1950_1960', 'PER_XX_1960_1970', 'PER_XX_1980_1990'],
    century: 20,
    audience: ['homme', 'femme'],
    eraDates: 'années 1930 – aujourd’hui',
    definition: 'Chaussures basses sans lacets, à empeigne cousue en U sur le dessus du pied, qu’on enfile d’un geste ; leur nom vient des chaussures de peau des peuples autochtones d’Amérique du Nord, et le modèle moderne s’impose aux États-Unis puis en Europe à partir des années 1930.',
    anatomicalRole: 'Enveloppe le pied jusqu’au cou-de-pied, sans laçage ; le bord haut maintient le talon.',
    constructionDetails: 'Plateau de cuir remontant sur les côtés et cousu à la main à une pièce d’empeigne ; bride décorative (où l’on glissait une pièce dans le « penny loafer » américain) ou mors de métal ; semelle de cuir cousue Goodyear ou Blake.',
    materials: ['Cuir de veau', 'Cuir velours', 'Semelle de cuir', 'Mors de métal'],
    socialContext: 'En France, la maison limousine J.M. Weston crée, selon son histoire, un mocassin à bride en 1946, le « 180 », qui devient dans les années 1960–1980 la chaussure des jeunes gens de bonne famille et un signe de reconnaissance sociale.',
    evolution: 'Gucci lui ajoute dans les années 1950 un mors de cheval doré ; le mocassin, d’abord de loisir, se porte désormais avec le costume et se décline pour les femmes.',
    silhouetteEffect: 'Pied allongé et décontracté, sans lacets, entre chaussure de ville et chaussure de loisir.',
    images: [
      {
        id: 'IMG_GAR_MOCASSINS',
        title: 'Deux paires de mocassins de cuir',
        author: 'Toxophilus',
        year: '2019 (photographie)',
        institution: 'Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Florsheim_Shoes,_loafers.jpg',
        imageUrl: '/images/historical/mocassins_florsheim.jpg',
        caption: 'Mocassins de cuir à plateau cousu et bride à mors de métal, chaussures sans lacets qu’on enfile d’un geste. (Modèles américains.)',
        credit: 'Photographie : Toxophilus, CC BY-SA 4.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DEMEY', 'SRC_MAD_PARIS', 'SRC_LELOIR']
  },
  {
    id: 'GAR_NOEUD_PAPILLON',
    name: 'Nœud papillon',
    category: 'accessoires',
    periodIds: ['PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1920_1930', 'PER_XX_1950_1960'],
    century: 20,
    audience: ['homme'],
    eraDates: 'vers 1880 – aujourd’hui',
    definition: 'Petite cravate nouée en un nœud symétrique à deux ailes, comme un papillon, portée sous un col cassé ou rabattu ; blanc avec l’habit (« white tie »), noir avec le smoking (« black tie »), il est aussi porté de jour par les intellectuels, les médecins et les professeurs.',
    anatomicalRole: 'Se place à la base du cou, sous le menton, sans pan qui retombe sur la chemise.',
    constructionDetails: 'Bande de soie façonnée en deux ailes, nouée à la main ou montée sur un tour de cou à crochet (nœud tout fait) ; formes dites « papillon », « droite » ou « pointue ».',
    materials: ['Soie, faille ou satin', 'Piqué de coton blanc (soirée)', 'Velours', 'Laine'],
    socialContext: 'Dérivé de la cravate nouée du XIXe siècle, il devient le complément obligatoire de l’habit et du smoking (voir ces fiches). Porté de jour, il distingue l’homme qui ne veut pas d’une cravate qui tombe dans la soupe ou sur le patient.',
    evolution: 'Il reste indispensable aux tenues de soirée codifiées et revient comme accessoire de fantaisie, parfois en bois ou en tissu imprimé.',
    silhouetteEffect: 'Point horizontal au cou, qui élargit le visage et donne une touche d’élégance ou d’excentricité.',
    images: [
      {
        id: 'IMG_GAR_NOEUD_PAPILLON',
        title: 'Portrait gravé d’A. F. Pantekoek (seconde moitié du XIXe siècle)',
        author: 'Anonyme',
        year: 'seconde moitié du XIXe siècle',
        institution: 'Rijksmuseum, Amsterdam (RP-P-1911-221) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Portret_van_A.F._Pantekoek,_RP-P-1911-221.jpg',
        imageUrl: '/images/historical/noeud_papillon_pantekoek_rijksmuseum.jpg',
        caption: 'Portrait gravé d’un homme en redingote sombre, col cassé et petit nœud papillon noir noué sous le menton. (Image néerlandaise.)',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_LELOIR', 'SRC_MET_COSTUME', 'SRC_BRUNA_DEMEY']
  },
  {
    id: 'GAR_ROBE_ENFANT',
    name: 'Robe des petits garçons et des fillettes',
    category: 'robes',
    periodIds: ['PER_RENAISSANCE', 'PER_BAROQUE_LOUIS_XIV', 'PER_ROCOCO_XVIII'],
    century: 17,
    audience: ['enfant'],
    eraDates: 'XVIe siècle – vers 1900',
    definition: 'Longue robe que portent tous les jeunes enfants, garçons compris, jusqu’à quatre à sept ans environ ; le petit garçon ne reçoit ses premières culottes qu’à « l’âge de raison », lors d’un passage familial parfois appelé le culottage.',
    anatomicalRole: 'Couvre l’enfant des épaules aux pieds ; elle facilite les soins et la propreté, et ne distingue pas encore les sexes par la forme.',
    constructionDetails: 'Corsage ajusté, parfois baleiné comme celui des adultes, jupe longue froncée ; tablier, collerette ou col rabattu ; bourrelet sur la tête et lisières dans le dos pour les plus petits (voir la fiche « Bourrelet et lisières »).',
    materials: [
      'Soie, satin ou velours (familles aisées)',
      'Laine et toile (familles modestes)',
      'Dentelle et linon',
      'Tablier de toile'
    ],
    socialContext: 'Les portraits royaux montrent le futur Louis XIII ou le jeune Louis XIV en robe à côté de leurs sœurs : seuls les accessoires (épée, chapeau à plumes, couleurs) disent le sexe et le rang. Le passage à la culotte marque l’entrée dans le monde des hommes et l’éducation confiée à un gouverneur.',
    evolution: 'Au XIXe siècle, la robe des garçons raccourcit et l’âge du culottage baisse ; vers 1900, les petits garçons portent des culottes courtes dès deux ou trois ans.',
    silhouetteEffect: 'Silhouette d’adulte en miniature, avec corsage serré et jupe longue, jusqu’au XVIIIe siècle.',
    images: [
      {
        id: 'IMG_GAR_ROBE_ENFANT',
        title: 'Louis XIV enfant, d’après Philippe de Champaigne',
        author: 'Greff (éditeur), d’après Philippe de Champaigne',
        year: 'vers 1640 (modèle) ; carte postale du XXe siècle',
        institution: 'Paris Musées / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Reproduction_d%27un_portrait_de_Louis_XIV_enfant_par_P._de_Champaigne._CP1419.jpg',
        imageUrl: '/images/historical/robe_enfant_louis_xiv_champaigne.jpg',
        caption: 'Le futur Louis XIV, vers deux ou trois ans, en longue robe rouge à col de dentelle, comme tous les jeunes enfants avant le passage à la culotte.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_LELOIR', 'SRC_RACINET']
  },
  {
    id: 'GAR_BOURRELET_LISIERES',
    name: 'Bourrelet et lisières',
    category: 'coiffures',
    periodIds: ['PER_RENAISSANCE', 'PER_BAROQUE_LOUIS_XIV', 'PER_ROCOCO_XVIII'],
    century: 17,
    audience: ['enfant'],
    eraDates: 'XVIe – XVIIIe siècle',
    definition: 'Équipement de l’enfant qui apprend à marcher : le bourrelet est un bandeau ou une couronne rembourrée posée sur un béguin, qui protège la tête lors des chutes ; les lisières sont deux bandes d’étoffe cousues aux épaules de la robe, par lesquelles l’adulte retient l’enfant.',
    anatomicalRole: 'Le bourrelet entoure le crâne au-dessus du front ; les lisières partent des épaules et pendent dans le dos.',
    constructionDetails: 'Bourrelet en toile ou en velours rembourré de crin, de laine ou de son, parfois en forme de boudin tressé ; lisières en ruban ou en galon solide, de la longueur d’un bras.',
    materials: ['Toile et velours', 'Crin ou laine de rembourrage', 'Rubans et galons'],
    socialContext: 'Ces accessoires figurent dans de nombreux portraits d’enfants et scènes de genre, de Chardin notamment. L’expression « tenir en lisière », c’est-à-dire diriger quelqu’un comme un enfant, en garde le souvenir dans la langue.',
    evolution: 'Ils disparaissent au tournant du XIXe siècle, avec une nouvelle idée de l’enfance qui laisse plus de liberté au corps ; le bourrelet est aujourd’hui repris par certains casques de protection pour bébés.',
    silhouetteEffect: 'Tête couronnée d’un boudin, robe longue et bras libres.',
    images: [
      {
        id: 'IMG_GAR_BOURRELET_LISIERES',
        title: 'Le Chariot à roulettes, d’après François Boucher (XVIIIe siècle)',
        author: 'François Boucher',
        year: 'avant 1770',
        institution: 'Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Boucher_-_Le_Chariot_%C3%A0_roulettes.png',
        imageUrl: '/images/historical/bourrelet_chariot_boucher.jpg',
        caption: 'Une mère penchée sur un enfant qui apprend à marcher dans un chariot à roulettes, la tête protégée d’un bourrelet.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_LELOIR', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_MAILLOT_EMMAILLOTAGE',
    name: 'Maillot (emmaillotage)',
    category: 'sous-vetements',
    periodIds: ['PER_RENAISSANCE', 'PER_BAROQUE_LOUIS_XIV', 'PER_ROCOCO_XVIII'],
    century: 17,
    audience: ['enfant'],
    eraDates: 'Moyen Âge – XIXe siècle',
    definition: 'Ensemble de langes et de bandes dans lequel on enveloppe étroitement le nouveau-né, bras et jambes allongés, pendant ses premiers mois ; on pensait ainsi redresser ses membres et le protéger du froid.',
    anatomicalRole: 'Immobilise le corps entier du nourrisson, sauf la tête, en le maintenant droit comme un fuseau.',
    constructionDetails: 'Chemise et couche de toile, langes de laine ou de coton, puis longues bandes enroulées en spirale ou croisées autour du corps ; béguin et têtière sur la tête ; lange de dessus brodé pour le baptême ou les visites.',
    materials: ['Toile de lin ou de chanvre', 'Langes de laine', 'Bandes de toile', 'Béguin de toile ou de dentelle'],
    socialContext: 'Dans son traité « Émile ou De l’éducation » (1762), Jean-Jacques Rousseau condamne le maillot, qu’il juge contraire à la nature, et recommande l’allaitement par la mère plutôt que par une nourrice. Ses idées inspirent les élites de la fin du XVIIIe siècle, mais les campagnes conservent longtemps l’usage.',
    evolution: 'Le maillot serré recule au XIXe siècle au profit de langes plus lâches, puis de la brassière et de la couche ; il ne disparaît des campagnes qu’au début du XXe siècle.',
    silhouetteEffect: 'Corps de nourrisson réduit à un fuseau de tissu.',
    images: [
      {
        id: 'IMG_GAR_MAILLOT_EMMAILLOTAGE',
        title: 'Côme III de Médicis au maillot (vers 1642–1643)',
        author: 'Justus Sustermans ; photographie : Sailko',
        year: 'vers 1642–1643 (peinture) ; 2015 (photographie)',
        institution: 'Photographié à la Biennale dell’Antiquariato de Florence (2015) / Wikimedia Commons',
        license: 'CC BY 3.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Justus_sustermans,_ritratto_di_cosimo_III_in_fasce.JPG',
        imageUrl: '/images/historical/maillot_cosme_iii_sustermans.jpg',
        caption: 'Le nouveau-né princier emmailloté de bandes de dentelle, bras et jambes serrés comme un fuseau : l’usage était le même en France. (Tableau italien.)',
        credit: 'Photographie : Sailko, CC BY 3.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_QUICHERAT', 'SRC_BRUNA_DESSOUS', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_ROBE_BAPTEME',
    name: 'Robe de baptême',
    category: 'robes',
    periodIds: ['PER_XIX_CRINOLINE', 'PER_XIX_TOURNURE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['enfant'],
    eraDates: 'XVIIIe siècle – aujourd’hui (apogée au XIXe siècle)',
    definition: 'Longue robe blanche, beaucoup plus longue que l’enfant, portée par le nourrisson, fille ou garçon, le jour de son baptême, avec un bonnet assorti ; souvent transmise dans une même famille sur plusieurs générations.',
    anatomicalRole: 'Enveloppe le bébé et retombe bien au-delà de ses pieds, jusqu’à près d’un mètre, sur le bras de la marraine ou du parrain.',
    constructionDetails: 'Corsage court, plastron et manches brodés, jupe très longue ornée d’entre-deux de dentelle et de broderie blanche ; jupon assorti ; bonnet et cape ou pelisse de baptême.',
    materials: [
      'Batiste et linon de coton',
      'Broderie blanche',
      'Dentelle de Valenciennes ou mécanique',
      'Rubans de satin'
    ],
    socialContext: 'Le blanc est la couleur de la pureté du baptême. La broderie blanche, réalisée souvent à domicile ou en atelier par des brodeuses (Nancy, la Lorraine), montre le soin et l’aisance de la famille ; la robe se garde dans le trousseau et passe d’un enfant à l’autre.',
    evolution: 'La robe raccourcit au XXe siècle et le baptême se fait souvent plus tard ; mais la tradition de la robe de famille se maintient, et l’on confectionne encore des robes de baptême à l’ancienne.',
    silhouetteEffect: 'Cascade de blanc très longue qui fait du nourrisson le centre de la cérémonie.',
    images: [
      {
        id: 'IMG_GAR_ROBE_BAPTEME',
        title: 'Robe de baptême en coton blanc (milieu du XIXe siècle)',
        author: 'Anonyme (Europe ou États-Unis)',
        year: 'milieu du XIXe siècle',
        institution: 'The Metropolitan Museum of Art, New York (1974.259.12) / Wikimedia Commons',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Christening_dress_MET_1974.259.12_F.jpg',
        imageUrl: '/images/historical/robe_bapteme_met_xixe.jpg',
        caption: 'Robe de baptême à corsage court, manches brodées et très longue jupe ornée d’entre-deux de broderie blanche, bien plus longue que l’enfant.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_BRUNA_DESSOUS', 'SRC_GALLIERA']
  },
  {
    id: 'GAR_TENUE_COMMUNION',
    name: 'Tenue de première communion',
    category: 'robes',
    periodIds: ['PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910', 'PER_XX_1950_1960'],
    century: 19,
    audience: ['enfant'],
    eraDates: 'XIXe siècle – années 1960',
    definition: 'Tenue de cérémonie de la communion solennelle, vers onze ou douze ans : les filles portent une robe blanche et un voile, comme une petite mariée ; les garçons un costume sombre avec un brassard de soie blanche noué au bras.',
    anatomicalRole: 'Reprend les formes de la tenue adulte de cérémonie, à la taille de l’enfant.',
    constructionDetails: 'Robe blanche longue en mousseline ou en organdi, voile de tulle fixé par une couronne, aumônière et gants blancs ; pour les garçons, costume à culotte courte ou à pantalon long, brassard frangé ; missel et chapelet.',
    materials: ['Mousseline, organdi et tulle', 'Soie blanche (brassard)', 'Drap de laine (costume)', 'Dentelle'],
    socialContext: 'Dans la France catholique du XIXe et du XXe siècle, la communion solennelle est une fête familiale majeure, souvent la première occasion pour un enfant de porter une tenue neuve faite pour lui ; on pose chez le photographe, et la photographie se garde dans l’album de famille.',
    evolution: 'À partir des années 1960, l’aube blanche, identique pour filles et garçons, remplace dans la plupart des paroisses la robe et le costume, pour réduire les dépenses et les inégalités.',
    silhouetteEffect: 'Silhouette blanche et solennelle pour les filles, silhouette d’adulte miniature pour les garçons.',
    images: [
      {
        id: 'IMG_GAR_TENUE_COMMUNION',
        title: 'Première communion à Voisenon (1936)',
        author: 'Léon Girardot (autochrome)',
        year: '1936',
        institution: 'Bibliothèque nationale de France / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:1ere_communion._Mahel_(Marie-H%C3%A9l%C3%A8ne)_%C3%A0_Voisenon,_1936_-_btv1b6904531c.jpg',
        imageUrl: '/images/historical/communion_voisenon_1936_bnf.jpg',
        caption: 'Autochrome d’une fillette en robe blanche et voile, agenouillée à un prie-Dieu devant un autel fleuri, le jour de sa communion solennelle. (Recadré sur la plaque.)',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BNF_GALLICA', 'SRC_GALLIERA', 'SRC_BRUNA_DEMEY']
  },
  {
    id: 'GAR_CULOTTE_COURTE',
    name: 'Culotte courte de garçon',
    category: 'pantalons',
    periodIds: ['PER_XX_1900_1910', 'PER_XX_1920_1930', 'PER_XX_1930_1940', 'PER_XX_1950_1960'],
    century: 20,
    audience: ['enfant'],
    eraDates: 'fin du XIXe siècle – années 1960',
    definition: 'Pantalon court s’arrêtant au-dessus du genou, porté par les garçons avec des chaussettes montantes jusqu’à douze ou quatorze ans ; « passer au pantalon long » est pour eux un signe qu’ils ont grandi.',
    anatomicalRole: 'Couvre la taille et les cuisses ; les genoux restent nus, été comme hiver.',
    constructionDetails: 'Drap de laine, velours côtelé ou toile selon la saison ; ceinture boutonnée, bretelles ou ceinture élastique ; poches latérales ; portée avec chemise, pull et chaussettes de laine hautes.',
    materials: ['Drap de laine', 'Velours côtelé', 'Toile de coton', 'Boutons de corne ou de métal'],
    socialContext: 'Elle est, avec la blouse ou le tablier (voir « Tablier d’écolier »), l’uniforme des écoliers de la IIIe République et des mouvements de jeunesse. Les genoux écorchés et les chaussettes tombantes font partie de l’imagerie de l’enfance, du « Petit Nicolas » (1959) aux photographies de Doisneau.',
    evolution: 'Dans les années 1960–1970, le pantalon long et le jean se généralisent pour tous les âges ; le short devient un vêtement d’été et de sport.',
    silhouetteEffect: 'Silhouette d’enfant aux jambes nues et au buste de petit homme.',
    images: [
      {
        id: 'IMG_GAR_CULOTTE_COURTE_SCHEMA',
        title: 'Schéma de la culotte courte de garçon',
        author: 'Modor (modèle pédagogique d\'après sources patrimoniales)',
        year: '2027',
        institution: 'Modor — Mode & Mémoire',
        license: 'Schéma Pédagogique Original',
        sourceUrl: 'https://github.com/pnoualhier/Modor',
        imageUrl: '/images/historical/schema_culotte_courte.svg',
        caption: 'Schéma pédagogique : culotte arrêtée au-dessus du genou, genoux nus et chaussettes montantes, la silhouette des écoliers jusqu’aux années 1960.',
        type: 'schema'
      }
    ],
    sourceIds: ['SRC_BRUNA_DEMEY', 'SRC_BNF_GALLICA', 'SRC_LELOIR']
  },
  {
    id: 'GAR_BARBOTEUSE',
    name: 'Barboteuse',
    category: 'pantalons',
    periodIds: ['PER_XX_1920_1930', 'PER_XX_1930_1940', 'PER_XX_1950_1960'],
    century: 20,
    audience: ['enfant'],
    eraDates: 'années 1910 – aujourd’hui',
    definition: 'Vêtement d’une seule pièce pour les petits enfants, qui réunit un haut et une culotte bouffante resserrée aux cuisses, boutonné à l’entrejambe ou dans le dos ; son nom vient de « barboter », jouer dans l’eau et la boue.',
    anatomicalRole: 'Couvre le buste et le bassin en laissant les jambes et souvent les bras libres pour ramper et jouer.',
    constructionDetails: 'Coupe en une pièce, parfois à bretelles ; culotte ample serrée aux cuisses par un élastique ou un biais ; boutonnage à l’entrejambe pour changer la couche ; smocks ou broderies sur le plastron.',
    materials: ['Coton (vichy, piqué, percale)', 'Lin', 'Jersey de coton', 'Boutons de nacre ou de plastique'],
    socialContext: 'Elle correspond aux idées hygiénistes de l’entre-deux-guerres, qui veulent des vêtements lavables, aérés et commodes pour que l’enfant bouge au grand air. Elle habille aussi bien les garçons que les filles.',
    evolution: 'Elle se décline en version chaude, la grenouillère, à jambes longues et pieds fermés, et reste un classique du vestiaire des tout-petits.',
    silhouetteEffect: 'Petite silhouette ronde et libre, aux jambes nues.',
    images: [
      {
        id: 'IMG_GAR_BARBOTEUSE',
        title: 'Barboteuse de bébé en coton rayé (années 1950)',
        author: 'Mabalu',
        year: 'années 1950',
        institution: 'Collection particulière / Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Baby%27s_romper_suit,_c.1950s.jpg',
        imageUrl: '/images/historical/barboteuse_annees_1950.jpg',
        caption: 'Barboteuse d’une seule pièce en coton rayé, à culotte bouffante resserrée aux cuisses, qui laisse les jambes libres pour ramper et jouer. (Pièce britannique.)',
        credit: 'Photographie : Mabalu, CC BY-SA 4.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BRUNA_DEMEY', 'SRC_MAD_PARIS', 'SRC_BNF_GALLICA']
  },
  {
    id: 'GAR_UNIFORME_SCOUT',
    name: 'Uniforme scout',
    category: 'vestes',
    periodIds: ['PER_XX_1910_1920', 'PER_XX_1920_1930', 'PER_XX_1930_1940', 'PER_XX_1950_1960'],
    century: 20,
    audience: ['enfant'],
    eraDates: 'années 1910 – aujourd’hui',
    definition: 'Tenue des mouvements scouts inspirée de l’uniforme militaire colonial britannique : chemise à poches et pattes d’épaule, foulard noué d’une bague, culotte courte, chaussettes hautes et chapeau à larges bords ou béret ; le scoutisme est fondé en Angleterre par Robert Baden-Powell en 1907–1908.',
    anatomicalRole: 'Tenue de plein air qui laisse libres bras et genoux, pensée pour la marche, le camp et les jeux.',
    constructionDetails: 'Chemise de toile kaki, bleue ou beige avec insignes cousus (badges, brevets, écusson de troupe) ; foulard triangulaire aux couleurs du groupe ; culotte courte ; ceinture de cuir, sifflet, couteau.',
    materials: ['Toile de coton', 'Drap de laine (culotte, pull)', 'Feutre (chapeau)', 'Insignes brodés'],
    socialContext: 'En France, les Éclaireurs de France (laïques) sont fondés en 1911 et les Scouts de France (catholiques) en 1920 ; les Éclaireuses et les Guides de France organisent les filles. L’uniforme efface les différences sociales, comme le tablier à l’école, et donne aux enfants une première tenue de groupe.',
    evolution: 'L’uniforme se simplifie à partir des années 1960–1970 (pantalon long, chemise de couleur, foulard conservé), et le foulard reste le signe commun de tous les mouvements.',
    silhouetteEffect: 'Silhouette d’explorateur en miniature, genoux nus et foulard au cou.',
    images: [
      {
        id: 'IMG_GAR_UNIFORME_SCOUT',
        title: 'Scouts de Villeneuve-sur-Yonne (années 1930)',
        author: 'Anonyme ; reproduction : Thomon',
        year: 'années 1930',
        institution: 'Fonds photographique villeneuvien / Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Scouts_de_VSY.jpg',
        imageUrl: '/images/historical/scouts_villeneuve_sur_yonne_1930.jpg',
        caption: 'Une troupe scoute pose sur les marches de l’église : chemises à poches, foulards noués, culottes courtes et chaussettes hautes.',
        credit: 'Photographie : Thomon, CC BY-SA 4.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BNF_GALLICA', 'SRC_BRUNA_DEMEY', 'SRC_LELOIR']
  },
  {
    id: 'GAR_ROBE_SMOCKS',
    name: 'Robe à smocks',
    category: 'robes',
    periodIds: ['PER_XX_1920_1930', 'PER_XX_1950_1960', 'PER_XX_1970_1980'],
    century: 20,
    audience: ['enfant'],
    eraDates: 'fin du XIXe siècle – aujourd’hui',
    definition: 'Robe de petite fille dont le plastron est froncé par des smocks, broderie qui resserre le tissu en petits plis élastiques en formant des motifs ; le mot vient de la blouse des paysans anglais (« smock ») qui portait ce travail à l’aiguille.',
    anatomicalRole: 'Les smocks ajustent la robe sur la poitrine sans boutons ni pinces ; la jupe s’évase librement et laisse les genoux libres.',
    constructionDetails: 'Tissu fin froncé en plis réguliers, brodés au point de nid d’abeille ou au point de cordonnet ; col Claudine, manches ballon, jupe aux genoux ; souvent en imprimés fleuris ou en vichy.',
    materials: ['Liberty et cotons imprimés', 'Vichy', 'Batiste', 'Fils de coton à broder'],
    socialContext: 'Associée à la mode enfantine anglaise de l’époque victorienne, elle devient en France un classique de l’enfance bourgeoise et des photographies de famille ; la maison parisienne Bonpoint, fondée en 1975, en fait un de ses modèles emblématiques.',
    evolution: 'Toujours portée pour les cérémonies, elle reste un symbole de l’élégance enfantine « à la française » et inspire régulièrement la mode adulte.',
    silhouetteEffect: 'Buste rond et froncé, jupe en trapèze, silhouette d’enfance sage.',
    images: [
      {
        id: 'IMG_GAR_ROBE_SMOCKS',
        title: 'Robe d’enfant à smocks (vers 1941)',
        author: 'Duschan 1944',
        year: 'vers 1941',
        institution: 'Collection particulière / Wikimedia Commons',
        license: 'CC BY-SA 4.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:GesmoktesKinderkleid.jpg',
        imageUrl: '/images/historical/robe_smocks_1941.jpg',
        caption: 'Petite robe dont le plastron est froncé par des smocks brodés au point de nid d’abeille. (Pièce allemande.)',
        credit: 'Photographie : Duschan 1944, CC BY-SA 4.0, via Wikimedia Commons',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_BRUNA_DEMEY', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_ROBE_VOLANTE',
    name: 'Robe volante',
    category: 'robes',
    periodIds: ['PER_ROCOCO_XVIII'],
    century: 18,
    audience: ['femme'],
    eraDates: 'vers 1720 – 1745',
    definition: 'Robe ample et flottante issue de la robe battante de la Régence, coupée d\'une seule venue des épaules à l\'ourlet sans taille marquée ni pièce d\'estomac rigide.',
    anatomicalRole: 'Enveloppe le corps sans le comprimer, dissimulant l\'anatomie sous de généreux drapés tout en reposant sur un corps à baleines et de petits paniers ronds.',
    constructionDetails: 'Construite à partir de grands lés de tissu non découpés à la taille : de profonds plis plats ou tuyautés partent de l\'encolure au dos et sur le devant pour s\'épanouir en pyramide jusqu\'au sol. Manches en pagode terminées par des manchettes de linon ou de dentelle. Se distingue de la robe à la française par l\'absence de corsage ajusté devant et de pièce d\'estomac fermée.',
    materials: ['Taffetas de soie unie de Tours ou Lyon', 'Damas léger', 'Moire de soie', 'Indiennes de coton imprimées pour l\'intérieur'],
    socialContext: 'Symbole de l\'élégance décontractée et de la sociabilité intime des salons de la Régence sous le duc d\'Orléans. Portée en demi-parure et déshabillé élégant du matin, elle scandalisa d\'abord les moralistes qui l\'accusaient de dissimuler les grossesses clandestines.',
    evolution: 'Évolution directe de la robe de chambre informelle et de la manteau de la fin du règne de Louis XIV, elle sert de transition morphologique majeure menant à la robe à la française vers 1730-1740 qui viendra cintrer le devant tout en conservant les plis au dos.',
    silhouetteEffect: 'Silhouette conique fluide et pyramidale, libérant la démarche avec une grande ampleur ondulante sans rupture de taille.',
    images: [
      {
        id: 'IMG_GAR_ROBE_VOLANTE',
        title: 'Robe volante en damas de soie jaune broché (vers 1730)',
        author: 'Atelier européen (cliché The MET)',
        year: 'vers 1730',
        institution: 'The Metropolitan Museum of Art (Costume Institute)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Robe_Volante_MET_DP230975.jpg',
        imageUrl: '/images/historical/robe_volante_met.jpg',
        caption: 'Robe volante du début du règne de Louis XV présentant les plis d\'aisance flottant depuis l\'encolure jusqu\'au sol.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_LELOIR', 'SRC_QUICHERAT']
  },
  {
    id: 'GAR_CASAQUIN',
    name: 'Casaquin',
    category: 'corsages',
    periodIds: ['PER_ROCOCO_XVIII'],
    century: 18,
    audience: ['femme'],
    eraDates: 'vers 1730 – 1780',
    definition: 'Veste féminine ajustée d\'extérieur et de demi-parure couvrant le buste jusqu\'à mi-cuisse, pourvue de basques évasées et souvent ornée au dos de plis Watteau en réduction.',
    anatomicalRole: 'Épouse fermement la courbure du corps à baleines au niveau du tronc tout en s\'évasant souplement au-dessus des paniers pour laisser le bassin libre.',
    constructionDetails: 'Corsage baleiné ou doublé d\'un coutil solide, fermé sur le devant bord à bord par des agrafes ou par des compères (fausses boutonnières). Ses basques fendues sur les hanches permettent de recouvrir l\'arrondi des paniers ou bourrelets. Diffère du caraco (plus court, apparu vers 1765 avec un dos sans plis flottants) et du simple corsage intérieur.',
    materials: ['Soie brochée à bouquets de fleurs', 'Pékin de soie', 'Indienne de coton d\'Oberkampf ou de Marseille', 'Taffetas changeant', 'Basin piqué'],
    socialContext: 'Vêtement de confort pour la vie quotidienne, la promenade ou le séjour à la campagne, très prisé par la petite noblesse et la bourgeoisie marchande avant d\'être adopté à la cour comme tenue décontractée.',
    evolution: 'Issu de la casaque masculine du XVIIe siècle, il s\'allège au cours du XVIIIe siècle avant d\'être concurrencé par le caraco et la veste d\'amazone dans les années 1780.',
    silhouetteEffect: 'Taille fine et haute mise en valeur par la projection des basques sur les hanches garnies de petits paniers.',
    images: [
      {
        id: 'IMG_GAR_CASAQUIN',
        title: 'Casaquin français en soie brochée à ramages et basques évasées (vers 1765)',
        author: 'RISD Museum',
        year: 'vers 1765 (photo 2017)',
        institution: 'Rhode Island School of Design (RISD) Museum',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:French_Casaquin_-_RISD_Museum.jpg',
        imageUrl: '/images/historical/casaquin_xviii_risd.jpg',
        caption: 'Casaquin du XVIIIe siècle à basques ouvertes sur les hanches et corsage ajusté sur corps à baleines.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_MAD_PARIS', 'SRC_LELOIR']
  },
  {
    id: 'GAR_ROBE_CHEMISE',
    name: 'Robe-chemise / Chemise à la reine',
    category: 'robes',
    periodIds: ['PER_ROCOCO_XVIII', 'PER_REVOLUTION_DIRECTOIRE'],
    century: 18,
    audience: ['femme'],
    eraDates: 'vers 1780 – 1795',
    definition: 'Robe vaporeuse en mousseline blanche de coton ou linon, coupée droite sans armature rigide et froncée à l\'encolure ainsi qu\'à la taille naturelle par des rubans coulissés.',
    anatomicalRole: 'Révèle la silhouette corporelle naturelle en abandonnant le carcan baleiné triangulaire au profit d\'une souplesse respiratoire inédite.',
    constructionDetails: 'Composée de grandes laizes rectangulaires de mousseline fine réunies par des coulisses à cordonnets au cou et à la ceinture. Les manches sont longues ou trois-quarts, rythmées par des bouillonnés horizontaux retenus par des rubans. Ne pas confondre avec la robe Empire (1795-1820) dont la taille est coupée artificiellement très haut sous les seins et la jupe tubulaire droite sans fronces amples.',
    materials: ['Mousseline de coton blanc importée des Indes', 'Linon de Cambrai', 'Gaze de soie', 'Rubans de satin de soie'],
    socialContext: 'Rendue célèbre par Marie-Antoinette peinte par Élisabeth Vigée Le Brun en 1783 au Salon de l\'Académie. Le tableau fit scandale car la reine y apparaissait en « simple chemise de dessous », accusée de ruiner la soierie lyonnaise au profit des cotonnades des colonies.',
    evolution: 'Inspirée des toilettes créoles des îles caraïbes et du retour rousseauiste à la nature, elle déclenche la révolution du blanc et prépare directement l\'avènement de la robe néoclassique de l\'Empire.',
    silhouetteEffect: 'Ligne fluide, vaporeuse et lumineuse, accentuant la jeunesse et le naturel des mouvements sans projection latérale artificielle.',
    images: [
      {
        id: 'IMG_GAR_ROBE_CHEMISE',
        title: 'Marie-Antoinette en gaulle ou robe-chemise par Élisabeth Vigée Le Brun (1783)',
        author: 'Élisabeth Louise Vigée Le Brun',
        year: '1783',
        institution: 'Hessisches Landesmuseum Darmstadt / Wikimedia Commons',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MA-Lebrun.jpg',
        imageUrl: '/images/historical/chemise_a_la_reine_vigee.jpg',
        caption: 'Portrait iconique de Marie-Antoinette vêtue de la chemise à la reine en mousseline blanche de coton ceinturée d\'un ruban.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_MET_COSTUME', 'SRC_BNF_GALLICA', 'SRC_BRUNA_DEMEY']
  },
  {
    id: 'GAR_REDINGOTE_FEMININE',
    name: 'Redingote féminine',
    category: 'manteaux',
    periodIds: ['PER_ROCOCO_XVIII', 'PER_REVOLUTION_DIRECTOIRE', 'PER_XIX_EMPIRE', 'PER_XIX_ROMANTISME'],
    century: 18,
    audience: ['femme'],
    eraDates: 'vers 1780 – 1840 (puis réinterprétations XIXe)',
    definition: 'Manteau long d\'extérieur dérivé du riding coat anglais, croisé sur le devant par une ou deux rangées de boutons, cintré au buste et doté de revers et collets superposés.',
    anatomicalRole: 'Structure la stature féminine lors de la marche ou de l\'équitation en protégeant les vêtements de dessous des intempéries et poussières du voyage.',
    constructionDetails: 'Coupe inspirée de la confection tailleur pour hommes : dos taillé en plusieurs panneaux fuselés à coutures cintrées, fermeture croisée à double boutonnage de nacre ou laiton, col à revers crantés parfois enrichi de deux ou trois pèlerines étagées (collets d\'équipage). Se distingue de la robe-redingote (qui se porte seule sans robe dessous) et du simple manteau informe.',
    materials: ['Drap de laine fine de Louviers ou Sedan', 'Serge de laine', 'Velours côtelé de coton', 'Popeline de laine', 'Taffetas de soie épais'],
    socialContext: 'Adoptée lors de la vague d\'anglomanie pré-révolutionnaire pour les loisirs en plein air, les voyages en diligence et les promenades citadines. Elle symbolise l\'autonomie croissante des femmes dans l\'espace public.',
    evolution: 'D\'abord manteau ample de voyage vers 1780, elle s\'affine sous le Directoire, adopte une taille haute sous l\'Empire puis s\'adapte aux manches gigot romantiques des années 1830 avant de devenir un pardessus de ville élégant tout au long du XIXe siècle.',
    silhouetteEffect: 'Ligne élancée, altière et architecturée conférant une présence déterminée sans compromettre la mobilité.',
    images: [
      {
        id: 'IMG_GAR_REDINGOTE_FEMININE',
        title: 'Redingote de promenade féminine en drap de laine et collets étagés (vers 1790–1797)',
        author: 'Atelier européen (LACMA)',
        year: 'vers 1790–1797',
        institution: 'Los Angeles County Museum of Art (LACMA)',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Woman%27s_Coat_(redingote)_LACMA_M.57.24.9.jpg',
        imageUrl: '/images/historical/redingote_feminine_1790.jpg',
        caption: 'Redingote féminine de la fin du XVIIIe siècle inspirée du vestiaire équestre masculin, boutonnée devant à revers contrastés.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_RACINET', 'SRC_LELOIR']
  },
  {
    id: 'GAR_SPENCER',
    name: 'Spencer féminin',
    category: 'vestes',
    periodIds: ['PER_REVOLUTION_DIRECTOIRE', 'PER_XIX_EMPIRE', 'PER_XIX_ROMANTISME', 'PER_XIX_FIN_SIECLE'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1795 – 1830 (puis spencer de cycliste vers 1895)',
    definition: 'Veste d\'extérieur féminine très courte s\'arrêtant exactement sous les seins, dotée de manches longues et fermée devant sans basques ni pans retombants.',
    anatomicalRole: 'Couvre les épaules, le décolleté et les bras pour apporter de la chaleur sur les robes légères sans cacher la ligne fluide de la jupe.',
    constructionDetails: 'Taillée sans basques, sa ceinture inférieure élastique ou bordée d\'un ruban s\'arrête à la naissance de la taille haute Empire. Manches longues souvent surmontées d\'épaulettes ou petits mancherons bouffants. Se distingue de la redingote (longue couvrant les jambes), du casaquin (pourvu de basques descendantes) et du boléro espagnol (sans manches et ouvert). À la fin du XIXe siècle, une variante en drap épais renaît pour la bicyclette.',
    materials: ['Velours de soie cramoisi ou vert empire', 'Drap de laine peignée', 'Mérinos fin', 'Satin duchesse piqué', 'Garnitures de passementerie et ganses dorées'],
    socialContext: 'Créé à l\'origine par Lord Spencer en Angleterre comme habit masculin écourté par bravade, il est instantanément réapproprié par les Françaises pour survivre aux hivers parisiens sans renoncer à la transparence de leurs robes néoclassiques en mousseline.',
    evolution: 'Indissociable de la silhouette Empire (1800-1815), sa longueur descend progressivement avec la taille naturelle sous la Restauration (1820) avant de disparaître, puis de réapparaître dans les années 1890 comme veste sportive de cycliste.',
    silhouetteEffect: 'Met en valeur la longueur démesurée des jambes en créant un contraste chromatique net entre le haut sombre et la robe blanche.',
    images: [
      {
        id: 'IMG_GAR_SPENCER',
        title: 'Spencer féminin court en soie et passementerie (vers 1818)',
        author: 'Atelier européen (cliché The MET)',
        year: 'vers 1818',
        institution: 'The Metropolitan Museum of Art (Costume Institute)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Spencer_MET_1983.84_F.jpg',
        imageUrl: '/images/historical/spencer_empire_met.jpg',
        caption: 'Spencer court de la fin de l\'Empire / Restauration coupé immédiatement sous la poitrine (vers 1818).',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_RACINET']
  },
  {
    id: 'GAR_TEA_GOWN',
    name: 'Tea-gown / Robe d\'intérieur',
    category: 'robes',
    periodIds: ['PER_XIX_TOURNURE', 'PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1875 – 1914',
    definition: 'Robe de réception d\'après-midi hybride et précieuse portée sans corset rigide dans l\'intimité du foyer pour le rituel du thé entre cinq et sept heures.',
    anatomicalRole: 'Soulage le torse de la constriction des corsets de grand apparat tout en préservant une tenue irréprochable et gracieuse devant les invités intimes.',
    constructionDetails: 'Conçue avec une sous-structure très souple ou sans corset, combinant la coupe fluide d\'un peignoir flottant avec les ornements somptueux d\'une robe du soir : traîne souple, empiècements de dentelle ancienne, drapés d\'inspiration Renaissance ou médiévale. Se distingue de la robe de soirée (corsetée, grand décolleté d\'apparat) et de la simple robe de chambre matinale réservée au lit.',
    materials: ['Mousseline de soie vaporeuse', 'Crêpe de Chine', 'Velours frappé', 'Dentelle de Venise ou de Bruxelles', 'Brocart souple de style Liberty'],
    socialContext: 'Émanation directe de l\'Aesthetic Movement anglo-français et du japonisme fin de siècle. Espace de liberté vestimentaire et intellectuelle pour les maîtresses de maison recevant artistes, écrivains et confidents.',
    evolution: 'Née dans les années 1870, elle atteint son apogée à la Belle Époque avec les créations de Jacques Doucet, Paul Poiret et Mariano Fortuny avant que la Première Guerre mondiale ne simplifie les codes de réception.',
    silhouetteEffect: 'Ligne poétique et ondulante, traîne serpentine et manches vaporeuses conférant une aura mystérieuse et détendue.',
    images: [
      {
        id: 'IMG_GAR_TEA_GOWN',
        title: 'Tea-gown de réception d\'après-midi en soie et dentelles (1890)',
        author: 'Atelier de la fin du XIXe siècle (cliché The MET)',
        year: '1890',
        institution: 'The Metropolitan Museum of Art (Costume Institute)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Tea_gown_MET_CI44.122dig.jpg',
        imageUrl: '/images/historical/tea_gown_1900_met.jpg',
        caption: 'Tea-gown fin de siècle (1890) à ligne souple et traîne fluide portée dans l\'intimité du foyer sans corset contraignant.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_MET_COSTUME', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_PELISSE',
    name: 'Pelisse féminine',
    category: 'manteaux',
    periodIds: ['PER_REVOLUTION_DIRECTOIRE', 'PER_XIX_EMPIRE', 'PER_XIX_ROMANTISME', 'PER_XIX_CRINOLINE'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1790 – 1855',
    definition: 'Grand manteau d\'extérieur chaud, long ou trois-quarts, doublé ou garni de fourrures précieuses sur les bords, le col montant et les poignets.',
    anatomicalRole: 'Isole le corps du froid rigoureux de l\'hiver lors des déplacements en calèche ou traîneau tout en enveloppant confortablement les jupes d\'étoffe fragile.',
    constructionDetails: 'Coupe ample en cloche avec empiècement ouatiné piqué entre la doublure et le tissu de dessus. Col châle montant ou collet pèlerine en fourrure rabattable sur les oreilles, fentes passe-mains bordées de duvet et fermeture par cordonnets tressés à glands ou brandebourgs. Diffère de la redingote (sartoriale et cintrée) par son isolation thermique ouatinée et son ornementation exclusive de fourrure.',
    materials: ['Drap de laine peignée lourd', 'Velours de soie ras', 'Satin de Lyon ouatiné', 'Fourrures d\'hermine, zibeline, martre ou renard polaire', 'Doublure de taffetas'],
    socialContext: 'Accessoire indispensable des dames de la haute société impériale et bourgeoise pour assister aux opéras d\'hiver ou voyager à travers l\'Europe.',
    evolution: 'Vêtement d\'origine slave et hongroise introduit sous Louis XVI, il devient le manteau impérial par excellence sous Napoléon Ier avant de s\'adapter à l\'ampleur des jupes romantiques et des premières crinolines vers 1850.',
    silhouetteEffect: 'Envergure majestueuse et silhouette enveloppante, dégageant une impression opulente de protection douillette et de luxe aristocratique.',
    images: [
      {
        id: 'IMG_GAR_PELISSE',
        title: 'Pelisse féminine d\'hiver en soie et passementerie (vers 1820)',
        author: 'Atelier européen (cliché The MET)',
        year: 'vers 1820',
        institution: 'The Metropolitan Museum of Art (Costume Institute)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pelisse_MET_2002.249_F.jpg',
        imageUrl: '/images/historical/pelisse_empire_met.jpg',
        caption: 'Pelisse de la Restauration (vers 1820) en soie doublée à col montant protecteur et ornements de passementerie.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_RACINET']
  },
  {
    id: 'GAR_COSTUME_CYCLISTE',
    name: 'Costume de cycliste féminin',
    category: 'pantalons',
    periodIds: ['PER_XIX_FIN_SIECLE', 'PER_XX_1900_1910'],
    century: 19,
    audience: ['femme'],
    eraDates: 'vers 1892 – 1905',
    definition: 'Ensemble sportif et d\'émancipation conçu spécialement pour la bicyclette, associant une culotte bouffante (bloomer), une veste cintrée en drap de laine, des guêtres et un canotier.',
    anatomicalRole: 'Sépare les jambes pour permettre le pédalage sans risque d\'engrenage de tissu dans la chaîne du vélocipède, tout en maintenant une décence sociale par le volume ample de la culotte.',
    constructionDetails: 'Composé d\'une culotte bouffante dite knickerbockers ou bloomer, plissée et froncée sous le genou par des jarretières à boucle, d\'un corsage ou spencer ajusté en tweed à col tailleur, d\'une chemisette de popeline à cravate, de bas épais de laine et de guêtres en cuir. Se distingue du costume d\'amazone (à longue jupe asymétrique d\'équitation) et de la jupe-culotte urbaine de 1911.',
    materials: ['Tweed écossais résistant', 'Cheviotte de laine imperméabilisée', 'Drap de flanelle', 'Toile de lin bis pour l\'été', 'Cuir pour les guêtres'],
    socialContext: 'Fer de lance de l\'émancipation féminine de la fin du XIXe siècle. La bicyclette offrit aux femmes une mobilité géographique et corporelle sans chaperon, malgré les quolibets des conservateurs et les caricatures outrées de la presse satirique.',
    evolution: 'Apparu avec la démocratisation de la « petite reine » et du pneumatique dans les années 1890, il ouvre la voie à la jupe-culotte et à l\'acceptation graduelle du pantalon féminin pour les loisirs.',
    silhouetteEffect: 'Allure sportive dynamique et résolument moderne, contrastant le volume bouffant aux cuisses avec des mollets et chevilles affinés par les guêtres.',
    images: [
      {
        id: 'IMG_GAR_COSTUME_CYCLISTE',
        title: 'Jeune femme en costume de cycliste à culotte bouffante à Luchon (vers 1895)',
        author: 'Eugène Trutat (Bibliothèque de Toulouse)',
        year: 'vers 1895',
        institution: 'Bibliothèque municipale de Toulouse (Fonds Eugène Trutat)',
        license: 'Domaine Public',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Courses_et_bicyclettes,_Luchon,_TRU_C_35_-_Fonds_Trutat.jpg',
        imageUrl: '/images/historical/costume_cycliste_1895.jpg',
        caption: 'Costume de cycliste féminin photographié par Eugène Trutat (vers 1895) : culotte bouffante sous le genou, veste cintrée et canotier.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_BNF_GALLICA', 'SRC_LELOIR']
  },
  {
    id: 'GAR_JUPE_CULOTTE',
    name: 'Jupe-culotte',
    category: 'pantalons',
    periodIds: ['PER_XX_1900_1910', 'PER_XX_1910_1920', 'PER_XX_1920_1930', 'PER_XX_1930_1940'],
    century: 20,
    audience: ['femme'],
    eraDates: '1911 à nos jours (scandale initial 1911)',
    definition: 'Vêtement féminin ingénieux bifurqué en deux jambes larges, conçu de telle sorte qu\'à l\'arrêt un pli creux profond ou un panneau rabattu dissimule la séparation des cuisses pour ressembler à une jupe classique.',
    anatomicalRole: 'Accorde une totale liberté de mouvement aux membres inférieurs (marche active, équitation, marche urbaine, sport) tout en ménageant les convenances visuelles de l\'époque.',
    constructionDetails: 'Deux jambes de pantalon très amples coupées en biais ou en cloche, réunies par une fourche basse dissimulée par des plis creux avant et arrière ou un tablier boutonné mobile. Diffère du bloomer de cycliste (resserré au genou) et du pantalon masculin classique (aux jambes immédiatement visibles et séparées).',
    materials: ['Laine peignée sergée', 'Drap de gabardine', 'Toile de lin lourd', 'Crêpe de laine', 'Jersey milanais'],
    socialContext: 'Lancée en haute couture en février 1911 par Paul Poiret, Bechoff-David et Drecoll lors des courses hippiques d\'Auteuil, elle suscita de violentes émeutes urbaines et fut condamnée par l\'Église comme attentat à la pudeur féminine.',
    evolution: 'Après le tollé de 1911, elle est réintroduite pacifiquement par Elsa Schiaparelli dans les années 1930 pour la championne de tennis Lili de Alvarez à Roland-Garros et Wimbledon, avant de devenir un grand basique chic du vestiaire citadin des années 1970 et 1980.',
    silhouetteEffect: 'Illusion d\'une jupe droite élégante à l\'arrêt, qui révèle une démarche sportive fluide et conquérante dès que le corps se meut.',
    images: [
      {
        id: 'IMG_GAR_JUPE_CULOTTE',
        title: 'Présentation de la jupe-culotte aux courses d\'Auteuil le 19 février 1911',
        author: 'Agence Rol',
        year: '1911',
        institution: 'Bibliothèque nationale de France (Gallica / Agence Rol)',
        license: 'Domaine Public (Gallica BnF)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Auteuil,_19-2-11,_les_jupes-culottes_(nouvelle_mode_pour_les_femmes)_-_btv1b53111301q.jpg',
        imageUrl: '/images/historical/jupe_culotte_1911_auteuil.jpg',
        caption: 'Mannequins arborant la jupe-culotte aux courses d\'Auteuil en février 1911, reportage photographique de l\'Agence Rol.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_BNF_GALLICA', 'SRC_GALLIERA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_ROBE_FOURREAU',
    name: 'Robe fourreau',
    category: 'robes',
    periodIds: ['PER_XX_1950_1960', 'PER_XX_1960_1970'],
    century: 20,
    audience: ['femme'],
    eraDates: 'vers 1950 – 1968',
    definition: 'Robe ajustée et fuselée taillée dans le droit-fil, épousant étroitement les lignes du buste, de la taille et des hanches sans couture de ceinture horizontale grâce à un réseau de pinces verticales.',
    anatomicalRole: 'Souligne la cambrure naturelle et verticalise le corps, exigeant une gaine ou lingerie structurante pour lisser l\'abdomen et projeter le buste.',
    constructionDetails: 'Construite avec des pinces de taille et de poitrine longitudinales (ou découpes princesse continues des épaules à l\'ourlet). Comporte une fente d\'aisance arrière au bas de la jupe et une fermeture à glissière invisible le long du dos. Diffère de la robe en biais de Madeleine Vionnet (dont l\'élasticité découle de la diagonale du tissu sans pinces rigides) et de la robe sac ou trapèze évasée.',
    materials: ['Crêpe de laine lourd', 'Satin duchesse de soie', 'Faille de soie', 'Drap de laine peignée', 'Piqué de coton lourd pour le jour'],
    socialContext: 'Archétype de la sophistication urbaine des années 1950 et 1960, célébrée par Jacques Fath, Cristóbal Balenciaga et Hubert de Givenchy (qui créa l\'emblématique fourreau noir d\'Audrey Hepburn dans Diamants sur canapé en 1961).',
    evolution: 'Née en réaction à l\'exubérance plissée du New Look, elle incarne la perfection graphique et l\'épure sculpturale avant d\'être supplantée par la mini-robe géométrique trapèze vers 1965.',
    silhouetteEffect: 'Ligne en fuseau pure et longiligne, mettant en valeur la cambrure des reins et la finesse des chevilles.',
    images: [
      {
        id: 'IMG_GAR_ROBE_FOURREAU',
        title: 'Robe fourreau de cocktail drapée par Ceil Chapman (1955–1959)',
        author: 'Ceil Chapman',
        year: '1955–1959',
        institution: 'The Metropolitan Museum of Art (Costume Institute)',
        license: 'CC0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cocktail_dress_MET_1979.424.4_F.jpg',
        imageUrl: '/images/historical/robe_fourreau_1955.jpg',
        caption: 'Robe fourreau de cocktail en soie noire drapée (1955–1959), modèle structuré près du corps emblématique des années 1950.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_MET_COSTUME', 'SRC_GALLIERA', 'SRC_MAD_PARIS']
  },
  {
    id: 'GAR_ROBE_TRAPEZE',
    name: 'Robe trapèze',
    category: 'robes',
    periodIds: ['PER_XX_1950_1960', 'PER_XX_1960_1970'],
    century: 20,
    audience: ['femme'],
    eraDates: '1958 – 1968',
    definition: 'Robe graphique s\'évasant en ligne droite triangulaire continue depuis les épaules et le buste jusqu\'à l\'ourlet, sans aucun cintrage à la taille ni pince marquante.',
    anatomicalRole: 'Décolle le tissu du corps féminin pour libérer totalement le ventre, l\'estomac et les hanches de toute entrave ou gaine compressive.',
    constructionDetails: 'Coupe géométrique pyramidale évasée à partir des épaules et de l\'encolure bateau ou ras-du-cou. Confectionnée dans des tissus à tenue ferme ou laminés pour maintenir la géométrie du trapèze sans s\'affaisser. Se distingue de la mini-jupe (définie strictement par sa hauteur au-dessus du genou) et de la robe corolle (qui resserre la taille avant de s\'évaser).',
    materials: ['Gabardine de laine raide', 'Gazar de soie rigide d\'Abraham', 'Piqué de coton lourd', 'Jersey synthétique double face', 'Tergal structuré'],
    socialContext: 'Créée par le tout jeune Yves Saint Laurent chez Christian Dior lors de sa collection inaugurale « Trapèze » au printemps 1958, elle est radicalisée dans les années 1960 par André Courrèges et Pierre Cardin comme étendard de la jeunesse moderne et de l\'ère spatiale.',
    evolution: 'Révolution esthétique rompant avec l\'hyper-féminité corseté des années 1950, elle s\'impose comme la silhouette maîtresse de la décennie 1960 et prépare l\'avènement de la robe t-shirt contemporaine.',
    silhouetteEffect: 'Silhouette architecturale triangulaire pure et futuriste, offrant une allure juvénile et des jambes dégagées.',
    images: [
      {
        id: 'IMG_GAR_TRAPEZE',
        title: 'Robe de la ligne Trapèze par Yves Saint Laurent pour Dior (1958)',
        author: 'David Hilowitz (photographie) / Yves Saint Laurent',
        year: '1958 (photo 2011)',
        institution: 'Fine Arts Museums of San Francisco (de Young Museum)',
        license: 'CC BY 2.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Yves_St_Laurent_early_gown_deYoung_Museum_San_Francisco.jpg',
        imageUrl: '/images/historical/robe_trapeze_1958.jpg',
        caption: 'Robe de la collection inaugurale Trapèze d\'Yves Saint Laurent pour Christian Dior (1958), exposée au de Young Museum.',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_MAD_PARIS', 'SRC_MET_COSTUME']
  },
  {
    id: 'GAR_ROBE_PORTEFEUILLE',
    name: 'Robe portefeuille',
    category: 'robes',
    periodIds: ['PER_XX_1970_1980', 'PER_XX_1980_1990'],
    century: 20,
    audience: ['femme'],
    eraDates: '1974 à nos jours (antécédents dès les années 1930)',
    definition: 'Robe d\'un seul tenant croisée sur le devant en décolleté en V enveloppant, ajustée et fermée à la taille par de longs liens ou une ceinture souple nouée sans boutonnière ni zip.',
    anatomicalRole: 'Épouse naturellement toutes les morphologies en s\'adaptant aux variations corporelles de la femme sans rigidité anatomique.',
    constructionDetails: 'Réalisée en jersey souple infroissable : un pan avant vient recouvrir l\'autre par croisement asymétrique, et une ouverture latérale coulissante permet de passer le lien de serrage pour l\'enrouler autour de la taille. Se distingue de la robe croisée classique (qui utilise des boutons fixes) et du peignoir grâce à sa carrure ajustée et son tombé sculptant.',
    materials: ['Jersey de rayonne fluide', 'Jersey de soie imprimé', 'Maille viscose élasthanne', 'Crêpe de jersey synthétique'],
    socialContext: 'Bien que des robes croisées aient existé dès les années 1930 (chez Elsa Schiaparelli) et dans les tabliers popover de Claire McCardell (1942), la wrap dress devient le symbole universel de la femme active moderne des années 1970 grâce à Diane von Fürstenberg, vendue à plus de 5 millions d\'exemplaires entre 1974 et 1976.',
    evolution: 'Passée du statut de phénomène de mode pop des années 1970 à celui de pièce permanente et intemporelle du vestiaire international, rééditée continuellement dans toutes les gammes de prêt-à-porter.',
    silhouetteEffect: 'Ligne flatteuse et sensuelle soulignant la taille et la cambrure avec un décolleté plongeant modulable selon les occasions.',
    images: [
      {
        id: 'IMG_GAR_PORTEFEUILLE',
        title: 'Robe portefeuille en jersey imprimé par Diane von Fürstenberg (1974)',
        author: 'Bruce Monroe (photographie) / Diane von Fürstenberg',
        year: '1974 (exposition 2014)',
        institution: 'Los Angeles County Museum of Art (LACMA)',
        license: 'CC BY-SA 2.0',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Diane_von_F%C3%BCrstenberg_wrap_dress_display_at_LACMA_04.jpg',
        imageUrl: '/images/historical/robe_portefeuille_dvf.jpg',
        caption: 'Robe portefeuille (wrap dress) de Diane von Fürstenberg présentée en exposition au LACMA (modèle de 1974).',
        type: 'patrimoine'
      }
    ],
    sourceIds: ['SRC_GALLIERA', 'SRC_MAD_PARIS']
  }
];
