"""Bulk language work by the owner's local models: a resumable queue with deterministic checks and quarantine.

  python scripts/local/workforce.py add bench <pack> [--model M] [--n 40]     measure a model against human translations
  python scripts/local/workforce.py add check <pack> [--model M] [--n 400]    flag sentence pairs whose English looks wrong
  python scripts/local/workforce.py run [--cpu]       work through the queue (GPU: only while no other program uses it)
  python scripts/local/workforce.py pause | resume | stop | status | report | selftest
  python scripts/local/workforce.py hold "<reason>"   keep off the graphics card until `release` (run --cpu still works)

Models are called through AI Command Center (ACC_HOME, default ~/AICommandCenter): its scheduler, thermal limits and
emergency stop apply. Coding tasks belong there directly (create_task); this file is only for language data.
Nothing here writes into the app. Findings go to <state>/<job>/flags.jsonl and stay quarantined until reviewed.
State: LF_LOCAL (default ../LanguageForge-data/local). Every batch is saved, so a stopped run continues where it was.
"""
import argparse, json, os, random, re, sys, time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
STATE = Path(os.environ.get("LF_LOCAL") or ROOT.parent / "LanguageForge-data" / "local")
ACC = Path(os.environ.get("ACC_HOME") or Path.home() / "AICommandCenter")
DEFAULT_MODEL = "ollama:qwen3.5:9b"
BATCH, TRIES, MAX_FAILED = 10, 2, 3          # pairs per question, tries per batch, failed batches in a row that end a job
CPU_THREADS, BUSY_GPU, MIN_RAM = 4, 30, 4.0  # leave room for the owner's own work


def load(p, default=None):
    return json.loads(p.read_text("utf8")) if p.exists() else default


def save(p, x):
    p.parent.mkdir(parents=True, exist_ok=True)
    t = p.with_suffix(".tmp"); t.write_text(json.dumps(x, ensure_ascii=False, indent=1), "utf8"); os.replace(t, p)


def lines(p):
    return [json.loads(l) for l in p.read_text("utf8").splitlines() if l.strip()] if p.exists() else []


def append(p, rows):
    with p.open("a", encoding="utf8") as f:
        f.writelines(json.dumps(r, ensure_ascii=False) + "\n" for r in rows)


# ---- items -----------------------------------------------------------------------------------------------------------
words = lambda s: set(re.findall(r"[a-z0-9']+", s.lower()))
plain = lambda s: " ".join(re.findall(r"[a-z0-9']+", s.lower()))


def pack(code):
    return json.loads((ROOT / "data" / "packs" / f"{code}.json").read_text("utf8"))


def bench_items(code, n):
    """Half: a second human translation of the sentence. Half: the human translation of a different, similar sentence."""
    rnd = random.Random(f"bench-{code}")
    rows = [r for r in pack(code)["s"] if len(r) > 2 and len(r[2]) > 1 and 3 <= len(words(r[2][1])) <= 16]
    rnd.shuffle(rows)
    pool, out = [(words(r[2][0]), r) for r in rows[:4000]], []
    for r in rows:
        if len(out) >= n:
            break
        if len(out) % 2 == 0:
            out.append({"t": r[1], "en": r[2][1], "gold": True}); continue
        mine, own = words(r[2][0]), {plain(x) for x in r[2]}
        best, score = None, 0
        for w, o in pool:
            if o[1] == r[1] or own & {plain(x) for x in o[2]}:
                continue
            j = len(mine & w) / len(mine | w)
            if score < j < 1:
                best, score = o, j
        if best and score >= 0.34:
            out.append({"t": r[1], "en": best[2][0], "gold": False})
    rnd.shuffle(out)
    return out


def check_items(code, n):
    order = {"A1": 0, "A2": 1, "B1": 2, "B2": 3, "C1": 4, "C2": 5}
    rows = [r for r in pack(code)["s"] if len(r) > 3 and r[2]]
    rows.sort(key=lambda r: order.get(r[3], 9))           # what beginners meet first is checked first
    return [{"id": r[0], "t": r[1], "en": r[2][0], "lvl": r[3]} for r in rows[:n]]


KINDS = {"bench": bench_items, "check": check_items}


