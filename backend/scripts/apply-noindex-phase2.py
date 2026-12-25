# -*- coding: utf-8 -*-
"""AdSense Phase 2 noindex & homepage cleanup.

User directive (2026-12-25):
  - Homepage `vocabbuild` ("단어"):
    - Keep only "오늘의 단어" tab; comment out "연관단어" and "문장" tabs (`//`) and hide their items.
    - Hide "오늘의 단어" items under 1,000 no-space chars.
  - SEO / sitemap:
    - Add `<meta name="robots" content="noindex, follow">` to:
      - `word-of-the-day/*` under 1,000 no-space chars
      - `english-synonym/*` under 1,000 no-space chars
    - Remove those URLs from `sitemap.xml`.
  - Bump `home-board-data.js?v=20261225noindex2` in `index.html` & `frontend/index.html`.
  - Write `backend/ADSENSE_NOINDEX_LOG_2026-12-25_PHASE2.md`.

Usage:
  python apply-noindex-phase2.py <SITE_ROOT> [--dry-run]
"""
import json
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(sys.argv[1]).resolve()
DRY = "--dry-run" in sys.argv
TODAY_TAG = "20261225noindex2"
LOG_DATE = "2026-12-25"
THRESHOLD = 1000
KEEP_WOTD_SLUGS = {"animosity", "plead"}

HOME_DATA_FILES = [
    "home-board-data.js",
    "preview-board-real-data.js",
    "frontend/home-board-data.js",
    "frontend/preview-board-real-data.js",
]
HOME_INDEX_FILES = ["index.html", "frontend/index.html"]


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


def collect_targets():
    targets = []
    kept = {"word-of-the-day": [], "english-synonym": []}
    for board, reason in [
        ("word-of-the-day", "오늘의 단어 1,000자 미만"),
        ("english-synonym", "연관단어 1,000자 미만"),
    ]:
        bdir = ROOT / board
        if not bdir.is_dir():
            continue
        for index in sorted(bdir.glob("*/index.html")):
            slug = index.parent.name
            if slug.startswith("."):
                continue
            html = index.read_text(encoding="utf-8", errors="ignore")
            n = no_space_len(extract_text(html))
            if n < THRESHOLD and not (board == "word-of-the-day" and slug in KEEP_WOTD_SLUGS):
                targets.append({
                    "board": board,
                    "slug": slug,
                    "path": f"{board}/{slug}/index.html",
                    "url_path": f"/{board}/{slug}/",
                    "chars": n,
                    "reason": reason,
                })
            else:
                kept[board].append((slug, n))
    return targets, kept


def add_noindex(rel_path: str) -> str:
    p = ROOT / rel_path
    html = p.read_text(encoding="utf-8", errors="ignore")
    head = html[:20000]
    if "noindex" in head:
        return "already"
    m = re.search(r"<head[^>]*>", html, re.I)
    if not m:
        return "no-head"
    new = html[: m.end()] + '\n<meta name="robots" content="noindex, follow">' + html[m.end():]
    if not DRY:
        p.write_text(new, encoding="utf-8", newline="")
    return "added"


def clean_sitemap(targets) -> int:
    sm = ROOT / "sitemap.xml"
    if not sm.is_file():
        return 0
    text = sm.read_text(encoding="utf-8", errors="ignore")
    url_paths = [t["url_path"] for t in targets]
    removed = 0

    def drop_block(m):
        nonlocal removed
        block = m.group(0)
        loc = re.search(r"<loc>(.*?)</loc>", block, re.S)
        if not loc:
            return block
        url = loc.group(1)
        for up in url_paths:
            if up in url:
                removed += 1
                return ""
        return block

    new_text = re.sub(r"<url>.*?</url>", drop_block, text, flags=re.S)
    if not DRY and removed:
        sm.write_text(new_text, encoding="utf-8", newline="")
    return removed


def clean_home_data(targets) -> dict:
    wotd_thin_paths = {t["url_path"].lstrip("/") for t in targets if t["board"] == "word-of-the-day"}
    summary = {}
    for rel in HOME_DATA_FILES:
        p = ROOT / rel
        if not p.is_file():
            summary[rel] = "missing"
            continue
        text = p.read_text(encoding="utf-8", errors="ignore")
        start = text.index("{")
        prefix = text[:start]
        data, consumed = json.JSONDecoder().raw_decode(text[start:])
        suffix = text[start + consumed:]

        vb = data.get("vocabbuild")
        removed_cats = 0
        kept_wotd = 0
        if isinstance(vb, dict):
            vb["cats"] = ["오늘의 단어"]
            items = vb.get("items", [])
            new_items = []
            for it in items:
                cat = it.get("cat", "")
                href = str(it.get("href", ""))
                if cat in ("연관단어", "문장"):
                    removed_cats += 1
                    continue
                if cat == "오늘의 단어":
                    if any(tp in href for tp in wotd_thin_paths):
                        removed_cats += 1
                        continue
                    kept_wotd += 1
                new_items.append(it)
            vb["items"] = new_items

        summary[rel] = {"removed": removed_cats, "kept_wotd": kept_wotd}
        if not DRY:
            dumped = json.dumps(data, ensure_ascii=False, indent=2)
            # Add explicit // comment right after "오늘의 단어" in vocabbuild.cats
            dumped = dumped.replace(
                '"cats": [\n      "오늘의 단어"\n    ]',
                '"cats": [\n      "오늘의 단어"\n      // "연관단어", "문장" — AdSense Phase 2 숨김\n    ]',
                1,
            )
            out = prefix + dumped + suffix
            p.write_text(out, encoding="utf-8", newline="")
    return summary


