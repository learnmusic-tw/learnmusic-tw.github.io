import json, glob, re, os, hashlib, sys, html
from markdownify import MarkdownConverter
RAW, OUT = sys.argv[1], sys.argv[2]
IMGMAP = {}  # remote url -> local path

def img_key(url):
    ma = re.match(r'https?://blogger\.googleusercontent\.com/img/a/([^=/?#]+)', url)
    if ma: return hashlib.sha1(ma.group(1).encode()).hexdigest()[:10] + '.jpg'
    m = re.match(r'https?://blogger\.googleusercontent\.com/img/(?:b/[^/]+/|a/)?([^/]+)(?:/[^/]+)?/([^/?#]+)$', url)
    m2 = re.match(r'https?://\d\.bp\.blogspot\.com/(.+?)/(?:s\d+[^/]*|w\d+[^/]*)/([^/]+)$', url)
    if 'blogger.googleusercontent.com/img' in url:
        parts = url.split('/')
        name = parts[-1]
        ident = '/'.join(p for p in parts[:-1] if not re.match(r'^(s|w|h)\d', p))
    elif m2:
        ident, name = m2.group(1), m2.group(2)
    else:
        return None
    name = re.sub(r'[^A-Za-z0-9._-]', '_', html.unescape(name))[-60:] or 'image'
    if '.' not in name: name += '.jpg'
    return hashlib.sha1(ident.encode()).hexdigest()[:10] + '-' + name

def full_url(url):
    ma = re.match(r'(https?://blogger\.googleusercontent\.com/img/a/[^=/?#]+)', url)
    if ma: return ma.group(1) + '=s1600'
    if 'blogger.googleusercontent.com/img' in url:
        parts = url.split('/')
        if re.match(r'^(s|w|h)\d', parts[-2]): parts[-2] = 's1600'
        else: parts.insert(-1, 's1600')
        return '/'.join(parts)
    return re.sub(r'/(s|w)\d+[^/]*/([^/]+)$', r'/s1600/\2', url)

def localize(url):
    k = img_key(url)
    if not k: return url
    IMGMAP[k] = full_url(url)
    return '/images/blog/' + k

class Conv(MarkdownConverter):
    def convert_iframe(self, el, text, parent_tags=None, **kw):
        src = el.get('src', '')
        m = re.search(r'youtube(?:-nocookie)?\.com/embed/([\w-]+)', src)
        if m: return '\n\n{{< youtube %s >}}\n\n' % m.group(1)
        return '\n\n<iframe src="%s" width="100%%" height="400" loading="lazy" allowfullscreen></iframe>\n\n' % src
    def convert_script(self, el, text, parent_tags=None, **kw): return ''
    def convert_style(self, el, text, parent_tags=None, **kw): return ''

def to_md(h):
    h = re.sub(r'<(img|a)\b([^>]*?)(src|href)="([^"]+)"', lambda m: '<%s%s%s="%s"' % (m.group(1), m.group(2), m.group(3), localize(html.unescape(m.group(4)))), h)
    md = Conv(heading_style='ATX', bullets='-', strip=['span','font','wbr','u']).convert(h)
    md = re.sub(r'\n{3,}', '\n\n', md).strip() + '\n'
    md = md.replace(' ', ' ')
    md = re.sub(r'!\[([^\]]*)\]\(https?://static\.xx\.fbcdn\.net/[^)]*\)', r'\1', md)
    md = re.sub(r'https?://learnmusic-tw\.blogspot\.(?:com|tw)(/[^\s)>"]*)?', lambda m: re.sub(r'[?&](fbclid|m)=[^\s)>"&]*', '', m.group(1) or '/'), md)
    return md

def yq(s): return json.dumps(s, ensure_ascii=False)

def alt(e): return [l['href'] for l in e['link'] if l['rel'] == 'alternate'][0]

posts = []
for f in sorted(glob.glob(RAW + '/posts_*.json')):
    posts += json.load(open(f))['feed'].get('entry', [])
for e in posts:
    url = alt(e); path = re.sub(r'^https?://[^/]+', '', url)
    y, mo, slug = re.match(r'/(\d{4})/(\d{2})/(.+)\.html$', path).groups()
    pid = e['id']['$t'].split('post-')[-1]
    tags = [c['term'] for c in e.get('category', [])]
    d = os.path.join(OUT, 'content/posts', y, mo); os.makedirs(d, exist_ok=True)
    fn = os.path.join(d, f'{slug}-{pid[-6:]}.md')
    fm = ['---', 'title: ' + yq(e['title']['$t'].strip() or '(無標題)'), 'date: ' + e['published']['$t'],
          'lastmod: ' + e['updated']['$t'], 'url: ' + yq(path), 'tags: ' + yq(tags), 'blogger_id: ' + yq(pid), '---', '']
    open(fn, 'w').write('\n'.join(fm) + to_md(e['content']['$t']))

