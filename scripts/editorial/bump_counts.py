#!/usr/bin/env python3
"""Met à jour les compteurs affichés et testés (vêtements, créateurs, images) et la version.

Usage : python3 scripts/editorial/bump_counts.py [nouvelle_version]

Les anciens compteurs sont lus dans src/test/validation.test.ts, les nouveaux sont recalculés
depuis src/data/*.ts. Remplacement ligne par ligne, uniquement sur les lignes qui parlent du bon
objet (mots-clés), dans une liste fermée de fichiers : aucun autre nombre n'est touché.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

FILES = [
    'src/test/integrity.test.ts', 'src/test/interactions.test.ts', 'src/test/validation.test.ts',
    'src/test/images-integrity.test.ts', 'src/test/landing.test.ts',
    'src/components/common/QuickNavBar.tsx',
    'landing/src/data/landingData.ts', 'landing/src/App.tsx', 'landing/index.html',
    'landing/src/components/WardrobeShowcase.tsx', 'landing/src/components/Hero.tsx',
    'landing/src/components/Footer.tsx', 'landing/src/components/GalleryShowcase.tsx',
    'landing/src/components/Presentation.tsx', 'landing/src/components/DesignersShowcase.tsx',
    'scripts/download_all_wiki_images.mjs',
    'docs/ARCHITECTURE.md', 'docs/GUIDE_EDITORIAL.md', 'docs/SOURCES_ET_LICENCES.md', 'docs/TESTS.md', 'README.md',
]
KEYWORDS = {
    'G': r'vêtement|pièce|fiche|garment|Garment|GARMENTS|vestiaire|notices patrimoniales',
    'D': r'[cC]réat|couturier|designer|Designer|DESIGNERS|biographies|orfèvres|maisons et modistes',
    'I': r'ressource|image|Image|archive|œuvre|badge',
    'P': r'planches|Manifeste synchronisé',
    'GI': r'ressources de vêtements|Vêtements & Structures \(',
    'DI': r'portraits et œuvres de créateurs|Pièces de Créateurs \(',
}


def count(path: str, pat: str) -> int:
    return len(re.findall(pat, (ROOT / path).read_text(), re.M))


def main():
    vt = (ROOT / 'src/test/validation.test.ts').read_text()
    old = {
        'G': int(re.search(r'garmentsCount\)\.toBe\((\d+)\)', vt).group(1)),
        'D': int(re.search(r'designersCount\)\.toBe\((\d+)\)', vt).group(1)),
        'I': int(re.search(r'totalImagesReferenced\)\.toBe\((\d+)\)', vt).group(1)),
    }
    it = (ROOT / 'src/test/images-integrity.test.ts').read_text()
    old['GI'] = int(re.search(r'périodes \+ (\d+) vêtements', it).group(1))
    old['DI'] = int(re.search(r'vêtements \+ (\d+) créateurs', it).group(1))
    gimg = count('src/data/garments.ts', r"imageUrl: '")
    dimg = count('src/data/designers.ts', r"imageUrl: '")
    pimg = count('src/data/periods.ts', r"imageUrl: '")
    new = {
        'G': count('src/data/garments.ts', r"^    id: 'GAR_"),
        'D': count('src/data/designers.ts', r"^    id: 'DES_"),
        'I': gimg + dimg + pimg,
        'GI': gimg,
        'DI': dimg,
    }
    svg_now = sum(count(f, r"imageUrl: '[^']+\.svg'") for f in ('src/data/garments.ts', 'src/data/designers.ts', 'src/data/periods.ts'))
    old['P'] = int(re.search(r'Manifeste synchronisé des (\d+)', (ROOT / 'scripts/download_all_wiki_images.mjs').read_text()).group(1))
    new['P'] = new['I'] - svg_now
    if min(new.values()) <= 0 or new['G'] < old['G'] or new['D'] < old['D']:
        sys.exit(f'compteurs incohérents : {old} → {new}')
    print('ancien', old, '→ nouveau', new, f'(images : {pimg} périodes + {gimg} vêtements + {dimg} créateurs)')

    for f in FILES:
        p = ROOT / f
        lines = p.read_text().split('\n')
        for i, line in enumerate(lines):
            mapping = {str(old[k]): str(new[k]) for k in old if old[k] != new[k] and re.search(KEYWORDS[k], line)}
            if mapping:
                lines[i] = re.sub(r'(?<![\d.])(' + '|'.join(mapping) + r')(?![\d.%])', lambda m: mapping[m.group(1)], line)
        text = '\n'.join(lines)
        text = re.sub(r'\(\d+ périodes \+ \d+ vêtements \+ \d+ créateurs\)', f'({pimg} périodes + {gimg} vêtements + {dimg} créateurs)', text)
        gsvg = count('src/data/garments.ts', r"imageUrl: '[^']+\.svg'")
        text = re.sub(r'soit \*\*\d+\*\* planches patrimoniales et \*\*\d+\*\* schémas', f'soit **{gimg - gsvg}** planches patrimoniales et **{gsvg}** schémas', text)
        text = re.sub(r'\(\d+ planches et portraits \+ \d+ schémas', f'({new["P"]} planches et portraits + {svg_now} schémas', text)
        text = re.sub(r'dont \d+ schémas SVG', f'dont {svg_now} schémas SVG', text)
        text = re.sub(r'\(\d+ planches \+ \d+ schémas SVG\)', f'({new["P"]} planches + {svg_now} schémas SVG)', text)
        p.write_text(text)

    if len(sys.argv) > 1:
        v = sys.argv[1]
        cur = json.loads((ROOT / 'package.json').read_text())['version']
        for f, pat in [('package.json', r'("version": ")[\d.]+(")'), ('landing/package.json', r'("version": ")[\d.]+(")'),
                       ('src/services/updateService.ts', r"(: ')[\d.]+(';)"),
                       ('src/test/updates-and-onboarding.test.ts', r"(APP_VERSION\)\.toBe\(')[\d.]+('\))"),
                       ('landing/src/components/Hero.tsx', r'(Modor — v)[\d.]+( )'),
                       ('public/images/modor-interface-preview.svg', r'(Hors-Ligne \(v)[\d.]+(\))')]:
            p = ROOT / f
            p.write_text(re.sub(pat, lambda m: m.group(1) + v + m.group(2), p.read_text(), count=1))
        lock = ROOT / 'package-lock.json'
        lock.write_text(lock.read_text().replace(f'"version": "{cur}"', f'"version": "{v}"', 2))
        print(f'version {cur} → {v}')


if __name__ == '__main__':
    main()
