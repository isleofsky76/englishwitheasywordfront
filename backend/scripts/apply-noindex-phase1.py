# -*- coding: utf-8 -*-
"""Phase 1 noindex execution.

Targets (ADSENSE_LOW_VALUE_CHECKLIST.md 1-A / 1-B):
  1. vocabulary-quiz/*        - thin quiz-only pages (all)
  2. news boards, <500 chars  - short excerpt posts (no-space chars)
  3. photo-english/*          - single-post board
  4. sports-news-list.html / photo-english-list.html - empty/thin board lists

Actions per target file:
  - add <meta name="robots" content="noindex, follow"> in <head>
  - remove its URL from sitemap.xml
  - remove its item from home-board-data copies (4 mirrors)
  - bump home-board-data.js?v= in index.html / frontend/index.html

Usage:
  python apply-noindex-phase1.py <SITE_ROOT> [--dry-run]
Writes ADSENSE_NOINDEX_LOG_2026-12-25.md under <SITE_ROOT>/backend/.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(sys.argv[1]).resolve()
DRY = "--dry-run" in sys.argv
TODAY_TAG = "20261225noindex1"
LOG_DATE = "2026-12-25"

NEWS_BOARDS = [
    "industry-news",
    "news-voca",
    "korea-news",
    "us-news",
    "defense-news",
    "culture-voca",
    "economy-news",
    "health-news",
    "travel-news",
    "ukraine-news",
]
SHORT_LIMIT = 500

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
    targets = []  # dicts: board, slug, path(rel), url_path, chars, reason

    # 1) vocabulary-quiz all
    qdir = ROOT / "vocabulary-quiz"
    if qdir.is_dir():
        for index in sorted(qdir.glob("*/index.html")):
            slug = index.parent.name
            html = index.read_text(encoding="utf-8", errors="ignore")
            n = no_space_len(extract_text(html))
            targets.append({
                "board": "vocabulary-quiz", "slug": slug,
                "path": f"vocabulary-quiz/{slug}/index.html",
                "url_path": f"/vocabulary-quiz/{slug}/",
                "chars": n, "reason": "퀴즈 전용 얇은 페이지",
            })

    # 2) news boards < 500 chars
    for board in NEWS_BOARDS:
        bdir = ROOT / board
        if not bdir.is_dir():
            continue
        for index in sorted(bdir.glob("*/index.html")):
            slug = index.parent.name
            if slug.startswith("."):
                continue
            html = index.read_text(encoding="utf-8", errors="ignore")
            n = no_space_len(extract_text(html))
            if n < SHORT_LIMIT:
                targets.append({
                    "board": board, "slug": slug,
                    "path": f"{board}/{slug}/index.html",
                    "url_path": f"/{board}/{slug}/",
                    "chars": n, "reason": "뉴스 500자 미만",
                })

    # 3) photo-english all
    pdir = ROOT / "photo-english"
    if pdir.is_dir():
        for index in sorted(pdir.glob("*/index.html")):
            slug = index.parent.name
            html = index.read_text(encoding="utf-8", errors="ignore")
            n = no_space_len(extract_text(html))
            targets.append({
                "board": "photo-english", "slug": slug,
                "path": f"photo-english/{slug}/index.html",
                "url_path": f"/photo-english/{slug}/",
                "chars": n, "reason": "게시글 1개 보드",
            })

    # 4) empty/thin board list pages
    for name, reason in [
        ("sports-news-list.html", "스포츠 목록 (글 없음)"),
        ("photo-english-list.html", "포토 영어 목록 (글 1개)"),
    ]:
        if (ROOT / name).is_file():
            targets.append({
                "board": "(목록)", "slug": name[:-5],
                "path": name,
                "url_path": f"/{name}",
                "chars": "-", "reason": reason,
            })
    return targets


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
    removed = 0

    def drop_block(m):
        nonlocal removed
        block = m.group(0)
        loc = re.search(r"<loc>(.*?)</loc>", block, re.S)
        if not loc:
            return block
        url = loc.group(1)
        for t in targets:
            if t["url_path"] in url:
                removed += 1
                return ""
        return block

    new_text = re.sub(r"<url>.*?</url>", drop_block, text, flags=re.S)
    if not DRY and removed:
        sm.write_text(new_text, encoding="utf-8", newline="")
    return removed


def clean_home_data(targets) -> dict:
    url_paths = [t["url_path"] for t in targets]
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
        removed = 0
        for board_key, board in data.items():
            if not isinstance(board, dict) or not isinstance(board.get("items"), list):
                continue
            before = len(board["items"])
            board["items"] = [
                it for it in board["items"]
                if not any(up.lstrip("/") in str(it.get("href", "")) for up in url_paths)
            ]
            removed += before - len(board["items"])
        summary[rel] = removed
        if not DRY and removed:
            out = prefix + json.dumps(data, ensure_ascii=False, indent=2) + suffix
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


def write_log(targets, results):
    lines = []
    lines.append("# AdSense Phase 1 noindex 실행 기록")
    lines.append("")
    lines.append(f"**실행일:** {LOG_DATE}")
    lines.append("**기준 문서:** `ADSENSE_LOW_VALUE_CHECKLIST.md` 1-A / 1-B (1순위)")
    lines.append("**스크립트:** `backend/scripts/apply-noindex-phase1.py`")
    lines.append("")
    lines.append("## 실행 내용")
    lines.append("")
    lines.append("- [x] 대상 페이지 `<head>`에 `noindex, follow` 메타 추가")
    lines.append("- [x] 대상 URL을 `sitemap.xml`에서 제거")
    lines.append("- [x] 홈 보드 데이터(`home-board-data.js` 등 4개 복사본)에서 대상 항목 제거")
    lines.append("- [x] `index.html` / `frontend/index.html`의 `home-board-data.js?v=`를 "
                   f"`{TODAY_TAG}`(으)로 올림")
    lines.append("- [ ] 상단 메뉴의 스포츠/포토 링크 제거 (Phase 2-A 구조 개편 때 처리)")
    lines.append("")
    lines.append("## 대상 기준")
    lines.append("")
    lines.append("| 종류 | 기준 |")
    lines.append("|------|------|")
    lines.append("| 어휘 퀴즈 | `vocabulary-quiz` 전체 (JS 렌더링 퀴즈만 있고 본문 얇음) |")
    lines.append("| 뉴스 게시판 | 공백 제외 본문 500자 미만 |")
    lines.append("| 포토 영어 | 게시글 전체 (1개) + 목록 페이지 |")
    lines.append("| 스포츠 | 목록 페이지 (게시글 없음) |")
    lines.append("")
    from collections import Counter
    by_reason = Counter(t["reason"] for t in targets)
    lines.append("## 처리 현황")
    lines.append("")
    lines.append(f"- 전체 대상: **{len(targets)}개**")
    for reason, cnt in sorted(by_reason.items()):
        lines.append(f"  - {reason}: {cnt}개")
    lines.append(f"- sitemap 제거 블록: {results['sitemap_removed']}개")
    lines.append(f"- noindex 추가: {results['added']}개 / 기존 적용: {results['already']}개"
                 f" / head 없음: {results['no-head']}개")
    for rel, n in results["home_removed"].items():
        lines.append(f"- 홈 데이터 항목 제거 `{rel}`: {n}개")
    lines.append("")
    lines.append("## 대상 목록")
    lines.append("")
    lines.append("| # | 보드 | 슬러그 | 공백제외 글자수 | 사유 | noindex |")
    lines.append("|---|------|--------|---------------|------|---------|")
    for i, t in enumerate(targets, 1):
        lines.append(
            f"| {i} | {t['board']} | {t['slug']} | {t['chars']} | {t['reason']} | 적용됨 |"
        )
    lines.append("")
    lines.append("## 비고")
    lines.append("")
    lines.append("- `noindex, follow`이므로 링크는 따라가되 색인에서 제외됩니다.")
    lines.append("- 페이지 자체는 삭제하지 않았으므로 기존 방문자·북마크는 그대로 열립니다.")
    lines.append("- 재색인 제외 확인은 Search Console URL 검사가 필요합니다 (사용자 직접 확인).")
    lines.append("")
    out = ROOT / "backend" / "ADSENSE_NOINDEX_LOG_2026-12-25.md"
    if not DRY:
        out.write_text("\n".join(lines), encoding="utf-8", newline="")
    return out


def main():
    targets = collect_targets()
    results = {"added": 0, "already": 0, "no-head": 0}
    for t in targets:
        st = add_noindex(t["path"])
        results[st] = results.get(st, 0) + 1
    results["sitemap_removed"] = clean_sitemap(targets)
    results["home_removed"] = clean_home_data(targets)
    results["version_bumped"] = bump_home_version()
    log_path = write_log(targets, results)
    from collections import Counter
    print("DRY-RUN" if DRY else "APPLIED")
    print("targets:", len(targets), dict(Counter(t["reason"] for t in targets)))
    print("noindex:", results["added"], "added /", results["already"], "already /",
          results["no-head"], "no-head")
    print("sitemap removed:", results["sitemap_removed"])
    print("home removed:", results["home_removed"])
    print("version bumped:", results["version_bumped"])
    print("log:", log_path)


if __name__ == "__main__":
    main()