MENU = ['learnmusic','blog-page_10','blog-page_7675','blog-page_12','blog-page_2330','blog-page_19','blog-page','blog-page_3640','blog-page_44','blog-page_26','blog-page_04','faq','film-scoring','blog-page_7','blog-page_27','blog-page_6','faq_21','blog-page_1347','blog-page_25','faq_5','film-scoring_9','blog-page_4','blog-page_11','blog-page_30','blog-page_76','fb','blog-page_7681','blog-page_55']
pages = json.load(open(RAW + '/pages.json'))['feed'].get('entry', [])
os.makedirs(os.path.join(OUT, 'content/pages'), exist_ok=True)
for e in pages:
    path = re.sub(r'^https?://[^/]+', '', alt(e)); slug = re.match(r'/p/(.+)\.html$', path).group(1)
    body = e['content']['$t']
    draft = len(re.sub(r'<[^>]+>|\s', '', body)) < 20
    fm = ['---', 'title: ' + yq(e['title']['$t'].strip()), 'date: ' + e['published']['$t'], 'lastmod: ' + e['updated']['$t'],
          'url: ' + yq(path)]
    if draft: fm.append('draft: true')
    fm += ['---', '']
    open(os.path.join(OUT, 'content/pages', slug + '.md'), 'w').write('\n'.join(fm) + to_md(body))

json.dump(IMGMAP, open(os.path.join(OUT, 'scripts/imgmap.json'), 'w'), indent=1)
print(len(posts), 'posts', len(pages), 'pages', len(IMGMAP), 'images')

# --- Post-pass: turn relative autolinks like </p/faq.html> (invalid in Markdown)
# into [頁面標題](/p/faq.html) links, using each target's title.
import glob as _g
titles = {'/': 'Learnmusic 首頁'}
for f in _g.glob(os.path.join(OUT, 'content/**/*.md'), recursive=True):
    s = open(f).read()
    mu = re.search(r'^url: "([^"]+)"', s, re.M); mt = re.search(r'^title: (".*")$', s, re.M)
    if mu and mt: titles[mu.group(1)] = json.loads(mt.group(1))
def _fix(m):
    u = m.group(1); base = u.split('#')[0].split('?')[0]
    return '[%s](%s)' % (titles.get(base, u).replace('[', '［').replace(']', '］'), u)
n = 0
for f in _g.glob(os.path.join(OUT, 'content/**/*.md'), recursive=True):
    s = orig = open(f).read()
    s = re.sub(r'https?://learnmusic-tw\.blogspot\.(?:com|tw)(/[^\s)>"]*)?', lambda m: re.sub(r'(%C2%A0|[?&](fbclid|m)=[^\s)>"&]*)', '', m.group(1) or '/'), s)
    s = re.sub(r'\[(/[^\]\s]*)\]\((/[^)\s]*)\)', lambda m: '[%s](%s)' % (titles.get(m.group(2).split('#')[0], m.group(1)), m.group(2)), s)
    s2, k = re.subn(r'<(/(?:[^<>\s]*\.html[^<>\s]*|search/[^<>\s]*)?)>', _fix, s)
    if s2 != orig: open(f, 'w').write(s2)
    n += k
print('fixed relative links:', n)

# --- SEO / readability pass -------------------------------------------------
# 1) A line that is only **bold text** (a pseudo-heading in Blogger) becomes ### heading.
# 2) Add description (first ~120 chars of text), categories (from tag→topic map), keywords.
CATS = {
    '研究所升學': ['00 Learnmusic 升研究所課程 FAQ', '01 音樂所考試參考書目', '02 非科班考音樂系所', '03 音樂所在職專班考試',
                '04 音樂所考生心得分享', '05 音樂所考試共同科目準備秘訣', '06 音樂系所招生資訊'],
    '大學升學': ['00 Learnmusic 升大學課程FAQ', '00 Learnmusic 升學課程 FAQ'],
    '留學申請': ['08 音樂碩士班留學申請'],
    '音樂理論': ['07 音樂理論雜談', '09 音樂工作坊密集課程'],
    '數位音樂與編曲': ['10 數位音樂創作與編曲學習', '04 數位音樂資訊'],
    '音樂生涯漫談': ['01 音樂教學甘苦談', '02 音樂創作閒聊', '03 音樂系的出路', '05 音樂會資訊', '06 Learnmusic 私房筆記', '06 音樂比賽資訊'],
}
TAG2CAT = {t: c for c, ts in CATS.items() for t in ts}
def plain(md):
    t = re.sub(r'\{\{<[^>]*>\}\}|<[^>]+>|!\[[^\]]*\]\([^)]*\)', ' ', md)
    t = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', t)
    t = re.sub(r'[#*_>`|\\-]+', ' ', t)
    return re.sub(r'\s+', ' ', t).strip()
