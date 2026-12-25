# AdSense Phase 2 noindex 및 홈 목록 정리 실행 기록

**실행일:** 2026-12-25
**기준:** `word-of-the-day` 1,000자 미만 숨김+noindex / 홈 `단어` 탭에서 `연관단어`·`문장` `//` 숨김 / `english-synonym` 1,000자 미만 noindex
**스크립트:** `backend/scripts/apply-noindex-phase2.py`

## 실행 내용

- [x] `word-of-the-day` 1,000자 미만 페이지 `<head>`에 `noindex, follow` 추가 + `sitemap.xml` 제외 + 홈 목록 숨김
- [x] `english-synonym` 1,000자 미만 페이지 `<head>`에 `noindex, follow` 추가 + `sitemap.xml` 제외
- [x] 홈 `단어(vocabbuild)` 탭에서 `연관단어`·`문장` 카테고리 `//` 주석 처리 및 항목 숨김 (`오늘의 단어` 1,000자+ 글만 노출)
- [x] `index.html` / `frontend/index.html`의 `home-board-data.js?v=`를 `20261225noindex2`(으)로 올림

## 처리 현황

- noindex 대상 합계: **273개**
  - 연관단어 1,000자 미만: 78개
  - 오늘의 단어 1,000자 미만: 195개
- noindex 신규 추가: 255개 / 기존 적용: 18개 / head 없음: 0개
- `sitemap.xml` 제거 블록: 203개
- 홈 유지 `오늘의 단어` (1,000자 이상): **6개** (animosity, limbo, plead, slur, smitten, swashbuckling)
- 색인 유지 `연관단어` (1,000자 이상): **24개**

## noindex 대상 목록

