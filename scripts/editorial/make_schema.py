#!/usr/bin/env python3
"""Génère une planche « schéma pédagogique original » (SVG) au style des planches Modor.

Usage : python3 scripts/editorial/make_schema.py <nom> "<Titre>" "<Sous-titre>" <dessin> "légende 1" "légende 2" ...
Dessins disponibles : costume_slim, sac_mini, costume_fluide, generic.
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