# ---- the question and its deterministic check ---------------------------------------------------------------------------
def question(name, items):
    rows = "\n".join(json.dumps({"n": i + 1, "sentence": x["t"], "english": x["en"]}, ensure_ascii=False) for i, x in enumerate(items))
    return (f"For each numbered pair, decide whether the English is a correct translation of the {name} sentence. Free but faithful "
            "wording is correct. It is wrong if who, what, when, number, negation or tense differ in a way the sentence does not allow, "
            f"or a key word is mistranslated.\n\n{rows}\n\nAnswer only with JSON: "
            f'{{"answers":[{{"n":1,"ok":true}}]}}, one entry for each of the {len(items)} pairs, in order.')


SCHEMA = {"type": "object", "required": ["answers"], "properties": {"answers": {"type": "array", "items": {
    "type": "object", "required": ["n", "ok"], "properties": {"n": {"type": "integer"}, "ok": {"type": "boolean"}}}}}}


def parse(text, k):
    """The k verdicts in order, or None: a missing, repeated or extra number rejects the whole answer."""
    m = re.search(r"\{.*\}", text or "", re.S)
    try:
        a = json.loads(m.group(0))["answers"]
        if [x["n"] for x in a] != list(range(1, k + 1)) or any(type(x["ok"]) is not bool for x in a):
            return None
        return [x["ok"] for x in a]
    except (AttributeError, KeyError, TypeError, ValueError):
        return None


# ---- machine ----------------------------------------------------------------------------------------------------------
def acc():
    if not (ACC / "acc" / "llm.py").exists():
        sys.exit(f"AI Command Center not found at {ACC} (set ACC_HOME).")
    sys.path.insert(0, str(ACC))
    from acc import adapters, llm, registry, resources
    return adapters, llm, registry, resources


def blocker(resources, adapters, name, cpu):
    """Why no model should be started now, or None."""
    others = [l["name"] for l in adapters.for_engine("ollama").loaded() if l["name"] != name and l["size_gb"] >= 1]
    if others:
        return f"another model is loaded ({others[0]})"      # the scheduler would unload it
    mine = any(l["name"] == name for l in adapters.for_engine("ollama").loaded())
    free = resources.ram().get("free_gb", 0)
    if free < (MIN_RAM if mine else MIN_RAM + 6 * cpu):
        return f"only {free:.1f} GB of memory free"
    if cpu:
        return None
    hold = STATE / "hold"                                    # a job waiting for memory looks idle, so its owner can reserve the card
    if hold.exists():
        return f"the graphics card is reserved: {hold.read_text('utf8')}"
    seen = []
    for _ in range(3):                                       # our own load has ended; what is left belongs to others
        time.sleep(1.5); seen.append(resources.gpu().get("util_pct") or 0)
    return f"another program uses the graphics card ({min(seen):.0f} %)" if min(seen) > BUSY_GPU else None


def ask(tools, model, text, cpu):
    adapters, llm, registry, _ = tools
    msg = [{"role": "user", "content": text}]
    if not cpu:
        return llm.call(model, msg, purpose="languageforge", num_ctx=4096, num_predict=600, temperature=0, fmt=SCHEMA)
    m = registry.get(model)
    return adapters.for_engine("ollama").chat(m["name"], msg, think=False if "thinking" in (m.get("capabilities") or []) else None, fmt=SCHEMA, timeout=600,
        options={"num_gpu": 0, "num_thread": CPU_THREADS, "num_ctx": 4096, "num_predict": 600, "temperature": 0, "keep_alive": "3m"})


# ---- queue ------------------------------------------------------------------------------------------------------------
def jobs():
    return sorted((load(p) for p in STATE.glob("*/job.json")), key=lambda j: j["added"])


def control():
    p = STATE / "control"
    return p.read_text("utf8").strip() if p.exists() else "run"


def add(kind, code, model, n):
    items = KINDS[kind](code, n)
    if not items:
        sys.exit(f"{code}: nothing to do for {kind}")
    jid = re.sub(r"[^\w.-]+", "-", f"{kind}-{code}-{model.split(':', 1)[1]}")
    d = STATE / jid
    if (d / "job.json").exists():
        return print(f"{jid}: already queued or done")
    save(d / "items.json", items)
    save(d / "job.json", {"id": jid, "kind": kind, "code": code, "name": pack(code).get("name", code), "model": model, "n": len(items),
                          "state": "pending", "added": time.time(), "seconds": 0, "rejected": 0})
    print(f"{jid}: {len(items)} pairs queued")


