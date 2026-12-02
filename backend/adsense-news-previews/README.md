# 시사·건강 뉴스 장문 미리보기

**고정 양식:** [`TEMPLATE.md`](./TEMPLATE.md)  
**기준 글:** [기억력을 향상시키는 방법](https://englisheasystudy.com/health-news/buildable-conducive-to-frazzled-distractor-cram-related-words/)  
**Cursor 규칙:** `.cursor/rules/news-health-blog.mdc`

AdSense용 **뉴스·건강 장문**은 카드형이 아니라 **`.blog-body` 블로그 양식**만 씁니다.

| 순서 | 작업 |
|------|------|
| 1 | `{slug}.md` 텍스트 초안 (TEMPLATE 순서) |
| 2 | repo 루트 `preview-health-*-blog.html` 미리보기 |
| 3 | 검토·수정 |
| 4 | SEO HTML + API (`message` = blog-body) + push |

## 현재 파일

| slug | md | Live Server |
|------|-----|-------------|
| buildable-… | `buildable-….md` | `preview-health-buildable-blog.html` |
| disc-bulge-… | `disc-bulge-….md` | `preview-health-disc-bulge-blog.html` |
| neuropathy-… | `neuropathy-….md` | `preview-health-neuropathy-blog.html` |

재생성: `node _generate-preview-health-blogs.mjs`  
건강 업로드 예: `node backend/scripts/seed-health-news-buildable-blog.js`
