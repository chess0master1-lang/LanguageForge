"""Register an authored course file: import in courses/index.js, mark the catalogue entry structured, precache in sw.js.
Usage: python -I scripts/add_course.py <id> [<id> ...]   (file js/data/courses/<id>.js must exist; default export)."""
import re, sys

def rw(path, fn):
    s = open(path, encoding='utf8').read(); t = fn(s)
    open(path, 'w', encoding='utf8').write(t)

for cid in sys.argv[1:]:
    var = 'c_' + re.sub(r'\W', '_', cid)
    def idx(s):
        if f"from './{cid}.js';" in s: return s
        s = s.replace("import { makeCourse } from './_make.js';", f"import {var} from './{cid}.js';\nimport {{ makeCourse }} from './_make.js';", 1)
        return re.sub(r"const BASE = \[", f"const BASE = [{var}, ", s, count=1)
    rw('js/data/courses/index.js', idx)
    def cat(s):
        m = re.search(r"  L\('" + re.escape(cid) + r"',[^\n]*\n", s)
        if not m: raise SystemExit(f'catalog entry {cid} not found')
        line = m.group(0)
        if "tier: 'structured'" in line: return s
        if line.rstrip().endswith('}),'):
            new = line.replace('}),', f", tier: 'structured', course: '{cid}' }}),", 1) if 'tier:' not in line else re.sub(r"tier: '\w+'", "tier: 'structured'", line)
            if "course:" not in new: new = new.replace("tier: 'structured'", f"tier: 'structured', course: '{cid}'")
        else:
            new = line.replace("'),\n", f"', {{ tier: 'structured', course: '{cid}' }}),\n", 1)
        return s.replace(line, new, 1)
    rw('js/data/catalog.js', cat)
    def sw(s):
        if f"'js/data/courses/{cid}.js'" in s: return s
        s = s.replace("'js/data/courses/el.js',", f"'js/data/courses/el.js', 'js/data/courses/{cid}.js',", 1)
        return re.sub(r"lf-v0\.(\d+)\.(\d+)", lambda m: f"lf-v0.{m.group(1)}.{int(m.group(2)) + 1}", s, count=1)
    rw('sw.js', sw)
    print('registered', cid)