def work(job, answer, wait):
    """Run one job. answer(text) → reply text; wait() → False when the run should stop."""
    d = STATE / job["id"]
    items, out, failed = load(d / "items.json"), d / "out.jsonl", 0
    done = {r["i"] for r in lines(out)}
    todo = [i for i in range(len(items)) if i not in done]
    for s in range(0, len(todo), BATCH):
        if not wait():
            return False
        idx = todo[s:s + BATCH]
        text, verdicts, t0 = question(job["name"], [items[i] for i in idx]), None, time.time()
        for _ in range(TRIES):
            try:
                verdicts = parse(answer(text), len(idx))
            except Exception as e:                            # noqa: BLE001 — a failed call is counted and the queue goes on
                job["error"] = f"{type(e).__name__}: {e}"[:300]
            if verdicts:
                break
            job["rejected"] += 1
        job["seconds"] = round(job["seconds"] + time.time() - t0, 1)
        if verdicts:
            failed = 0
            append(out, [{"i": i, "ok": v} for i, v in zip(idx, verdicts)])
        else:
            failed += 1
        job["state"] = "failed" if failed >= MAX_FAILED else "running"
        save(d / "job.json", job)
        if failed >= MAX_FAILED:
            return True
    rows = lines(out)
    if job["kind"] == "check":
        (d / "flags.jsonl").unlink(missing_ok=True)
        append(d / "flags.jsonl", [{**items[r["i"]], "status": "quarantined"} for r in rows if not r["ok"]])
    job["state"] = "done" if len(rows) == len(items) else "partial"
    save(d / "job.json", job)
    return True


def run(cpu):
    tools = acc(); adapters, _, registry, resources = tools
    lock = STATE / "run.lock"
    STATE.mkdir(parents=True, exist_ok=True)
    if lock.exists() and time.time() - lock.stat().st_mtime < 900:
        sys.exit("a run is already active")
    if control() == "stop":
        (STATE / "control").write_text("run", "utf8")
    last, mine = [None, 0.0], set()                          # mine: models this run loaded, the only ones it may release
    loaded = lambda: {l["name"] for l in adapters.for_engine("ollama").loaded()}

    def release(keep=None):
        for name in mine - {keep}:
            if name in loaded():
                adapters.for_engine("ollama").unload(name)
            mine.discard(name)

    def wait_for(name):
        def wait():
            while True:
                lock.write_text(str(os.getpid()), "utf8")
                c = control()
                if c == "stop":
                    return False
                if c == "run" and not cpu and last[0] is None and time.time() - last[1] < 60:
                    return True                              # looked less than a minute ago
                why = "paused" if c == "pause" else blocker(resources, adapters, name, cpu)
                if why != last[0]:
                    print(time.strftime("%H:%M"), f"waiting: {why}" if why else "working", flush=True)
                last[:] = [why, time.time()]
                if why:
                    release()                                # never sit on memory while waiting or paused
                (STATE / "now").write_text(f"waiting: {why}" if why else f"working with {name}", "utf8")
                if not why:
                    if name not in loaded():
                        mine.add(name)
                    return True
                time.sleep(10 if c == "pause" else 45)
        return wait
    try:
        order = [j for j in jobs() if j["state"] in ("pending", "running", "partial")]
        for j in sorted(order, key=lambda j: (j["model"] != DEFAULT_MODEL, j["model"], j["kind"] == "bench")):   # one model at a time; real work before tests
            m = registry.get(j["model"])
            release(keep=m["name"]); last[1] = 0.0
            if not work(j, lambda t: ask(tools, j["model"], t, cpu)["content"], wait_for(m["name"])):
                return print("stopped; the queue is saved")
            print(time.strftime("%H:%M"), summary(j), flush=True)
    finally:
        release()
        lock.unlink(missing_ok=True); (STATE / "now").unlink(missing_ok=True)


# ---- figures ------------------------------------------------------------------------------------------------------------
def score(items, rows):
    good = [r["ok"] for r in rows if items[r["i"]]["gold"]]
    bad = [r["ok"] for r in rows if not items[r["i"]]["gold"]]
    pct = lambda k, n: round(100 * k / n) if n else None
    return {"right_accepted": pct(sum(good), len(good)), "wrong_caught": pct(len(bad) - sum(bad), len(bad)), "n": len(rows)}


def summary(j):
    rows, items = lines(STATE / j["id"] / "out.jsonl"), load(STATE / j["id"] / "items.json", [])
    base = f"{j['id']}: {j['state']}, {len(rows)}/{j['n']}, {j['seconds']:.0f} s, {j['rejected']} answers rejected"
    if rows and j["kind"] == "bench":
        s = score(items, rows); return f"{base}; right accepted {s['right_accepted']} %, wrong caught {s['wrong_caught']} %"
    return f"{base}; {sum(not r['ok'] for r in rows)} flagged" if rows else base


