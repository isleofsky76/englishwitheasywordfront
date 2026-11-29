# Word of the Day · 장문 미리보기

AdSense용 장문으로 WOTD를 바꾸기 **전에** 텍스트만 검토하는 폴더입니다.  
HTML·카드 UI 없이 본문만 봅니다. 확정 후에 SEO HTML + API에 올립니다.

## 규칙

| 항목 | 내용 |
|------|------|
| 파일명 | `{slug}.md` (예: `animosity.md`) |
| 분량 | 공백 제외 **1,500자+** (한국어 해설 중심) |
| 양식 | `../ADSENSE_LONGFORM_TEMPLATE.md` |
| 순서 | 미리보기 작성 → 검토·수정 → SEO/API 반영 |

## 발행 흐름

1. 이 폴더에 `{slug}.md` 초안 작성 (텍스트만)
2. 검토·수정 (이 파일이 확정본)
3. `scripts/upgrade-*-longform.mjs` 또는 동일 패턴으로 SEO HTML 생성
4. `wordofday-updatepost`로 API `message` 동기화 (`seed_password_{slug}`)
5. 액션플랜 표에 슬러그·완료 체크

## 파일 목록

| slug | 상태 | 메모 |
|------|------|------|
| [animosity](./animosity.md) | 초안 확정 · API를 `.wotd-word` 구조로 반영 | 홈 단어장 페이지는 `.wotd-core` / `.wotd-etym` / `.wotd-nuance` / `.wotd-col` / `.wotd-ex` / `.wotd-compare` / `.wotd-takeaway` 만 표시 |
