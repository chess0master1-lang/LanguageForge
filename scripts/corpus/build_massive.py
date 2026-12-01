"""Everyday spoken requests with English, by situation, from MASSIVE (Amazon, 2022; CC BY 4.0): 51 locales, ~16,500
utterances each, the same ids across languages so every utterance has its English original.

Usage: python -I scripts/corpus/build_massive.py <massive_1.1_data_dir> [out_dir]
Keeps utterances that annotators rated grammatical (mean grammar score ≥ 3 of 4) and that are 3–16 words, groups them by
scenario (alarm, weather, transport, takeaway, music, calendar…), up to 30 per scenario; level A1 (≤ 6 words) or A2.
Output: <out_dir>/<id>.json in the pattern-unit shape → “Everyday” units (js/data/packs.js), each a situation with real
requests, questions and answers a learner must handle, with the usual sentence exercises.
"""
import json, os, sys
from collections import defaultdict

SRC = sys.argv[1]
OUT = sys.argv[2] if len(sys.argv) > 2 else 'data/everyday'
LOCALE = {'af-ZA': 'af', 'am-ET': 'am', 'ar-SA': 'arb', 'az-AZ': 'az', 'bn-BD': 'bn', 'ca-ES': 'ca', 'cy-GB': 'cy', 'da-DK': 'da', 'de-DE': 'de', 'el-GR': 'el', 'es-ES': 'es', 'fa-IR': 'fa', 'fi-FI': 'fi', 'fr-FR': 'fr', 'he-IL': 'he', 'hi-IN': 'hi', 'hu-HU': 'hu', 'hy-AM': 'hy', 'id-ID': 'id', 'is-IS': 'is', 'it-IT': 'it', 'ja-JP': 'ja', 'jv-ID': 'jv', 'ka-GE': 'ka', 'km-KH': 'km', 'kn-IN': 'kn', 'ko-KR': 'ko', 'lv-LV': 'lv', 'ml-IN': 'ml', 'mn-MN': 'mn', 'ms-MY': 'ms', 'my-MM': 'my', 'nb-NO': 'nb', 'nl-NL': 'nl', 'pl-PL': 'pl', 'pt-PT': 'pt', 'ro-RO': 'ro', 'ru-RU': 'ru', 'sl-SL': 'sl', 'sq-AL': 'sq', 'sv-SE': 'sv', 'sw-KE': 'sw', 'ta-IN': 'ta', 'te-IN': 'te', 'th-TH': 'th', 'tl-PH': 'tl', 'tr-TR': 'tr', 'ur-PK': 'ur', 'vi-VN': 'vi', 'zh-CN': 'zh'}
SCENARIO = {'alarm': 'Alarms and reminders', 'audio': 'Volume and sound', 'calendar': 'Calendar and appointments', 'cooking': 'Cooking', 'datetime': 'Dates and times', 'email': 'Email and messages', 'general': 'Small talk and general requests', 'iot': 'Lights and devices at home', 'lists': 'Shopping and to-do lists', 'music': 'Music', 'news': 'News', 'play': 'Playing media', 'qa': 'Questions and facts', 'recommendation': 'Recommendations: places and events', 'social': 'Social media and contacts', 'takeaway': 'Ordering food', 'transport': 'Transport and travel', 'weather': 'Weather'}
PER, BASE = 30, 988_000_000
SRCLINE = 'MASSIVE 1.1 (Amazon, 2022) · CC BY 4.0'
CHARS = {'ja', 'zh', 'th', 'km', 'my'}


def good(r):
    js = r.get('judgments') or []
    g = [j.get('grammar_score', 0) for j in js]
    return not g or sum(g) / len(g) >= 3


def words(t, chars): return len(t) // 2 if chars else len(t.split())


en = {}
for line in open(os.path.join(SRC, 'en-US.jsonl'), encoding='utf-8'):
    r = json.loads(line); en[r['id']] = r['utt']
os.makedirs(OUT, exist_ok=True)
tot_u = tot_r = 0
for loc, cid in LOCALE.items():
    p = os.path.join(SRC, loc + '.jsonl')
    if not os.path.exists(p): continue
    chars = cid in CHARS
    by = defaultdict(list)
    for line in open(p, encoding='utf-8'):
        r = json.loads(line)
        e = en.get(r['id'])
        if not e or not good(r) or not (3 <= words(r['utt'], chars) <= 16) or r['utt'].strip().lower() == e.strip().lower(): continue
        by[r['scenario']].append((r['id'], r['utt'].strip(), e.strip()))
    patterns = []
    for sc, name in SCENARIO.items():
        rows = sorted(by.get(sc, []), key=lambda x: len(x[1]))[:PER]
        if len(rows) < 8: continue
        short = sum(1 for _, t, _ in rows if words(t, chars) <= 6)
        level = 'A1' if short >= len(rows) / 2 else 'A2'
        patterns.append({'id': sc, 'level': level, 'name': name, 'about': f'Real spoken requests and questions about {name.lower()}, as people say them to a voice assistant, with their English. Notice the verb forms used for requests and the words for times, places and things.', 'cue': '',
                         'rows': [[BASE + int(i), t, [e], level, None, [], None, f'MASSIVE {loc} {i} · {SRCLINE}'] for i, t, e in rows]})
    if not patterns: continue
    with open(os.path.join(OUT, cid + '.json'), 'w', encoding='utf-8') as f:
        json.dump({'id': cid, 'source': 'MASSIVE (FitzGerald et al., Amazon, 2022): everyday utterances localised by native speakers', 'license': 'CC BY 4.0', 'method': 'by scenario; annotator grammar score ≥ 3', 'patterns': patterns}, f, ensure_ascii=False, separators=(',', ':'))
    tot_u += len(patterns); tot_r += sum(len(p['rows']) for p in patterns)
    print(cid, len(patterns), flush=True)
print('total everyday units', tot_u, 'utterances', tot_r)
