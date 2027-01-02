#!/usr/bin/env python3
"""Ajoute un lot éditorial (vêtements et/ou créateurs) au corpus Modor.

Usage : python3 scripts/editorial/add_entries.py <fichier_lot.py>

Le fichier de lot est un module Python qui définit :
  GARMENTS  = [ {id, name, category, periodIds, century, audience, eraDates, definition, anatomicalRole,
                 constructionDetails, materials, socialContext, evolution, silhouetteEffect,
                 images: [ {...ImageCredit} ], sourceIds}, ... ]
  DESIGNERS = [ {id, name, birthYear, deathYear?, nationality, fashionHouse, activeDecades,
                 periodIds, biography, innovations, iconicCreations, historicalInfluence,
                 quote?, images, sourceIds}, ... ]
  SYNONYMS  = { 'synonyme': ['cible', ...], ... }
  MANIFEST  = [ ('fichier.jpg', 'Titre_Commons.jpg'), ... ]   # images Commons du lot

Effets :
  * insère les vêtements avant GAR_ROBE_VOLANTE (ordre des lots conservé) dans src/data/garments.ts ;
  * ajoute les créateurs à la fin de src/data/designers.ts ;
  * inscrit chaque id dans garmentIds / designerIds des périodes citées (symétrie stricte) ;
  * ajoute les synonymes à HISTORICAL_SYNONYMS (src/services/search.ts) ;
  * ajoute les lignes du manifeste scripts/download_all_wiki_images.mjs.
Refuse tout id déjà présent.
"""
from __future__ import annotations

import importlib.util
import re
import sys
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
GAR = ROOT / 'src/data/garments.ts'
DES = ROOT / 'src/data/designers.ts'
PER = ROOT / 'src/data/periods.ts'
SEARCH = ROOT / 'src/services/search.ts'
MANIFEST_FILE = ROOT / 'scripts/download_all_wiki_images.mjs'

GARMENT_KEYS = ['id', 'name', 'category', 'periodIds', 'century', 'audience', 'eraDates', 'definition', 'anatomicalRole',
                'constructionDetails', 'materials', 'socialContext', 'evolution', 'silhouetteEffect', 'images', 'sourceIds']
DESIGNER_KEYS = ['id', 'name', 'birthYear', 'deathYear', 'nationality', 'fashionHouse', 'activeDecades', 'periodIds',
                 'biography', 'innovations', 'iconicCreations', 'historicalInfluence', 'quote', 'images', 'sourceIds']
IMAGE_KEYS = ['id', 'title', 'author', 'year', 'institution', 'license', 'sourceUrl', 'imageUrl', 'caption', 'credit', 'type']


def q(s: str) -> str:
    return "'" + s.replace('\\', '\\\\').replace("'", "\\'") + "'"


def val(v, ind: int) -> str:
    pad = ' ' * ind
    if isinstance(v, bool):
        return 'true' if v else 'false'
    if isinstance(v, (int, float)):
        return str(v)
    if isinstance(v, str):
        return q(v)
    if isinstance(v, list):
        if not v:
            return '[]'
        if all(isinstance(x, str) for x in v) and sum(len(x) for x in v) < 90:
            return '[' + ', '.join(q(x) for x in v) + ']'
        inner = ',\n'.join(pad + '  ' + val(x, ind + 2) for x in v)
        return '[\n' + inner + '\n' + pad + ']'
    if isinstance(v, dict):
        return obj(v, IMAGE_KEYS, ind)
    raise TypeError(v)


def obj(d: dict, keys: list[str], ind: int) -> str:
    pad = ' ' * ind
    extra = [k for k in d if k not in keys]
    if extra:
        raise KeyError(f'clés inconnues {extra} dans {d.get("id")}')
    lines = [f'{pad}  {k}: {val(d[k], ind + 2)}' for k in keys if k in d and d[k] is not None]
    return '{\n' + ',\n'.join(lines) + '\n' + pad + '}'


