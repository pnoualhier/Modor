import { HistoricalSource } from '../types';

export const HISTORICAL_SOURCES: HistoricalSource[] = [
  {
    id: 'SRC_GALLIERA',
    title: 'Collections permanentes et expositions patrimoniales',
    author: 'Conservateurs du Palais Galliera',
    institution: 'Palais Galliera — Musée de la Mode de la Ville de Paris',
    year: '1977–2024',
    url: 'https://www.palaisgalliera.paris.fr/collections/les-collections-du-musee',
    license: 'Domaine Public / Données ouvertes Paris Musées',
    notes: 'Référence institutionnelle pour les pièces de cour, crinolines Second Empire et haute couture parisienne.'
  },
  {
    id: 'SRC_BNF_GALLICA',
    title: 'Recueils de gravures de mode, Le Mercure Galant, Le Journal des Dames et des Modes, La Gazette du Bon Ton',
    author: 'BnF Département des Estampes et de la Photographie',
    institution: 'Bibliothèque nationale de France (Gallica)',
    year: '1678–1935',
    url: 'https://gallica.bnf.fr',
    license: 'Domaine Public (Gallica BnF)',
    notes: 'Fonds documentaire d’estampes historiques numérisées, gravures de Bonnart, Watteau, Le Brun et journaux de mode illustrés.'
  },
  {
    id: 'SRC_MAD_PARIS',
    title: 'Fonds Mode et Textile du Musée des Arts Décoratifs',
    author: 'Direction des collections Mode & Textile',
    institution: 'Musée des Arts Décoratifs de Paris (MAD)',
    year: '1864–2024',
    url: 'https://madparis.fr',
    license: 'Collections publiques nationales françaises',
    notes: 'Collections indispensables pour les corps à baleines du XVIIIe siècle, soieries lyonnaises et créateurs contemporains.'
  },
  {
    id: 'SRC_MET_COSTUME',
    title: 'The Costume Institute Collection Database',
    author: 'Curators of The Costume Institute',
    institution: 'The Metropolitan Museum of Art (New York)',
    year: '1937–2024',
    url: 'https://www.metmuseum.org/art/collection/search#!?department=8',
    license: 'Open Access (CC0)',
    notes: 'Base en accès libre CC0 fournissant des clichés haute définition de robes à la française, robes empire et silhouettes du XIXe siècle.'
  },
  {
    id: 'SRC_RACINET',
    title: 'Le Costume historique (6 volumes, 500 planches)',
    author: 'Auguste Racinet',
    institution: 'Librairie de Firmin-Didot et Cie (Paris)',
    year: '1876–1888',
    url: 'https://archive.org/details/lecostumehistori01raci',
    license: 'Domaine Public',
    notes: 'Ouvrage encyclopédique en six volumes illustré de 500 planches documentant l’histoire du costume civil et de cour.'
  },
  {
    id: 'SRC_QUICHERAT',
    title: 'Histoire du costume en France depuis les temps les plus reculés jusqu’à la fin du XVIIIe siècle',
    author: 'Jules Quicherat',
    institution: 'Librairie Hachette et Cie (Paris)',
    year: '1875',
    url: 'https://archive.org/details/histoireducostum00quic',
    license: 'Domaine Public',
    notes: 'Synthèse historiographique de référence sur l’évolution des coupes, armatures et étoffes en France jusqu’à la Révolution.'
  },
  {
    id: 'SRC_BOCHER',
    title: 'Manuel des travaux à l’aiguille (5 volumes)',
    author: 'Emmanuel Bocher',
    institution: 'Librairie Édouard Rahir (Paris)',
    year: '1911–1919',
    url: 'https://gallica.bnf.fr',
    license: 'Domaine Public',
    notes: 'Série technique consacrée aux arts de l’aiguille, dentelles, filets brodés et passementeries.'
  },
  {
    id: 'SRC_LELOIR',
    title: 'Dictionnaire du costume et de ses accessoires, des armes et des étoffes des origines à nos jours',
    author: 'Maurice Leloir (achevé par André Dupuis)',
    institution: 'Société de l’Histoire du Costume / Librairie Gründ',
    year: '1951',
    url: 'https://archive.org/details/dictionnaireduco0000maur',
    license: 'Ouvrage de référence historiographique',
    notes: 'Dictionnaire encyclopédique de référence pour la terminologie technique des vêtements anciens, étoffes et sous-structures.'
  },
  {
    id: 'SRC_BRUNA_DEMEY',
    title: 'Histoire des modes et du vêtement : du Moyen Âge au XXIe siècle',
    author: 'Denis Bruna et Chloé Demey (dir.)',
    institution: 'Éditions Textuel / Musée des Arts Décoratifs (Paris)',
    year: '2018',
    url: 'https://madparis.fr/Histoire-des-modes-et-du-vetement-du-Moyen-Age-au-XXIe-siecle',
    license: 'Étude universitaire et muséale',
    notes: 'Synthèse historique collective retraçant les usages, contre-modes, matériaux et évolutions sociales du costume.'
  },
  {
    id: 'SRC_BRUNA_DESSOUS',
    title: 'La mécanique des dessous : une histoire indiscrète de la silhouette',
    author: 'Denis Bruna (dir.)',
    institution: 'Les Arts Décoratifs (MAD Paris)',
    year: '2013',
    url: 'https://madparis.fr/',
    license: 'Catalogue d’exposition muséale',
    notes: 'Analyse fondamentale des dessous et artifices mécaniques (vertugadins, corps à baleines, crinolines cages, tournures, gaines).'
  },
  {
    id: 'SRC_STEELE',
    title: 'The Corset: A Cultural History',
    author: 'Valerie Steele',
    institution: 'Yale University Press (New Haven & London)',
    year: '2001',
    url: 'https://yalebooks.yale.edu/book/9780300099533/the-corset/',
    license: 'Monographie universitaire',
    notes: 'Histoire culturelle, technique et médicale du corset et du modelage corporel féminin du XVIe au XXe siècle.'
  },
  {
    id: 'SRC_FONDATION_ALAIA',
    title: 'Fonds d’archives, collections patrimoniales et expositions de la Fondation Azzedine Alaïa',
    author: 'Fondation Azzedine Alaïa & Olivier Saillard',
    institution: 'Fondation Azzedine Alaïa (18 rue de la Verrerie, Paris)',
    year: '2018–2024',
    url: 'https://fondationazzedinealaia.org',
    license: 'Archives et collections muséales privées d’intérêt général',
    notes: 'Centre d’archives et d’études consacré à l’œuvre d’Azzedine Alaïa et à sa collection personnelle de maîtres couturiers (Vionnet, Balenciaga, Grès).'
  },
  {
    id: 'SRC_FHCM',
    title: 'Registres officiels de la Haute Couture et du Prêt-à-Porter',
    author: 'Fédération de la Haute Couture et de la Mode (FHCM)',
    institution: 'Fédération de la Haute Couture et de la Mode / Ministère de l’Économie',
    year: '1868–2024',
    url: 'https://fhcm.paris/fr/',
    license: 'Statuts officiels et archives de la Chambre Syndicale',
    notes: 'Organisme régulateur de l’appellation juridique protégée « Haute Couture » et du calendrier des Fashion Weeks parisiennes.'
  }
];
