# 뉴스·건강 블로그 양식 (고정)

기준 라이브:  
https://englisheasystudy.com/health-news/buildable-conducive-to-frazzled-distractor-cram-related-words/

미리보기: `preview-health-buildable-blog.html`  
초안 폴더: `backend/adsense-news-previews/{slug}.md`  
업로드: `backend/scripts/seed-health-news-buildable-blog.js` (또는 동일 message 구조)

카드형 `nv-word-section` / 예문 TTS 카드 **쓰지 않음**.  
본문은 **`.blog-body` 장문 블로그**만.

---

## 본문 순서 (고정)

1. 본문 단락 (`<p>`) — **`h2` 기사 소개 넣지 않음**
2. (선택) `ol.tips` 방법·포인트 목록
3. 마무리 단락
4. `p.blog-source` 참고 기사
5. `h2` 기사 속 주요 표현 → `ol.glance`
6. `p.blog-yt-simple` **유튜브로 듣기** ← glance **아래**
7. (렌더러) 본문 맨 아래 가운데: **댓글 · 글쓰기 · 조회 · 추천**
8. (렌더러) `ArticleBoardFooter` 보드 목록 표  
9. **「함께 읽기」 넣지 않음** (하단 목차 표가 대체)

---

## message HTML 골격

```html
<article class="blog-body">
  <p>…</p>
  <ol class="tips">
    <li><strong>제목</strong> – 설명</li>
  </ol>
  <p>…</p>
  <p class="blog-source">참고 기사: <a href="…" target="_blank" rel="noopener noreferrer">…</a></p>
  <h2>기사 속 주요 표현</h2>
  <ol class="glance">
    <li>word — 뜻</li>
  </ol>
  <p class="blog-yt-simple"><a href="https://www.youtube.com/watch?v=…" target="_blank" rel="noopener noreferrer">유튜브로 듣기</a></p>
</article>
```

---

## 렌더 / 배포 규칙

- **먼저** `{slug}.md` + `preview-health-*-blog.html` → **사용자와 미리보기**  
- API·SEO·push는 사용자가 **올려줘/배포**라고 할 때만
- `redesign-article.js`: message에 `blog-body` 있으면 블로그 모드  
  - `blogBottomActions: true` · `hideRelated: true`
- CSS: `redesign-article.css` 의 `.blog-body` / `.rd-article--blog`
- SEO: `applySeoAfterUpload('health-news'|해당 보드, { message })`
- password 패턴(건강): `seed_health_news_` + `slug.slice(0, 48)`
- 동일 slug 옛 카드본이 남아 있으면 **삭제 후** 블로그본만 남길 것 (`by-slug`는 최신 `_id` 우선)

---

## 금지

- 라이브에 옛 `nv-text` / `nv-narrative` 카드 양식으로 되돌리기
- 유튜브를 glance **위**에 두기
- 「함께 읽기」 블록 다시 넣기
- 본문 액션(댓글·조회·추천)을 제목 옆·본문 중간에 두기
