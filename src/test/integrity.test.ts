import { describe, it, expect } from 'vitest';
import { validateEncyclopediaIntegrity } from '../services/validation';
import { searchEncyclopedia } from '../services/search';
import { HISTORICAL_PERIODS } from '../data/periods';
import { HISTORICAL_GARMENTS } from '../data/garments';
import { HISTORICAL_DESIGNERS } from '../data/designers';
import { SILHOUETTE_DEFINITIONS } from '../data/silhouettes';
import { QUIZ_QUESTIONS } from '../data/quizzes';
import { ANATOMY_MODELS } from '../data/anatomy';

describe('Modor — Intégrité des données historiques', () => {
  it('doit valider l\'intégrité documentaire globale sans erreurs critiques', () => {
    const report = validateEncyclopediaIntegrity();
    expect(report.isValid).toBe(true);
    expect(report.errors).toHaveLength(0);
  });

  it('doit couvrir tous les siècles du XVIe au XXIe siècle', () => {
    const centuries = new Set(HISTORICAL_PERIODS.map((p) => p.century));
    expect(centuries.has(16)).toBe(true);
    expect(centuries.has(17)).toBe(true);
    expect(centuries.has(18)).toBe(true);
    expect(centuries.has(19)).toBe(true);
    expect(centuries.has(20)).toBe(true);
    expect(centuries.has(21)).toBe(true);
  });

  it('doit comporter au moins 15 périodes historiques détaillées', () => {
    expect(HISTORICAL_PERIODS.length).toBeGreaterThanOrEqual(15);
  });

  it('doit posséder des dates chronologiques cohérentes pour chaque période', () => {
    HISTORICAL_PERIODS.forEach((period) => {
      expect(period.startYear).toBeLessThanOrEqual(period.endYear);
      expect(period.title).toBeTruthy();
      expect(period.silhouetteDescription).toBeTruthy();
      expect(period.dressesDescription).toBeTruthy();
    });
  });

  it('doit inclure tous les vêtements indispensables demandés', () => {
    const garmentIds = HISTORICAL_GARMENTS.map((g) => g.id);
    expect(garmentIds).toContain('GAR_VERTUGADIN');
    expect(garmentIds).toContain('GAR_FRAISE');
    expect(garmentIds).toContain('GAR_ROBE_FRANCAISE');
    expect(garmentIds).toContain('GAR_PANIER');
    expect(garmentIds).toContain('GAR_CORPS_BALEINE');
    expect(garmentIds).toContain('GAR_ROBE_EMPIRE');
    expect(garmentIds).toContain('GAR_MANCHE_GIGOT');
    expect(garmentIds).toContain('GAR_CRINOLINE');
    expect(garmentIds).toContain('GAR_TOURNURE');
    expect(garmentIds).toContain('GAR_CORSET');
    expect(garmentIds).toContain('GAR_NEW_LOOK');
    expect(garmentIds).toContain('GAR_TAILLEUR_FEMININ');
    expect(garmentIds).toContain('GAR_SMOKING_FEMININ');
    expect(garmentIds).toContain('GAR_MINI_JUPE');
    expect(garmentIds).toContain('GAR_PANTALON_PATTE_ELEPHANT');
    expect(garmentIds).toContain('GAR_TAILLEUR_ANNEES_80');
    // 12 nouvelles pièces historiques
    expect(garmentIds).toContain('GAR_ROBE_VOLANTE');
    expect(garmentIds).toContain('GAR_CASAQUIN');
    expect(garmentIds).toContain('GAR_ROBE_CHEMISE');
    expect(garmentIds).toContain('GAR_REDINGOTE_FEMININE');
    expect(garmentIds).toContain('GAR_SPENCER');
    expect(garmentIds).toContain('GAR_TEA_GOWN');
    expect(garmentIds).toContain('GAR_PELISSE');
    expect(garmentIds).toContain('GAR_COSTUME_CYCLISTE');
    expect(garmentIds).toContain('GAR_JUPE_CULOTTE');
    expect(garmentIds).toContain('GAR_ROBE_FOURREAU');
    expect(garmentIds).toContain('GAR_ROBE_TRAPEZE');
    expect(garmentIds).toContain('GAR_ROBE_PORTEFEUILLE');
    // Sous-lot 1A — vestiaire masculin XVIe–XVIIIe
    expect(garmentIds).toContain('GAR_POURPOINT');
    expect(garmentIds).toContain('GAR_HAUT_DE_CHAUSSES');
    expect(garmentIds).toContain('GAR_JUSTAUCORPS');
    expect(garmentIds).toContain('GAR_CULOTTE');
    expect(garmentIds).toContain('GAR_HABIT_FRANCAISE');
    expect(garmentIds).toContain('GAR_GILET_BRODE');
    expect(garmentIds).toContain('GAR_REDINGOTE_MASCULINE');
    expect(garmentIds).toContain('GAR_PANTALON_SANS_CULOTTE');
    // Sous-lot 1B — masculin XIXe & grandes robes féminines
    expect(garmentIds).toContain('GAR_FRAC');
    expect(garmentIds).toContain('GAR_COSTUME_TROIS_PIECES');
    expect(garmentIds).toContain('GAR_JAQUETTE');
    expect(garmentIds).toContain('GAR_SMOKING_MASCULIN');
    expect(garmentIds).toContain('GAR_GRAND_HABIT');
    expect(garmentIds).toContain('GAR_ROBE_MANTOUE');
    expect(garmentIds).toContain('GAR_ROBE_BAL_CRINOLINE');
    expect(garmentIds).toContain('GAR_ROBE_PRINCESSE');
    // Sous-lot 2A — coiffures & chapeaux (catégorie `coiffures`)
    for (const id of ['GAR_PERRUQUE_IN_FOLIO', 'GAR_FONTANGE', 'GAR_TRICORNE', 'GAR_HAUT_DE_FORME', 'GAR_CAPOTE_ROMANTIQUE', 'GAR_CHAPEAU_MELON', 'GAR_CHAPEAU_BELLE_EPOQUE', 'GAR_CHAPEAU_CLOCHE']) {
      expect(garmentIds).toContain(id);
    }
    expect(HISTORICAL_GARMENTS.filter((g) => g.category === 'coiffures').length).toBeGreaterThanOrEqual(8);
    // Sous-lot 2B — chaussures & bottes (catégorie `chaussures`)
    for (const id of ['GAR_TALONS_ROUGES', 'GAR_BOTTINES', 'GAR_RICHELIEU_DERBY', 'GAR_STILETTO', 'GAR_BALLERINE', 'GAR_BOTTES_GO_GO', 'GAR_BASKETS', 'GAR_TABI']) {
      expect(garmentIds).toContain(id);
    }
    expect(HISTORICAL_GARMENTS.filter((g) => g.category === 'chaussures').length).toBeGreaterThanOrEqual(8);
    // Sous-lot 3A — sous-vêtements & lingerie (catégorie `sous-vetements`)
    for (const id of ['GAR_PANTALETTE', 'GAR_CHEMISE_DE_JOUR', 'GAR_CACHE_CORSET', 'GAR_SOUTIEN_GORGE', 'GAR_GAINE_ELASTIQUE', 'GAR_GUEPIERE', 'GAR_BAS_NYLON', 'GAR_COLLANT']) {
      expect(garmentIds).toContain(id);
    }
    expect(HISTORICAL_GARMENTS.filter((g) => g.category === 'sous-vetements').length).toBeGreaterThanOrEqual(8);
    // Sous-lot 5A — XXIe siècle (filtre `21e`)
    for (const id of ['GAR_JEAN_BAGGY', 'GAR_PANTALON_CARGO', 'GAR_JEAN_TAILLE_BASSE', 'GAR_COSTUME_SLIM', 'GAR_STREETWEAR_LUXE', 'GAR_CHIQUITO', 'GAR_PIECE_UPCYCLEE', 'GAR_COSTUME_NON_GENRE']) {
      expect(garmentIds).toContain(id);
    }
    expect(HISTORICAL_GARMENTS.filter((g) => g.century === 21).length).toBeGreaterThanOrEqual(8);
    // Sous-lot 3B — vêtements populaires, de travail et de sport
    for (const id of ['GAR_CARMAGNOLE', 'GAR_BLOUSE_OUVRIERE', 'GAR_BLEU_DE_TRAVAIL', 'GAR_CASQUETTE_OUVRIERE', 'GAR_MARINIERE', 'GAR_COSTUME_BAIN_LAINE', 'GAR_TENUE_TENNIS', 'GAR_POLO_LACOSTE']) {
      expect(garmentIds).toContain(id);
    }
    // Sous-lot 1C — robes historiques complémentaires (XVIIIe – début XXe)
    for (const id of ['GAR_ROBE_POLONAISE', 'GAR_LEVITE', 'GAR_ROBE_BAL_ROMANTIQUE', 'GAR_CHEMISE_GARIBALDI', 'GAR_ROBE_DE_VISITE', 'GAR_ROBE_DE_PROMENADE', 'GAR_CHEMISIER_GIBSON', 'GAR_ROBE_DELPHOS']) {
      expect(garmentIds).toContain(id);
    }
    // Sous-lot 2C — accessoires (catégorie `accessoires`)
    for (const id of ['GAR_EVENTAIL', 'GAR_CHALE_CACHEMIRE', 'GAR_RETICULE', 'GAR_OMBRELLE', 'GAR_CARRE_SOIE', 'GAR_SAC_255', 'GAR_SAC_KELLY', 'GAR_GANTS_GLACES']) {
      expect(garmentIds).toContain(id);
    }
    // Sous-lot 4A — XXe siècle, 1re moitié (GAR_TAILLEUR_FEMININ enrichi, GAR_NEW_LOOK tient lieu de robe corolle)
    for (const id of ['GAR_JUPE_ENTRAVEE', 'GAR_TRENCH', 'GAR_ROBE_JERSEY', 'GAR_PETITE_ROBE_NOIRE', 'GAR_ROBE_DE_STYLE', 'GAR_PYJAMA_PLAGE', 'GAR_BLOUSON_AVIATEUR', 'GAR_COSTUME_ZAZOU', 'GAR_BIKINI']) {
      expect(garmentIds).toContain(id);
    }
    // Sous-lot 4B — XXe siècle, seconde moitié
    for (const id of ['GAR_TAILLEUR_CHANEL', 'GAR_ROBE_SAC', 'GAR_JUPE_CRAYON', 'GAR_JEAN_DENIM', 'GAR_CABAN', 'GAR_ROBE_DISQUES', 'GAR_SAHARIENNE', 'GAR_ROBE_BOHEME', 'GAR_ROBE_BANDAGE', 'GAR_VESTE_DECONSTRUITE']) {
      expect(garmentIds).toContain(id);
    }
    // Sous-lot 3C — costumes régionaux et professionnels
    for (const id of ['GAR_COIFFE_BIGOUDENE', 'GAR_COSTUME_ARLESIENNE', 'GAR_COIFFE_ALSACIENNE', 'GAR_VESTE_CUISINIER', 'GAR_BLOUSE_BLANCHE', 'GAR_ROBE_AVOCAT', 'GAR_COSTUME_MARIN', 'GAR_TABLIER_ECOLIER']) {
      expect(garmentIds).toContain(id);
    }
    // Lot 7A — vestiaire masculin XVIe–XVIIIe
    for (const id of ['GAR_CAPE_RENAISSANCE', 'GAR_RHINGRAVE', 'GAR_RABAT', 'GAR_BOTTES_ENTONNOIR', 'GAR_CHAPEAU_FEUTRE_PLUMES', 'GAR_CRAVATE_STEINKERQUE', 'GAR_ROBE_DE_CHAMBRE', 'GAR_CHEMISE_JABOT']) {
      expect(garmentIds).toContain(id);
    }
    // Lot 7B — vestiaire masculin XIXe
    for (const id of ['GAR_BICORNE', 'GAR_HABIT_COUR_EMPIRE', 'GAR_REDINGOTE_ROMANTIQUE', 'GAR_PANTALON_SOUS_PIEDS', 'GAR_LAVALLIERE', 'GAR_MACFARLANE', 'GAR_CHAPEAU_CLAQUE', 'GAR_CANNE']) {
      expect(garmentIds).toContain(id);
    }
    // Lot 7C — vestiaire masculin et mixte XXe–XXIe
    for (const id of ['GAR_BLAZER', 'GAR_DUFFLE_COAT', 'GAR_BLOUSON_MOTARD', 'GAR_TEE_SHIRT', 'GAR_VESTE_COL_MAO', 'GAR_BERET_BASQUE', 'GAR_ESPADRILLES', 'GAR_MOCASSINS', 'GAR_NOEUD_PAPILLON']) {
      expect(garmentIds).toContain(id);
    }
    // Lot 8A — vestiaire des enfants
    for (const id of ['GAR_ROBE_ENFANT', 'GAR_BOURRELET_LISIERES', 'GAR_MAILLOT_EMMAILLOTAGE', 'GAR_ROBE_BAPTEME', 'GAR_TENUE_COMMUNION', 'GAR_CULOTTE_COURTE', 'GAR_BARBOTEUSE', 'GAR_UNIFORME_SCOUT', 'GAR_ROBE_SMOCKS']) {
      expect(garmentIds).toContain(id);
    }
    // Lot 8B — costumes régionaux
    for (const id of ['GAR_COSTUME_GARDIAN', 'GAR_CHUPENN', 'GAR_BRAGOU_BRAZ', 'GAR_BERGER_LANDAIS', 'GAR_BONNET_CAUCHOIS', 'GAR_CHAPEAU_BRESSAN', 'GAR_SABOTS', 'GAR_FRONTIERE_SAVOYARDE']) {
      expect(garmentIds).toContain(id);
    }
    expect(HISTORICAL_GARMENTS.filter((g) => g.category === 'accessoires').length).toBeGreaterThanOrEqual(8);
  });

  it('doit inclure les créateurs majeurs de la mode française', () => {
    const designerNames = HISTORICAL_DESIGNERS.map((d) => d.name);
    expect(designerNames).toContain('Rose Bertin');
    expect(designerNames).toContain('Charles Frederick Worth');
    expect(designerNames).toContain('Jeanne Paquin');
    expect(designerNames).toContain('Paul Poiret');
    expect(designerNames).toContain('Coco Chanel (Gabrielle Chanel)');
    expect(designerNames).toContain('Madeleine Vionnet');
    expect(designerNames).toContain('Christian Dior');
    expect(designerNames).toContain('Yves Saint Laurent');
    expect(designerNames).toContain('André Courrèges');
    expect(designerNames).toContain('Jean Paul Gaultier');
    expect(designerNames).toContain('Simon Porte Jacquemus');
    expect(designerNames).toContain('Marine Serre');
    // Sous-lot 6A — grands créateurs absents (XIXe – milieu du XXe siècle)
    for (const name of ['Jacques Doucet', 'Callot Sœurs', 'John Redfern & Charles Poynter Redfern', 'Mariano Fortuny', 'Lucien Lelong', 'Marcel Rochas', 'Nina Ricci', 'Robert Piguet', 'Jacques Fath',
      // Sous-lot 6B — métiers d'art & créateurs contemporains
      'Caroline Reboux', 'Roger Vivier', 'Christian Louboutin', 'Maison Lesage (Albert et François Lesage)', 'René Gruau', 'Hedi Slimane',
      // Sous-lot 6C — créateurs de la 2e vague (Jalon 3)
      'Edward Molyneux', 'Jacques Heim', 'Jacques Griffe', 'Jean Dessès', 'Guy Laroche', 'Emanuel Ungaro', 'Nicolas Ghesquière', 'Phoebe Philo']) {
      expect(designerNames).toContain(name);
    }
  });

  it('doit avoir des modèles anatomiques avec points d\'intérêt interactifs', () => {
    expect(ANATOMY_MODELS.length).toBeGreaterThanOrEqual(4);
    ANATOMY_MODELS.forEach((model) => {
      expect(model.hotspots.length).toBeGreaterThanOrEqual(5);
    });
  });

  it('doit comporter des questions de quiz avec index de réponse valide', () => {
    expect(QUIZ_QUESTIONS.length).toBeGreaterThanOrEqual(15);
    QUIZ_QUESTIONS.forEach((q) => {
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanation).toBeTruthy();
    });
  });

  it('le moteur de recherche doit trouver des résultats pertinents', () => {
    const resCrinoline = searchEncyclopedia('crinoline');
    expect(resCrinoline.length).toBeGreaterThan(0);

    const resDior = searchEncyclopedia('Dior');
    expect(resDior.length).toBeGreaterThan(0);

    const resPanier = searchEncyclopedia('panier');
    expect(resPanier.length).toBeGreaterThan(0);

    // Vestiaire masculin (sous-lot 1A) et synonymes d'époque
    expect(searchEncyclopedia('pourpoint').some((r) => r.id === 'GAR_POURPOINT')).toBe(true);
    expect(searchEncyclopedia('trousses').some((r) => r.id === 'GAR_HAUT_DE_CHAUSSES')).toBe(true);
    expect(searchEncyclopedia('riding coat').some((r) => r.id === 'GAR_REDINGOTE_MASCULINE')).toBe(true);
    expect(searchEncyclopedia('morning coat').some((r) => r.id === 'GAR_JAQUETTE')).toBe(true);
    expect(searchEncyclopedia('mantua').some((r) => r.id === 'GAR_ROBE_MANTOUE')).toBe(true);
    // Le smoking masculin reste distinct du Smoking féminin d'YSL
    expect(searchEncyclopedia('tuxedo').some((r) => r.id === 'GAR_SMOKING_MASCULIN')).toBe(true);
    expect(searchEncyclopedia('bowler').some((r) => r.id === 'GAR_CHAPEAU_MELON')).toBe(true);
    expect(searchEncyclopedia('stiletto').some((r) => r.id === 'GAR_STILETTO')).toBe(true);
    expect(searchEncyclopedia('sneakers').some((r) => r.id === 'GAR_BASKETS')).toBe(true);
    expect(searchEncyclopedia('tights').some((r) => r.id === 'GAR_COLLANT')).toBe(true);
    expect(searchEncyclopedia('merry widow').some((r) => r.id === 'GAR_GUEPIERE')).toBe(true);
    expect(searchEncyclopedia('lacoste').some((r) => r.id === 'GAR_POLO_LACOSTE')).toBe(true);
    expect(searchEncyclopedia('gavroche').some((r) => r.id === 'GAR_CASQUETTE_OUVRIERE')).toBe(true);
    expect(searchEncyclopedia('tuyau de poele').some((r) => r.id === 'GAR_HAUT_DE_FORME')).toBe(true);
  });

  it('doit garantir une symétrie bidirectionnelle stricte Period <-> Garment et Period <-> Designer', () => {
    const periodMap = new Map(HISTORICAL_PERIODS.map((p) => [p.id, p]));
    const garmentMap = new Map(HISTORICAL_GARMENTS.map((g) => [g.id, g]));
    const designerMap = new Map(HISTORICAL_DESIGNERS.map((d) => [d.id, d]));

    HISTORICAL_PERIODS.forEach((p) => {
      p.garmentIds.forEach((gId) => {
        const g = garmentMap.get(gId);
        expect(g, `Garment ${gId} référencé par ${p.id} doit exister`).toBeDefined();
        expect(g!.periodIds).toContain(p.id);
      });
      p.designerIds.forEach((dId) => {
        const d = designerMap.get(dId);
        expect(d, `Designer ${dId} référencé par ${p.id} doit exister`).toBeDefined();
        expect(d!.periodIds).toContain(p.id);
      });
    });

    HISTORICAL_GARMENTS.forEach((g) => {
      g.periodIds.forEach((pId) => {
        const p = periodMap.get(pId);
        expect(p, `Period ${pId} référencée par ${g.id} doit exister`).toBeDefined();
        expect(p!.garmentIds).toContain(g.id);
      });
    });

    HISTORICAL_DESIGNERS.forEach((d) => {
      d.periodIds.forEach((pId) => {
        const p = periodMap.get(pId);
        expect(p, `Period ${pId} référencée par ${d.id} doit exister`).toBeDefined();
        expect(p!.designerIds).toContain(d.id);
      });
    });
  });

  it('doit couvrir toutes les zones anatomiques dans les surlignages vectoriels de SilhouetteFigure', () => {
    const supportedHighlightZones = new Set([
      'coiffure',
      'col',
      'manches',
      'corsage',
      'corset',
      'taille',
      'structure',
      'jupe',
      'chaussures',
    ]);
    ANATOMY_MODELS.forEach((model) => {
      model.hotspots.forEach((spot) => {
        expect(
          supportedHighlightZones.has(spot.zone),
          `Zone ${spot.zone} non couverte dans SilhouetteFigure`
        ).toBe(true);
      });
    });
  });

  it('doit attribuer à chaque pièce un public (femme, homme, enfant) cohérent', () => {
    const byId = new Map(HISTORICAL_GARMENTS.map((g) => [g.id, g]));
    HISTORICAL_GARMENTS.forEach((g) => {
      expect(g.audience.length, `${g.id} sans public`).toBeGreaterThan(0);
      g.audience.forEach((a) => expect(['femme', 'homme', 'enfant']).toContain(a));
    });
    // repères : masculin, féminin, mixte et enfantin
    expect(byId.get('GAR_POURPOINT')?.audience).toEqual(['homme']);
    expect(byId.get('GAR_CORSET')?.audience).toEqual(['femme']);
    expect(byId.get('GAR_MARINIERE')?.audience).toEqual(['femme', 'homme']);
    expect(byId.get('GAR_COSTUME_MARIN')?.audience).toEqual(['enfant']);
    const count = (a: string) => HISTORICAL_GARMENTS.filter((g) => g.audience.includes(a as never)).length;
    expect(count('femme')).toBe(122);
    expect(count('homme')).toBe(75);
    expect(count('enfant')).toBe(14);
  });

  it('doit respecter les effectifs exacts du corpus (22 périodes, 175 vêtements, 58 créateurs, 13 silhouettes)', () => {
    expect(HISTORICAL_PERIODS).toHaveLength(22);
    expect(HISTORICAL_GARMENTS).toHaveLength(175);
    expect(HISTORICAL_DESIGNERS).toHaveLength(58);
    expect(SILHOUETTE_DEFINITIONS).toHaveLength(13);
  });
});
