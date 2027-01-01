#!/usr/bin/env python3
"""Génère une planche « schéma pédagogique original » (SVG) au style des planches Modor.

Usage : python3 scripts/editorial/make_schema.py <nom> "<Titre>" "<Sous-titre>" <dessin> "légende 1" "légende 2" ...
Dessins disponibles : costume_slim, sac_mini, costume_fluide, sac_matelasse, carre, robe_droite, blouson, deux_pieces, generic.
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