| # | 보드 | 슬러그 | 공백제외 글자수 | 사유 | noindex |
|---|------|--------|---------------|------|---------|
| 1 | word-of-the-day | absolve | 523 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 2 | word-of-the-day | abstruse | 583 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 3 | word-of-the-day | accolade | 374 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 4 | word-of-the-day | acrimonious | 424 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 5 | word-of-the-day | adverse | 614 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 6 | word-of-the-day | affair | 513 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 7 | word-of-the-day | agitate | 357 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 8 | word-of-the-day | anonymity | 579 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 9 | word-of-the-day | attentive | 394 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 10 | word-of-the-day | attrition | 687 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 11 | word-of-the-day | awestruck | 577 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 12 | word-of-the-day | befuddle | 571 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 13 | word-of-the-day | bespectacled | 508 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 14 | word-of-the-day | blindside | 605 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 15 | word-of-the-day | bracing | 523 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 16 | word-of-the-day | braggadocio | 393 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 17 | word-of-the-day | brazil-denies-us-official-visas-election-interference-fears-wsj | 0 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 18 | word-of-the-day | candor | 453 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 19 | word-of-the-day | caparison | 556 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 20 | word-of-the-day | captive | 638 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 21 | word-of-the-day | capybara-on-the-lam-english-countryside-wsj | 0 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 22 | word-of-the-day | celibate | 532 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 23 | word-of-the-day | chagrin | 441 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 24 | word-of-the-day | chastise | 560 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 25 | word-of-the-day | clamour | 493 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 26 | word-of-the-day | clandestine | 548 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 27 | word-of-the-day | commit | 875 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 28 | word-of-the-day | congregate | 344 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 29 | word-of-the-day | conjecture | 360 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 30 | word-of-the-day | considerate | 410 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 31 | word-of-the-day | conspicuous | 557 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 32 | word-of-the-day | convene | 391 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 33 | word-of-the-day | convivial | 620 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 34 | word-of-the-day | couch | 297 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 35 | word-of-the-day | cradle | 463 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 36 | word-of-the-day | craggy | 520 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 37 | word-of-the-day | crony | 566 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 38 | word-of-the-day | crush | 481 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 39 | word-of-the-day | cxmt-soars-466-percent-stock-market-debut-wsj | 0 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 40 | word-of-the-day | dawn | 454 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 41 | word-of-the-day | deliberate | 509 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 42 | word-of-the-day | delineate | 616 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 43 | word-of-the-day | deride | 496 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 44 | word-of-the-day | discernment | 604 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 45 | word-of-the-day | discordant | 687 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 46 | word-of-the-day | disparity | 677 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 47 | word-of-the-day | doodle | 342 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 48 | word-of-the-day | elicit | 567 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 49 | word-of-the-day | eloquent | 418 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 50 | word-of-the-day | eminence | 553 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 51 | word-of-the-day | emissary | 602 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 52 | word-of-the-day | enfeeble | 584 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 53 | word-of-the-day | enmity | 480 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 54 | word-of-the-day | epicenter | 635 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 55 | word-of-the-day | equidistant | 499 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 56 | word-of-the-day | evoke | 336 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 57 | word-of-the-day | exonerate | 561 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 58 | word-of-the-day | feat | 366 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 59 | word-of-the-day | fervor | 716 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 60 | word-of-the-day | fester | 361 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 61 | word-of-the-day | fetch | 431 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 62 | word-of-the-day | feud | 557 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 63 | word-of-the-day | fickle | 503 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 64 | word-of-the-day | fishing-yachts-run-like-supercars-wsj | 0 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 65 | word-of-the-day | flippant | 519 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 66 | word-of-the-day | forlorn | 523 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 67 | word-of-the-day | formative | 598 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 68 | word-of-the-day | fortitude | 536 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 69 | word-of-the-day | france-spain-wildfires-critical-window-hotter-weather-looms-cnn | 0 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 70 | word-of-the-day | fray | 260 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 71 | word-of-the-day | frenetic | 510 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 72 | word-of-the-day | froth | 359 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 73 | word-of-the-day | gaffe | 339 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 74 | word-of-the-day | gallantry | 704 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 75 | word-of-the-day | gallivant | 513 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 76 | word-of-the-day | ghost | 436 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 77 | word-of-the-day | gloat | 580 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 78 | word-of-the-day | glow | 537 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 79 | word-of-the-day | heed | 512 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 80 | word-of-the-day | homily | 724 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 81 | word-of-the-day | honorifics | 624 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 82 | word-of-the-day | how-999-became-retail-most-compelling-price-wsj | 0 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 83 | word-of-the-day | immure | 643 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 84 | word-of-the-day | impart | 369 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 85 | word-of-the-day | impartial | 307 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 86 | word-of-the-day | impermissible | 411 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 87 | word-of-the-day | incandescent | 486 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 88 | word-of-the-day | infuriate | 602 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 89 | word-of-the-day | inhospitable | 484 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 90 | word-of-the-day | inkling | 516 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 91 | word-of-the-day | intransigent | 604 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 92 | word-of-the-day | jackson-koivun-golf-prodigy-beats-world-number-one-wsj | 0 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 93 | word-of-the-day | jolt | 467 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 94 | word-of-the-day | kim-jong-un-upgrading-spy-network-wsj | 0 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 95 | word-of-the-day | languid | 536 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 96 | word-of-the-day | lap | 463 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 97 | word-of-the-day | laudable | 628 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 98 | word-of-the-day | leafy | 608 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 99 | word-of-the-day | leash | 486 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 100 | word-of-the-day | lectern | 542 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 101 | word-of-the-day | lining | 530 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 102 | word-of-the-day | loot | 566 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 103 | word-of-the-day | lull | 542 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 104 | word-of-the-day | malleable | 630 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 105 | word-of-the-day | mediocre | 377 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 106 | word-of-the-day | missive | 527 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 107 | word-of-the-day | modulate | 542 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 108 | word-of-the-day | moonlight | 458 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 109 | word-of-the-day | no-10-north-engine-growth-whole-uk-guardian | 0 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 110 | word-of-the-day | novelty | 695 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 111 | word-of-the-day | observant | 566 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 112 | word-of-the-day | oil-prices-roar-back-threatening-economy-gop-wsj | 0 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 113 | word-of-the-day | ooze | 477 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 114 | word-of-the-day | palpable | 520 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 115 | word-of-the-day | panache | 501 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 116 | word-of-the-day | pane | 281 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 117 | word-of-the-day | panegyric | 548 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 118 | word-of-the-day | parable | 498 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 119 | word-of-the-day | paragon | 476 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 120 | word-of-the-day | patriarchal | 610 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 121 | word-of-the-day | perfunctory | 516 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 122 | word-of-the-day | pernicious | 620 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 123 | word-of-the-day | perpetrate | 489 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 124 | word-of-the-day | perpetual | 522 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 125 | word-of-the-day | philandering | 566 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 126 | word-of-the-day | plethora | 488 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 127 | word-of-the-day | pliant | 579 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 128 | word-of-the-day | poor-countries-aging-fast-cant-keep-up-with-cost-wsj | 0 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 129 | word-of-the-day | precarious | 607 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 130 | word-of-the-day | precaution | 592 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 131 | word-of-the-day | pretense | 509 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 132 | word-of-the-day | prettify | 558 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 133 | word-of-the-day | prowl | 370 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 134 | word-of-the-day | renounce | 530 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 135 | word-of-the-day | requite | 642 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 136 | word-of-the-day | reticent | 551 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 137 | word-of-the-day | revealing-diaries-dr-fauci-wsj | 0 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 138 | word-of-the-day | revelry | 575 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 139 | word-of-the-day | run-into | 589 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 140 | word-of-the-day | salacious | 572 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 141 | word-of-the-day | salve | 443 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 142 | word-of-the-day | satiate | 538 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 143 | word-of-the-day | savoury | 444 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 144 | word-of-the-day | savvy | 571 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 145 | word-of-the-day | scalp | 499 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 146 | word-of-the-day | scrape | 496 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 147 | word-of-the-day | scrape-by | 579 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 148 | word-of-the-day | scrupulous | 384 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 149 | word-of-the-day | scuffle | 498 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 150 | word-of-the-day | scurry | 506 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 151 | word-of-the-day | singles-spreadsheets-evaluate-dates-wsj | 0 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 152 | word-of-the-day | skulk | 358 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 153 | word-of-the-day | sleuthing | 784 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 154 | word-of-the-day | slink | 323 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 155 | word-of-the-day | slumber | 426 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 156 | word-of-the-day | smolder | 841 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 157 | word-of-the-day | sneak | 284 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 158 | word-of-the-day | sober | 793 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 159 | word-of-the-day | specious | 645 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 160 | word-of-the-day | spool | 430 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 161 | word-of-the-day | spurious | 571 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 162 | word-of-the-day | squabble | 476 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 163 | word-of-the-day | squat | 486 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 164 | word-of-the-day | squint | 537 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 165 | word-of-the-day | stiffen | 459 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 166 | word-of-the-day | stifle | 467 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 167 | word-of-the-day | sting-operation | 633 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 168 | word-of-the-day | stoke | 546 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 169 | word-of-the-day | stride | 444 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 170 | word-of-the-day | subject | 621 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 171 | word-of-the-day | surmise | 361 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 172 | word-of-the-day | susceptible | 414 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 173 | word-of-the-day | sweeping | 621 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 174 | word-of-the-day | tackle | 638 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 175 | word-of-the-day | tap | 270 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 176 | word-of-the-day | thwart | 767 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 177 | word-of-the-day | tingle | 517 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 178 | word-of-the-day | topple | 443 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 179 | word-of-the-day | tramp | 391 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 180 | word-of-the-day | treachery | 353 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 181 | word-of-the-day | truculent | 566 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 182 | word-of-the-day | truism | 450 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 183 | word-of-the-day | trump-warms-to-zelensky-ukraine-battlefield-gains-wsj | 0 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 184 | word-of-the-day | trundle | 573 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 185 | word-of-the-day | unearth | 611 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 186 | word-of-the-day | unsavory | 420 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 187 | word-of-the-day | upper-hand | 603 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 188 | word-of-the-day | us-china-drone-supremacy-mount-everest-wsj | 0 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 189 | word-of-the-day | vest | 488 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 190 | word-of-the-day | volition | 551 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 191 | word-of-the-day | voluptuous | 639 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 192 | word-of-the-day | weathered | 643 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 193 | word-of-the-day | whimper | 425 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 194 | word-of-the-day | worldly | 608 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 195 | word-of-the-day | wrench | 580 | 오늘의 단어 1,000자 미만 | 적용됨 |
| 196 | english-synonym | android-dexterity-domestic-drudgery-brawn-desk-jockey-related-words | 857 | 연관단어 1,000자 미만 | 적용됨 |
| 197 | english-synonym | antiquated-outdated-obsolete-archaic-outmoded-related-words | 691 | 연관단어 1,000자 미만 | 적용됨 |
| 198 | english-synonym | ask-request-seek-solicit-petition-related-words | 790 | 연관단어 1,000자 미만 | 적용됨 |
| 199 | english-synonym | autocrat-dictator-despot-authoritarian-autocratic-related-words | 947 | 연관단어 1,000자 미만 | 적용됨 |
| 200 | english-synonym | bedlam-fraught-inadvertently-prosaic-parlance-related-words | 528 | 연관단어 1,000자 미만 | 적용됨 |
| 201 | english-synonym | bedlam-pandemonium-madhouse-chaos-uproar-related-words | 792 | 연관단어 1,000자 미만 | 적용됨 |
| 202 | english-synonym | belief-credence-factual-religious-attitude-related-words | 469 | 연관단어 1,000자 미만 | 적용됨 |
| 203 | english-synonym | bellwether-barometer-harbinger-proxy-prognostication-related-words | 728 | 연관단어 1,000자 미만 | 적용됨 |
| 204 | english-synonym | bilateral-trilateral-skirmish-pomp-multilateralism-related-words | 790 | 연관단어 1,000자 미만 | 적용됨 |
| 205 | english-synonym | bottleneck-chokepoint-logjam-snarl-backlog-related-words | 704 | 연관단어 1,000자 미만 | 적용됨 |
| 206 | english-synonym | brag-about-ostentatious-mirage-hawk-flog-related-words | 902 | 연관단어 1,000자 미만 | 적용됨 |
| 207 | english-synonym | brew-boil-steep-ferment-bland-related-words | 310 | 연관단어 1,000자 미만 | 적용됨 |
| 208 | english-synonym | brook-related-words | 211 | 연관단어 1,000자 미만 | 적용됨 |
| 209 | english-synonym | brook-synonyms | 786 | 연관단어 1,000자 미만 | 적용됨 |
| 210 | english-synonym | brusque-related-words | 270 | 연관단어 1,000자 미만 | 적용됨 |
| 211 | english-synonym | burglar-burglarize-heist-haul-staggering-related-words | 955 | 연관단어 1,000자 미만 | 적용됨 |
| 212 | english-synonym | chaste-celibacy-libido-ardour-aphrodisiac-related-words | 509 | 연관단어 1,000자 미만 | 적용됨 |
| 213 | english-synonym | childlessness-forgo-delay-substitute-contagious-related-words | 690 | 연관단어 1,000자 미만 | 적용됨 |
| 214 | english-synonym | coalesce-related-words | 247 | 연관단어 1,000자 미만 | 적용됨 |
| 215 | english-synonym | coalesce-synonyms | 0 | 연관단어 1,000자 미만 | 적용됨 |
| 216 | english-synonym | coercion-duress-arm-twisting-bludgeon-browbeat-related-words | 629 | 연관단어 1,000자 미만 | 적용됨 |
| 217 | english-synonym | concede-concession-compromise-accede-acquiesce-related-words | 544 | 연관단어 1,000자 미만 | 적용됨 |
| 218 | english-synonym | conceive-conception-procreation-offspring-fertility-related-words | 394 | 연관단어 1,000자 미만 | 적용됨 |
| 219 | english-synonym | condescending-descend-patronize-stoop-supercilious-related-words | 536 | 연관단어 1,000자 미만 | 적용됨 |
| 220 | english-synonym | connect-link-attach-stick-unite-related-words | 546 | 연관단어 1,000자 미만 | 적용됨 |
| 221 | english-synonym | contradiction-related-words | 277 | 연관단어 1,000자 미만 | 적용됨 |
| 222 | english-synonym | crooked-related-words | 220 | 연관단어 1,000자 미만 | 적용됨 |
| 223 | english-synonym | culprit-disentangle-achievement-pouch-accrue-related-words | 837 | 연관단어 1,000자 미만 | 적용됨 |
| 224 | english-synonym | delay-deferral-postponement-interruption-adjournment-related-words | 850 | 연관단어 1,000자 미만 | 적용됨 |
| 225 | english-synonym | deliberate-deliberate-deliberation-deliberative-consideration-related-words | 819 | 연관단어 1,000자 미만 | 적용됨 |
| 226 | english-synonym | demographic-collapse-depopulation-extinction-mortality-rate-chasm-related-words | 816 | 연관단어 1,000자 미만 | 적용됨 |
| 227 | english-synonym | dyslexic-dyscalculia-literacy-aphasia-edification-related-words | 594 | 연관단어 1,000자 미만 | 적용됨 |
| 228 | english-synonym | euphoria-dizzying-wobbly-crunch-bust-related-words | 651 | 연관단어 1,000자 미만 | 적용됨 |
| 229 | english-synonym | feigned-feign-pretend-plagiaristic-privy-related-words | 671 | 연관단어 1,000자 미만 | 적용됨 |
| 230 | english-synonym | feud-vendetta-turf-war-antagonistic-belligerence-related-words | 688 | 연관단어 1,000자 미만 | 적용됨 |
| 231 | english-synonym | foment-related-words | 250 | 연관단어 1,000자 미만 | 적용됨 |
| 232 | english-synonym | foment-synonyms | 0 | 연관단어 1,000자 미만 | 적용됨 |
| 233 | english-synonym | fortitude-related-words | 297 | 연관단어 1,000자 미만 | 적용됨 |
| 234 | english-synonym | gambit-gamut-gimmick-artifice-subterfuge-related-words | 679 | 연관단어 1,000자 미만 | 적용됨 |
| 235 | english-synonym | gentle-mild-calm-placid-tranquil-related-words | 994 | 연관단어 1,000자 미만 | 적용됨 |
| 236 | english-synonym | glib-related-words | 327 | 연관단어 1,000자 미만 | 적용됨 |
| 237 | english-synonym | gratification-satisfaction-fulfilment-indulgence-relief-related-words | 616 | 연관단어 1,000자 미만 | 적용됨 |
| 238 | english-synonym | hindrance-impediment-obstacle-obstruction-barrier-related-words | 813 | 연관단어 1,000자 미만 | 적용됨 |
| 239 | english-synonym | imbue-related-words | 266 | 연관단어 1,000자 미만 | 적용됨 |
| 240 | english-synonym | imbue-synonyms | 0 | 연관단어 1,000자 미만 | 적용됨 |
| 241 | english-synonym | immortality-longevity-cryotherapy-intravenous-drip-sleep-apnoea-related-words | 742 | 연관단어 1,000자 미만 | 적용됨 |
| 242 | english-synonym | impetuous-related-words | 254 | 연관단어 1,000자 미만 | 적용됨 |
| 243 | english-synonym | indomitable-related-words | 272 | 연관단어 1,000자 미만 | 적용됨 |
| 244 | english-synonym | intrusion-intrude-invasion-encroachment-trespass-related-words | 704 | 연관단어 1,000자 미만 | 적용됨 |
| 245 | english-synonym | junta-related-words | 221 | 연관단어 1,000자 미만 | 적용됨 |
| 246 | english-synonym | lunge-related-words | 193 | 연관단어 1,000자 미만 | 적용됨 |
| 247 | english-synonym | meticulous-elaborate-intricate-detailed-thorough-related-words | 597 | 연관단어 1,000자 미만 | 적용됨 |
| 248 | english-synonym | negate-nullify-negation-refute-preclude-related-words | 568 | 연관단어 1,000자 미만 | 적용됨 |
| 249 | english-synonym | otherworldly-unearthly-unworldly-ethereal-preternatural-related-words | 725 | 연관단어 1,000자 미만 | 적용됨 |
| 250 | english-synonym | pariah-outcast-ostracize-shun-blackball-related-words | 607 | 연관단어 1,000자 미만 | 적용됨 |
| 251 | english-synonym | parochial-insular-provincial-sectarian-partisan-related-words | 575 | 연관단어 1,000자 미만 | 적용됨 |
| 252 | english-synonym | plateau-gravitate-toward-woo-back-related-words | 665 | 연관단어 1,000자 미만 | 적용됨 |
| 253 | english-synonym | platitude-prosaic-ponderous-pedantic-banality-related-words | 212 | 연관단어 1,000자 미만 | 적용됨 |
| 254 | english-synonym | pliable-pliant-malleable-headstrong-flexible-related-words | 695 | 연관단어 1,000자 미만 | 적용됨 |
| 255 | english-synonym | proctor-supervisor-superintendent-overseer-warden-related-words | 875 | 연관단어 1,000자 미만 | 적용됨 |
| 256 | english-synonym | ransack-related-words | 272 | 연관단어 1,000자 미만 | 적용됨 |
| 257 | english-synonym | repudiation-decadent-debacle-sleazy-moneygrubbing-related-words | 735 | 연관단어 1,000자 미만 | 적용됨 |
| 258 | english-synonym | restitution-duress-anticlimactic-garb-crackling-related-words | 855 | 연관단어 1,000자 미만 | 적용됨 |
| 259 | english-synonym | revenge-shopping-reallocate-proliferate-haggard-purveyor-related-words | 939 | 연관단어 1,000자 미만 | 적용됨 |
| 260 | english-synonym | scowl-twitch-agency-feed-premature-baby-related-words | 551 | 연관단어 1,000자 미만 | 적용됨 |
| 261 | english-synonym | see-look-watch-glimpse-notice-related-words | 791 | 연관단어 1,000자 미만 | 적용됨 |
| 262 | english-synonym | sinecure-relegate-perfunctory-soporific-sedulous-related-words | 652 | 연관단어 1,000자 미만 | 적용됨 |
| 263 | english-synonym | skirmish-burrow-anoint-trope-spurious-related-words | 818 | 연관단어 1,000자 미만 | 적용됨 |
| 264 | english-synonym | stalemate-related-words | 263 | 연관단어 1,000자 미만 | 적용됨 |
| 265 | english-synonym | strut-prance-swagger-surly-stolid-related-words | 605 | 연관단어 1,000자 미만 | 적용됨 |
| 266 | english-synonym | sultry-gallant-dashingly-lunk-spymaster-related-words | 809 | 연관단어 1,000자 미만 | 적용됨 |
| 267 | english-synonym | surpass-milestone-threshold-tally-climb-related-words | 609 | 연관단어 1,000자 미만 | 적용됨 |
| 268 | english-synonym | terse-pithy-succinct-laconic-concise-related-words | 380 | 연관단어 1,000자 미만 | 적용됨 |
| 269 | english-synonym | tread-step-stride-trample-stumble-related-words | 543 | 연관단어 1,000자 미만 | 적용됨 |
| 270 | english-synonym | unctuous-sycophantic-ingratiating-obsequious-fawning-related-words | 691 | 연관단어 1,000자 미만 | 적용됨 |
| 271 | english-synonym | vanity-conceit-vainglorious-smugness-pomposity-related-words | 531 | 연관단어 1,000자 미만 | 적용됨 |
| 272 | english-synonym | well-traveled-overrun-hog-generic-steer-related-words | 918 | 연관단어 1,000자 미만 | 적용됨 |
| 273 | english-synonym | wiseacre-highbrow-boffin-egghead-prodigy-related-words | 895 | 연관단어 1,000자 미만 | 적용됨 |
