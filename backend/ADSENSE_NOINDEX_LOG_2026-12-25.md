# AdSense Phase 1 noindex 실행 기록

**실행일:** 2026-12-25
**기준 문서:** `ADSENSE_LOW_VALUE_CHECKLIST.md` 1-A / 1-B (1순위)
**스크립트:** `backend/scripts/apply-noindex-phase1.py`

## 실행 내용

- [x] 대상 페이지 `<head>`에 `noindex, follow` 메타 추가
- [x] 대상 URL을 `sitemap.xml`에서 제거
- [x] 홈 보드 데이터(`home-board-data.js` 등 4개 복사본)에서 대상 항목 제거
- [x] `index.html` / `frontend/index.html`의 `home-board-data.js?v=`를 `20261225noindex1`(으)로 올림
- [ ] 상단 메뉴의 스포츠/포토 링크 제거 (Phase 2-A 구조 개편 때 처리)

## 대상 기준

| 종류 | 기준 |
|------|------|
| 어휘 퀴즈 | `vocabulary-quiz` 전체 (JS 렌더링 퀴즈만 있고 본문 얇음) |
| 뉴스 게시판 | 공백 제외 본문 500자 미만 |
| 포토 영어 | 게시글 전체 (1개) + 목록 페이지 |
| 스포츠 | 목록 페이지 (게시글 없음) |

## 처리 현황

- 전체 대상: **118개**
  - 게시글 1개 보드: 1개
  - 뉴스 500자 미만: 15개
  - 스포츠 목록 (글 없음): 1개
  - 퀴즈 전용 얇은 페이지: 100개
  - 포토 영어 목록 (글 1개): 1개
- sitemap 제거 블록: 104개
- noindex 추가: 112개 / 기존 적용: 6개 / head 없음: 0개
- 홈 데이터 항목 제거 `home-board-data.js`: 115개
- 홈 데이터 항목 제거 `preview-board-real-data.js`: 115개
- 홈 데이터 항목 제거 `frontend/home-board-data.js`: 115개
- 홈 데이터 항목 제거 `frontend/preview-board-real-data.js`: 115개

## 대상 목록