for f in _g.glob(os.path.join(OUT, 'content/**/*.md'), recursive=True):
    if os.path.basename(f) == '_index.md': continue
    s = open(f).read()
    m = re.match(r'---\n(.*?)\n---\n(.*)', s, re.S)
    if not m: continue
    fm, body = m.group(1), m.group(2)
    body = re.sub(r'(?m)^\*\*([^*\n]{2,40}?)\*\*[ \t\\]*$', r'### \1', body)
    title = json.loads(re.search(r'^title: (".*")$', fm, re.M).group(1))
    body = re.sub(r'^\s*(### |\*\*)' + re.escape(title) + r'(\*\*)?[ \t\\]*\n', '', body)
    desc = plain(body)
    if desc.startswith(title): desc = desc[len(title):].strip(' ：:')
    desc = desc[:120]
    tags = json.loads((re.search(r'^tags: (\[.*\])$', fm, re.M) or [None, '[]'])[1])
    cats = sorted({TAG2CAT[t] for t in tags if t in TAG2CAT})
    fm = re.sub(r'(?m)^(description|categories|keywords): .*\n?', '', fm)
    fm += '\ndescription: ' + yq(desc)
    if cats: fm += '\ncategories: ' + yq(cats)
    open(f, 'w').write('---\n' + fm + '\n---\n' + body)
print('seo pass done')

# --- Internal linking: first mention of a course keyword in a post links to its course page (max 3/post).
KEYLINKS = [('和聲學', '/p/blog-page_7675.html'), ('對位法', '/p/blog-page_2330.html'), ('樂曲分析', '/p/blog-page_12.html'),
            ('理論作曲', '/p/blog-page.html'), ('爵士和聲', '/p/blog-page_7.html'), ('電子音樂', '/p/blog-page_26.html'),
            ('數位音樂創作', '/p/blog-page_3640.html'), ('遠距線上課程', '/p/blog-page_76.html'), ('電影配樂', '/p/film-scoring.html'),
            ('考古題', '/p/blog-page_04.html'), ('音樂軟體', '/p/blog-page_6.html')]
nl = 0
for f in _g.glob(os.path.join(OUT, 'content/posts/**/*.md'), recursive=True):
    if os.path.basename(f) == '_index.md': continue
    s = open(f).read(); head, body = s.split('\n---\n', 1)
    lines = body.split('\n'); used = 0; done = set()
    for i, ln in enumerate(lines):
        if used >= 3: break
        if not ln.strip() or ln.lstrip().startswith(('#', '<', '{{', '|', '![')): continue
        for kw, url in KEYLINKS:
            if used >= 3 or url in done or url in body: continue
            # only in plain text segments (not inside existing [..](..) or <..>)
            segs = re.split(r'(\[[^\]]*\]\([^)]*\)|<[^>]*>|`[^`]*`)', ln)
            for j in range(0, len(segs), 2):
                k = segs[j].find(kw)
                if k >= 0:
                    segs[j] = segs[j][:k] + '[%s](%s)' % (kw, url) + segs[j][k+len(kw):]
                    ln = ''.join(segs); lines[i] = ln; used += 1; done.add(url); nl += 1
                    break
    open(f, 'w').write(head + '\n---\n' + '\n'.join(lines))
print('keyword links added:', nl)

# --- Literal \*\*text\*\* typed inside Blogger's editor was meant as bold.
for f in _g.glob(os.path.join(OUT, 'content/**/*.md'), recursive=True):
    s = open(f).read(); s2 = re.sub(r'\\\*\\\*([^*\n]{1,80}?)\\\*\\\*', r'**\1**', s)
    if s2 != s: open(f, 'w').write(s2)
