import sys, re, importlib
import os as _o; sys.path.insert(0, _o.path.dirname(_o.path.abspath(__file__)))
from bs4 import BeautifulSoup, NavigableString
from tr_index import T
from tr_sub import SAB, CHAT, CONTACT

ROOT = _o.path.dirname(_o.path.dirname(_o.path.abspath(__file__))) + '/'
LANGS = [('fr', 'Français', ''), ('en', 'English', 'en/'), ('de', 'Deutsch', 'de/'), ('tr', 'Türkçe', 'tr/'), ('pl', 'Polski', 'pl/'), ('yi', 'ייִדיש', 'yi/')]
VER = 'v=33'

def norm(s):
    return s.replace(' ', ' ').replace(' ', ' ')

def apply(s, pairs, name):
    s = norm(s)
    miss = [a for a, b in pairs if a not in s]
    if miss:
        print('MISSING in', name); [print('  ', m[:100]) for m in miss]
    for a, b in pairs:
        s = s.replace(a, b)
    return s

def switcher(cur, depth, page):
    """page: 'home' | 'sabotage' | 'chatterville' | 'contact'"""
    up = '../' * depth
    items = []
    for code, label, path in LANGS:
        if page == 'home' or code in ('fr', 'en'):
            tgt = {'home': '', 'sabotage': 'sabotage/', 'chatterville': 'chatterville/', 'contact': 'contact.html'}[page]
            href = up + path + tgt
        else:
            href = up + path
        if href == '':
            href = './'
        cur_attr = ' aria-current="true"' if code == cur else ''
        items.append(f'<li><a href="{href}" hreflang="{code}" lang="{code}"{cur_attr}>{label}</a></li>')
    lab = {'fr': 'Langue', 'en': 'Language', 'de': 'Sprache', 'tr': 'Dil', 'pl': 'Język', 'yi': 'שפּראַך'}[cur]
    th = {'fr': 'Mode jour ou nuit', 'en': 'Light or dark mode', 'de': 'Tag- oder Nachtmodus', 'tr': 'Gündüz ya da gece modu', 'pl': 'Tryb dzienny lub nocny', 'yi': 'טאָג אָדער נאַכט'}[cur]
    sun = '<svg class="soleil" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1"/></svg>'
    moon = '<svg class="lune" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>'
    return (f'<details class="langues"><summary aria-label="{lab}">{cur.upper()}</summary>'
            f'<ul>{"".join(items)}</ul></details><button class="theme" type="button" aria-label="{th}" title="{th}">{sun}{moon}</button>'
            f'<a class="lien-li" href="https://www.linkedin.com/in/hadrien-basch-390b62192/" aria-label="LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.05c.53-1 1.83-2 3.77-2 4.03 0 4.78 2.6 4.78 6V21h-4v-5.1c0-1.22-.02-2.8-1.7-2.8-1.71 0-1.97 1.33-1.97 2.7V21h-4z"/></svg></a>\n')

def add_switch(s, cur, depth, page):
    sw = switcher(cur, depth, page)
    s = re.sub(r'(<a class="bouton petit" href="[^"]*contact\.html"[^>]*>[^<]*</a>\n)', lambda m: m.group(1) + sw, s, count=1)
    return s

def alternates(depth):
    up = '../' * depth
    out = ''.join(f'<link rel="alternate" hreflang="{c}" href="https://hadrienbasch.com/{p}">\n' for c, _, p in LANGS)
    return out + '<link rel="alternate" hreflang="x-default" href="https://hadrienbasch.com/">\n'

def head_extra(s, depth, home=True):
    if home:
        s = s.replace('</head>', alternates(depth) + '</head>', 1)
    return s

def bump(s):
    return re.sub(r'style\.css\?v=\d+', 'style.css?' + VER, s)

# ---------- FR pages: add switcher + alternates ----------
fr = open(ROOT + 'index.html').read()
fr = re.sub(r'<details class="langues">.*?</details>(<button class="theme".*?</button>)?(<a class="lien-li".*?</a>)?\n', '', fr, flags=re.S)
fr = re.sub(r'<link rel="alternate" hreflang[^>]*>\n', '', fr)
fr = head_extra(add_switch(fr, 'fr', 0, 'home'), 0)
open(ROOT + 'index.html', 'w').write(bump(fr))
for p, page in [('sabotage/index.html', 'sabotage'), ('chatterville/index.html', 'chatterville'), ('contact.html', 'contact')]:
    s = open(ROOT + p).read()
    s = re.sub(r'<details class="langues">.*?</details>(<button class="theme".*?</button>)?(<a class="lien-li".*?</a>)?\n', '', s, flags=re.S)
    depth = 1 if '/' in p else 0
    s = add_switch(s, 'fr', depth, page)
    open(ROOT + p, 'w').write(bump(s))