| # | 보드 | 슬러그 | 공백제외 글자수 | 사유 | noindex |
|---|------|--------|---------------|------|---------|
| 1 | vocabulary-quiz | accountability-responsibility-the-buck-stops-with-duty-diligence-quiz | 172 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 2 | vocabulary-quiz | acolyte-abettor-accomplice-aide-adherent-quiz | 173 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 3 | vocabulary-quiz | american-democracy-election-vocabulary | 163 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 4 | vocabulary-quiz | android-dexterity-domestic-drudgery-brawn-desk-jockey-quiz | 166 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 5 | vocabulary-quiz | antiquated-outdated-obsolete-archaic-outmoded-quiz | 173 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 6 | vocabulary-quiz | ask-request-seek-solicit-petition-quiz | 168 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 7 | vocabulary-quiz | autocrat-dictator-despot-authoritarian-autocratic-quiz | 163 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 8 | vocabulary-quiz | bedlam-fraught-inadvertently-prosaic-parlance-quiz | 170 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 9 | vocabulary-quiz | bedlam-pandemonium-madhouse-chaos-uproar-quiz | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 10 | vocabulary-quiz | belief-credence-factual-religious-attitude-quiz | 165 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 11 | vocabulary-quiz | bellwether-barometer-harbinger-proxy-prognostication-quiz | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 12 | vocabulary-quiz | bilateral-trilateral-skirmish-pomp-multilateralism-quiz | 170 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 13 | vocabulary-quiz | bottleneck-chokepoint-logjam-snarl-backlog-quiz | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 14 | vocabulary-quiz | brag-about-ostentatious-mirage-hawk-flog-quiz | 170 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 15 | vocabulary-quiz | brittle-fragile-vulnerable-precarious-frail-quiz | 183 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 16 | vocabulary-quiz | brook-quiz | 166 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 17 | vocabulary-quiz | brusque-quiz | 167 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 18 | vocabulary-quiz | burglar-burglarize-heist-haul-staggering-quiz | 174 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 19 | vocabulary-quiz | calligraphy-juxtaposed-scholarly-intuitive-formidable-quiz | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 20 | vocabulary-quiz | chaos-cascade-paralyze-disruptive-frustrated-quiz | 171 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 21 | vocabulary-quiz | chaste-celibacy-libido-ardour-aphrodisiac-quiz | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 22 | vocabulary-quiz | childlessness-forgo-delay-substitute-contagious-quiz | 171 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 23 | vocabulary-quiz | coalesce-quiz | 167 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 24 | vocabulary-quiz | coercion-duress-arm-twisting-bludgeon-browbeat-quiz | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 25 | vocabulary-quiz | companion-uncharted-sour-breach-grief-quiz | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 26 | vocabulary-quiz | concede-concession-compromise-accede-acquiesce-quiz | 173 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 27 | vocabulary-quiz | conceive-conception-procreation-offspring-fertility-quiz | 162 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 28 | vocabulary-quiz | condescending-descend-patronize-stoop-supercilious-quiz | 174 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 29 | vocabulary-quiz | connect-link-attach-stick-unite-quiz | 168 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 30 | vocabulary-quiz | contradiction-quiz | 165 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 31 | vocabulary-quiz | cordon-shuffle-forward-commotion-horde-spill-into-quiz | 172 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 32 | vocabulary-quiz | crooked-quiz | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 33 | vocabulary-quiz | culprit-disentangle-achievement-pouch-accrue-quiz | 175 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 34 | vocabulary-quiz | decimate-decimation-annihilate-eradicate-debilitate-quiz | 170 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 35 | vocabulary-quiz | deference-defer-deferential-decorum-decorous-quiz | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 36 | vocabulary-quiz | delay-deferral-postponement-interruption-adjournment-quiz | 162 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 37 | vocabulary-quiz | deliberate-deliberate-deliberation-deliberative-consideration-quiz | 168 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 38 | vocabulary-quiz | demographic-collapse-depopulation-extinction-mortality-rate-chasm-quiz | 167 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 39 | vocabulary-quiz | dwindle-venue-operator-attribute-gathering-quiz | 172 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 40 | vocabulary-quiz | dyslexic-dyscalculia-literacy-aphasia-edification-quiz | 167 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 41 | vocabulary-quiz | euphoria-dizzying-wobbly-crunch-bust-quiz | 174 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 42 | vocabulary-quiz | feigned-feign-pretend-plagiaristic-privy-quiz | 170 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 43 | vocabulary-quiz | feud-vendetta-turf-war-antagonistic-belligerence-quiz | 172 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 44 | vocabulary-quiz | foment-quiz | 168 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 45 | vocabulary-quiz | fortitude-quiz | 166 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 46 | vocabulary-quiz | front-flee-grab-enlist-recruiter-quiz | 176 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 47 | vocabulary-quiz | gambit-gamut-gimmick-artifice-subterfuge-quiz | 175 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 48 | vocabulary-quiz | gentle-mild-calm-placid-tranquil-quiz | 171 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 49 | vocabulary-quiz | gerontocracy-geriatric-ebb-ossified-stripling-quiz | 172 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 50 | vocabulary-quiz | glib-quiz | 167 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 51 | vocabulary-quiz | gratification-satisfaction-fulfilment-indulgence-relief-quiz | 167 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 52 | vocabulary-quiz | hindrance-impediment-obstacle-obstruction-barrier-quiz | 166 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 53 | vocabulary-quiz | imbue-quiz | 170 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 54 | vocabulary-quiz | immortality-longevity-cryotherapy-intravenous-drip-sleep-apnoea-quiz | 179 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 55 | vocabulary-quiz | impetuous-quiz | 167 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 56 | vocabulary-quiz | indomitable-quiz | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 57 | vocabulary-quiz | intrusion-intrude-invasion-encroachment-trespass-quiz | 175 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 58 | vocabulary-quiz | jogging-injury-vocabulary | 160 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 59 | vocabulary-quiz | junta-quiz | 168 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 60 | vocabulary-quiz | lunge-quiz | 170 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 61 | vocabulary-quiz | medieval-joust-lance-chainmail-contemporary-quiz | 168 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 62 | vocabulary-quiz | mention-express-explain-clarify-articulate-quiz | 161 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 63 | vocabulary-quiz | meticulous-elaborate-intricate-detailed-thorough-quiz | 171 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 64 | vocabulary-quiz | negate-nullify-negation-refute-preclude-quiz | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 65 | vocabulary-quiz | otherworldly-unearthly-unworldly-ethereal-preternatural-quiz | 175 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 66 | vocabulary-quiz | parable-chimerical-shroud-dismal-knock-back-quiz | 170 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 67 | vocabulary-quiz | pariah-outcast-ostracize-shun-blackball-quiz | 172 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 68 | vocabulary-quiz | parochial-insular-provincial-sectarian-partisan-quiz | 172 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 69 | vocabulary-quiz | phishing-ransomware-captcha-scam-fraud-quiz | 173 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 70 | vocabulary-quiz | php-security-bug-vocabulary | 163 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 71 | vocabulary-quiz | pillory-censure-censor-condemn-promiscuous-quiz | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 72 | vocabulary-quiz | plateau-gravitate-toward-woo-back-quiz | 176 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 73 | vocabulary-quiz | platitude-prosaic-ponderous-pedantic-banality-quiz | 167 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 74 | vocabulary-quiz | pliable-pliant-malleable-headstrong-flexible-quiz | 172 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 75 | vocabulary-quiz | plutocrat-plutocracy-oligarch-oligarchy-kleptocrat-quiz | 162 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 76 | vocabulary-quiz | proctor-supervisor-superintendent-overseer-warden-quiz | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 77 | vocabulary-quiz | quit-resign-abandon-related-words | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 78 | vocabulary-quiz | ransack-quiz | 170 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 79 | vocabulary-quiz | repudiation-decadent-debacle-sleazy-moneygrubbing-quiz | 172 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 80 | vocabulary-quiz | resign-erupt-scramble-crackdown-smuggle-quiz | 180 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 81 | vocabulary-quiz | restitution-duress-anticlimactic-garb-crackling-quiz | 171 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 82 | vocabulary-quiz | revenge-shopping-reallocate-proliferate-haggard-purveyor-quiz | 168 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 83 | vocabulary-quiz | romantasy-vengeance-consort-regalia-helmer-quiz | 172 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 84 | vocabulary-quiz | scowl-twitch-agency-feed-premature-baby-quiz | 173 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 85 | vocabulary-quiz | see-look-watch-glimpse-notice-quiz | 166 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 86 | vocabulary-quiz | sinecure-relegate-perfunctory-soporific-sedulous-quiz | 166 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 87 | vocabulary-quiz | skirmish-burrow-anoint-trope-spurious-quiz | 164 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 88 | vocabulary-quiz | stalemate-quiz | 167 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 89 | vocabulary-quiz | strut-prance-swagger-surly-stolid-quiz | 171 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 90 | vocabulary-quiz | sultry-gallant-dashingly-lunk-spymaster-quiz | 172 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 91 | vocabulary-quiz | surpass-milestone-threshold-tally-climb-quiz | 172 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 92 | vocabulary-quiz | swashbuckling-swash-buckler-swordsman-duelist-quiz | 185 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 93 | vocabulary-quiz | terse-pithy-succinct-laconic-concise-quiz | 172 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 94 | vocabulary-quiz | tesla-roadster-vocabulary | 163 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 95 | vocabulary-quiz | tome-volume-textbook-handbook-manual-quiz | 171 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 96 | vocabulary-quiz | tread-step-stride-trample-stumble-quiz | 165 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 97 | vocabulary-quiz | unctuous-sycophantic-ingratiating-obsequious-fawning-quiz | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 98 | vocabulary-quiz | unpredictable-weather-high-fuel-prices-surging-energy-costs-rising-diesel-costs- | 173 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 99 | vocabulary-quiz | vanity-conceit-vainglorious-smugness-pomposity-quiz | 169 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 100 | vocabulary-quiz | well-traveled-overrun-hog-generic-steer-quiz | 173 | 퀴즈 전용 얇은 페이지 | 적용됨 |
| 101 | news-voca | capybara-on-the-lam-english-countryside-wsj | 0 | 뉴스 500자 미만 | 적용됨 |
| 102 | news-voca | galapagos-islands-animals-come-first-wsj | 361 | 뉴스 500자 미만 | 적용됨 |
| 103 | news-voca | retailers-ditch-variety-supply-chain-costs-tariffs-wsj | 387 | 뉴스 500자 미만 | 적용됨 |
| 104 | news-voca | trump-iran-ceasefire-over-naval-blockade-wsj | 446 | 뉴스 500자 미만 | 적용됨 |
| 105 | korea-news | koreans-traveling-chuseok-japan-top-destination-koreaherald | 435 | 뉴스 500자 미만 | 적용됨 |
| 106 | korea-news | minister-nominees-confirmation-hearings-lee-cabinet-koreatimes | 463 | 뉴스 500자 미만 | 적용됨 |
| 107 | korea-news | pow-transfer-dmz-blast-complicate-lees-peace-initiative-koreatimes | 0 | 뉴스 500자 미만 | 적용됨 |
| 108 | us-news | flout-static-related-words | 433 | 뉴스 500자 미만 | 적용됨 |
| 109 | defense-news | bulwark-related-words | 425 | 뉴스 500자 미만 | 적용됨 |
| 110 | defense-news | defunding-us-military-related-words | 364 | 뉴스 500자 미만 | 적용됨 |
| 111 | defense-news | pentagon-120-billion-patriot-missiles-vocabulary | 0 | 뉴스 500자 미만 | 적용됨 |
| 112 | defense-news | pentagon-120-billion-weapon-contract | 498 | 뉴스 500자 미만 | 적용됨 |
| 113 | defense-news | substantially-related-words | 34 | 뉴스 500자 미만 | 적용됨 |
| 114 | defense-news | underscore-related-words | 0 | 뉴스 500자 미만 | 적용됨 |
| 115 | economy-news | succumb-moribund-collectible-related-words | 15 | 뉴스 500자 미만 | 적용됨 |
| 116 | photo-english | people-waiting-outside-concert-venue | 693 | 게시글 1개 보드 | 적용됨 |
| 117 | (목록) | sports-news-list | - | 스포츠 목록 (글 없음) | 적용됨 |
| 118 | (목록) | photo-english-list | - | 포토 영어 목록 (글 1개) | 적용됨 |

## 비고

- `noindex, follow`이므로 링크는 따라가되 색인에서 제외됩니다.
- 페이지 자체는 삭제하지 않았으므로 기존 방문자·북마크는 그대로 열립니다.
- 재색인 제외 확인은 Search Console URL 검사가 필요합니다 (사용자 직접 확인).