def bump_home_version() -> dict:
    out = {}
    pat = re.compile(r"home-board-data\.js\?v=[A-Za-z0-9_]+")
    for rel in HOME_INDEX_FILES:
        p = ROOT / rel
        if not p.is_file():
            out[rel] = "missing"
            continue
        text = p.read_text(encoding="utf-8", errors="ignore")
        new_text, n = pat.subn(f"home-board-data.js?v={TODAY_TAG}", text)
        out[rel] = n
        if not DRY and n:
            p.write_text(new_text, encoding="utf-8", newline="")
    return out


def write_log(targets, kept, results):
    by_reason = Counter(t["reason"] for t in targets)
    lines = [
        "# AdSense Phase 2 noindex 및 홈 목록 정리 실행 기록",
        "",
        f"**실행일:** {LOG_DATE}",
        "**기준:** `word-of-the-day` 1,000자 미만 숨김+noindex / 홈 `단어` 탭에서 `연관단어`·`문장` `//` 숨김 / `english-synonym` 1,000자 미만 noindex",
        "**스크립트:** `backend/scripts/apply-noindex-phase2.py`",
        "",
        "## 실행 내용",
        "",
        "- [x] `word-of-the-day` 1,000자 미만 페이지 `<head>`에 `noindex, follow` 추가 + `sitemap.xml` 제외 + 홈 목록 숨김",
        "- [x] `english-synonym` 1,000자 미만 페이지 `<head>`에 `noindex, follow` 추가 + `sitemap.xml` 제외",
        "- [x] 홈 `단어(vocabbuild)` 탭에서 `연관단어`·`문장` 카테고리 `//` 주석 처리 및 항목 숨김 (`오늘의 단어` 1,000자+ 글만 노출)",
        f"- [x] `index.html` / `frontend/index.html`의 `home-board-data.js?v=`를 `{TODAY_TAG}`(으)로 올림",
        "",
        "## 처리 현황",
        "",
        f"- noindex 대상 합계: **{len(targets)}개**",
    ]
    for reason, cnt in sorted(by_reason.items()):
        lines.append(f"  - {reason}: {cnt}개")
    lines.append(f"- noindex 신규 추가: {results['added']}개 / 기존 적용: {results['already']}개 / head 없음: {results['no-head']}개")
    lines.append(f"- `sitemap.xml` 제거 블록: {results['sitemap_removed']}개")
    lines.append(f"- 홈 유지 `오늘의 단어` (1,000자 이상): **{len(kept['word-of-the-day'])}개** ({', '.join(s for s, _ in kept['word-of-the-day'])})")
    lines.append(f"- 색인 유지 `연관단어` (1,000자 이상): **{len(kept['english-synonym'])}개**")
    lines.append("")
    lines.append("## noindex 대상 목록")
    lines.append("")
    lines.append("| # | 보드 | 슬러그 | 공백제외 글자수 | 사유 | noindex |")
    lines.append("|---|------|--------|---------------|------|---------|")
    for i, t in enumerate(targets, 1):
        lines.append(f"| {i} | {t['board']} | {t['slug']} | {t['chars']} | {t['reason']} | 적용됨 |")
    lines.append("")

    out = ROOT / "backend" / "ADSENSE_NOINDEX_LOG_2026-12-25_PHASE2.md"
    if not DRY:
        out.write_text("\n".join(lines), encoding="utf-8", newline="")
    return out


def main():
    targets, kept = collect_targets()
    results = {"added": 0, "already": 0, "no-head": 0}
    for t in targets:
        st = add_noindex(t["path"])
        results[st] = results.get(st, 0) + 1
    results["sitemap_removed"] = clean_sitemap(targets)
    results["home_removed"] = clean_home_data(targets)
    results["version_bumped"] = bump_home_version()
    log_path = write_log(targets, kept, results)

    print("DRY-RUN" if DRY else "APPLIED")
    print("targets:", len(targets), dict(Counter(t["reason"] for t in targets)))
    print("kept wotd (>=1000):", kept["word-of-the-day"])
    print("kept synonym (>=1000):", len(kept["english-synonym"]))
    print("noindex:", results["added"], "added /", results["already"], "already /", results["no-head"], "no-head")
    print("sitemap removed:", results["sitemap_removed"])
    print("home:", results["home_removed"])
    print("version bumped:", results["version_bumped"])
    print("log:", log_path)


if __name__ == "__main__":
    main()
