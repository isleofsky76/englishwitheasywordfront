# -*- coding: utf-8 -*-
"""Scan board index.html posts; list those under 1000 chars excluding whitespace."""
from pathlib import Path
import re
import csv
from collections import defaultdict

ROOT = Path(__file__).resolve().parents[1]
BOARDS = [
    "english-synonym",
    "vocabulary-quiz",
    "word-of-the-day",
    "industry-news",
    "news-voca",
    "korea-news",
    "us-news",
    "defense-news",
    "culture-voca",
    "situational-english",
    "pros-cons",
    "calm-mind",
    "popular-voca",
    "english-opinions",
    "english-quotes",
    "economy-news",
    "health-news",
    "sports-news",
    "travel-news",
    "cooking-voca",
    "photo-english",
    "retail-news",
    "ukraine-news",
]
THRESHOLD = 1000


def extract_text(html: str) -> str:
    chunks = []
    for pat in [
        r'id="post-message"[^>]*>(.*?)</div>\s*</article>',
        r'id="post-message"[^>]*>(.*?)</div>\s*</main>',
        r'id="post-content"[^>]*>(.*?)</article>',
        r'<main[^>]*id="post-container"[^>]*>(.*?)</main>',
    ]:
        m = re.search(pat, html, re.I | re.S)
        if m:
            chunks.append(m.group(1))
            break
    if not chunks:
        body = re.search(r"<body[^>]*>(.*?)</body>", html, re.I | re.S)
        chunks.append(body.group(1) if body else html)
    raw = chunks[0]
    raw = re.sub(r"<script[^>]*>.*?</script>", " ", raw, flags=re.I | re.S)
    raw = re.sub(r"<style[^>]*>.*?</style>", " ", raw, flags=re.I | re.S)
    raw = re.sub(r"<noscript[^>]*>.*?</noscript>", " ", raw, flags=re.I | re.S)
    raw = re.sub(r"<!--.*?-->", " ", raw, flags=re.S)
    raw = re.sub(r"<[^>]+>", " ", raw)
    raw = re.sub(r"&nbsp;", " ", raw, flags=re.I)
    raw = re.sub(r"&amp;", "&", raw, flags=re.I)
    raw = re.sub(r"&lt;", "<", raw, flags=re.I)
    raw = re.sub(r"&gt;", ">", raw, flags=re.I)
    raw = re.sub(r"&#\d+;", " ", raw)
    raw = re.sub(r"\s+", " ", raw).strip()
    return raw


def no_space_len(s: str) -> int:
    return len(re.sub(r"\s+", "", s))


