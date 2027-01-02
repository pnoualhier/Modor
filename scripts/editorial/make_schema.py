#!/usr/bin/env python3
"""Génère une planche « schéma pédagogique original » (SVG) au style des planches Modor.

Usage : python3 scripts/editorial/make_schema.py <nom> "<Titre>" "<Sous-titre>" <dessin> "légende 1" "légende 2" ...
Dessins disponibles : costume_slim, sac_mini, costume_fluide, sac_matelasse, carre, robe_droite, blouson, deux_pieces, bandage, veste_deconstruite, robe_longue, veste_cuisinier, blouse, robe_avocat, generic.
"""
import sys
from pathlib import Path
from xml.sax.saxutils import escape

DEST = Path(__file__).resolve().parents[2] / 'public' / 'images' / 'historical'
INK, ACC, SOFT = '#242321', '#9A3412', '#D9CBB7'

DRAWINGS = {
    # Costume très ajusté : épaules étroites, veste courte, pantalon cigarette
    'costume_slim': f'''
  <circle cx="400" cy="230" r="42" fill="none" stroke="{INK}" stroke-width="3"/>
  <path d="M345 300 L455 300 L470 520 L330 520 Z" fill="#3B3A38" stroke="{INK}" stroke-width="3"/>
  <path d="M400 300 L380 360 L400 470 L420 360 Z" fill="#FAF7F0" stroke="{INK}" stroke-width="2"/>
  <path d="M398 305 L402 305 L404 420 L396 420 Z" fill="{INK}"/>
  <path d="M345 300 L322 500 L336 502 L352 350" fill="#3B3A38" stroke="{INK}" stroke-width="3"/>
  <path d="M455 300 L478 500 L464 502 L448 350" fill="#3B3A38" stroke="{INK}" stroke-width="3"/>
  <path d="M340 520 L360 860 L390 860 L398 560 L402 560 L410 860 L440 860 L460 520 Z" fill="#3B3A38" stroke="{INK}" stroke-width="3"/>
  <line x1="340" y1="300" x2="460" y2="300" stroke="{ACC}" stroke-width="2" stroke-dasharray="6 5"/>''',
    # Sac miniature tenu entre deux doigts, à l'échelle d'une main
    'sac_mini': f'''
  <rect x="300" y="420" width="200" height="150" rx="14" fill="#E9D8C0" stroke="{INK}" stroke-width="3"/>
  <path d="M300 470 L500 470" stroke="{INK}" stroke-width="2"/>
  <path d="M350 420 C350 350 450 350 450 420" fill="none" stroke="{INK}" stroke-width="6"/>
  <rect x="385" y="485" width="30" height="16" rx="3" fill="{ACC}"/>
  <path d="M470 330 C520 300 600 320 610 380 C620 430 580 450 540 440" fill="none" stroke="{INK}" stroke-width="3" stroke-dasharray="4 6"/>
  <line x1="300" y1="610" x2="500" y2="610" stroke="{ACC}" stroke-width="2"/>
  <line x1="300" y1="600" x2="300" y2="620" stroke="{ACC}" stroke-width="2"/>
  <line x1="500" y1="600" x2="500" y2="620" stroke="{ACC}" stroke-width="2"/>
  <text x="400" y="645" font-family="Georgia, serif" font-size="18" fill="{ACC}" text-anchor="middle">environ 12 cm</text>''',
    # Costume ample et fluide, coupe identique quel que soit le genre
    'costume_fluide': f'''
  <circle cx="400" cy="220" r="42" fill="none" stroke="{INK}" stroke-width="3"/>
  <path d="M320 295 L480 295 L510 560 L290 560 Z" fill="#CFC2AE" stroke="{INK}" stroke-width="3"/>
  <path d="M400 295 L370 420 L400 560 M400 295 L430 420 L400 560" fill="none" stroke="{INK}" stroke-width="2"/>
  <path d="M320 295 L270 560 L300 566 L335 380" fill="#CFC2AE" stroke="{INK}" stroke-width="3"/>
  <path d="M480 295 L530 560 L500 566 L465 380" fill="#CFC2AE" stroke="{INK}" stroke-width="3"/>
  <path d="M305 560 L285 870 L385 870 L398 600 L402 600 L415 870 L515 870 L495 560 Z" fill="#CFC2AE" stroke="{INK}" stroke-width="3"/>
  <path d="M300 640 C330 700 310 780 300 860 M500 640 C470 700 490 780 500 860" fill="none" stroke="{SOFT}" stroke-width="2"/>''',
    # Sac matelassé à rabat, chaîne entrelacée de cuir et fermoir rectangulaire
    'sac_matelasse': f'''
  <path d="M300 330 C300 260 500 260 500 330" fill="none" stroke="#B08D3C" stroke-width="7" stroke-dasharray="14 6"/>
  <path d="M300 330 C300 260 500 260 500 330" fill="none" stroke="{INK}" stroke-width="2"/>
  <rect x="250" y="330" width="300" height="200" rx="10" fill="#3B3A38" stroke="{INK}" stroke-width="3"/>
  <path d="M250 330 L550 330 L550 430 C480 445 320 445 250 430 Z" fill="#46443F" stroke="{INK}" stroke-width="3"/>
  <path d="M250 380 L300 330 M250 430 L350 330 M290 440 L400 330 M340 442 L450 330 M395 442 L505 332 M450 440 L550 340 M505 436 L550 390
           M550 380 L500 330 M550 430 L450 330 M510 440 L400 330 M460 442 L350 330 M405 442 L295 332 M350 440 L250 340 M295 436 L250 390" stroke="{SOFT}" stroke-width="1.5" fill="none"/>
  <rect x="385" y="420" width="30" height="22" rx="3" fill="#B08D3C" stroke="{INK}" stroke-width="1.5"/>
  <text x="400" y="575" font-family="Georgia, serif" font-size="18" fill="{ACC}" text-anchor="middle">chaîne portée à l’épaule — rabat — fermoir</text>''',
    # Carré de soie à ourlet roulotté, motif encadré
    'carre': f'''
  <rect x="230" y="260" width="340" height="340" fill="#E9D8C0" stroke="{INK}" stroke-width="3"/>
  <rect x="255" y="285" width="290" height="290" fill="none" stroke="{ACC}" stroke-width="4"/>
  <rect x="275" y="305" width="250" height="250" fill="none" stroke="{INK}" stroke-width="1" stroke-dasharray="5 4"/>
  <circle cx="400" cy="430" r="70" fill="none" stroke="{ACC}" stroke-width="3"/>
  <path d="M400 360 L420 430 L400 500 L380 430 Z M330 430 L400 410 L470 430 L400 450 Z" fill="{SOFT}" stroke="{INK}" stroke-width="1.5"/>
  <line x1="230" y1="640" x2="570" y2="640" stroke="{ACC}" stroke-width="2"/>
  <line x1="230" y1="630" x2="230" y2="650" stroke="{ACC}" stroke-width="2"/>
  <line x1="570" y1="630" x2="570" y2="650" stroke="{ACC}" stroke-width="2"/>
  <text x="400" y="675" font-family="Georgia, serif" font-size="18" fill="{ACC}" text-anchor="middle">environ 90 × 90 cm — ourlet roulotté à la main</text>''',
    # Robe droite courte à manches longues, taille basse (petite robe noire, robe en jersey)
    'robe_droite': f'''
  <circle cx="400" cy="220" r="40" fill="none" stroke="{INK}" stroke-width="3"/>
  <path d="M355 290 L445 290 L462 470 L470 700 L330 700 L338 470 Z" fill="#2A2927" stroke="{INK}" stroke-width="3"/>
  <path d="M355 290 L318 520 L334 524 L362 360" fill="#2A2927" stroke="{INK}" stroke-width="3"/>
  <path d="M445 290 L482 520 L466 524 L438 360" fill="#2A2927" stroke="{INK}" stroke-width="3"/>
  <path d="M378 290 L400 320 L422 290" fill="none" stroke="{SOFT}" stroke-width="2"/>
  <line x1="338" y1="470" x2="462" y2="470" stroke="{ACC}" stroke-width="2" stroke-dasharray="6 5"/>
  <path d="M345 700 L360 860 M455 700 L440 860" stroke="{INK}" stroke-width="3"/>
  <text x="520" y="476" font-family="Georgia, serif" font-size="16" fill="{ACC}">taille basse</text>
  <text x="520" y="700" font-family="Georgia, serif" font-size="16" fill="{ACC}">sous le genou</text>''',
    # Blouson court en cuir à col de mouton retourné, ceinture et poignets en côtes
    'blouson': f'''
  <path d="M330 300 L470 300 L500 540 L300 540 Z" fill="#7A4B2A" stroke="{INK}" stroke-width="3"/>
  <path d="M330 300 C360 350 440 350 470 300 L455 280 C430 320 370 320 345 280 Z" fill="#E9D8C0" stroke="{INK}" stroke-width="2"/>
  <path d="M330 300 L280 520 L305 530 L345 380" fill="#7A4B2A" stroke="{INK}" stroke-width="3"/>
  <path d="M470 300 L520 520 L495 530 L455 380" fill="#7A4B2A" stroke="{INK}" stroke-width="3"/>
  <rect x="300" y="540" width="200" height="26" fill="#4A3020" stroke="{INK}" stroke-width="2"/>
  <line x1="400" y1="330" x2="400" y2="566" stroke="{SOFT}" stroke-width="3"/>
  <rect x="279" y="518" width="28" height="16" fill="#4A3020" stroke="{INK}" stroke-width="1.5" transform="rotate(12 293 526)"/>
  <rect x="493" y="518" width="28" height="16" fill="#4A3020" stroke="{INK}" stroke-width="1.5" transform="rotate(-12 507 526)"/>
  <text x="400" y="610" font-family="Georgia, serif" font-size="18" fill="{ACC}" text-anchor="middle">col en mouton retourné — fermeture éclair — taille en côtes</text>''',
    # Maillot deux-pièces très échancré
    'deux_pieces': f'''
  <circle cx="400" cy="220" r="40" fill="none" stroke="{INK}" stroke-width="3"/>
  <path d="M360 290 L440 290 L455 520 L440 640 L360 640 L345 520 Z" fill="none" stroke="{SOFT}" stroke-width="2"/>
  <path d="M358 360 C370 330 395 335 398 362 C405 335 430 330 442 360 C430 385 410 388 400 372 C390 388 370 385 358 360 Z" fill="{ACC}" stroke="{INK}" stroke-width="2"/>
  <path d="M352 560 L448 560 L430 600 L400 618 L370 600 Z" fill="{ACC}" stroke="{INK}" stroke-width="2"/>
  <line x1="300" y1="470" x2="500" y2="470" stroke="{INK}" stroke-width="1" stroke-dasharray="4 6"/>
  <text x="400" y="460" font-family="Georgia, serif" font-size="16" fill="{ACC}" text-anchor="middle">nombril découvert</text>''',
    # Robe fourreau formée de bandes horizontales de maille élastique
    'bandage': f'''
  <circle cx="400" cy="220" r="40" fill="none" stroke="{INK}" stroke-width="3"/>
  <path d="M362 300 C350 380 338 430 352 480 C340 540 345 600 360 650 L440 650 C455 600 460 540 448 480 C462 430 450 380 438 300 Z" fill="#B23A2E" stroke="{INK}" stroke-width="3"/>
  <path d="M360 330 L440 330 M356 360 L444 360 M350 390 L450 390 M346 420 L454 420 M348 450 L452 450 M352 480 L448 480 M348 510 L452 510 M346 540 L454 540 M348 570 L452 570 M352 600 L448 600 M356 630 L444 630" stroke="#E8B4A8" stroke-width="2"/>
  <path d="M362 300 L372 270 M438 300 L428 270" stroke="{INK}" stroke-width="3"/>
  <path d="M362 650 L372 860 M438 650 L428 860" stroke="{INK}" stroke-width="3"/>
  <text x="520" y="480" font-family="Georgia, serif" font-size="16" fill="{ACC}">bandes de maille</text>
  <text x="520" y="502" font-family="Georgia, serif" font-size="16" fill="{ACC}">élastique cousues</text>''',
    # Veste à coutures apparentes, épaule effondrée, doublure et bâti visibles
    'veste_deconstruite': f'''
  <path d="M320 310 L480 300 L500 600 L300 610 Z" fill="#8C8578" stroke="{INK}" stroke-width="3"/>
  <path d="M320 310 L270 580 L298 590 L330 400" fill="#8C8578" stroke="{INK}" stroke-width="3"/>
  <path d="M480 300 L535 570 L508 580 L470 400" fill="#8C8578" stroke="{INK}" stroke-width="3"/>
  <path d="M320 310 L340 300 L330 420 M480 300 L462 292" fill="none" stroke="{SOFT}" stroke-width="3" stroke-dasharray="3 5"/>
  <path d="M400 305 L380 420 L400 610 M400 305 L420 420" fill="none" stroke="{INK}" stroke-width="2"/>
  <path d="M302 560 L330 600 M498 560 L470 600" stroke="{SOFT}" stroke-width="2"/>
  <path d="M330 450 L470 440" stroke="{ACC}" stroke-width="2" stroke-dasharray="8 6"/>
  <rect x="420" y="470" width="50" height="60" fill="none" stroke="#F4EEE3" stroke-width="2" stroke-dasharray="4 4"/>
  <text x="400" y="660" font-family="Georgia, serif" font-size="18" fill="{ACC}" text-anchor="middle">fils de bâti, bords vifs et coutures laissés apparents</text>''',
    # Robe longue fluide à empiècement froncé et manches évasées
    'robe_longue': f'''
  <circle cx="400" cy="210" r="40" fill="none" stroke="{INK}" stroke-width="3"/>
  <path d="M365 280 L435 280 L440 340 L360 340 Z" fill="#C9743A" stroke="{INK}" stroke-width="3"/>
  <path d="M360 340 C330 500 290 700 270 880 L530 880 C510 700 470 500 440 340 Z" fill="#D98E52" stroke="{INK}" stroke-width="3"/>
  <path d="M365 280 L300 470 L340 490 L375 360 M435 280 L500 470 L460 490 L425 360" fill="#D98E52" stroke="{INK}" stroke-width="3"/>
  <path d="M370 345 L360 880 M400 345 L400 880 M430 345 L440 880" stroke="#F4D9B8" stroke-width="1.5" fill="none"/>
  <path d="M290 760 C350 740 450 740 510 760" fill="none" stroke="{ACC}" stroke-width="4" stroke-dasharray="3 8"/>
  <text x="560" y="345" font-family="Georgia, serif" font-size="16" fill="{ACC}">empiècement froncé</text>
  <text x="560" y="765" font-family="Georgia, serif" font-size="16" fill="{ACC}">galon brodé</text>''',
    # Veste croisée blanche de cuisinier et toque plissée
    'veste_cuisinier': f'''
  <path d="M362 140 C340 60 460 60 438 140 Z" fill="#FFFFFF" stroke="{INK}" stroke-width="2.5"/>
  <path d="M370 140 L378 80 M390 140 L392 70 M410 140 L408 70 M430 140 L422 80" stroke="{SOFT}" stroke-width="1.5"/>
  <rect x="360" y="140" width="80" height="26" fill="#FFFFFF" stroke="{INK}" stroke-width="2.5"/>
  <circle cx="400" cy="215" r="38" fill="none" stroke="{INK}" stroke-width="3"/>
  <path d="M330 285 L470 285 L485 560 L315 560 Z" fill="#FFFFFF" stroke="{INK}" stroke-width="3"/>
  <path d="M375 270 L425 270 L425 290 L375 290 Z" fill="#FFFFFF" stroke="{INK}" stroke-width="2"/>
  <path d="M330 285 L285 520 L310 528 L345 380 M470 285 L515 520 L490 528 L455 380" fill="#FFFFFF" stroke="{INK}" stroke-width="3"/>
  <circle cx="375" cy="330" r="6" fill="{INK}"/><circle cx="375" cy="390" r="6" fill="{INK}"/><circle cx="375" cy="450" r="6" fill="{INK}"/>
  <circle cx="445" cy="330" r="6" fill="{INK}"/><circle cx="445" cy="390" r="6" fill="{INK}"/><circle cx="445" cy="450" r="6" fill="{INK}"/>
  <path d="M320 560 L480 560 L470 760 L330 760 Z" fill="#E7E2D8" stroke="{INK}" stroke-width="2"/>
  <text x="560" y="115" font-family="Georgia, serif" font-size="16" fill="{ACC}">toque plissée</text>
  <text x="560" y="390" font-family="Georgia, serif" font-size="16" fill="{ACC}">double boutonnage</text>
  <text x="560" y="680" font-family="Georgia, serif" font-size="16" fill="{ACC}">tablier de toile</text>''',
    # Blouse longue boutonnée, à poches (blouse blanche ou tablier d'écolier)
    'blouse': f'''
  <circle cx="400" cy="215" r="38" fill="none" stroke="{INK}" stroke-width="3"/>
  <path d="M335 285 L465 285 L500 760 L300 760 Z" fill="#FFFFFF" stroke="{INK}" stroke-width="3"/>
  <path d="M370 285 L400 330 L430 285" fill="none" stroke="{INK}" stroke-width="2.5"/>
  <path d="M335 285 L285 560 L312 568 L348 390 M465 285 L515 560 L488 568 L452 390" fill="#FFFFFF" stroke="{INK}" stroke-width="3"/>
  <line x1="400" y1="330" x2="400" y2="760" stroke="{INK}" stroke-width="1.5"/>
  <circle cx="410" cy="370" r="5" fill="{INK}"/><circle cx="410" cy="450" r="5" fill="{INK}"/><circle cx="410" cy="530" r="5" fill="{INK}"/><circle cx="410" cy="610" r="5" fill="{INK}"/>
  <rect x="335" y="560" width="50" height="50" fill="none" stroke="{INK}" stroke-width="2"/>
  <rect x="425" y="560" width="50" height="50" fill="none" stroke="{INK}" stroke-width="2"/>
  <rect x="425" y="365" width="38" height="36" fill="none" stroke="{INK}" stroke-width="2"/>''',
    # Robe d'avocat noire à rabat blanc et épitoge
    'robe_avocat': f'''
  <circle cx="400" cy="215" r="38" fill="none" stroke="{INK}" stroke-width="3"/>
  <path d="M340 285 L460 285 L510 860 L290 860 Z" fill="#1F1E1C" stroke="{INK}" stroke-width="3"/>
  <path d="M340 285 L270 620 L310 632 L352 380 M460 285 L530 620 L490 632 L448 380" fill="#1F1E1C" stroke="{INK}" stroke-width="3"/>
  <path d="M388 270 L412 270 L418 340 L400 350 L382 340 Z" fill="#FFFFFF" stroke="{INK}" stroke-width="1.5"/>
  <line x1="400" y1="275" x2="400" y2="348" stroke="{INK}" stroke-width="1"/>
  <path d="M452 290 L478 300 L470 470 L446 465 Z" fill="#1F1E1C" stroke="{SOFT}" stroke-width="2"/>
  <path d="M446 430 L470 435 L468 470 L446 465 Z" fill="#FFFFFF" stroke="{INK}" stroke-width="1"/>
  <path d="M400 360 L400 860" stroke="#4A4844" stroke-width="2"/>
  <text x="560" y="315" font-family="Georgia, serif" font-size="16" fill="{ACC}">rabat blanc</text>
  <text x="560" y="450" font-family="Georgia, serif" font-size="16" fill="{ACC}">épitoge (hermine)</text>''',
    # Tee-shirt à plat : forme en T, manches courtes, encolure ronde côtelée
    'tshirt': f'''
  <path d="M320 260 C350 290 450 290 480 260 L590 320 L555 410 L505 385 L505 700 L295 700 L295 385 L245 410 L210 320 Z" fill="#FFFFFF" stroke="{INK}" stroke-width="3"/>
  <path d="M320 260 C350 300 450 300 480 260" fill="none" stroke="{INK}" stroke-width="7" stroke-opacity="0.35"/>
  <line x1="295" y1="385" x2="505" y2="385" stroke="{INK}" stroke-width="1" stroke-dasharray="5 5" stroke-opacity="0.5"/>
  <line x1="295" y1="690" x2="505" y2="690" stroke="{INK}" stroke-width="1.5"/>
  <text x="600" y="280" font-family="Georgia, serif" font-size="16" fill="{ACC}">encolure ronde côtelée</text>
  <text x="600" y="380" font-family="Georgia, serif" font-size="16" fill="{ACC}">manche courte montée</text>
  <text x="520" y="560" font-family="Georgia, serif" font-size="16" fill="{ACC}">jersey de coton</text>''',
    # Veste à col Mao : col droit sans revers, boutonnage jusqu'au cou
    'col_mao': f'''
  <circle cx="400" cy="210" r="42" fill="none" stroke="{INK}" stroke-width="3"/>
  <rect x="368" y="255" width="64" height="30" rx="4" fill="#3F4A5A" stroke="{INK}" stroke-width="3"/>
  <path d="M340 285 L460 285 L485 600 L315 600 Z" fill="#3F4A5A" stroke="{INK}" stroke-width="3"/>
  <line x1="400" y1="285" x2="400" y2="600" stroke="{INK}" stroke-width="2"/>
  <circle cx="412" cy="310" r="6" fill="#D9CBB7"/><circle cx="412" cy="370" r="6" fill="#D9CBB7"/><circle cx="412" cy="430" r="6" fill="#D9CBB7"/><circle cx="412" cy="490" r="6" fill="#D9CBB7"/><circle cx="412" cy="550" r="6" fill="#D9CBB7"/>
  <path d="M340 285 L312 560 L330 565 L356 340" fill="#3F4A5A" stroke="{INK}" stroke-width="3"/>
  <path d="M460 285 L488 560 L470 565 L444 340" fill="#3F4A5A" stroke="{INK}" stroke-width="3"/>
  <path d="M330 600 L345 860 L390 860 L398 630 L402 630 L410 860 L455 860 L470 600 Z" fill="#3F4A5A" stroke="{INK}" stroke-width="3"/>
  <text x="470" y="265" font-family="Georgia, serif" font-size="16" fill="{ACC}">col droit sans revers</text>
  <text x="505" y="420" font-family="Georgia, serif" font-size="16" fill="{ACC}">boutonnage jusqu’au cou</text>''',
    # Garçonnet en culotte courte : genoux nus, chaussettes montantes
    'culotte_courte': f'''
  <circle cx="400" cy="250" r="38" fill="none" stroke="{INK}" stroke-width="3"/>
  <path d="M350 305 L450 305 L462 500 L338 500 Z" fill="#FFFFFF" stroke="{INK}" stroke-width="3"/>
  <path d="M350 305 L325 470 L342 474 L362 360 M450 305 L475 470 L458 474 L438 360" fill="#FFFFFF" stroke="{INK}" stroke-width="3"/>
  <path d="M338 500 L462 500 L470 615 L408 615 L400 560 L392 615 L330 615 Z" fill="#5B4636" stroke="{INK}" stroke-width="3"/>
  <line x1="338" y1="505" x2="462" y2="505" stroke="{INK}" stroke-width="4"/>
  <path d="M345 615 L350 660 M455 615 L450 660" stroke="{INK}" stroke-width="3"/>
  <rect x="338" y="660" width="28" height="140" fill="#D9CBB7" stroke="{INK}" stroke-width="2"/>
  <rect x="434" y="660" width="28" height="140" fill="#D9CBB7" stroke="{INK}" stroke-width="2"/>
  <path d="M332 800 L372 800 L376 822 L322 822 Z M428 800 L468 800 L478 822 L424 822 Z" fill="{INK}"/>
  <text x="490" y="560" font-family="Georgia, serif" font-size="16" fill="{ACC}">culotte au-dessus du genou</text>
  <text x="490" y="640" font-family="Georgia, serif" font-size="16" fill="{ACC}">genoux nus</text>
  <text x="490" y="740" font-family="Georgia, serif" font-size="16" fill="{ACC}">chaussettes montantes</text>''',
    # Très haute coiffe conique posée à l'arrière du crâne, volants de dentelle
    'coiffe_haute': f'''
  <circle cx="400" cy="560" r="62" fill="none" stroke="{INK}" stroke-width="3"/>
  <path d="M345 520 C360 480 440 480 455 520" fill="#FFFFFF" stroke="{INK}" stroke-width="3"/>
  <path d="M365 500 L420 200 L470 212 L455 505 Z" fill="#E9D8C0" stroke="{INK}" stroke-width="3"/>
  <path d="M420 200 C450 190 475 200 470 212" fill="none" stroke="{INK}" stroke-width="2"/>
  <path d="M455 300 C540 320 560 420 520 520 C500 470 480 430 458 410" fill="#FFFFFF" fill-opacity="0.85" stroke="{INK}" stroke-width="2"/>
  <path d="M370 330 C300 360 280 450 310 540 C330 490 345 450 372 430" fill="#FFFFFF" fill-opacity="0.85" stroke="{INK}" stroke-width="2"/>
  <path d="M380 420 L455 430 M390 340 L460 350" stroke="{ACC}" stroke-width="2" stroke-dasharray="5 5"/>
  <line x1="300" y1="200" x2="300" y2="500" stroke="{ACC}" stroke-width="2"/>
  <text x="290" y="350" font-family="Georgia, serif" font-size="16" fill="{ACC}" text-anchor="end">50 cm et plus</text>
  <text x="560" y="230" font-family="Georgia, serif" font-size="16" fill="{ACC}">fond rigide conique</text>
  <text x="560" y="480" font-family="Georgia, serif" font-size="16" fill="{ACC}">ailes de dentelle</text>''',
    'generic': f'<rect x="300" y="300" width="200" height="400" fill="none" stroke="{INK}" stroke-width="3"/>',
}


