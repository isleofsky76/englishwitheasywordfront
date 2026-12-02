# 시사·건강 뉴스 장문 미리보기

AdSense용으로 **뉴스 어휘 글**을 두껍게 만들기 전, 텍스트만 검토하는 폴더입니다.

| 순서 | 작업 |
|------|------|
| 1 | `{slug}.md` 텍스트 초안 |
| 2 | repo 루트 `preview-*-blog.html` 미리보기 |
| 3 | **사용자와 함께** 검토·수정 |
| 4 | 확인 후에만 SEO HTML + API + push |

## 현재 파일

| slug | md | Live Server |
|------|-----|-------------|
| buildable-… | `buildable-….md` | `preview-health-buildable-blog.html` |
| disc-bulge-… | `disc-bulge-….md` | `preview-health-disc-bulge-blog.html` |
| neuropathy-… | `neuropathy-….md` | `preview-health-neuropathy-blog.html` |
| be-alive-to-… (경제) | `be-alive-to-….md` | `preview-economy-be-alive-blog.html` |

공통: 메뉴 헤더 · 블로그 본문 · 함께 읽기 · 목록·페이지 · `site-footer.js`

재생성: `node _generate-preview-health-blogs.mjs`
