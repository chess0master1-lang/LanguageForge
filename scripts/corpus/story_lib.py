"""Read the storybook archives (see build_stories.py for sources and licences): parse() and usable() for build_readers.py."""
import re, tarfile
from collections import defaultdict
FREE = re.compile(r'^(CC-BY|CC BY|CC-BY 4\.0|Public Domain|PD|CC0)$', re.I)


def parse(md):
    blocks = [b.strip() for b in re.split(r'^##[ \t]*$', md.replace('\r', ''), flags=re.M)]
    meta = dict(re.findall(r'^\* ([A-Za-z ]+): *(.*)$', blocks[-1], re.M))
    return {'title': ' '.join(re.sub(r'^#\s*', '', blocks[0]).split()), 'pages': [' '.join(b.split()) for b in blocks[1:-1]], 'meta': meta, 'lic': meta.get('License', '').strip('[] ')}


def load(path):
    out = defaultdict(dict)
    with tarfile.open(path) as tf:
        for m in tf:
            p = m.name.split('/')
            if m.isfile() and len(p) == 3 and re.match(r'\d{4}_.*\.md$', p[2]): out[p[1]][p[2][:4]] = parse(tf.extractfile(m).read().decode('utf-8'))
    return out