# ---------- EN home ----------
src = open(ROOT + 'index.html').read()
src = re.sub(r'<details class="langues">.*?</details>(<button class="theme".*?</button>)?(<a class="lien-li".*?</a>)?\n', '', src, flags=re.S)
src = re.sub(r'<link rel="alternate" hreflang[^>]*>\n', '', src)
en = apply(src, T, 'index')
for a, b in [('href="style.css', 'href="../style.css'), ('src="img/', 'src="../img/'), ('href="img/', 'href="../img/'),
             ('href="cv/', 'href="../cv/'), ('href="films/', 'href="../films/'), ('src="jeux.js', 'src="../jeux.js')]:
    en = en.replace(a, b)
en_base = en
import os
os.makedirs(ROOT + 'en', exist_ok=True)
en_out = head_extra(add_switch(en, 'en', 1, 'home'), 1)
en_out = en_out.replace('content="https://hadrienbasch.com/img/', 'content="https://hadrienbasch.com/img/')
open(ROOT + 'en/index.html', 'w').write(bump(en_out))

# ---------- EN sub pages ----------
def sub(path, pairs, page):
    s = open(ROOT + path).read()
    s = re.sub(r'<details class="langues">.*?</details>(<button class="theme".*?</button>)?(<a class="lien-li".*?</a>)?\n', '', s, flags=re.S)
    s = apply(s, pairs, path)
    if path == 'contact.html':
        for a, b in [('href="style.css', 'href="../style.css'), ('href="./"', 'href="./"')]:
            s = s.replace(a, b)
        depth = 1
    else:
        s = s.replace('href="../style.css', 'href="../../style.css').replace('src="../img/', 'src="../../img/')
        s = s.replace('href="../cv/', 'href="../../cv/')
        depth = 2
    s = add_switch(s, 'en', depth, page)
    out = 'en/' + path
    os.makedirs(os.path.dirname(ROOT + out), exist_ok=True)
    open(ROOT + out, 'w').write(bump(s))
sub('sabotage/index.html', SAB, 'sabotage')
sub('chatterville/index.html', CHAT, 'chatterville')
sub('contact.html', CONTACT, 'contact')

# ---------- other languages from EN ----------
def translate(html, D, code):
    soup = BeautifulSoup(html, 'html.parser')
    missing = set()
    for t in list(soup.find_all(string=True)):
        if t.parent.name in ('script', 'style'):
            continue
        x = t.strip()
        if not x:
            continue
        xn = x.replace('\xa0', ' ')
        if xn in D:
            t.replace_with(NavigableString(t.replace(x, D[xn])))
        elif re.search(r'[A-Za-z]{4,}', x) and ' ' in x:
            missing.add(x)
    for tag in soup.find_all(True):
        for at in ('alt', 'content', 'aria-label', 'title'):
            v = tag.get(at)
            if v and v in D:
                tag[at] = D[v]
    out = str(soup)
    return out, missing

for code, label, path in LANGS[2:]:
    D = importlib.import_module('tr_' + code).D
    h = en_base.replace('<html lang="en">', f'<html lang="{code}"' + (' dir="rtl"' if code == 'yi' else '') + '>')
    # sub pages only exist in FR/EN: point to the English ones
    h = h.replace('href="sabotage/"', 'href="../en/sabotage/"').replace('href="contact.html"', 'href="../en/contact.html"')
    h, miss = translate(h, D, code)
    if code == 'yi':
        h = h.replace('family=Source+Serif+4', 'family=Noto+Serif+Hebrew:wght@400;500;600&family=Noto+Sans+Hebrew:wght@400;500;600&family=Source+Serif+4')
    h = head_extra(add_switch(h, code, 1, 'home'), 1)
    os.makedirs(ROOT + path, exist_ok=True)
    open(ROOT + path + 'index.html', 'w').write(bump(h))
    print(code, 'untranslated:', len(miss))
    for m in sorted(miss): print('   ', m[:110])
