#!/usr/bin/env python3
"""Outil de recherche d'images libres pour Modor (Wikimedia Commons + The Met Open Access).

Une seule requête API par recherche (métadonnées, licence et URL de vignette dans la même
réponse), téléchargements parallèles sur upload.wikimedia.org (pas de Special:FilePath),
un seul téléchargement par image gardée, respect de Retry-After.

Commandes :
  search  <lot> "requête 1" "requête 2" ...   → cache/<lot>/candidates.json
          options : --limit N (défaut 12), --met (ajoute l'API du Met, domaine public)
  sheet   <lot>                                 → cache/<lot>/sheet_*.jpg (planches numérotées)
  bank    <fichier>                             → recherches de plusieurs lots (lignes « lot | requête »)
  show    <lot> <n>                             → métadonnées complètes du candidat n
  save    <lot> <n> <nom_fichier_sans_ext>      → public/images/historical/<nom>.jpg
          + affiche le bloc ImageCredit (TypeScript) et la ligne du manifeste
  rebuild [--write] [fichier.jpg ...]           → reconstruit les images du manifeste
          (scripts/download_all_wiki_images.mjs) avec le même traitement que save,
          dans cache/rebuild/ ; compare au fichier du dépôt ; --write remplace les images locales

Dépendance : Pillow. Le cache (scripts/images/cache/) n'est pas versionné.
"""
from __future__ import annotations

import concurrent.futures as cf
import hashlib
import html
import io
import json
import re
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parents[2]
CACHE = Path(__file__).resolve().parent / 'cache'
DEST = ROOT / 'public' / 'images' / 'historical'
UA = 'ModorEditorialBot/1.0 (educational; encyclopedia of French fashion)'
API = 'https://commons.wikimedia.org/w/api.php'
MET = 'https://collectionapi.metmuseum.org/public/collection/v1'
SHEET_W = 330   # largeur de vignette standard de Wikimedia
SAVE_W = 1920   # largeur standard la plus proche au-dessus de 1600

LICENSE_MAP = [
    (r'^(public domain|pd|pd-|cc-pd)', 'Domaine Public'),
    (r'^cc0', 'CC0'),
    (r'^cc by-sa (\d\.\d)', 'CC BY-SA {0}'),
    (r'^cc by (\d\.\d)', 'CC BY {0}'),
    (r'^no restrictions', 'No restrictions'),
]


def fetch(url: str, tries: int = 6, binary: bool = False):
    delay = 3.0
    for attempt in range(tries):
        req = urllib.request.Request(url, headers={'User-Agent': UA})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                data = r.read()
                return data if binary else json.loads(data)
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504) and attempt < tries - 1:
                wait = float(e.headers.get('Retry-After') or delay)
                time.sleep(min(wait, 30))
                delay *= 1.7
                continue
            if e.code == 404:
                return None
            raise
        except (urllib.error.URLError, TimeoutError):
            if attempt < tries - 1:
                time.sleep(delay)
                delay *= 1.7
                continue
            raise


def strip(s: str | None) -> str:
    if not s:
        return ''
    s = re.sub(r'<[^>]+>', '', s)
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()


def norm_license(short: str) -> str:
    s = short.lower().strip()
    for pat, val in LICENSE_MAP:
        m = re.match(pat, s)
        if m:
            return val.format(*m.groups())
    return short


def width_url(thumb: str, width: int) -> str:
    return re.sub(r'(/(?:lossy-page1-|page1-)?)\d+px-', lambda m: f'{m.group(1)}{width}px-', thumb)


