#!/usr/bin/env python3
"""
Downloads all 66 canonical Bible books across RU, UA, EN, and Greek
(SBLGNT Koine NT + LXX Septuagint OT) and indexes them into data/bible.sqlite.
"""
import json
import os
import re
import sqlite3
import urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(ROOT_DIR, "data")
DB_PATH = os.path.join(DATA_DIR, "bible.sqlite")

# Primary reading: SYNOD (RU), UBIO (UA), BSB (EN)
# Greek original: SBLGNT (NT 40-66), LXX (OT 1-39)
# Direct/Literal mirror underneath Greek: BTI (RU), UTT (UA), YLT (EN)
CODES = ["SYNOD", "BTI", "UBIO", "UTT", "BSB", "YLT", "SBLGNT", "LXX"]


def clean_text(text: str) -> str:
    if not text:
        return ""
    text = re.sub(r"<S>.*?</S>", "", text)
    text = re.sub(r"<sup>.*?</sup>", "", text)
    text = re.sub(r"<[^>]+>", "", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def fetch_one(code: str):
    url = f"https://bolls.life/static/translations/{code}.json"
    out = os.path.join(DATA_DIR, f"{code}.json")
    if not os.path.exists(out):
        req = urllib.request.Request(url, headers={"User-Agent": "LogosBibleApp/1.0"})
        with urllib.request.urlopen(req, timeout=45) as resp, open(out, "wb") as f:
            f.write(resp.read())
    return code, os.path.getsize(out)


def main():
    os.makedirs(DATA_DIR, exist_ok=True)
    with ThreadPoolExecutor(max_workers=4) as ex:
        for code, sz in ex.map(fetch_one, CODES):
            print(f"Downloaded {code}: {sz / 1e6:.2f} MB")

    if os.path.exists(DB_PATH):
        os.remove(DB_PATH)

    conn = sqlite3.connect(DB_PATH)
    cur = conn.cursor()
    cur.execute("PRAGMA journal_mode=WAL;")
    cur.execute("PRAGMA synchronous=OFF;")
    cur.execute(
        """
        CREATE TABLE verses (
          book INTEGER NOT NULL,
          chapter INTEGER NOT NULL,
          verse INTEGER NOT NULL,
          synod TEXT,
          ru_lit TEXT,
          ubio TEXT,
          ua_lit TEXT,
          bsb TEXT,
          en_lit TEXT,
          greek TEXT,
          PRIMARY KEY (book, chapter, verse)
        );
        """
    )

    rows = {}
    col_map = {
        "SYNOD": 0,
        "BTI": 1,
        "UBIO": 2,
        "UTT": 3,
        "BSB": 4,
        "YLT": 5,
        "SBLGNT": 6,
        "LXX": 6,
    }

    for code in CODES:
        path = os.path.join(DATA_DIR, f"{code}.json")
        with open(path, "r", encoding="utf-8") as f:
            data = json.load(f)
        idx = col_map[code]
        count = 0
        for item in data:
            b = item.get("book")
            c = item.get("chapter")
            v = item.get("verse")
            if not (isinstance(b, int) and 1 <= b <= 66 and isinstance(c, int) and isinstance(v, int)):
                continue
            if code == "LXX" and b > 39:
                continue
            if code == "SBLGNT" and b < 40:
                continue
            key = (b, c, v)
            if key not in rows:
                rows[key] = ["", "", "", "", "", "", ""]
            rows[key][idx] = clean_text(item.get("text", ""))
            count += 1
        print(f"Parsed {code}: {count} verses")
        os.remove(path)

    cur.executemany(
        "INSERT INTO verses VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [(b, c, v, *vals) for (b, c, v), vals in sorted(rows.items())],
    )
    cur.execute("CREATE INDEX idx_book_chapter ON verses (book, chapter);")
    cur.execute(
        """
        CREATE TABLE chapters_meta (
          book INTEGER NOT NULL,
          chapter INTEGER NOT NULL,
          verse_count INTEGER NOT NULL,
          PRIMARY KEY (book, chapter)
        );
        """
    )
    cur.execute(
        """
        INSERT INTO chapters_meta
        SELECT book, chapter, COUNT(*) FROM verses GROUP BY book, chapter;
        """
    )
    conn.commit()

    total_v = cur.execute("SELECT COUNT(*) FROM verses").fetchone()[0]
    total_b = cur.execute("SELECT COUNT(DISTINCT book) FROM chapters_meta").fetchone()[0]
    conn.close()
    print(f"SQLite ready at {DB_PATH} ({total_b} books, {total_v} verses)")


if __name__ == "__main__":
    main()