def main(name, title, subtitle, drawing, *labels):
    legend = ''.join(
        f'\n  <text x="90" y="{905 + i * 26}" font-family="Georgia, serif" font-size="17" fill="{INK}">• {escape(l)}</text>'
        for i, l in enumerate(labels))
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
  <rect width="800" height="1000" fill="#F4EEE3"/>
  <rect x="28" y="28" width="744" height="944" fill="none" stroke="{ACC}" stroke-width="1.2" stroke-opacity="0.45"/>
  <rect x="36" y="36" width="728" height="928" fill="none" stroke="{INK}" stroke-width="0.6" stroke-opacity="0.25"/>
  <text x="400" y="76" font-family="Georgia, serif" font-size="11" fill="#77736D" text-anchor="middle" letter-spacing="1.5" font-weight="bold">ARCHIVES DOCUMENTAIRES MODOR — SCHÉMA PÉDAGOGIQUE</text>
  <text x="400" y="110" font-family="Georgia, serif" font-size="26" fill="{INK}" text-anchor="middle" font-weight="bold">{escape(title)}</text>
  <text x="400" y="140" font-family="Georgia, serif" font-size="17" fill="{ACC}" text-anchor="middle" font-style="italic">{escape(subtitle)}</text>
  <line x1="250" y1="156" x2="550" y2="156" stroke="{ACC}" stroke-width="1"/>{DRAWINGS[drawing]}{legend}
</svg>
'''
    (DEST / f'{name}.svg').write_text(svg)
    print(f'/images/historical/{name}.svg')


if __name__ == '__main__':
    main(*sys.argv[1:])
