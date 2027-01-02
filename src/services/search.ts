import { HISTORICAL_PERIODS } from '../data/periods';
import { HISTORICAL_GARMENTS } from '../data/garments';
import { HISTORICAL_DESIGNERS } from '../data/designers';

export interface SearchResultItem {
  type: 'period' | 'garment' | 'designer';
  id: string;
  title: string;
  subtitle: string;
  century?: number;
  dates?: string;
  category?: string;
  snippet: string;
  slug?: string;
  score: number;
}

/**
 * Normalizes text: lowercase, trims, and strips diacritics / accents.
 */
export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * Historical synonyms and popular alternative terms mapping to canonical concepts
 */
export const HISTORICAL_SYNONYMS: Record<string, string[]> = {
  'faux-cul': ['tournure', 'pouf', 'cul de paris'],
  'faux cul': ['tournure', 'pouf', 'cul de paris'],
  'cul de paris': ['tournure', 'faux-cul'],
  'watteau': ['robe a la francaise', 'plis watteau'],
  'plis watteau': ['robe a la francaise'],
  'lbd': ['petite robe noire', 'chanel'],
  'petite robe noire': ['chanel', 'annees 1920'],
  'gibson': ['manche gigot', 'belle epoque'],
  'manche ballon': ['manche gigot', 'romantisme'],
  'vertugale': ['vertugadin', 'verdugado'],
  'verdugado': ['vertugadin', 'espagne'],
  'corps pique': ['corps a baleines', 'corset'],
  'baleines': ['corps a baleines', 'corset', 'panier'],
  'cage': ['crinoline', 'cage crinoline'],
  'crinoline cage': ['crinoline', 'second empire'],
  'tailleur bar': ['new look', 'christian dior', '1947'],
  'bar suit': ['tailleur bar', 'new look', 'christian dior'],
  'power dressing': ['tailleur annees 80', 'epaulettes', 'claude montana'],
  'smoking': ['le smoking', 'yves saint laurent'],
  'pattes d\'eph': ['pantalon patte d\'elephant', 'annees 70'],
  'patte d elephant': ['pantalon patte d\'elephant', 'annees 70'],
  'mini': ['mini-jupe', 'courreges', 'quant'],
  'robe chemise': ['mousseline', 'empire', 'directoire'],
  'fourreau': ['belle epoque', 'poiret', 'sirene'],
  'paniers': ['panier', 'siecle des lumieres', 'robe a la francaise'],
  'trousses': ['haut-de-chausses', 'renaissance'],
  'gregues': ['haut-de-chausses'],
  'chausses': ['haut-de-chausses', 'culotte'],
  'rhingrave': ['haut-de-chausses', 'culotte', 'louis xiv'],
  'doublet': ['pourpoint'],
  'justaucorps a brevet': ['justaucorps', 'louis xiv'],
  'veste': ['gilet brode', 'habit a la francaise'],
  'habit habille': ['habit a la francaise'],
  'riding coat': ['redingote masculine', 'redingote'],
  'culotte courte': ['culotte a la francaise'],
  'sans-culottes': ['pantalon de sans-culotte', 'revolution'],
  'carmagnole': ['pantalon de sans-culotte', 'revolution'],
  'habit a queue': ['frac'],
  'habit noir': ['frac', 'soiree'],
  'complet': ['costume trois-pieces'],
  'complet-veston': ['costume trois-pieces'],
  'morning coat': ['jaquette'],
  'smoking jacket': ['smoking masculin'],
  'tuxedo': ['smoking masculin'],
  'dinner jacket': ['smoking masculin'],
  'mantua': ['robe mantoue'],
  'manteau de cour': ['grand habit de cour'],
  'ligne princesse': ['robe princesse'],
  'robe de bal': ['robe de bal a crinoline'],
  'perruque': ['perruque in-folio'],
  'chapeau a trois cornes': ['tricorne'],
  'tuyau de poele': ['chapeau haut-de-forme'],
  'huit-reflets': ['chapeau haut-de-forme'],
  'gibus': ['chapeau haut-de-forme'],
  'top hat': ['chapeau haut-de-forme'],
  'bowler': ['chapeau melon'],
  'derby': ['chapeau melon'],
  'bonnet': ['capote romantique'],
  'capeline': ['capote romantique'],
  'cloche': ['chapeau cloche'],
  'modiste': ['chapeau', 'coiffures'],
  'talon rouge': ['souliers a talons rouges'],
  'soulier': ['chaussures'],
  'souliers': ['chaussures'],
  'oxford': ['richelieu et derby'],
  'blucher': ['richelieu et derby'],
  'stiletto': ['escarpin a talon aiguille'],
  'talon aiguille': ['escarpin a talon aiguille'],
  'escarpin': ['escarpin a talon aiguille', 'ballerine'],
  'repetto': ['ballerine'],
  'courreges': ['bottes go-go'],
  'sneakers': ['baskets'],
  'margiela': ['bottines tabi'],
  'pantalon de dessous': ['pantalette'],
  'pantalettes': ['pantalette'],
  'chemise de corps': ['chemise de jour'],
  'linge de corps': ['chemise de jour', 'pantalette'],
  'corset cover': ['cache-corset'],
  'brassiere': ['soutien-gorge'],
  'cadolle': ['soutien-gorge'],
  'girdle': ['gaine elastique'],
  'corselet': ['gaine elastique', 'guepiere'],
  'merry widow': ['guepiere'],
  'bas couture': ['bas nylon'],
  'nylons': ['bas nylon'],
  'tights': ['collant'],
  'pantyhose': ['collant'],
  'lingerie': ['soutien-gorge', 'guepiere', 'cache-corset'],
  'sans-culotte': ['carmagnole', 'pantalon de sans-culotte'],
  'biaude': ['blouse ouvriere'],
  'sarrau': ['blouse ouvriere'],
  'bleu de chine': ['bleu de travail'],
  'workwear': ['bleu de travail'],
  'col bleu': ['bleu de travail'],
  'gavroche': ['casquette ouvriere'],
  'poulbot': ['casquette ouvriere'],
  'breton': ['mariniere'],
  'tricot raye': ['mariniere'],
  'maillot de bain': ['costume de bain'],
  'bains de mer': ['costume de bain'],
  'lenglen': ['tenue de tennis'],
  'tennis': ['tenue de tennis', 'polo'],
  'crocodile': ['polo'],
  'lacoste': ['polo'],
  'delphos': ['fortuny'],
  'air du temps': ['nina ricci'],
  'fracas': ['piguet'],
  'semelle rouge': ['louboutin', 'talons rouges'],
  'brodeur': ['lesage'],
  'broderie': ['lesage'],
  'dior homme': ['slimane'],
  'skinny': ['slimane'],
  'illustrateur': ['gruau'],
  'baggy': ['jean baggy'],
  'cargo': ['pantalon cargo'],
  'taille basse': ['jean taille basse'],
  'low-rise': ['jean taille basse'],
  'y2k': ['jean taille basse', 'pantalon cargo'],
  'slim': ['costume slim'],
  'streetwear': ['streetwear de luxe'],
  'abloh': ['streetwear de luxe'],
  'jacquemus': ['chiquito'],
  'sac miniature': ['chiquito'],
  'upcycling': ['piece upcyclee'],
  'surcyclage': ['piece upcyclee'],
  'non binaire': ['costume fluide non genre'],
  'genderless': ['costume fluide non genre'],
  'atome': ['jacques heim'],
  'drakkar': ['guy laroche'],
  'celine': ['phoebe philo'],
  'minimalisme': ['phoebe philo'],
  'polonaise': ['robe a la polonaise'],
  'retroussee': ['robe a la polonaise'],
  'athalie': ['levite'],
  'manches gigot': ['robe de bal romantique'],
  'garibaldi': ['chemise garibaldi'],
  'chemise rouge': ['chemise garibaldi'],
  'visite': ['robe de visite'],
  'pingat': ['robe de visite', 'robe de promenade'],
  'promenade': ['robe de promenade'],
  'shirtwaist': ['chemisier'],
  'plisse fortuny': ['robe delphos'],
  'delphes': ['robe delphos'],
  'eventail brise': ['eventail'],
  'duvelleroy': ['eventail'],
  'cachemire': ['chale cachemire'],
  'paisley': ['chale cachemire'],
  'boteh': ['chale cachemire'],
  'ridicule': ['reticule'],
  'sac a main': ['reticule', 'sac 2.55', 'sac kelly'],
  'parasol': ['ombrelle'],
  'foulard': ['carre de soie'],
  'hermes': ['carre de soie', 'sac kelly'],
  '2.55': ['sac 2.55'],
  'matelasse': ['sac 2.55'],
  'grace kelly': ['sac kelly'],
  'ganterie': ['gants glaces'],
  'chevreau': ['gants glaces'],
  'hobble skirt': ['jupe entravee'],
  'entravee': ['jupe entravee'],
  'impermeable': ['trench'],
  'gabardine': ['trench'],
  'jersey': ['robe en jersey'],
  'little black dress': ['petite robe noire'],
  'robe noire': ['petite robe noire'],
  'paniers lanvin': ['robe de style'],
  'beach pyjamas': ['pyjama de plage'],
  'bomber': ['blouson d aviateur'],
  'lindbergh': ['blouson d aviateur'],
  'zazous': ['costume zazou'],
  'swing': ['costume zazou'],
  'deux-pieces': ['bikini'],
  'reard': ['bikini'],
  'molitor': ['bikini'],
  'tweed': ['tailleur chanel'],
  'chanel suit': ['tailleur chanel'],
  'sack dress': ['robe-sac'],
  'pencil skirt': ['jupe crayon'],
  'denim': ['jean en denim'],
  'levis': ['jean en denim'],
  'jeans': ['jean'],
  'pea coat': ['caban'],
  'rabanne': ['robe en disques metalliques'],
  'safari': ['saharienne'],
  'hippie': ['robe boheme'],
  'boho': ['robe boheme'],
  'bodycon': ['robe bandage'],
  'herve leger': ['robe bandage'],
  'deconstruction': ['veste deconstruite'],
  'bigouden': ['coiffe bigoudene'],
  'bretonne': ['coiffe bigoudene'],
  'pont-l abbe': ['coiffe bigoudene'],
  'arles': ['arlesienne'],
  'provence': ['arlesienne'],
  'mistral': ['arlesienne'],
  'alsace': ['coiffe alsacienne'],
  'hansi': ['coiffe alsacienne'],
  'cuisinier': ['veste de cuisinier'],
  'toque': ['veste de cuisinier', 'robe d avocat'],
  'escoffier': ['veste de cuisinier'],
  'medecin': ['blouse blanche'],
  'pasteur': ['blouse blanche'],
  'avocat': ['robe d avocat'],
  'rabat': ['robe d avocat'],
  'col marin': ['costume marin'],
  'sailor suit': ['costume marin'],
  'ecole': ['tablier d ecolier'],
  'jules ferry': ['tablier d ecolier'],
  'petticoat breeches': ['rhingrave'],
  'falling band': ['rabat'],
  'col rabattu': ['rabat'],
  'bottes a revers': ['bottes a entonnoir'],
  'bottes de mousquetaire': ['bottes a entonnoir'],
  'chapeau de mousquetaire': ['chapeau de feutre a plumes'],
  'castor': ['chapeau de feutre a plumes'],
  'steinkirk': ['cravate a la steinkerque'],
  'banyan': ['robe de chambre masculine'],
  'jabot': ['chemise a jabot'],
  'mantelet': ['cape courte'],
  'bicorne en bataille': ['bicorne'],
  'chapeau de napoleon': ['bicorne'],
  'habit brode': ['habit de cour brode'],
  'frock coat': ['redingote romantique cintree'],
  'dandy': ['redingote romantique cintree', 'canne de ville'],
  'sous-pied': ['pantalon a sous-pieds'],
  'cravate d artiste': ['lavalliere'],
  'inverness': ['macfarlane'],
  'opera hat': ['chapeau claque'],
  'canne a systeme': ['canne de ville'],
  'veste de club': ['blazer'],
  'duffel coat': ['duffle-coat'],
  'montgomery': ['duffle-coat'],
  'perfecto': ['blouson de motard'],
  'blouson noir': ['blouson de motard'],
  'tshirt': ['tee-shirt'],
  't-shirt': ['tee-shirt'],
  'col mao': ['veste a col mao'],
  'col nehru': ['veste a col mao'],
  'beret': ['beret basque'],
  'alpargatas': ['espadrilles'],
  'loafers': ['mocassins'],
  'penny loafer': ['mocassins'],
  'noeud pap': ['noeud papillon'],
  'bow tie': ['noeud papillon'],
  'culottage': ['robe des petits garcons'],
  'robe d enfant': ['robe des petits garcons et des fillettes'],
  'tenir en lisiere': ['bourrelet et lisieres'],
  'lisieres': ['bourrelet et lisieres'],
  'emmaillotage': ['maillot'],
  'langes': ['maillot'],
  'bapteme': ['robe de bapteme'],
  'communion solennelle': ['tenue de premiere communion'],
  'brassard de communion': ['tenue de premiere communion'],
  'short': ['culotte courte de garcon'],
  'grenouillere': ['barboteuse'],
  'romper': ['barboteuse'],
  'eclaireurs': ['uniforme scout'],
  'scoutisme': ['uniforme scout'],
  'smocks': ['robe a smocks'],
  'gardian': ['costume de gardian'],
  'camargue': ['costume de gardian'],
  'veste bretonne': ['chupenn'],
  'jiletenn': ['chupenn'],
  'bragou': ['bragou braz'],
  'braies': ['bragou braz'],
  'echasses': ['tenue du berger landais'],
  'tchanques': ['tenue du berger landais'],
  'cauchoise': ['bonnet cauchois'],
  'bresse': ['chapeau bressan'],
  'galoches': ['sabots'],
  'sabotier': ['sabots'],
  'tarentaise': ['frontiere'],
  'coiffe savoyarde': ['frontiere']
};