def selftest():
    global STATE
    import tempfile
    assert parse('{"answers":[{"n":1,"ok":true},{"n":2,"ok":false}]}', 2) == [True, False]
    for bad in ("", "x", '{"answers":[{"n":1,"ok":true}]}', '{"answers":[{"n":2,"ok":true},{"n":1,"ok":true}]}', '{"answers":[{"n":1,"ok":"yes"},{"n":2,"ok":true}]}'):
        assert parse(bad, 2) is None, bad
    items = bench_items("spa", 40)
    assert len(items) == 40 and 12 <= sum(x["gold"] for x in items) <= 28 and items == bench_items("spa", 40)
    with tempfile.TemporaryDirectory() as t:
        STATE = Path(t); add("check", "spa", "ollama:fake", 25); j = jobs()[0]; calls = []
        def answer(text):
            calls.append(1); k = text.count('"sentence"')
            return json.dumps({"answers": [{"n": i + 1, "ok": i != 0} for i in range(k)]})
        left = [2]
        def twice(): left[0] -= 1; return left[0] >= 0
        assert work(j, answer, twice) is False and len(lines(STATE / j["id"] / "out.jsonl")) == 20    # stopped half-way
        assert work(jobs()[0], answer, lambda: True) and len(calls) == 3                              # continued, nothing repeated
        assert jobs()[0]["state"] == "done" and len(lines(STATE / j["id"] / "flags.jsonl")) == 3
        add("check", "deu", "ollama:fake", 100); j = jobs()[1]
        work(j, lambda t: "nonsense", lambda: True)
        assert jobs()[1]["state"] == "failed" and jobs()[1]["rejected"] == TRIES * MAX_FAILED         # no endless retries
    print("selftest passed")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["add", "run", "pause", "resume", "stop", "hold", "release", "status", "report", "selftest"])
    ap.add_argument("kind", nargs="?", help="bench or check; for hold, the reason"); ap.add_argument("codes", nargs="*")
    ap.add_argument("--model", default=DEFAULT_MODEL); ap.add_argument("--n", type=int, default=40); ap.add_argument("--cpu", action="store_true"); ap.add_argument("--write", action="store_true")
    a = ap.parse_args()
    if a.cmd == "add":
        if a.kind not in KINDS: ap.error(f"choose one of {', '.join(KINDS)}")
        for c in a.codes: add(a.kind, c, a.model, a.n)
    elif a.cmd == "run": run(a.cpu)
    elif a.cmd == "hold": STATE.mkdir(parents=True, exist_ok=True); (STATE / "hold").write_text(" ".join([a.kind or "", *a.codes]).strip() or "no reason given", "utf8"); print("held")
    elif a.cmd == "release": (STATE / "hold").unlink(missing_ok=True); print("released")
    elif a.cmd in ("pause", "resume", "stop"):
        STATE.mkdir(parents=True, exist_ok=True); (STATE / "control").write_text({"resume": "run"}.get(a.cmd, a.cmd), "utf8"); print(a.cmd)
    elif a.cmd == "status":
        now = STATE / "now"; print("control:", control(), "·", now.read_text("utf8") if now.exists() else "not running"); [print(summary(j)) for j in jobs()]
    elif a.cmd == "report":
        out = {}
        for j in jobs():
            if j["kind"] == "bench" and j["state"] == "done":
                out.setdefault(j["model"], {})[j["code"]] = {**score(load(STATE / j["id"] / "items.json"), lines(STATE / j["id"] / "out.jsonl")), "seconds": j["seconds"], "rejected": j["rejected"]}
        print(json.dumps(out, indent=1))
        if a.write:
            doc = ROOT / "docs" / "LOCAL_WORKFORCE.md"; models = sorted(out); text = doc.read_text("utf8")
            table = "| Language | " + " | ".join(m.split("/")[-1].removeprefix("ollama:") for m in models) + " |\n|---|" + "---|" * len(models) + "\n"
            for c in sorted({c for m in out.values() for c in m}):
                cells = [f"{x['right_accepted']} / {x['wrong_caught']}" if (x := out[m].get(c)) else "" for m in models]
                table += f"| {pack(c).get('name', c)} | " + " | ".join(cells) + " |\n"
            text = re.sub(r"(<!-- results:[^\n]*-->\n).*?(<!-- end -->)", lambda m: f"{m[1]}\nRight accepted / wrong caught, in %.\n\n{table}\n{m[2]}", text, flags=re.S)
            doc.write_text(text, "utf8", newline="\n")
    else: selftest()