def main() -> None:
    rows = []
    by_board = defaultdict(lambda: {"total": 0, "short": 0})

    for board in BOARDS:
        bdir = ROOT / board
        if not bdir.is_dir():
            continue
        for index in sorted(bdir.glob("*/index.html")):
            slug = index.parent.name
            if slug.startswith("."):
                continue
            html = index.read_text(encoding="utf-8", errors="ignore")
            text = extract_text(html)
            n = no_space_len(text)
            by_board[board]["total"] += 1
            url = f"https://englisheasystudy.com/{board}/{slug}/"
            rows.append(
                {
                    "board": board,
                    "slug": slug,
                    "chars_no_space": n,
                    "chars_with_space": len(text),
                    "url": url,
                    "path": str(index.relative_to(ROOT)).replace("\\", "/"),
                    "preview": text[:120].replace("\n", " "),
                }
            )
            if n < THRESHOLD:
                by_board[board]["short"] += 1

    short = [r for r in rows if r["chars_no_space"] < THRESHOLD]
    short.sort(key=lambda r: (r["chars_no_space"], r["board"], r["slug"]))
    empty = [r for r in short if r["chars_no_space"] == 0]
    thin = [r for r in short if 0 < r["chars_no_space"] < THRESHOLD]
    ok = [r for r in rows if r["chars_no_space"] >= THRESHOLD]

    out_dir = Path(__file__).resolve().parent
    csv_path = out_dir / "ADSENSE_SHORT_POSTS_UNDER_1000.csv"
    md_path = out_dir / "ADSENSE_SHORT_POSTS_UNDER_1000.md"

    with csv_path.open("w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(
            f,
            fieldnames=[
                "board",
                "slug",
                "chars_no_space",
                "chars_with_space",
                "bucket",
                "url",
                "path",
                "preview",
            ],
        )
        w.writeheader()
        for r in short:
            r2 = dict(r)
            r2["bucket"] = "empty-shell" if r["chars_no_space"] == 0 else "under-1000"
            w.writerow(r2)

    lines = [
        "# 공백 제외 1,000자 미만 게시글 목록",
        "",
        "**스캔일:** 2026-11-29",
        "**기준:** `#post-message` / `#post-content` / `main#post-container` 본문, 공백·개행 제외",
        f"**전체 스캔:** {len(rows)}개",
        f"- **1,000자 이상(OK):** {len(ok)}개",
        f"- **1~999자(짧음):** {len(thin)}개",
        f"- **0자(빈 SEO 껍데기):** {len(empty)}개",
        f"- **1,000자 미만 합계:** {len(short)}개 ({100 * len(short) / max(1, len(rows)):.1f}%)",
        "",
        "## 보드별 요약",
        "",
        "| 보드 | 전체 | 0자 | 1~999 | 1000+ | 짧은 비율 |",
        "|------|------|-----|-------|-------|-----------|",
    ]
    for board in BOARDS:
        st = by_board[board]
        if st["total"] == 0:
            continue
        b_rows = [r for r in rows if r["board"] == board]
        z = sum(1 for r in b_rows if r["chars_no_space"] == 0)
        t = sum(1 for r in b_rows if 0 < r["chars_no_space"] < THRESHOLD)
        o = sum(1 for r in b_rows if r["chars_no_space"] >= THRESHOLD)
        pct = 100 * st["short"] / st["total"]
        lines.append(
            f"| {board} | {st['total']} | {z} | {t} | {o} | {pct:.0f}% |"
        )

    lines += [
        "",
        "## A. 빈 SEO 껍데기 (0자) — 우선 조치",
        "",
        "`#post-message`가 비어 있고 본문이 JS로만 채워지는 페이지. 크롤러·심사에 특히 불리.",
        "",
        "| # | 보드 | URL |",
        "|---|------|-----|",
    ]
    for i, r in enumerate(empty, 1):
        lines.append(f"| {i} | {r['board']} | [{r['slug']}]({r['url']}) |")

    lines += [
        "",
        "## B. 짧은 글 (1~999자)",
        "",
        "| # | 보드 | 공백제외 | URL |",
        "|---|------|----------|-----|",
    ]
    for i, r in enumerate(thin, 1):
        lines.append(
            f"| {i} | {r['board']} | {r['chars_no_space']} | [{r['slug']}]({r['url']}) |"
        )

    lines += [
        "",
        "## 다음 액션 제안",
        "",
        "1. **A(0자):** 본문 HTML 복구 또는 `noindex` / 삭제",
        "2. **B 중 WOTD·퀴즈·연관단어:** 대표만 1,500자+ 보강, 나머지는 합침/`noindex`",
        "3. **B 중 뉴스 보드:** 합쳐서 1,500자+ 또는 비공개",
        "",
        "## 참고",
        "",
        "- CSV: `backend/ADSENSE_SHORT_POSTS_UNDER_1000.csv`",
        "- 재스캔: `python backend/scan_short_posts.py`",
        "- HTML SEO 본문 기준 (JS만 주입되는 동적 본문 제외)",
        "",
    ]
    md_path.write_text("\n".join(lines), encoding="utf-8")

    print(f"TOTAL={len(rows)} OK={len(ok)} THIN={len(thin)} EMPTY={len(empty)}")
    for board in BOARDS:
        st = by_board[board]
        if st["total"]:
            print(f"  {board}: {st['short']}/{st['total']}")
    print("wrote", md_path.name, csv_path.name)


if __name__ == "__main__":
    main()