def commons_search(query: str, limit: int) -> list[dict]:
    if query.startswith('Category:'):
        # parcours de catégorie : base de données, pas CirrusSearch → jamais « too busy »
        gen = {'generator': 'categorymembers', 'gcmtitle': query, 'gcmtype': 'file', 'gcmlimit': limit}
    else:
        gen = {'generator': 'search', 'gsrsearch': query, 'gsrnamespace': 6, 'gsrlimit': limit}
    params = {
        'action': 'query', 'format': 'json', **gen, 'prop': 'imageinfo',
        'iiprop': 'url|size|mime|extmetadata', 'iiurlwidth': SHEET_W,
        'iiextmetadatafilter': 'Artist|LicenseShortName|DateTimeOriginal|ImageDescription|Credit|ObjectName|AttributionRequired',
    }
    url = API + '?' + urllib.parse.urlencode(params)
    for attempt in range(8):
        data = fetch(url) or {}
        code = (data.get('error') or {}).get('code', '')
        if not code:
            break
        if 'busy' in code or 'ratelimit' in code or 'maxlag' in code:
            time.sleep(4 + attempt * 3)
            continue
        raise RuntimeError(code)
    else:
        print(f'  recherche abandonnée (Commons occupé) : {query}', file=sys.stderr)
        return []
    pages = sorted((data.get('query') or {}).get('pages', {}).values(), key=lambda p: p.get('index', 0))
    out = []
    for p in pages:
        ii = (p.get('imageinfo') or [{}])[0]
        if not ii.get('mime', '').startswith('image/'):
            continue
        md = ii.get('extmetadata', {})
        g = lambda k: strip((md.get(k) or {}).get('value'))
        title = p['title'][5:]
        small = ii.get('thumburl') or ii.get('url')
        w = ii.get('width') or 0
        # vignette standard 1920 px si l'original est plus grand, sinon l'original (téléchargé une seule fois)
        full = width_url(small, SAVE_W) if w > SAVE_W and '/thumb/' in small else ii.get('url')
        out.append({
            'source': 'commons', 'query': query, 'title': title,
            'sourceUrl': 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(title.replace(' ', '_'), safe='_,().-'),
            'license_raw': g('LicenseShortName'), 'license': norm_license(g('LicenseShortName')),
            'author': g('Artist')[:160], 'date': g('DateTimeOriginal')[:80],
            'description': g('ImageDescription')[:400], 'credit': g('Credit')[:200],
            'width': ii.get('width'), 'height': ii.get('height'),
            'thumb': small, 'full': full,
        })
    return out


def met_search(query: str, limit: int) -> list[dict]:
    # /v1/search a été retiré le 2026-10-01 : /v1.1/search est paginé (offset, limit)
    q = urllib.parse.urlencode({'q': query, 'hasImages': 'true', 'limit': limit * 3})
    ids = ((fetch(f'{MET}.1/search?{q}') or {}).get('objectIDs') or [])[: limit * 3]

    def one(oid):
        try:
            return fetch(f'{MET}/objects/{oid}')
        except Exception:
            return None
    with cf.ThreadPoolExecutor(8) as ex:
        objs = [o for o in ex.map(one, ids) if o]
    out = []
    for o in objs:
        if not o.get('isPublicDomain') or not o.get('primaryImage'):
            continue
        out.append({
            'source': 'met', 'query': query, 'title': o.get('title', ''),
            'sourceUrl': o.get('objectURL'), 'license_raw': 'CC0 (Met Open Access)', 'license': 'CC0',
            'author': ', '.join(x for x in [o.get('artistDisplayName'), o.get('culture')] if x)[:160],
            'date': o.get('objectDate', ''), 'description': f"{o.get('objectName','')} — {o.get('medium','')} — {o.get('creditLine','')}"[:400],
            'credit': o.get('accessionNumber', ''), 'width': None, 'height': None,
            'thumb': o.get('primaryImageSmall') or o.get('primaryImage'), 'full': o.get('primaryImage'),
        })
        if len(out) >= limit:
            break
    return out


def cmd_search(lot: str, queries: list[str], limit: int, met: bool):
    d = CACHE / lot
    d.mkdir(parents=True, exist_ok=True)
    path = d / 'candidates.json'
    cands = json.loads(path.read_text()) if path.exists() else []
    seen = {c['sourceUrl'] for c in cands}
    t0 = time.time()
    # préfixe « met: » → uniquement le Met ; --met → chaque requête sur les deux sources
    jobs = []
    for q in queries:
        if q.startswith('met:'):
            jobs.append((met_search, q[4:]))
        else:
            jobs.append((commons_search, q))
            if met:
                jobs.append((met_search, q))
    # Commons : 2 recherches à la fois au maximum pour éviter les 429 ; le Met gère son propre parallélisme.
    with cf.ThreadPoolExecutor(1 if not met else 2) as ex:
        results = list(ex.map(lambda j: (j[1], j[0].__name__, j[0](j[1], limit)), jobs))
    for q, src, res in results:
        new = [c for c in res if c['sourceUrl'] not in seen]
        for c in new:
            seen.add(c['sourceUrl'])
            c['n'] = len(cands) + 1
            cands.append(c)
        print(f'{src:15} {len(new):3} nouveaux  « {q} »')
    path.write_text(json.dumps(cands, ensure_ascii=False, indent=1))
    print(f'{len(cands)} candidats au total — {time.time() - t0:.0f} s')


