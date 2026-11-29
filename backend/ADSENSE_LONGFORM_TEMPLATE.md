# 장문 학습 글 양식 (AdSense용 · 공백 제외 1,500자+)

**미리보기 폴더:** [`adsense-wotd-previews/`](./adsense-wotd-previews/) — 단어마다 `{slug}.md` 텍스트 초안  
**파일럿:** [`adsense-wotd-previews/animosity.md`](./adsense-wotd-previews/animosity.md) → [`/word-of-the-day/animosity/`](https://englisheasystudy.com/word-of-the-day/animosity/)  
**목표:** 짧은 카드가 아니라, 한국 학습자를 위한 **해설 칼럼**. 앞으로 대표 글·신규 발행은 이 구조로.

**작업 순서:** `adsense-wotd-previews/{slug}.md` 텍스트 확정 → SEO HTML → API `updatepost`

---

## 필수 구성 (이 순서로)

| # | 섹션 | 쓰는 내용 | 분량 가이드 |
|---|------|-----------|-------------|
| 0 | 카드(선택) | 단어·발음·한줄 뜻 (기존 WOTD 카드 유지 가능) | 짧게 |
| 1 | **왜 이 글인가** | 검색 의도·헷갈리는 포인트 (한국어) | 2~4문장 |
| 2 | **뜻과 뉘앙스** | 사전식 나열이 아니라 “언제 쓰는지” | 3~6문장 |
| 3 | **같이 쓰는 표현** | collocation 3개+ (EN + KO) | 리스트 |
| 4 | **예문** | 상황 있는 예문 4개+ (EN + KO + 한 줄 해설) | 각 예문 2~3줄 |
| 5 | **자주 하는 실수** | 한국인이 틀리기 쉬운 점 2~3개 | 불릿 |
| 6 | **비슷한 말 비교** | 2~4개 유의어 표/리스트 | 짧게 비교 |
| 7 | **한 줄 정리 + 다음 학습** | takeaway + 퀴즈/연관 링크 | 2~3문장 |

**글자 수:** 본문 공백 제외 **1,500자 이상** (한국어 해설이 중심).  
**금지:** 뉴스 문장만 복붙, AI 초안 무검토 게시, 카드만 덩그러니.

---

## 제목·메타

- **제목 예:** `animosity 뜻 — hate와 뭐가 다를까? (예문·뉘앙스)`
- **meta description:** 검색 의도 문장 1개 + 키워드 자연스럽게 (80~120자)

---

## HTML 골격 (복붙용)

```html
<div class="wotd-word">
  <!-- 기존 카드: 이미지·IPA·뜻 한 줄 (선택) -->
</div>

<article class="nv-guide">
  <h2>왜 animosity인가</h2>
  <p>…</p>

  <h2>뜻과 뉘앙스</h2>
  <p>…</p>

  <h2>같이 쓰는 표현</h2>
  <ul>
    <li><strong>animosity towards</strong> — …</li>
  </ul>

  <h2>예문으로 익히기</h2>
  <section class="wotd-ex">
    <p class="wotd-ex-en">…</p>
    <p class="wotd-ex-ko">…</p>
    <p class="nv-guide-note">해설: …</p>
  </section>

  <h2>자주 하는 실수</h2>
  <ul>
    <li>…</li>
  </ul>

  <h2>비슷한 말과의 차이</h2>
  <ul>
    <li><strong>hatred</strong> — …</li>
    <li><strong>hostility</strong> — …</li>
  </ul>

  <h2>한 줄 정리</h2>
  <p>…</p>
  <p>더 보기: <a href="…">퀴즈</a> · <a href="…">연관단어</a></p>
</article>
```

---

## 체크 (발행 전)

- [ ] 공백 제외 1,500자+ (`python backend/scan_short_posts.py` 또는 본문만 세어 보기)
- [ ] H2가 4개 이상
- [ ] 예문 4개+ + 각 예문에 한국어
- [ ] “왜 / 뉘앙스 / 실수 / 비교” 중 사람 해설이 보임
- [ ] `robots` = `index, follow` (대표 글만)