def link_periods(text: str, entries: list[dict], field: str) -> str:
    for e in entries:
        for pid in e['periodIds']:
            m = re.search(rf"    id: '{pid}',", text)
            if not m:
                sys.exit(f'période inconnue {pid} ({e["id"]})')
            start = m.end()
            fm = re.compile(rf'    {field}: \[(.*?)\]', re.S).search(text, start)
            body = fm.group(1).strip()
            ids = [x.strip().strip("'") for x in body.split(',') if x.strip()]
            if e['id'] in ids:
                continue
            ids.append(e['id'])
            new = f"    {field}: [" + ', '.join(q(x) for x in ids) + ']'
            text = text[:fm.start()] + new + text[fm.end():]
    return text


def main(path: str):
    spec = importlib.util.spec_from_file_location('lot', path)
    lot = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(lot)
    garments = getattr(lot, 'GARMENTS', [])
    designers = getattr(lot, 'DESIGNERS', [])
    synonyms = getattr(lot, 'SYNONYMS', {})
    manifest = getattr(lot, 'MANIFEST', [])

    # sourceUrl Commons : nom de fichier encodé comme dans le reste du corpus
    pre = 'https://commons.wikimedia.org/wiki/File:'
    for e in garments + designers:
        for im in e.get('images', []):
            u = im.get('sourceUrl', '')
            if u.startswith(pre):
                name = urllib.parse.unquote(u[len(pre):]).replace(' ', '_')
                im['sourceUrl'] = pre + urllib.parse.quote(name, safe='_,().-')

    gtext, dtext = GAR.read_text(), DES.read_text()
    for e in garments + designers:
        if f"id: '{e['id']}'" in gtext + dtext:
            sys.exit(f'id déjà présent : {e["id"]}')
        for im in e.get('images', []):
            if not (ROOT / 'public' / im['imageUrl'].lstrip('/')).exists():
                sys.exit(f'image absente : {im["imageUrl"]}')

    if garments:
        anchor = "  {\n    id: 'GAR_ROBE_VOLANTE',"
        assert gtext.count(anchor) == 1
        block = ''.join('  ' + obj(g, GARMENT_KEYS, 2) + ',\n' for g in garments)
        gtext = gtext.replace(anchor, block + anchor)
        GAR.write_text(gtext)
    if designers:
        end = dtext.rstrip().rfind('];')
        body = dtext[:end].rstrip()
        block = ''.join(',\n  ' + obj(d, DESIGNER_KEYS, 2) for d in designers)
        DES.write_text(body + block + '\n' + dtext[end:])

    ptext = PER.read_text()
    ptext = link_periods(ptext, garments, 'garmentIds')
    ptext = link_periods(ptext, designers, 'designerIds')
    PER.write_text(ptext)

    if synonyms:
        s = SEARCH.read_text()
        m = re.search(r'(export const HISTORICAL_SYNONYMS[^=]*= \{.*?)(\n\};)', s, re.S)
        existing = set(re.findall(r"^  '([^']+)':", m.group(1), re.M))
        add = [f"  {q(k)}: [{', '.join(q(x) for x in v)}]" for k, v in synonyms.items() if k not in existing]
        if add:
            s = s[:m.end(1)] + ',\n' + ',\n'.join(add) + s[m.end(1):]
            SEARCH.write_text(s)

    if manifest:
        mt = MANIFEST_FILE.read_text()
        end = mt.index('\n];')
        lines = ''.join(
            ",\n  {\n    filename: " + q(f) + ",\n    url: " + q('https://commons.wikimedia.org/wiki/Special:FilePath/'
            + urllib.parse.quote(t.replace(' ', '_'), safe='_,().-') + '?width=2000') + "\n  }"
            for f, t in manifest)
        MANIFEST_FILE.write_text(mt[:end] + lines + mt[end:])

    print(f'{len(garments)} vêtements, {len(designers)} créateurs, {len(synonyms)} synonymes, {len(manifest)} lignes de manifeste')


if __name__ == '__main__':
    main(sys.argv[1])