def load(lot: str) -> list[dict]:
    return json.loads((CACHE / lot / 'candidates.json').read_text())


def get_bytes(url: str, cache_file: Path) -> bytes | None:
    if cache_file.exists():
        return cache_file.read_bytes()
    try:
        b = fetch(url, binary=True)
    except Exception as e:  # noqa: BLE001
        print('  échec', url, e, file=sys.stderr)
        return None
    if b:
        cache_file.write_bytes(b)
    return b


def cmd_sheet(lot: str, only: list[int] | None = None):
    cands = load(lot)
    if only:
        cands = [c for c in cands if c['n'] in only]
    tdir = CACHE / lot / 'thumbs'
    tdir.mkdir(exist_ok=True)
    t0 = time.time()
    with cf.ThreadPoolExecutor(4) as ex:
        blobs = list(ex.map(lambda c: get_bytes(c['thumb'], tdir / f"{c['n']}.img"), cands))
    cell, cols, per = 260, 6, 30
    for s in range(0, len(cands), per):
        chunk = list(zip(cands, blobs))[s:s + per]
        rows = (len(chunk) + cols - 1) // cols
        sheet = Image.new('RGB', (cols * cell, rows * (cell + 34)), 'white')
        dr = ImageDraw.Draw(sheet)
        for i, (c, b) in enumerate(chunk):
            x, y = (i % cols) * cell, (i // cols) * (cell + 34)
            if b:
                try:
                    im = ImageOps.exif_transpose(Image.open(io.BytesIO(b))).convert('RGB')
                    im.thumbnail((cell - 8, cell - 8))
                    sheet.paste(im, (x + (cell - im.width) // 2, y + 4))
                except Exception:  # noqa: BLE001
                    pass
            lic = c['license'][:12]
            dr.text((x + 4, y + cell), f"#{c['n']} {lic} {c.get('width') or ''}", fill='black')
            dr.text((x + 4, y + cell + 14), c['title'][:40], fill=(90, 90, 90))
        out = CACHE / lot / (f'sheet_{s // per + 1}.jpg' if not only else f'sel_{s // per + 1}.jpg')
        sheet.save(out, quality=80)
        print(out)
    print(f'{len(cands)} vignettes — {time.time() - t0:.0f} s')


def cmd_show(lot: str, n: int):
    c = next(c for c in load(lot) if c['n'] == n)
    print(json.dumps(c, ensure_ascii=False, indent=1))


def standard_url(thumb: str, width: int) -> str:
    """Plus grande vignette standard de Wikimedia sous la largeur de l'original (évite les 429)."""
    std = [x for x in (330, 500, 960, 1280, 1920) if x < width]
    return width_url(thumb, max(std)) if std and '/thumb/' in thumb else thumb


def process(raw: bytes) -> tuple[Image.Image, bytes]:
    """Traitement unique des images publiées : fond blanc, 1600 px maximum, JPEG q80 progressif."""
    im = ImageOps.exif_transpose(Image.open(io.BytesIO(raw)))
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        bg = Image.new('RGB', im.size, 'white')
        bg.paste(im, mask=im.split()[-1])
        im = bg
    im = im.convert('RGB')
    im.thumbnail((1600, 1600))
    buf = io.BytesIO()
    im.save(buf, 'JPEG', quality=80, optimize=True, progressive=True)
    return im, buf.getvalue()


MANIFEST = ROOT / 'scripts' / 'download_all_wiki_images.mjs'


def cmd_rebuild(args: list[str]):
    write = '--write' in args
    only = {a for a in args if a != '--write'}
    text = MANIFEST.read_text()
    items = re.findall(r"filename: '([^']+)',\s*url: '([^']+)'", text)
    if only:
        items = [i for i in items if i[0] in only]
    titles = {}
    for fn, url in items:
        m = re.search(r'Special:FilePath/([^?]+)', url)
        if m:
            titles[fn] = urllib.parse.unquote(m.group(1)).replace('_', ' ')
        else:
            print(f'  ignoré (URL hors Commons) : {fn}', file=sys.stderr)
    info = {}
    names = sorted(set(titles.values()))
    for i in range(0, len(names), 40):
        params = {'action': 'query', 'format': 'json', 'prop': 'imageinfo', 'iiprop': 'url|size',
                  'iiurlwidth': SHEET_W, 'titles': '|'.join('File:' + t for t in names[i:i + 40])}
        data = fetch(API + '?' + urllib.parse.urlencode(params)) or {}
        q = data.get('query', {})
        alias = {n['to']: n['from'] for n in q.get('normalized', []) + q.get('redirects', [])}
        for p in q.get('pages', {}).values():
            ii = (p.get('imageinfo') or [{}])[0]
            t = p['title']
            while t in alias:
                t = alias[t]
            info[t[5:]] = ii
    out_dir = CACHE / 'rebuild'
    out_dir.mkdir(parents=True, exist_ok=True)
    same = diff = fail = 0

    def one(fn: str):
        ii = info.get(titles[fn]) or {}
        if not ii.get('thumburl'):
            return fn, None, 'introuvable sur Commons'
        raw = get_bytes(standard_url(ii['thumburl'], ii.get('width') or 0), out_dir / (fn + '.src'))
        if not raw:
            return fn, None, 'téléchargement impossible'
        return fn, process(raw)[1], ''

    with cf.ThreadPoolExecutor(3) as ex:
        for fn, data, err in ex.map(one, list(titles)):
            if data is None:
                fail += 1
                print(f'✗ {fn} : {err}')
                continue
            (out_dir / fn).write_bytes(data)
            cur = DEST / fn
            if cur.exists() and cur.read_bytes() == data:
                same += 1
                continue
            diff += 1
            old = f'{cur.stat().st_size // 1024} Ko' if cur.exists() else 'absent'
            print(f'≠ {fn} : dépôt {old}, reconstruit {len(data) // 1024} Ko')
            if write:
                cur.write_bytes(data)
    print(f'{same} identiques, {diff} différentes, {fail} échecs — sortie : {out_dir}')
    if write and diff:
        print('Images locales remplacées : relancer npm test (SHA-256 uniques) et relire les diffs.')


def cmd_save(lot: str, n: int, name: str):
    c = next(c for c in load(lot) if c['n'] == n)
    url = c['full']
    w = c.get('width') or 0
    if c['source'] == 'commons' and '/thumb/' in c['thumb']:
        # Wikimedia limite les originaux et les tailles non standard (429) : toujours une vignette standard
        url = standard_url(c['thumb'], w)
    raw = get_bytes(url, CACHE / lot / f'full_{n}.img')
    if not raw:
        sys.exit('téléchargement impossible')
    im, data = process(raw)
    sha = hashlib.sha256(data).hexdigest()
    for f in DEST.iterdir():
        if f.is_file() and hashlib.sha256(f.read_bytes()).hexdigest() == sha:
            sys.exit(f'doublon SHA-256 avec {f.name}')
    out = DEST / f'{name}.jpg'
    out.write_bytes(data)
    print(f'# {out.relative_to(ROOT)}  {im.width}x{im.height}  {len(data) // 1024} Ko  licence {c["license"]} ({c["license_raw"]})')
    print(f'# auteur : {c["author"]}\n# date : {c["date"]}\n# description : {c["description"][:300]}')
    print(f"    {{ filename: '{name}.jpg', url: '{c['full']}' }},  // manifeste")
    print(f"        sourceUrl: '{c['sourceUrl']}',\n        imageUrl: '/images/historical/{name}.jpg',")


def main(argv: list[str]):
    if argv[:1] == ['rebuild']:
        return cmd_rebuild(argv[1:])
    if len(argv) < 2:
        sys.exit(__doc__)
    cmd, lot, rest = argv[0], argv[1], argv[2:]
    if cmd == 'search':
        limit, met, qs = 12, False, []
        it = iter(rest)
        for a in it:
            if a == '--limit':
                limit = int(next(it))
            elif a == '--met':
                met = True
            else:
                qs.append(a)
        cmd_search(lot, qs, limit, met)
    elif cmd == 'bank':
        # fichier « lot | requête » : constitue la banque de candidats de plusieurs lots d'un coup
        by_lot: dict[str, list[str]] = {}
        for line in Path(lot).read_text().splitlines():
            if '|' in line and not line.lstrip().startswith('#'):
                k, q = (x.strip() for x in line.split('|', 1))
                by_lot.setdefault(k, []).append(q)
        for k, qs in by_lot.items():
            print(f'=== {k}')
            cmd_search(k, qs, int(rest[0]) if rest else 10, False)
    elif cmd == 'sheet':
        cmd_sheet(lot, [int(x) for x in rest] or None)
    elif cmd == 'show':
        cmd_show(lot, int(rest[0]))
    elif cmd == 'save':
        cmd_save(lot, int(rest[0]), rest[1])
    else:
        sys.exit(__doc__)


if __name__ == '__main__':
    main(sys.argv[1:])
