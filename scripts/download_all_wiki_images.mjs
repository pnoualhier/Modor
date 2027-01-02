import fs from 'fs';
import path from 'path';
import https from 'https';

const TARGET_DIR = path.resolve('public/images/historical');

// Manifeste synchronisé des 222 ressources photographiques patrimoniales (Wikimedia Commons)
// Les 6 schémas pédagogiques vectoriels (vertugadin, panier, tournure, costume slim, Chiquito, costume fluide : *_schema.svg)
// sont des diagrammes pédagogiques originaux maintenus localement dans public/images/historical/.
const IMAGES_TO_DOWNLOAD = [
  // === PÉRIODES HISTORIQUES (22 planches) ===
  {
    filename: 'marguerite_valois.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Reine_Marguerite_de_Valois.jpg'
  },
  {
    filename: 'baroque_fontange.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Madame_de_Montespan_Pierre_Mignard_Studio.JPG'
  },
  {
    filename: 'robe_francaise_met.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Madame_de_Pompadour.jpg'
  },
  {
    filename: 'madame_recamier.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Madame_R%C3%A9camier_painted_by_Jacques-Louis_David_in_1800.jpg'
  },
  {
    filename: 'imperatrice_josephine.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Baron_Fran%C3%A7ois_G%C3%A9rard_-_Jos%C3%A9phine_in_coronation_costume_-_Google_Art_Project.jpg'
  },
  {
    filename: 'romantisme_gigot.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Louis_Hersent_-_Marie-Am%C3%A9lie_de_Bourbon,_princesse_des_Deux-Siciles,_reine_des_Fran%C3%A7ais.jpg'
  },
  {
    filename: 'imperatrice_eugenie_winterhalter.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Winterhalter_Franz_Xavier_The_Empress_Eugenie_Surrounded_by_her_Ladies_in_Waiting.jpg'
  },
  {
    filename: 'robe_tournure_worth.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ensemble_MET_26.371b-d_threequarter_front_CP4.jpg'
  },
  {
    filename: 'paquin_1895.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ball_gown_MET_147327.jpeg'
  },
  {
    filename: 'doucet_1905.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Evening_dress_MET_59.129.7a-b_CP2.jpg'
  },
  {
    filename: 'gazette_bonton_1913.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gazette_du_Bon_Ton_fashion_plate_1914.jpg'
  },
  {
    filename: 'chanel_1926.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Designs_by_Chanel_and_Myrbor_-_Harper%27s_Bazar_1925-09.jpg'
  },
  {
    filename: 'vionnet_1935.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Madeleine_Vionnet_evening_gown_in_ombr%C3%A9_silk_chiffon_crepe,_c1932_01.jpg'
  },
  {
    filename: 'dior_new_look_1947.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Christian_Dior_(Moscow_exhibition,_2011)_26.jpg'
  },
  {
    filename: 'givenchy_1954.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Givenchy_dress_from_spring-summer_collection_of_1953.jpg'
  },
  {
    filename: 'ysl_mondrian_1965.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mondriaanmode_door_Yves_Saint_Laurent_(1966).jpg'
  },
  {
    filename: 'ysl_saharienne_1970.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/1968-1970_Yves_Saint_Laurent_designs;_(Mus%C3%A9e_national_d%27art_moderne,_Paris).jpg'
  },
  {
    filename: 'gaultier_corset_1984.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gaultier_Cone_bra.jpg'
  },
  {
    filename: 'margiela_1996.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/1997_Maison_Martin_Margiela_white_dress_and_red_coat,_Winter_1997-98_collection_2.jpg'
  },
  {
    filename: 'dior_galliano_2003.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/1998_pink_ensemble_by_John_Galliano_for_Dior.jpg'
  },
  {
    filename: 'jacquemus_2019.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Exploring_at_Paris_Fashion_Week_AW17_(Unsplash).jpg'
  },
  {
    filename: 'marine_serre_2023.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Marine_Serre_-_Awakened_Icon_-_Amor_Fati_SS_2021.jpg'
  },

  // === VÊTEMENTS & STRUCTURES (34 planches) ===
  {
    filename: 'vertugadin_wiki.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Anne_of_Denmark_Gheeraerts.jpg'
  },
  {
    filename: 'fraise_renaissance.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fran%C3%A7ois_Clouet_-_Elisabeth_of_Austria_(ca._1571)_-_Google_Art_Project.jpg'
  },
  {
    filename: 'corps_baleine_mad.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corps_d%27habit_de_cour,_1920.1.1870(1).jpg'
  },
  {
    filename: 'robe_francaise_detail.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Robe_%C3%A0_la_Fran%C3%A7aise_MET_DT4364.jpg'
  },
  {
    filename: 'robe_anglaise_galliera.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Robe_%C3%A0_l%27Anglaise.jpg'
  },
  {
    filename: 'panier_wiki.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Panniers_1.jpg'
  },
  {
    filename: 'robe_empire_met.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Merry-Joseph_Blondel_-_Felicite-Louise-Julie-Constance_de_Durfort.jpg'
  },
  {
    filename: 'manche_gigot_detail.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ferdinand_Georg_Waldm%C3%BCller_-_Der_Notar_Dr._Josef_August_Eltz_mit_seiner_Gattin_Caroline,_geb._Schaumburg,_und_den_acht_Kindern_in_Ischl_-_2567_-_%C3%96sterreichische_Galerie_Belvedere.jpg'
  },
  {
    filename: 'crinoline_cage_archive.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cage_crinoline_MET_1976.208.9_S.jpg'
  },
  {
    filename: 'tournure_wiki.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bustle_c._1885.jpg'
  },
  {
    filename: 'corset_1890_galliera.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corset_MET_DT200606.jpg'
  },
  {
    filename: 'jupon_dentelle.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Petticoat_MET_50.10.17_CP4.jpg'
  },
  {
    filename: 'robe_belle_epoque_detail.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ball_gown_MET_67.110.182a-b_threequarter_front_CP4.jpg'
  },
  {
    filename: 'robe_garconne_1925.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Louise_Brooks_ggbain_32453u_crop.jpg'
  },
  {
    filename: 'robe_charleston_perles.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Halflange_mouwloze_avondjapon_van_goudkant_en_lam%C3%A9_in_de_rok_uitlopend_tot_een_koperrode_kleur,_met_een_verlaagde_taille,_objectnr_20846(1).JPG'
  },
  {
    filename: 'robe_biais_vionnet.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vionnet_evening_gown,_embroidered_silk_net,_1931.jpg'
  },
  {
    filename: 'dior_bar_archive.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pink_silk_dress_by_Christian_Dior,_Paris,_Spring_1948.jpg'
  },
  {
    filename: 'tailleur_chanel_1954.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Suit_by_Coco_Chanel,_c._1955,_wool,_silk_-_Mus%C3%A9e_de_la_mode_-_Montreal,_Canada_-_DSC07028.jpg'
  },
  {
    filename: 'ysl_smoking_1966.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yves_St_Laurent_le_smoking_at_deYoung_Museum_San_Francisco.jpg'
  },
  {
    filename: 'courreges_minijupe_1965.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Andr%C3%A9_Courr%C3%A8ges_dress_and_coat,_c.1966.jpg'
  },
  {
    filename: 'flare_pants_70s.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Spijkerbroek_van_blauw_katoenen_denim_met_wijd_uitlopende_pijpen,_%E2%80%9CWrangler%E2%80%9D,_objectnr_25676.JPG'
  },
  {
    filename: 'montana_power_suit_1984.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/1980_Yves_Saint_Laurent_RIve_Gauche_black_satin_pantsuit,_gold_guipure_lace_trim_02.jpg'
  },
  {
    filename: 'robe_volante_met.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Robe_Volante_MET_DP230975.jpg'
  },
  {
    filename: 'casaquin_xviii_risd.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/French_Casaquin_-_RISD_Museum.jpg'
  },
  {
    filename: 'chemise_a_la_reine_vigee.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/MA-Lebrun.jpg'
  },
  {
    filename: 'redingote_feminine_1790.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Woman%27s_Coat_(redingote)_LACMA_M.57.24.9.jpg'
  },
  {
    filename: 'spencer_empire_met.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Spencer_MET_1983.84_F.jpg'
  },
  {
    filename: 'tea_gown_1900_met.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tea_gown_MET_CI44.122dig.jpg'
  },
  {
    filename: 'pelisse_empire_met.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pelisse_MET_2002.249_F.jpg'
  },
  {
    filename: 'costume_cycliste_1895.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Courses_et_bicyclettes,_Luchon,_TRU_C_35_-_Fonds_Trutat.jpg'
  },
  {
    filename: 'jupe_culotte_1911_auteuil.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Auteuil,_19-2-11,_les_jupes-culottes_(nouvelle_mode_pour_les_femmes)_-_btv1b53111301q.jpg'
  },
  {
    filename: 'robe_fourreau_1955.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cocktail_dress_MET_1979.424.4_F.jpg'
  },
  {
    filename: 'robe_trapeze_1958.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yves_St_Laurent_early_gown_deYoung_Museum_San_Francisco.jpg'
  },
  {
    filename: 'robe_portefeuille_dvf.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Diane_von_F%C3%BCrstenberg_wrap_dress_display_at_LACMA_04.jpg'
  },

  // === CRÉATEURS & CRÉATRICES (30 portraits/créations) ===
  {
    filename: 'rose_bertin_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rose_Bertin_Trinquesse.png'
  },
  {
    filename: 'charles_frederick_worth.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Charles_Fr%C3%A9d%C3%A9ric_Worth.jpg'
  },
  {
    filename: 'jeanne_paquin_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Madame_Paquin,_c.1915.png'
  },
  {
    filename: 'paul_poiret_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Paulpoiret.jpg'
  },
  {
    filename: 'coco_chanel_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Coco_Chanel_in_Los_Angeles,_1931_(cropped).jpg'
  },
  {
    filename: 'madeleine_vionnet_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/DUNAND_Jules_John_-_MADELEINE_VIONNET.jpg'
  },
  {
    filename: 'schiaparelli_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/%22Portrait_d%27Elsa_Schiaparelli%22_de_J._Dunand_(mus%C3%A9e_des_arts_d%C3%A9coratifs,_Paris).jpg'
  },
  {
    filename: 'christian_dior_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Christian_Dior_1954.jpg'
  },
  {
    filename: 'pierre_balmain_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pierre_Balmain_and_Ruth_Ford,_photographed_by_Carl_Van_Vechten,_November_9,_1947.jpg'
  },
  {
    filename: 'hubert_givenchy_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hubert_de_Givenchy_in_Beverly_Hills,_1978.jpg'
  },
  {
    filename: 'yves_saint_laurent_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Yves_Saint-Laurent_at_his_old_studio_of_the_same_name,_1961_(cropped).jpg'
  },
  {
    filename: 'andre_courreges_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Andr%C3%A9_Courr%C3%A8ges.jpg'
  },
  {
    filename: 'thierry_mugler_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Manfred_Thierry_Mugler.jpg'
  },
  {
    filename: 'jean_paul_gaultier_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jean_Paul_Gaultier_im_Schwuz_am_17-Mar-2015_arte_2.jpg'
  },
  {
    filename: 'karl_lagerfeld_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Karl_Lagerfeld_2014.jpg'
  },
  {
    filename: 'simon_jacquemus_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Simon_Porte_Jacquemus,_2015_at_the_Paris_Fashion_Week_Spring.jpg'
  },
  {
    filename: 'louis_hippolyte_leroy_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/En_t%C3%AAte_Leroy_1807.jpg'
  },
  {
    filename: 'jean_patou_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jean_Patou.jpg'
  },
  {
    filename: 'sonia_rykiel_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sonia_Rykiel_.jpg'
  },
  {
    filename: 'kenzo_takada_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kenzo_Takada_cropped_2_Kenzo_Takada_20170310.jpg'
  },
  {
    filename: 'jeanne_lanvin_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Dufau_portrait_de_Jeanne_Lanvin.jpg'
  },
  {
    filename: 'madame_gres_creation.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/1975_Robe_du_soir_de_Gr%C3%A8s_(Palais_Galliera,_Paris).jpg'
  },
  {
    filename: 'cristobal_balenciaga_creation.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Balenciaga_Museoa_exhibit_04.JPG'
  },
  {
    filename: 'pierre_cardin_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pierre_Cardin_2010.jpg'
  },
  {
    filename: 'paco_rabanne_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/French_couturier_Paco_Rabanne_visited_Kyiv_in_2006.jpg'
  },
  {
    filename: 'azzedine_alaia_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/AzzedineAlaia_Beaux_Arts_Tunis.jpg'
  },
  {
    filename: 'christian_lacroix_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Christian_Lacroix_-_2018_(cropped).jpg'
  },
  {
    filename: 'chantal_thomass_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chantal_Thomas_en_novembre_2011.jpg'
  },
  {
    filename: 'issey_miyake_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Issey_Miyake_Tokyo_2016.jpg'
  },
  {
    filename: 'jean_charles_de_castelbajac_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Portrait_Jean-Charles_de_Castelbajac_by_Nicola_Pianalto.jpg'
  },
  // === SOUS-LOT 1A — VESTIAIRE MASCULIN XVIe–XVIIIe (8 clichés, redimensionnés à 1600 px max, JPEG q80) ===
  {
    filename: 'pourpoint_livrustkammaren_1620.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tr%C3%B6ja_-_Livrustkammaren_-_2673.tif?width=2000'
  },
  {
    filename: 'haut_de_chausses_charles_ix_clouet.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fran%C3%A7ois_Clouet_-_Portrait_of_King_Charles_IX_of_France,_full_portrait.jpg?width=2000'
  },
  {
    filename: 'justaucorps_estampe_rijksmuseum.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vrouw_in_manteau_en_man_in_justaucorps,_RP-P-2009-2066.jpg?width=2000'
  },
  {
    filename: 'culotte_rijksmuseum_1750.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pak_jas,_kniebroek_en_mouwvest_Kniebroek,_nauwsluitend,_met_klepsluiting_en_bandjes_met_gespsluiting_onder_de_knie,_van_een_complex_zijden_weefsel_met_een_wit_fond_waarop_(oorspronkelijk)_zwarte_en_goudgele_bloemen_met_,_BK-NM-8553.jpg?width=2000'
  },
  {
    filename: 'habit_francaise_met.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Suit_MET_DT207687.jpg?width=2000'
  },
  {
    filename: 'gilet_brode_rijksmuseum_1770.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vest_van_cr%C3%A8me_satijn,_met_geborduurd_floraal_strooimotief_in_bruin,_cr%C3%A8me_en_groen_en_fijne_bloem-_en_bladranken_in_br,_BK-NM-4472.jpg?width=2000'
  },
  {
    filename: 'redingote_masculine_1791.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Het_eerste_modetijdschrift_Journal_de_la_Mode_et_du_Go%C3%BBt,_25_janvier_1791,_34e_cahier,_pl._1_en_2,_RP-P-2009-2241.jpg?width=2000'
  },
  {
    filename: 'sans_culotte_boilly_chenard.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Louis-L%C3%A9opold_Boilly_Le_chanteur_Simon_Chenard_en_costume_de_sans-culotte.jpg?width=2000'
  },
  // === SOUS-LOT 1B — MASCULIN XIXe & GRANDES ROBES FÉMININES (8 clichés, 1600 px max, JPEG q80) ===
  {
    filename: 'frac_costume_parisien_1810.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Journal_des_Dames_et_des_Modes,_Costume_Parisien,_10_ao%C3%BBt_1810,_(1079)_Gilet_crois%C3%A9_(..),_RP-P-2009-2411.jpg?width=2000'
  },
  {
    filename: 'costume_trois_pieces_hallwyl_1912.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/KOSTYM_(kavaj-)_Best%C3%A5ende_av_kavaj,_v%C3%A4st_och_byxor_-_Hallwylska_museet_-_89323.tif?width=2000'
  },
  {
    filename: 'jaquette_hallwyl.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/KOSTYM_(jaquette-)_Best%C3%A5ende_av_jaquette,_v%C3%A4st_och_byxor_-_Hallwylska_museet_-_89322.tif?width=2000'
  },
  {
    filename: 'smoking_jacket_met_1855.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Smoking_jacket_MET_C.I.63.7.1_F.jpg?width=2000'
  },
  {
    filename: 'grand_habit_marie_antoinette_gautier_dagoty.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Marie-Antoinette%3B_koningin_der_Fransen.jpg?width=2000'
  },
  {
    filename: 'robe_mantoue_met_1708.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mantua_MET_DT6539.jpg?width=2000'
  },
  {
    filename: 'robe_bal_crinoline_pingat_met.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ball_gown_MET_260130.jpg?width=2000'
  },
  {
    filename: 'robe_princesse_vam_1878.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Princess_line_dress,_1878.jpg?width=2000'
  },
  // === SOUS-LOT 2A — COIFFURES & CHAPEAUX (8 clichés, 1600 px max, JPEG q80) ===
  {
    filename: 'perruque_in_folio_rigaud_1701.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hyacinthe_Rigaud_-_Louis_XIV,_roi_de_France_(1638-1715).jpg?width=2000'
  },
  {
    filename: 'fontange_rijksmuseum_1703.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vier_vrouwenhoofden_in_verschillende_standen,_met_fontange_Studiebladen_met_modeverschijnselen_(serietitel),_RP-P-1944-436.jpg?width=2000'
  },
  {
    filename: 'tricorne_met_xviiie.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tricorne_MET_260003.jpg?width=2000'
  },
  {
    filename: 'haut_de_forme_met_1835.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Top_hat_MET_21.387_CP1.jpg?width=2000'
  },
  {
    filename: 'capote_romantique_met_1830.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bonnet_MET_DT1696.jpg?width=2000'
  },
  {
    filename: 'chapeau_melon_besson_galliera_1865.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chapeau_melon,_1987.119.15.jpg?width=2000'
  },
  {
    filename: 'chapeau_belle_epoque_demay_galliera_1910.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chapeau,_2008.29.80.jpg?width=2000'
  },
  {
    filename: 'chapeau_cloche_poiret_met_1923.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cloche_MET_67.110.26_CP3.jpg?width=2000'
  },
  // === SOUS-LOT 2B — CHAUSSURES & BOTTES (8 clichés, 1600 px max, JPEG q80) ===
  {
    filename: 'talons_rouges_met_1690.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Shoes_MET_DT2630.jpg?width=2000'
  },
  {
    filename: 'bottine_galliera_1869.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bottine,_1969.91.12.jpg?width=2000'
  },
  {
    filename: 'richelieu_oxfords_met_1890.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Oxfords_MET_71.34.14a-b_CP2.jpg?width=2000'
  },
  {
    filename: 'stiletto_corbeau_museum_rotterdam.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Paar_rode_pumps,_hoge_stiletto_hak,_%E2%80%9CCorbeau%E2%80%9D,_objectnr_87057-1-2.JPG?width=2000'
  },
  {
    filename: 'ballerines_galliera_1842.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Paire_de_ballerines,_Paris_Mus%C3%A9es_20230903114530.jpg?width=2000'
  },
  {
    filename: 'bottes_go_go_courreges_1965.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Go-go_boots_by_Andre_Courreges,_1965.jpg?width=2000'
  },
  {
    filename: 'baskets_converse_all_star.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Converse_All_Star_High_White_(4649858686).jpg?width=2000'
  },
  {
    filename: 'tabi_margiela.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tabi_shoes_modern_(margiela).png?width=2000'
  },
  {
    filename: 'pantalette_nga_1937.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Edith_Towner,_Pantalette,_c._1937,_NGA_13412.jpg?width=2000'
  },
  {
    filename: 'chemise_de_jour_met_1800.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chemise_MET_65.273.1_front_CP4.jpg?width=2000'
  },
  {
    filename: 'cache_corset_met_1870.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corset_cover_MET_1973.195.21_F.jpg?width=2000'
  },
  {
    filename: 'soutien_gorge_poiret_galliera_1920.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Soutien-gorge,_2005.8.12(2).jpg?width=2000'
  },
  {
    filename: 'gaine_corselet_amsterdam_1960.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corselet,_objectnr_KA_20278.tif?width=2000'
  },
  {
    filename: 'guepiere_momu_1950.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Corselet_(ST656_3_01)-_Kostuum_-_Onderkleding_-_MoMu_Antwerp.jpg?width=2000'
  },
  {
    filename: 'bas_nylon_cervin.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cervin-bas-nylon-couture.jpg?width=2000'
  },
  {
    filename: 'collant_tricot.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Knitted_folklike_sheer_to_waist_net_tights_with_ajour_pattern_in_the_colour_white.jpg?width=2000'
  },
  {
    filename: 'carmagnole_lesueur_carnavalet.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Trois_projets_de_costumes_masculins_et_muscadin_en_carmagnole._D.9089.jpg?width=2000'
  },
  {
    filename: 'blouse_cezanne_joueurs_de_cartes.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cezanne_The_Card_Players_Barnes.jpg?width=2000'
  },
  {
    filename: 'bleus_de_travail_musee_poste.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Veste_et_pantalon_bleus.jpg?width=2000'
  },
  {
    filename: 'casquette_gavroche.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Casquette_de_type_Gavroche_sur_un_porte-manteau_(16187219968).jpg?width=2000'
  },
  {
    filename: 'mariniere_marine_nationale.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Marini%C3%A8re_de_la_Marine_nationale.JPG?width=2000'
  },
  {
    filename: 'costume_bain_laine_met_1890.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bathing_suit_MET_1975.227.6_B.jpg?width=2000'
  },
  {
    filename: 'tenue_tennis_lenglen.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lenglen_-_Le_Tennis_(page_10_crop).jpg?width=2000'
  },
  {
    filename: 'polo_lacoste_1990.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vintage_90%27s_Lacoste_Polo_Shirt.jpg?width=2000'
  },
  {
    filename: 'jacques_doucet_cappiello_1903.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Caricature_of_Jacques_Doucet_by_Leonetto_Cappiello,_1903.jpg?width=2000'
  },
  {
    filename: 'mariano_fortuny_autoportrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/(Venice)_Self-Portrait_by_Mariano_Fortuny_y_Madrazo_-_Fortuny_Museum.jpg?width=2000'
  },
  {
    filename: 'lucien_lelong_1925.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lucien_Lelong_in_1925.tif?width=2000'
  },
  {
    filename: 'jacques_fath_1950.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jacques_Fath_with_wife_1950.jpg?width=2000'
  },
  {
    filename: 'caroline_reboux_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Milliner_Caroline_Reboux.jpg?width=2000'
  },
  {
    filename: 'roger_vivier_dior_souliers.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Roger_Vivier.jpg?width=2000'
  },
  {
    filename: 'christian_louboutin_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Christian_Louboutin.jpg?width=2000'
  },
  {
    filename: 'lesage_broderie_ysl_van_gogh_1988.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/1988_Yves_Saint_Laurent_Jacket,_%22Homage_to_Vincent_van_Gogh%22_(Mus%C3%A9e_Yves_Saint_Laurent,_Paris).jpg?width=2000'
  },
  {
    filename: 'hedi_slimane_portrait.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hedi_Slimane_in_2015.jpg?width=2000'
  },
  {
    filename: 'jean_baggy_ecko.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zwarte_korte_jeans,_baggy_fit_model,_merk_Ecko_Unlimited,_objectnr_86904-2(1).JPG?width=2000'
  },
  {
    filename: 'pantalon_cargo.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cargo_pants_001.jpg?width=2000'
  },
  {
    filename: 'jean_taille_basse_2000s.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Low-rise_jeans_in_the_mid-2000s.jpg?width=2000'
  },
  {
    filename: 'streetwear_luxe_abloh_2019.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Virgil_Abloh_Paris_Fashion_Week_Autumn_Winter_2019.jpg?width=2000'
  },
  {
    filename: 'piece_upcyclee_from_somewhere_2012.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/2012_From_Somewhere_%22Unity_dress%22_made_using_Speedo_Fastskin_offcuts_02.jpg?width=2000'
  },
  {
    filename: 'edward_molyneux_abbe_1922.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Molyneux-ByAbbe-1922.jpg?width=2000'
  },
  {
    filename: 'jean_desses_van_de_poll.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Patron_Jean_Dess%C3%A8s_feliciteert_Mademoiselle_Colette,_de_winnares_van_de_mooiste_,_Bestanddeelnr_254-0167.jpg?width=2000'
  },
  {
    filename: 'emanuel_ungaro_2009.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Emanuel_Ungaro_2009.JPG?width=2000'
  },
  {
    filename: 'robe_polonaise_met_1976.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Robe_%C3%A0_la_Polonaise_MET_1976.146ab_TQ.jpg?width=2000'
  },
  {
    filename: 'levite_gallerie_modes_1780.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gallerie_des_Modes_et_Costumes_Fran%C3%A7ais,_1780,_jj_197_L%C3%A9vite_simple_vue_par_derri%C3%A8r_(..),_RP-P-2009-2113.jpg?width=2000'
  },
  {
    filename: 'toilette_bal_la_mode_1830.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/La_Mode,_1830,_Pl._105_Toilette_de_Bal,_RP-P-2009-3027.jpg?width=2000'
  },
  {
    filename: 'garibaldi_chemise_rouge_scarpelli.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Garibaldi_and_his_wife,_Anita,_defending_Rome_in_1849.jpg?width=2000'
  },
  {
    filename: 'robe_visite_pingat_1872.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Visiting_dress_MET_25.200ab_F.jpg?width=2000'
  },
  {
    filename: 'robe_promenade_pingat_1888.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Promenade_dress_MET_70.53.1_(2440).jpeg?width=2000'
  },
  {
    filename: 'chemisier_shirtwaist_1910s.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Historic_Fashion_-_1910s_-_49233107183.jpg?width=2000'
  },
  {
    filename: 'robe_delphos_fortuny.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Delphos_dress_-_Mariano_Fortuny_(38691635635).jpg?width=2000'
  },
  {
    filename: 'eventail_met_xviii.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fan_MET_CI55.43.21.jpg?width=2000'
  },
  {
    filename: 'eventail_assignats_met_1795.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Fan_Design_with_Republican_Assignats_(French_Revolutionary_Money)_MET_DP881198.jpg?width=2000'
  },
  {
    filename: 'chale_cachemire_met_1860.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Shawl_MET_84.114.3_CP4.jpg?width=2000'
  },
  {
    filename: 'reticule_met_1800s.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Reticule_MET_82.164.1_CP4.jpg?width=2000'
  },
  {
    filename: 'ombrelle_met_1860s.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Parasol_MET_DP272976.jpg?width=2000'
  },
  {
    filename: 'sac_kelly_crocodile.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Red_Crocodile_Kelly_Bag.jpg?width=2000'
  },
  {
    filename: 'gants_soiree_bon_marche_1885.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Evening_gloves_MET_55.233.3a-b_CP1.jpg?width=2000'
  },
  {
    filename: 'jupe_entravee_barbier_1913.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Costumes_Parisiens_No.91_George_Barbier,_1913.JPG?width=2000'
  },
  {
    filename: 'trench_coat_aat_drawing.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Trench_coat.tif?width=2000'
  },
  {
    filename: 'robe_de_style_lanvin_1924.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Robe_de_Style_MET_DP144193.jpg?width=2000'
  },
  {
    filename: 'pyjama_plage_statelibqld.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/StateLibQld_1_197511_Woman_posing_at_the_seaside_in_her_beach_pyjamas,_1930-1940.jpg?width=2000'
  },
  {
    filename: 'blouson_aviateur_lindbergh.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Brown_Leather_Double_Breasted_Flight_Jacket_Belonging_to_Charles_Lindbergh_-_DPLA_-_cb7f8df8477f3c68022081ec8c3e5282_(page_10).jpg?width=2000'
  },
  {
    filename: 'costume_zazou_illustration.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Zazou_in_color.svg?width=2000'
  },
  {
    filename: 'robe_sac_balenciaga_1957.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/1957_Balenciaga_chemise_or_sack_dress,_black_boucl%C3%A9_wool_01.jpg?width=2000'
  },
  {
    filename: 'jupe_crayon_aat_drawing.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pencil_skirt.jpg?width=2000'
  },
  {
    filename: 'jean_levis_droit.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Spijkerbroek_van_gebleekt_blauw_katoenen_denim,_rechte_pijpen,_%E2%80%9CLevi%E2%80%99s%E2%80%9D,_objectnr_25678.JPG?width=2000'
  },
  {
    filename: 'caban_civil.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Modern-Civilian-Peacoat.png?width=2000'
  },
  {
    filename: 'robe_rabanne_rijksmuseum_1967.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Japon_bestaande_uit_matte_aluminium_platen_verbonden_met_dito_ogen,_BK-2019-13.jpg?width=2000'
  },
  {
    filename: 'saharienne_saint_laurent_1968.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Saint_Laurent_Rive_Gauche_%22Safari%22_jacket.jpg?width=2000'
  },
  {
    filename: 'tailleur_chanel_1965.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chanel_Haute_Couture_suit,_1965.jpg?width=2000'
  },
  {
    filename: 'veste_margiela_artisanal_2005.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/2005_Autumn-Winter_Maison_Margiela_%27Artisanal%27_jacket,_vintage_tweed_covered_with_crepe_bandages_03.jpg?width=2000'
  },
  {
    filename: 'coiffe_bigoudene_1940.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/050_Coiffe_bigoud%C3%A8ne_de_c%C3%A9r%C3%A9monie_(vers_1940).JPG?width=2000'
  },
  {
    filename: 'arlesienne_hesse_1842.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Alexandre_Hesse_-_Portrait_d%27une_Arl%C3%A9sienne_02.jpg?width=2000'
  },
  {
    filename: 'alsacienne_coiffe_liebich_1897.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Alsacienne_en_coiffe_(TR)_-_btv1b10212740h.jpg?width=2000'
  },
  {
    filename: 'costume_marin_holland_day_1906.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/%22Chug%22_in_sailor_suit,_standing_in_doorway_LCCN93510314.jpg?width=2000'
  },
  {
    filename: 'cape_bal_duc_de_joyeuse_1581.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Wedding_of_Duc_de_Joyeuse_with_Marguerite_de_Vaudemont_24_September_1581_French_school_1581_1582.jpg?width=2000'
  },
  {
    filename: 'chemise_jabot_met_1780.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Shirt_MET_24.430_CP4.jpg?width=2000'
  },
  {
    filename: 'rhingrave_ter_borch_suchtelen_1666.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Gerard_ter_Borch_the_Younger,_Gerhard_van_Suchtelen,_c._1666,_NGA_195615.jpg?width=2000'
  },
  {
    filename: 'rabat_portrait_olonne_rijksmuseum.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Portret_van_een_man,_misschien_Philippe_de_la_Tr%C3%A9mo%C3%AFlle_(geb._1596)._Graaf_van_Olonne_Rijksmuseum_SK-A-3744.jpeg?width=2000'
  },
  {
    filename: 'steinkerque_mlle_de_loube_1692.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Franse_prenten_propageren_Franse_mode_Mejuffrouw_De_Loube_in_jachtkostuum_Mademoiselle_de_Loube,_Fille_d%27honneur_de_madame,_en_habit_de_Chasse._(titel_op_object),_RP-P-2005-97.jpg?width=2000'
  },
  {
    filename: 'robe_de_chambre_met_1730.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Banyan_MET_C.I.53.74.7ab_F.jpg?width=2000'
  },
  {
    filename: 'bottes_entonnoir_bosse_1635.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/A_Frenchman,_Sword_in_Hand_MET_DP818281.jpg?width=2000'
  },
  {
    filename: 'chapeau_plumes_bosse_soldat.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/A_Soldier_on_Duty_MET_DP818056.jpg?width=2000'
  },
  {
    filename: 'habit_cour_met_1810.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Court_suit_MET_83.51.1a-c_front_CP4.jpg?width=2000'
  },
  {
    filename: 'bicorne_napoleon_musee_armee.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Paris_-_Mus%C3%A9e_de_l%27Arm%C3%A9e_-_Chapeau_ayant_appartenu_%C3%A0_Napol%C3%A9on_Bonaparte.jpg?width=2000'
  },
  {
    filename: 'redingote_journal_tailleurs_1838.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Journal_des_Marchands-Tailleurs,_d%C3%A9cembre_1838,_No._19,_RP-P-2009-3154.jpg?width=2000'
  },
  {
    filename: 'sous_pieds_journal_tailleurs_1845.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Journal_des_Marchands_Tailleurs,_juin_1845,_No._97,_RP-P-2009-3238.jpg?width=2000'
  },
  {
    filename: 'lavalliere_agricola_pollak_1835.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Portr%C3%A4t_Eduard_Agricola,_gezeichnet_von_Leopold_Pollak,_Rom_1835.jpg?width=2000'
  },
  {
    filename: 'macfarlane_inverness_missouri.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Man%27s_Black_Inverness_Cape_-_DPLA_-_74e87d0f292ab02f1e53aa44cc0cf7df_(page_1).jpg?width=2000'
  },
  {
    filename: 'chapeau_claque_met_1870.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Opera_hat_MET_CI50.5.2.jpg?width=2000'
  },
  {
    filename: 'canne_daguerreotype_met_1840.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/-Elderly_Man_Holding_Ivory-topped_Walking_Stick-_MET_DP700026.jpg?width=2000'
  },
  {
    filename: 'blazer_boutons_dores_2004.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Blazer.JPG?width=2000'
  },
  {
    filename: 'duffle_coat_royal_navy_1942.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/A_Royal_Navy_officer_using_a_sextant_aboard_a_destroyer_on_convoy_protection_duties,_1942._TR92.jpg?width=2000'
  },
  {
    filename: 'espadrilles_museum_rotterdam_1950.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Espadrilles_van_rood_linnen_geborduurd_met_geel,_wit_en_groen,_rijgveter_door_het_linnen,_touwzool_met_daaromheen_een_leren_rand,_objectnr_62631-1-2.JPG?width=2000'
  },
  {
    filename: 'mocassins_florsheim.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Florsheim_Shoes,_loafers.jpg?width=2000'
  },
  {
    filename: 'noeud_papillon_pantekoek_rijksmuseum.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Portret_van_A.F._Pantekoek,_RP-P-1911-221.jpg?width=2000'
  },
  {
    filename: 'perfecto_blouson_cuir.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Perfecto01.jpg?width=2000'
  },
  {
    filename: 'beret_ouvriers_mauleon_1909.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Maul%C3%A9on-Groupe_d%27Ouvriers_Sandaliers_(cropped).jpg?width=2000'
  },
  {
    filename: 'robe_enfant_louis_xiv_champaigne.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Reproduction_d%27un_portrait_de_Louis_XIV_enfant_par_P._de_Champaigne._CP1419.jpg?width=2000'
  },
  {
    filename: 'bourrelet_chariot_boucher.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Boucher_-_Le_Chariot_%C3%A0_roulettes.png?width=2000'
  },
  {
    filename: 'maillot_cosme_iii_sustermans.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Justus_sustermans,_ritratto_di_cosimo_III_in_fasce.JPG?width=2000'
  },
  {
    filename: 'robe_bapteme_met_xixe.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Christening_dress_MET_1974.259.12_F.jpg?width=2000'
  },
  {
    filename: 'communion_voisenon_1936_bnf.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/1ere_communion._Mahel_(Marie-H%C3%A9l%C3%A8ne)_%C3%A0_Voisenon,_1936_-_btv1b6904531c.jpg?width=2000'
  },
  {
    filename: 'scouts_villeneuve_sur_yonne_1930.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Scouts_de_VSY.jpg?width=2000'
  },
  {
    filename: 'robe_smocks_1941.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/GesmoktesKinderkleid.jpg?width=2000'
  },
  {
    filename: 'barboteuse_annees_1950.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Baby%27s_romper_suit,_c.1950s.jpg?width=2000'
  },
  {
    filename: 'gardian_saint_laurent_aigouze.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Saint-Laurent-d%27Aigouze_-_Camargue_horses_-_08.jpg?width=2000'
  },
  {
    filename: 'chupenn_conscrit_pontivy.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Conscrit_Breton_-_carte_postale_-_Pays_de_Pontivy_(Morbihan)_-_btv1b10106029v.jpg?width=2000'
  },
  {
    filename: 'bragou_braz_chateaulin_villard.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/163_Mus%C3%A9e_breton_Joseph_Villard_Homme_en_costume_de_Ch%C3%A2teaulin.JPG?width=2000'
  },
  {
    filename: 'berger_landais_echasses_1890.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Landais_sur_%C3%A9chasses_et_vaches_bretonnes.jpg?width=2000'
  },
  {
    filename: 'chapeau_bressan_agence_rol_1920.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Bressanes_(et)_M%C3%A2connaises_(en_costume_de_f%C3%AAte,_pr%C3%A8s_de_la_Sa%C3%B4ne,_15-8-20)_-_btv1b53053654x.jpg?width=2000'
  },
  {
    filename: 'sabotier_breton_rachou_1883.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/(Lavaur)_Le_Sabotier_breton_-_Henri_Rachou_1883_-_MUCEM,_Marseille.jpg?width=2000'
  },
  {
    filename: 'frontiere_tarentaise_meurisse_1930.jpg',
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Saint-Jean_de_Maurienne_-_costumes_de_la_Tarentaise_-_btv1b9049169j.jpg?width=2000'
  }
];

function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(destPath);
    https.get(url, { headers: { 'User-Agent': 'ModorEncyclopediaBot/1.0 (https://modor.pages.dev)' } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close();
        if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
        return downloadFile(res.headers.location, destPath).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        file.close();
        if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
        return reject(new Error(`Failed with status ${res.statusCode} for ${url}`));
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close(() => resolve(destPath));
      });
    }).on('error', (err) => {
      file.close();
      if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
      reject(err);
    });
  });
}

async function main() {
  console.log(`Starting download of ${IMAGES_TO_DOWNLOAD.length} verified images from Wikimedia Commons...`);
  let success = 0;
  let failed = 0;

  for (const item of IMAGES_TO_DOWNLOAD) {
    const targetPath = path.join(TARGET_DIR, item.filename);
    try {
      await downloadFile(item.url, targetPath);
      const stats = fs.statSync(targetPath);
      console.log(`✓ [${stats.size} bytes] ${item.filename}`);
      success++;
    } catch (err) {
      console.error(`✗ Failed ${item.filename}:`, err.message);
      failed++;
    }
  }

  console.log(`\nCompleted: ${success} succeeded, ${failed} failed.`);
}

main();
