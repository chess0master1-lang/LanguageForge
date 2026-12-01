"""Topic vocabulary units for every course from verified dictionary data (docs/MISSION.md §1, §4).

Usage: python -I scripts/curriculum/build_topics.py [out_dir]

Each topic is an English word list (numbers, days, family, food…; the lists are English, so nothing language-specific is
invented). For each course the English → language dictionary (data/dict/<id>.json: Wiktionary translation tables plus the
course's core-word meanings) gives the word, part of speech and romanisation, and the core-word list gives a real example
sentence with English where one exists. A topic unit is written only when at least 8 of its words are found.
Output: <out_dir>/<id>.json → “Topics” units via js/data/packs.js, labelled as built from dictionary data.
"""
import json, os, sys

OUT = sys.argv[1] if len(sys.argv) > 1 else 'data/topics'
TOPICS = [
    ('A1', 'numbers', 'Numbers 1–20', ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty', 'hundred', 'thousand', 'zero']),
    ('A1', 'greetings', 'Greetings and courtesy', ['hello', 'goodbye', 'yes', 'no', 'please', 'thank you', 'sorry', 'excuse me', 'good morning', 'good night', 'welcome', 'friend', 'name', 'how', 'well', 'okay']),
    ('A1', 'people', 'People and family', ['mother', 'father', 'son', 'daughter', 'brother', 'sister', 'child', 'baby', 'man', 'woman', 'boy', 'girl', 'husband', 'wife', 'grandmother', 'grandfather', 'family', 'parent', 'uncle', 'aunt', 'person', 'people']),
    ('A1', 'body', 'The body', ['head', 'face', 'eye', 'ear', 'nose', 'mouth', 'tooth', 'hair', 'hand', 'arm', 'leg', 'foot', 'finger', 'heart', 'back', 'stomach', 'blood', 'skin', 'bone', 'neck']),
    ('A1', 'food', 'Food and drink', ['water', 'bread', 'rice', 'meat', 'fish', 'egg', 'milk', 'fruit', 'vegetable', 'salt', 'sugar', 'oil', 'tea', 'coffee', 'beer', 'wine', 'soup', 'cheese', 'apple', 'potato', 'chicken', 'to eat', 'to drink', 'hungry', 'thirsty']),
    ('A1', 'home', 'The home', ['house', 'room', 'door', 'window', 'bed', 'table', 'chair', 'kitchen', 'bathroom', 'wall', 'floor', 'roof', 'key', 'garden', 'light', 'fire', 'water', 'to sleep', 'to live', 'home']),
    ('A1', 'time', 'Days, months and time', ['day', 'night', 'morning', 'evening', 'week', 'month', 'year', 'today', 'tomorrow', 'yesterday', 'hour', 'minute', 'now', 'always', 'never', 'Monday', 'Sunday', 'January', 'summer', 'winter', 'time', 'clock', 'early', 'late']),
    ('A1', 'colours', 'Colours and sizes', ['red', 'blue', 'green', 'yellow', 'black', 'white', 'big', 'small', 'long', 'short', 'new', 'old', 'good', 'bad', 'hot', 'cold', 'colour']),
    ('A1', 'verbs', 'Everyday verbs', ['to be', 'to have', 'to go', 'to come', 'to see', 'to know', 'to want', 'to give', 'to take', 'to make', 'to say', 'to speak', 'to hear', 'to do', 'to think', 'to like', 'to buy', 'to read', 'to write', 'to work', 'to play', 'to open', 'to close', 'to help']),
    ('A2', 'town', 'Around town', ['street', 'city', 'village', 'shop', 'market', 'school', 'hospital', 'church', 'bank', 'station', 'road', 'bridge', 'river', 'bus', 'car', 'train', 'ticket', 'left', 'right', 'far', 'near', 'map', 'police', 'restaurant', 'hotel']),
    ('A2', 'work', 'Work and school', ['work', 'job', 'teacher', 'student', 'doctor', 'farmer', 'office', 'money', 'price', 'to pay', 'to learn', 'to teach', 'book', 'paper', 'pen', 'letter', 'question', 'answer', 'lesson', 'to study', 'exam', 'boss', 'shop']),
    ('A2', 'weather', 'Weather and nature', ['rain', 'sun', 'wind', 'snow', 'cloud', 'sky', 'sea', 'mountain', 'tree', 'flower', 'forest', 'field', 'stone', 'earth', 'moon', 'star', 'animal', 'dog', 'cat', 'bird', 'horse', 'cow', 'weather', 'hot', 'cold']),
    ('A2', 'clothes', 'Clothes and shopping', ['shirt', 'trousers', 'dress', 'shoe', 'hat', 'coat', 'to wear', 'to buy', 'to sell', 'cheap', 'expensive', 'size', 'to try', 'bag', 'gift', 'cotton', 'leather', 'money', 'price', 'to pay']),
    ('A2', 'health', 'Health and feelings', ['sick', 'healthy', 'pain', 'medicine', 'doctor', 'tired', 'happy', 'sad', 'angry', 'afraid', 'to love', 'to hate', 'to cry', 'to laugh', 'to hope', 'to worry', 'strong', 'weak', 'to rest', 'to die', 'to live', 'to feel']),
    ('A2', 'travel', 'Travel', ['to travel', 'journey', 'airport', 'plane', 'ship', 'boat', 'passport', 'ticket', 'hotel', 'room', 'to arrive', 'to leave', 'to return', 'country', 'border', 'luggage', 'to visit', 'guest', 'to wait', 'to stay']),
    ('B1', 'society', 'Society and government', ['government', 'law', 'president', 'king', 'election', 'vote', 'freedom', 'war', 'peace', 'army', 'police', 'court', 'judge', 'right', 'citizen', 'nation', 'tax', 'crime', 'power', 'party', 'minister', 'state']),
    ('B1', 'economy', 'Money and the economy', ['economy', 'trade', 'business', 'company', 'to earn', 'to spend', 'to save', 'bank', 'loan', 'debt', 'poor', 'rich', 'poverty', 'wealth', 'market', 'industry', 'worker', 'to produce', 'profit', 'growth']),
    ('B1', 'science', 'Science and technology', ['science', 'to discover', 'experiment', 'computer', 'internet', 'telephone', 'machine', 'energy', 'electricity', 'engine', 'to invent', 'research', 'theory', 'to measure', 'number', 'chemistry', 'physics', 'medicine', 'disease', 'cell']),
    ('B1', 'culture', 'Arts and culture', ['music', 'song', 'to sing', 'to dance', 'film', 'theatre', 'painting', 'artist', 'poem', 'story', 'history', 'tradition', 'festival', 'language', 'to translate', 'newspaper', 'television', 'radio', 'writer', 'library']),
    ('B1', 'mind', 'Opinions and thinking', ['to believe', 'to doubt', 'opinion', 'truth', 'lie', 'reason', 'to agree', 'to disagree', 'to decide', 'to remember', 'to forget', 'to understand', 'to explain', 'idea', 'problem', 'to solve', 'important', 'possible', 'certain', 'to seem']),
    ('B2', 'environment', 'Environment and climate', ['environment', 'climate', 'pollution', 'to protect', 'to destroy', 'species', 'to recycle', 'waste', 'forest', 'drought', 'flood', 'temperature', 'carbon', 'energy', 'sustainable', 'to threaten', 'resource', 'population', 'to reduce', 'to increase']),
    ('B2', 'relations', 'Relationships and conflict', ['to argue', 'to apologise', 'to forgive', 'to trust', 'to betray', 'jealous', 'to negotiate', 'compromise', 'to persuade', 'to refuse', 'to accept', 'to promise', 'to threaten', 'respect', 'to insult', 'to praise', 'to blame', 'guilty', 'innocent', 'to support']),
    ('B2', 'abstract', 'Abstract nouns', ['freedom', 'justice', 'equality', 'responsibility', 'development', 'experience', 'knowledge', 'memory', 'purpose', 'effect', 'cause', 'consequence', 'influence', 'advantage', 'disadvantage', 'difference', 'relationship', 'behaviour', 'attitude', 'identity']),
    ('C1', 'argument', 'Argument and evaluation', ['to argue', 'to claim', 'to assume', 'evidence', 'to prove', 'to contradict', 'to imply', 'to emphasise', 'to justify', 'to criticise', 'hypothesis', 'to analyse', 'to conclude', 'nevertheless', 'although', 'therefore', 'whereas', 'to acknowledge', 'to undermine', 'to outweigh']),
    ('C1', 'formal', 'Formal and professional', ['to appoint', 'to resign', 'to negotiate', 'contract', 'to comply', 'regulation', 'to authorise', 'to submit', 'deadline', 'to postpone', 'to implement', 'to consult', 'to approve', 'to reject', 'to inform', 'to request', 'to confirm', 'to apologise', 'to recommend', 'to assess']),
]
MIN = 8
idx = json.load(open('data/vocab/index.json', encoding='utf-8'))
os.makedirs(OUT, exist_ok=True)
total_units = total_words = 0
for e in idx:
    cid = e['id']
    dp = f'data/dict/{cid}.json'
    if not os.path.exists(dp): continue
    en = json.load(open(dp, encoding='utf-8'))['en']
    core = {r[0]: r for r in json.load(open(f'data/vocab/{cid}.json', encoding='utf-8'))['words']}
    units = []
    used = set()
    for level, tid, title, heads in TOPICS:
        rows = []
        for h in heads:
            key = h[3:] if h.startswith('to ') else h
            cands = en.get(key) or en.get(h) or []
            for w, pos, sense, rom in cands[:1]:   # the first (most frequent / taught) word for the English head
                if w in used or len(w) > 30: continue
                if h.startswith('to ') and pos and pos not in ('verb', ''): continue
                c = core.get(w)
                rows.append({'t': w, 'g': h, 'pos': pos or (c[2] if c else ''), 'tr': rom or (c[8] if c and len(c) > 8 else ''), 'ex': [c[5], c[6]] if c and c[5] and c[6] else None, 'band': c[3] if c else None})
                used.add(w)
        if len(rows) >= MIN:
            units.append({'id': tid, 'level': level, 'title': title, 'words': rows})
            total_words += len(rows)
    if not units: continue
    with open(os.path.join(OUT, cid + '.json'), 'w', encoding='utf-8') as f:
        json.dump({'id': cid, 'source': 'Topic lists in English; words from the course dictionary (English Wiktionary translation tables and core-word meanings, CC BY-SA 4.0); examples from the course’s sentence packs', 'units': units}, f, ensure_ascii=False, separators=(',', ':'))
    total_units += len(units)
    print(cid, len(units), flush=True)
print('total topic units', total_units, 'words', total_words)