export function searchEncyclopedia(query: string): SearchResultItem[] {
  const rawQuery = query.trim();
  if (!rawQuery) return [];

  const cleanQuery = normalizeSearchText(rawQuery);
  const queryTokens = cleanQuery.split(/\s+/).filter(Boolean);

  // Expand search query with historical synonyms
  const synonymExpansions: string[] = [];
  Object.entries(HISTORICAL_SYNONYMS).forEach(([synonym, targets]) => {
    const normSyn = normalizeSearchText(synonym);
    if (cleanQuery.includes(normSyn) || normSyn.includes(cleanQuery)) {
      synonymExpansions.push(...targets.map(normalizeSearchText));
    }
  });

  const allSearchTerms = Array.from(new Set([cleanQuery, ...queryTokens, ...synonymExpansions]));

  const scoredResults: SearchResultItem[] = [];

  function calculateScore(title: string, subtitle: string, body: string, keywords: string[]): number {
    const normTitle = normalizeSearchText(title);
    const normSubtitle = normalizeSearchText(subtitle);
    const normBody = normalizeSearchText(body);
    const normKeywords = keywords.map(normalizeSearchText).join(' ');

    let score = 0;

    // Exact query matches
    if (normTitle === cleanQuery) score += 100;
    else if (normTitle.includes(cleanQuery)) score += 50;

    if (normSubtitle.includes(cleanQuery)) score += 25;
    if (normKeywords.includes(cleanQuery)) score += 20;
    if (normBody.includes(cleanQuery)) score += 10;

    // Token & synonym matches
    allSearchTerms.forEach((term) => {
      if (term.length < 2) return;
      if (normTitle.includes(term)) score += 15;
      if (normKeywords.includes(term)) score += 10;
      if (normSubtitle.includes(term)) score += 8;
      if (normBody.includes(term)) score += 3;
    });

    return score;
  }

  // 1. Periods
  HISTORICAL_PERIODS.forEach((period) => {
    const keywords = [
      period.title,
      period.subtitle,
      `${period.startYear}`,
      `${period.endYear}`,
      `siecle ${period.century}`,
      ...period.notableFigures
    ];
    const body = [
      period.shortDescription,
      period.historicalContext,
      period.socialContext,
      period.silhouetteDescription,
      period.dressesDescription,
      period.clothingDescription,
      period.undergarmentsDescription,
      period.accessoriesDescription,
      period.hairstylesDescription,
      period.shoesDescription,
      period.materialsAndTechniques,
      period.colorsAndPatterns,
      period.clothingUses,
      period.socialDifferences
    ].join(' ');

    const score = calculateScore(period.title, period.subtitle, body, keywords);

    if (score > 0) {
      scoredResults.push({
        type: 'period',
        id: period.id,
        title: period.title,
        subtitle: `${period.subtitle} (${period.startYear}–${period.endYear})`,
        century: period.century,
        dates: `${period.startYear}–${period.endYear}`,
        snippet: period.shortDescription,
        slug: period.slug,
        score
      });
    }
  });

  // 2. Garments
  HISTORICAL_GARMENTS.forEach((garment) => {
    const keywords = [
      garment.name,
      garment.category,
      garment.eraDates,
      `siecle ${garment.century}`,
      ...garment.materials
    ];
    const body = [
      garment.definition,
      garment.anatomicalRole,
      garment.constructionDetails,
      garment.socialContext,
      garment.evolution,
      garment.silhouetteEffect
    ].join(' ');

    const score = calculateScore(garment.name, garment.category, body, keywords);

    if (score > 0) {
      scoredResults.push({
        type: 'garment',
        id: garment.id,
        title: garment.name,
        subtitle: `${garment.category.toUpperCase()} · ${garment.eraDates}`,
        century: garment.century,
        dates: garment.eraDates,
        category: garment.category,
        snippet: garment.definition,
        score
      });
    }
  });

  // 3. Designers
  HISTORICAL_DESIGNERS.forEach((designer) => {
    const keywords = [
      designer.name,
      designer.fashionHouse,
      `${designer.birthYear}`,
      designer.deathYear ? `${designer.deathYear}` : 'present',
      ...designer.innovations,
      ...designer.iconicCreations
    ];
    const body = [
      designer.biography,
      designer.historicalInfluence,
      designer.quote || ''
    ].join(' ');

    const score = calculateScore(designer.name, designer.fashionHouse, body, keywords);

    if (score > 0) {
      scoredResults.push({
        type: 'designer',
        id: designer.id,
        title: designer.name,
        subtitle: `${designer.fashionHouse} (${designer.birthYear}–${designer.deathYear || 'présent'})`,
        dates: `${designer.birthYear}–${designer.deathYear || 'présent'}`,
        snippet: designer.biography.slice(0, 160) + '...',
        score
      });
    }
  });

  // Sort descending by score
  return scoredResults.sort((a, b) => b.score - a.score);
}
