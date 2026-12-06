"""Arabic dictation pack from Tunisian_MSA (OpenSLR SLR46, Apache-2.0): 118 Tunisian speakers answering simple questions in
Modern Standard Arabic, recorded for language-learning applications.

    python -I scripts/listening/build_tunisian.py <Tunisian_MSA.tar.gz>

The answers were spontaneous, so nothing is imported in bulk: a sentence is kept when at least two recordings carry the
identical transcript and it passes SKIP (agreement or case slips, and interrogation or intimate-health topics), or when it
is in LONG (single answers selected by hand). Answers that differ only in yes/no, negation or spelling count as one
sentence, so an examination clip never repeats a lesson clip. The selection is model-assisted and awaits native-speaker review. Bands come
from bands.py like every other pack.
"""
import os, re, sys, tarfile
from collections import defaultdict
sys.stdout.reconfigure(encoding='utf-8')
ARCHIVE = sys.argv[1]
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_openslr as B   # noqa: E402

SKIP = re.compile('سرق|سلاح|أسلحة|مخدرات|يدز|يذز|المناعة|حامل|الحمل|بول|براز|دما|دم |دم$|اللعاب|لعاب|بشرة|حزب|دين|ديان|خمور|كحول|وفاة|عسكري|مدني|سكين|هلوسة|ديدان|اسهال|إسهال|درن|ملاريا|'
                  'أشتريه|إنا|ماهي|مصابين|دوار|رعشة|الكح$|لحيته|شوارب|عصبي|علامة|خدش|خدوش|استفر|دورة المياه|قليبية|ليست اصابة|نزيف|حك |لدي ضغط|لي ضغط|جيوب|الصفراء|حموضة|البحة|المتوسطة|متوسطة|أوراق اثبات|اصابة|إصابتي|ورم|تشنج|الانهيار|اصيب')
LONG = set('''آخر مرة رأيته فيها العام الماضي
أدخن منذ خمس سنوات
استغرقت أربع ساعات لكي أصل الى هنا
بقيت خمس دقائق بالانتظار
بقيت هنا بالانتظار مدة نصف ساعة
حدث هذا منذ ثلاث ساعات
سأقيم ثلاثة أيام هنالك
طبعا لا اعرف شيئا عن ذلك
عندي ثلاثة أبناء
كما ذكرت لم أدخن في حياتي
لا أشعر بألم في أي مكان
لا أعرف رقم هاتف هذا الشخص
لا لا أعرف أي شخص آخر يعمل معه
لا ليس لدي موعد هذا اليوم
لقد أكل ابني بعض الأطعمة بالأمس
لقد أكل بعض الخبز وشرب الحليب
لقد اشتريته منذ ثلاثة أسابيع
لقد بدأت السفر منذ ليلة البارحة
لقد درست أربع سنوات في الجامعة
لقد رأيته في حفلة
لقد قضيت في هذا المنصب ثلاث سنوات
لقد مرت بضع ساعات
لقد وصلت الى هنا بسيارتي الخاصة
له نبرة صوت قوية
ليس هناك آخرون يدخنون في عائلتي
منذ خمس دقائق تقريبا
نعم اعرفه معرفة جيدة
نعم كان هناك حادث وهو حادث خطير جدا
نعم لدي مكان هناك للإقامة به
نعم لقد رأيت شيئا كهذا من قبل
نعم لقد شاهدت كل ما حدث
نعم هناك جسر في أول المدخل
وانا كذلك أتمنى لك يوما طيبا
وصلت إلى هنا عن طريق القطار
يعيش معي خمسة أفراد
آخر مدينة قابلت فيها هذا الشخص هي مدينة تونس
آخر مرة قمت فيها بزيارة الطبيب كانت العام الماضي
أقلعت عن التدخين حين أصبت بآلام في صدري
أعلى شهادة دراسية تحصلت عليها هي شهادة البكالوريا
حاولت أن أتوقف عن التدخين لكني لم أنجح
بالطبع يمكنني التعرف على هذا الشخص مرة أخرى
لا أحتاج لرعاية صحية إلا في بعض الأوقات
لا أشعر بالجوع أو العطش فأنا في أمان
لا ليست لدي اي حساسية لأي نوع من الأدوية
لا لم أشعر بهذا من قبل إنها المرة الأولى
كم من الوقت قد مر منذ أن حدث هذا
المسؤول هنا هو عون الشرطة الذي يهتم بهذه الحوادث
أشعر بالألم في رأسي وظهري وذراعي اليمنى
لا أعاني مشاكل في قدرة إبصاري بصري جيد والحمد لله
المدة التي بقيتها في هذا المنصب ثلاث سنوات
عدد السنوات التي أتممت دراستها بالجامعة هي ثلاث سنوات
جئت من فرنسا
أتحدث الفرنسية والإنجليزية
سأبقى في تونس
أنا أتجه الى مدينة سوسة
نعم انا أفهمك عندما تتحدث إلي
لم يسبق لي أن رأيت شيئا كهذا من قبل
هل تشعر بالراحة'''.split('\n'))


def from_tar(url, index=None):
    texts, wav = defaultdict(list), {}
    with tarfile.open(ARCHIVE) as t:
        for m in t:
            if m.name.endswith('transcripts/train/answers.tsv'):
                for line in t.extractfile(m).read().decode('utf-8').splitlines():
                    k, _, s = line.partition('\t')
                    if s: texts[re.sub(r'\s+', ' ', s).strip()].append(k)
    def key(s):
        s = re.sub('[أإآ]', 'ا', s)
        return frozenset(w for w in s.split() if w not in ('نعم', 'لا', 'لقد', 'انا', 'ان', 'ليس', 'ليست', 'لم', 'لدي', 'لي', 'لست', 'من', 'قد', 'هل', 'هذا', 'اي'))
    groups = {}
    for s in sorted(texts, key=lambda s: (s not in LONG, -len(texts[s]), s)):
        if s in LONG or (len(texts[s]) > 1 and len(s.split()) >= 2 and not SKIP.search(s)): groups.setdefault(key(s), s)
    texts = {s: texts[s] for s in groups.values()}
    keep = {k: s for s, ks in texts.items() if (s in LONG) or (len(ks) > 1 and len(s.split()) >= 2 and not SKIP.search(s)) for k in ks[:1]}
    print(len(keep), 'sentences kept of', len(texts), flush=True)
    with tarfile.open(ARCHIVE) as t:
        for m in t:
            p = m.name.split('/')
            if m.name.endswith('.wav') and 'Answers_Arabic' in p and 'train' in p:
                k = f'{p[-4]}_{p[-2]}_Answers_Arabic_{p[-1][:-4]}'
                if k in keep: wav[k] = t.extractfile(m).read()
    print(len(wav), 'recordings found', flush=True)
    for k in sorted(keep, key=lambda k: len(keep[k])): print('  ', keep[k])
    return keep, wav


B.SOURCES['arb'] = ('SLR46', ['46/Tunisian_MSA.tar.gz'], 'Arabic (Modern Standard)', 'ar', 'Arab', 'rtl')
B.LICENSE['arb'] = 'Apache-2.0'
B.DESCR['arb'] = 'Tunisian_MSA: Tunisian speakers answering questions in Modern Standard Arabic'
B.READER['arb'] = 'Tunisian speaker'
B.MIRROR, B.from_tar = '', from_tar
B.build('arb')
