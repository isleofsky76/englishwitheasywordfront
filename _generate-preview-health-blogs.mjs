/**
 * 건강 뉴스 블로그 미리보기 HTML 생성
 * node _generate-preview-health-blogs.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(fileURLToPath(import.meta.url));

const YT_ICON = `<svg class="rd-btn-yt-icon" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
            <path fill="#FF0000" d="M27.33 3.12A3.5 3.5 0 0 0 24.86.65C22.7 0 14 0 14 0S5.3 0 3.14.65A3.5 3.5 0 0 0 .67 3.12 36.7 36.7 0 0 0 0 10a36.7 36.7 0 0 0 .67 6.88 3.5 3.5 0 0 0 2.47 2.47C5.3 20 14 20 14 20s8.7 0 10.86-.65a3.5 3.5 0 0 0 2.47-2.47A36.7 36.7 0 0 0 28 10a36.7 36.7 0 0 0-.67-6.88z"/>
            <path fill="#fff" d="M11.2 14.3V5.7L18.5 10l-7.3 4.3z"/>
          </svg>`;

const RELATED = [
  { href: 'preview-health-buildable-blog.html', title: '기억력은 키울 수 있는 능력이다 — 가디언 기사로 배우는 영어 표현' },
  { href: 'preview-health-disc-bulge-blog.html', title: '허리 통증의 원인은 무엇일까요? 스트레스부터 바른 자세까지, 의외의 유발 요인과 해결 방법은 무엇일까요?' },
  { href: 'preview-health-neuropathy-blog.html', title: '미국 FDA, 오젬픽과 제프바운드에 대한 새로운 안구 질환 위험 경고문 추가 발표' },
  { href: 'https://englisheasystudy.com/news-voca/aches-and-pains-caregiver-grandparenthood-milestone-ailment-related-words/', title: '조부모님들은 아프신 곳이 많지만 손주들을 위해 쓸 돈은 더 많다' },
  { href: 'https://englisheasystudy.com/news-voca/better-diet-longer-lives-food-as-medicine-wsj/', title: '[WSJ] 더 나은 식단이 장수로 이어지는 방법' },
  { href: 'https://englisheasystudy.com/news-voca/europe-heatwaves-drownings-children-cnn/', title: '[CNN] 유럽 폭염이 아이들의 익사 사고를 늘리고 있다' },
];

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/"/g, '&quot;');
}

function relatedHtml(selfFile) {
  return RELATED.filter((r) => r.href !== selfFile)
    .map((r) => {
      const local = r.href.endsWith('.html') && !r.href.startsWith('http');
      return `<a href="${esc(r.href)}"${local ? '' : ' target="_blank" rel="noopener noreferrer"'}>${esc(r.title)}</a>`;
    })
    .join('\n          ');
}

function render(post) {
  const tips = (post.tips || [])
    .map((t) => `<li><strong>${esc(t.k)}</strong> – ${esc(t.v)}</li>`)
    .join('\n        ');
  const words = (post.words || [])
    .map((w) => `<li>${esc(w)}</li>`)
    .join('\n        ');
  const paras = (post.intro || [])
    .map((p) => `<p>${esc(p)}</p>`)
    .join('\n      ');

  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>미리보기 · ${esc(post.title)}</title>
  <meta name="robots" content="noindex, nofollow">
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;600;700&family=Noto+Serif+KR:wght@700;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="redesign-tokens.css?v=20261020rd27">
  <link rel="stylesheet" href="redesign-article.css?v=20261115engage2">
  <link rel="stylesheet" href="viewpost-like.css?v=20260906gray">
  <link rel="stylesheet" href="board-comments.css?v=20261115engage2">
  <link rel="stylesheet" href="site-footer.css?v=20261112dark2">
  <link rel="stylesheet" href="preview-chrome.css">
  <link rel="stylesheet" href="preview-blog.css">
</head>
<body class="rd-article" data-preview-scroll="boards">
  <div class="preview-banner">
    <strong>블로그 미리보기</strong> — 상단 메뉴 = 홈 목록과 동일 · 글 아래 목록·페이지로 다시 이동 · Live Server로 이 파일 열기
  </div>

  <header class="mast">
    <div class="mast-brand">시사영단어</div>
    <div class="mast-note">라이브 메뉴와 동일 · 클릭 시 해당 목록만</div>
    <button type="button" class="burger" id="burger" aria-label="목차 열기" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </header>

  <nav class="toc-pc" aria-label="섹션 목차">
    <div class="toc-pc-inner">
      <span class="toc-pc-label">메뉴</span>
      <div class="toc-pc-items" id="toc-pc-items"></div>
    </div>
  </nav>

  <div class="toc-drawer" id="drawer" hidden>
    <div class="toc-drawer-panel" role="dialog" aria-label="목차">
      <h2>메뉴</h2>
      <div id="toc-mobile-items"></div>
    </div>
  </div>

  <div class="blog-wrap">
    <p class="blog-crumb"><a href="preview-home-textlist.html">홈</a> / <a href="preview-home-textlist.html">건강</a> / ${esc(post.crumb)}</p>
    <h1 class="blog-title">${esc(post.title)}</h1>
    <p class="blog-meta">${esc(post.meta)}</p>

    <article class="blog-body">
      ${paras}
      ${tips ? `<p>기사에서 특히 짚어 볼 포인트는 아래와 같습니다.</p>
      <ol class="tips">
        ${tips}
      </ol>` : ''}
      <p class="blog-source">참고 기사: <a href="${esc(post.sourceHref)}" target="_blank" rel="noopener noreferrer">${esc(post.sourceLabel)}</a></p>
      <h2>기사 속 주요 표현</h2>
      <ol class="glance">
        ${words}
      </ol>
      <p class="blog-yt-simple">
        <a href="${esc(post.youtube)}" target="_blank" rel="noopener noreferrer">
          ${YT_ICON}
          유튜브로 듣기
        </a>
      </p>
    </article>

    <div class="rd-article-actions">
      <div class="rd-article-action-tools">
        <button type="button" class="os-cmt-toggle">댓글</button>
        <button type="button" class="os-cmt-write">글쓰기</button>
        <button type="button" class="rd-article-tool-btn">저장</button>
        <div class="rd-article-stats" id="rd-engagement-host" aria-label="조회와 추천">
          <span class="rd-article-stat">조회 <strong class="rd-stat-views" data-rd-views>2</strong></span>
          <div class="viewpost-like-row rd-article-stats-like">
            <div id="viewpost-like-box" class="viewpost-like-box" aria-live="polite">
              <button type="button" class="vp-like-btn" aria-label="추천" disabled>
                <span class="vp-like-icon" aria-hidden="true">♥</span>
                <span class="vp-like-label">추천</span>
                <strong class="vp-like-count">0</strong>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="blog-below">
      <section aria-label="함께 읽기">
        <h2 class="blog-related-title">함께 읽기</h2>
        <div class="blog-related">
          ${relatedHtml(post.file)}
        </div>
      </section>

      <a class="rd-yt-promo" href="https://www.youtube.com/@istudyeng" target="_blank" rel="noopener noreferrer" aria-label="시사영단어 유튜브 채널 @istudyeng 바로가기">
        <div class="rd-yt-promo-play">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg>
        </div>
        <div>
          <div class="rd-yt-promo-kicker">YOUTUBE</div>
          <div class="rd-yt-promo-title">유튜브로 학습하기</div>
          <div class="rd-yt-promo-handle">@istudyeng</div>
        </div>
        <span class="rd-yt-promo-cta">채널 보러 가기 ↗</span>
      </a>
    </div>
  </div>

  <p class="boards-divider" id="boards-nav"><strong>목록으로 이동</strong> — 메뉴에서 고른 게시판 · 필터 · 검색 · 페이지 번호</p>
  <div class="boards-wrap">
    <div id="boards-root"></div>
  </div>

  <script src="preview-local-href.js"></script>
  <script src="preview-board-real-data.js"></script>
  <script src="_preview-runtime.js"></script>
  <script src="site-footer.js?v=20261112dark2"></script>
</body>
</html>
`;
}

const posts = [
  {
    file: 'preview-health-buildable-blog.html',
    title: '기억력은 키울 수 있는 능력이다 — 가디언 기사로 배우는 영어 표현',
    crumb: '기억력은 키울 수 있는 능력이다',
    meta: '2026년 12월 1일 · @Jay Lab',
    youtube: 'https://www.youtube.com/watch?v=bIKxLCK2Tso',
    sourceHref: 'https://www.theguardian.com/lifeandstyle/2026/nov/01/how-to-improve-your-memory-10-easy-enjoyable-expert-tips-from-reading-a-book-to-getting-more-sleep',
    sourceLabel: 'The Guardian, Sarah Phillips, "How to improve your memory: 10 easy, enjoyable expert tips – from reading a book to getting more sleep" (2026년 11월 1일)',
    intro: [
      '책 읽기부터 충분한 수면까지 전문가들이 알려 주는 기억력 높이는 방법을 담은 기사입니다. 기억력 훈련 교육자, 케임브리지대 정신의학과 교수, 기억력 대회 챔피언 등 여러 전문가가 각자의 경험과 연구를 바탕으로 조언을 정리했습니다.',
      '기사는 기억력은 연습으로 키울 수 있다고 말합니다. 하지만 정보가 끝없이 쏟아지고 기억할 일을 휴대전화와 AI에 점점 더 맡기는 환경 속에서 뇌가 스스로 일할 기회가 줄었다는 것입니다.',
      '케임브리지대 교수는 아직 해 보지 않은 새로운 것을 배워 보라고 권합니다. 외국어나 악기, 체스처럼 낯선 활동이 뇌를 깨우는 데 좋다고 합니다. 그렇다고 꼭 거창한 걸 시작할 필요는 없고, 관심 가는 책을 꾸준히 읽는 것만으로도 나이 들며 생기는 인지 저하를 늦추는 데 도움이 된다고 합니다.',
      '기사에서 언급되는 방법은 아래와 같습니다.',
    ],
    tipsLeadInArticle: true,
    tips: [
      { k: '기억술 익히기', v: '기기에 의존하기보다 기억 기법을 배워 스스로 머리를 쓰는 습관을 들입니다.' },
      { k: '새로운 것 배우기', v: '외국어, 악기, 체스처럼 해 보지 않은 활동으로 뇌에 자극을 줍니다.' },
      { k: '책 읽기', v: '관심 있는 책을 꾸준히 읽으면 인지 저하 위험을 줄이는 데 도움이 됩니다.' },
      { k: '방해 요소 줄이기', v: '휴대전화는 꺼 두더라도 가까이 두지 않는 것이 집중에 좋습니다.' },
      { k: '이야기로 엮기', v: '외울 항목을 사람이나 물건으로 바꿔 하나의 이야기로 연결합니다.' },
      { k: '기억의 궁전', v: '익숙한 장소 곳곳에 항목을 놓아 두고 머릿속으로 그 길을 따라가며 떠올립니다.' },
      { k: '추상적인 정보는 그림으로', v: '날짜나 숫자를 눈에 그려지는 이미지로 바꿔 기억합니다.' },
      { k: '시험공부 요령', v: '요점의 앞글자 따기, 과목별 슬라이드, 마인드맵을 활용합니다.' },
      { k: '간격 반복', v: '처음엔 자주, 점점 간격을 넓혀 가며 복습합니다.' },
      { k: '메모와 알람, 그리고 충분한 수면', v: '할 일은 기록과 알람으로 챙기고, 잠을 충분히 자서 배운 내용이 기억으로 자리 잡게 합니다.' },
    ],
    afterTips: [
      '이 중에서 특히 눈에 띄는 것은 기억력 챔피언이 소개한 기법들입니다. 외워야 할 것을 생생한 장면이나 이야기로 바꾸면 단순히 반복해서 외울 때보다 훨씬 오래 남는다는 것이 핵심입니다. 다만 플래시카드처럼 복습만 하는 도구에 기대기보다, 처음 외울 때 제대로 새겨 두는 과정이 먼저라고 강조합니다.',
      '기사는 결국 잠으로 마무리됩니다. 낮에 배운 내용은 밤에 자는 동안 기억으로 자리 잡기 때문에, 충분한 수면이 그 어떤 기법보다 기본이라는 것입니다. 시험 전날 밤을 새우는 것은 오히려 손해라는 조언도 덧붙입니다.',
    ],
    words: [
      'buildable — 키울 수 있는, 쌓아 올릴 수 있는',
      'conducive to — ~에 도움이 되는, ~에 유리한',
      'frazzled — 기진맥진한, 정신적으로 지친',
      'distractor — 주의를 흩뜨리는 것, 방해 요소',
      'cram — 벼락치기하다',
      'spaced repetition — 간격 반복 학습',
      'hippocampus — 해마',
      'mnemonics — 기억술, 암기법',
      'prospective memory — 미래기억(앞으로 할 일을 기억하는 능력)',
    ],
  },
  {
    file: 'preview-health-disc-bulge-blog.html',
    title: '허리 통증의 원인은 무엇일까요? — 가디언 기사로 배우는 영어 표현',
    crumb: '허리 통증의 원인은 무엇일까요?',
    meta: '2026년 11월 9일 · @Jay Lab',
    youtube: 'https://www.youtube.com/watch?v=VIU0clb7VJE',
    sourceHref: 'https://www.theguardian.com/lifeandstyle/2026/nov/06/experts-why-your-back-hurts-and-what-to-do-about-it',
    sourceLabel: 'The Guardian, Éva Malpass, "What causes back pain? The surprising triggers, from stress to sitting up straight – and what you can do about it"',
    intro: [
      '세계보건기구(WHO)는 요통을 전 세계 장애 원인 1위로 꼽고 있습니다. 인구가 늘고 고령화가 진행되면서 2050년에는 요통을 겪는 사람이 8억 명을 넘어설 것으로 내다봤습니다.',
      '"허리를 곧게 펴고 앉으라"는 익숙한 조언이 오히려 근육을 긴장시킬 수 있다는 지적도 나옵니다. 기사 속 영국 임상 전문가들의 설명은 이렇습니다. 교과서적인 바른 자세라도 몇 시간씩 한 자세로 굳어 있으면 특정 근육에 긴장이 쌓입니다. 자세는 억지로 고정할 때보다 편안하게, 수시로 바뀔 때 몸에 더 이롭다는 것입니다.',
      '비싼 인체공학 의자에 꼿꼿이 앉아 모니터를 바라보더라도 오랜 시간 꼼짝하지 않으면 허리 주변 근육은 결국 비명을 지르게 됩니다. 중요한 것은 완벽한 각도가 아닙니다. 수시로 자세를 바꾸고, 자리에서 일어나 몸을 풀어 주는 \'움직임의 유연성\'이 더 중요합니다.',
      '아침에 허리가 뻐근하면 매트리스부터 의심하는 습관도 다시 생각해 볼 필요가 있습니다. 기사 속 정골의학 전문가는 잠자리에서 보낸 8시간보다 전날 깨어 있던 16시간을 먼저 돌아보라고 조언합니다. 평소보다 유난히 많이 움직인 날도, 반대로 하루 종일 앉아만 있던 날도 다음 날 아침 통증으로 이어질 수 있다는 것입니다.',
      '이런 지적은 한국인의 생활 패턴과도 맞닿아 있습니다. 평일 내내 책상 앞에 앉아 있다가 주말에 갑자기 고강도 등산이나 운동에 나서는 사람이 많습니다. 밀린 집안일을 하루에 몰아서 처리하는 경우도 흔합니다. 둘 다 허리에 갑작스러운 부담을 주기 쉬운 습관입니다.',
      '허리가 아프면 일단 MRI부터 찍어야 마음이 놓인다는 분도 많습니다. 하지만 기사에 등장한 전문가들은 대부분의 경우 영상 소견이 실제로 느끼는 통증의 정도와 일치하지 않는다고 말합니다. 디스크 돌출이나 관절 마모는 통증이 전혀 없는 사람에게서도 흔히 발견되는 자연스러운 노화의 흔적입니다. 한 전문가는 이를 \'얼굴의 주름\'에 비유했습니다. 국제 진료 지침이 요통 환자에게 영상 검사를 일상적으로 권하지 않는 것도 이 때문입니다.',
    ],
    tips: [],
    words: [
      'disc bulge — 디스크 돌출',
      'twinge — 찌릿한 통증, 순간적 통증',
      'sedentary — 오래 앉아 있는, 좌식의',
      'correlate — 상관관계를 갖다',
      'undulating — 올라갔다 내려갔다 하는',
      'turn up — (볼륨·강도 등을) 높이다',
    ],
  },
  {
    file: 'preview-health-neuropathy-blog.html',
    title: '미국 FDA, 오젬픽·제프바운드 안구 질환 위험 경고 — 로이터 기사로 배우는 영어 표현',
    crumb: '미국 FDA, 오젬픽과 제프바운드 안구 질환 위험 경고',
    meta: '2026년 11월 9일 · @Jay Lab',
    youtube: 'https://www.youtube.com/watch?v=dLMfe8Xn_SA',
    sourceHref: 'https://edition.cnn.com/2026/11/09/health/glp1-vision-loss-fda-warning',
    sourceLabel: 'Reuters / CNN, "US FDA orders new eye risk warnings for Ozempic, Zepbound"',
    intro: [
      '미국 FDA가 오젬픽(Ozempic)과 제프바운드(Zepbound) 등 GLP-1 계열 약에 새로운 안구 질환 위험 경고를 추가했다는 로이터 보도를 바탕으로 한 글입니다. 혈당·체중 관리에 쓰이는 약이 시력과 관련한 드문 부작용 주의사항을 라벨에 담게 된 배경을 따라가 봅니다.',
      '기사에서 언급되는 질환은 비동맥염성 앞허혈성 시신경병증(NAION)입니다. 시신경으로 가는 혈류가 부족해지며 시력에 영향을 줄 수 있고, 일부에서는 영구적인 시력 손상으로 이어질 수 있다고 합니다. 다만 근본 원인은 아직 완전히 밝혀지지 않았다는 점도 함께 적혀 있습니다.',
      '규제 당국은 임상시험 데이터를 평가했다고 밝혔습니다. 동시에 이 약들이 혈당·심혈관·신장·수면무호흡 등에서 이점이 있다는 점도 기사에 나옵니다. 이익과 위험을 함께 읽고, 증상이 있으면 의료진과 상의하라는 메시지로 정리할 수 있습니다.',
    ],
    tips: [
      { k: 'neuropathy', v: '시신경병증 등 신경 장애를 가리키는 말' },
      { k: 'ischemic', v: '혈류 부족과 관련된 상태' },
      { k: 'impairment', v: '시력 등 기능 손상' },
      { k: 'underlying', v: '겉으로 드러난 증상 뒤의 근본 원인' },
      { k: 'clinical trial data', v: '규제 판단의 근거가 된 임상 자료' },
      { k: 'glycemic', v: '혈당 조절과 관련된 이점' },
    ],
    words: [
      'neuropathy — 신경병증, 신경 장애',
      'ischemic — 허혈성의, 혈류 부족의',
      'impairment — 손상, (기능) 장애',
      'underlying — 근본적인, 기저의',
      'clinical trial data — 임상시험 데이터',
      'glycemic — 혈당의',
    ],
  },
];

// Fix buildable: intro has "기사에서 언급되는 방법은 아래와 같습니다." then tips then afterTips
function renderBuildable(post) {
  const tips = post.tips
    .map((t) => `<li><strong>${esc(t.k)}</strong> – ${esc(t.v)}</li>`)
    .join('\n        ');
  const words = post.words.map((w) => `<li>${esc(w)}</li>`).join('\n        ');
  const introParas = post.intro.slice(0, 3).map((p) => `<p>${esc(p)}</p>`).join('\n      ');
  const after = (post.afterTips || []).map((p) => `<p>${esc(p)}</p>`).join('\n      ');

  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>미리보기 · ${esc(post.title)}</title>
  <meta name="robots" content="noindex, nofollow">
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;600;700&family=Noto+Serif+KR:wght@700;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="redesign-tokens.css?v=20261020rd27">
  <link rel="stylesheet" href="redesign-article.css?v=20261115engage2">
  <link rel="stylesheet" href="viewpost-like.css?v=20260906gray">
  <link rel="stylesheet" href="board-comments.css?v=20261115engage2">
  <link rel="stylesheet" href="site-footer.css?v=20261112dark2">
  <link rel="stylesheet" href="preview-chrome.css">
  <link rel="stylesheet" href="preview-blog.css">
</head>
<body class="rd-article" data-preview-scroll="boards">
  <div class="preview-banner">
    <strong>블로그 미리보기</strong> — 상단 메뉴 = 홈 목록과 동일 · 글 아래 목록·페이지로 다시 이동 · Live Server로 이 파일 열기
  </div>

  <header class="mast">
    <div class="mast-brand">시사영단어</div>
    <div class="mast-note">라이브 메뉴와 동일 · 클릭 시 해당 목록만</div>
    <button type="button" class="burger" id="burger" aria-label="목차 열기" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </header>

  <nav class="toc-pc" aria-label="섹션 목차">
    <div class="toc-pc-inner">
      <span class="toc-pc-label">메뉴</span>
      <div class="toc-pc-items" id="toc-pc-items"></div>
    </div>
  </nav>

  <div class="toc-drawer" id="drawer" hidden>
    <div class="toc-drawer-panel" role="dialog" aria-label="목차">
      <h2>메뉴</h2>
      <div id="toc-mobile-items"></div>
    </div>
  </div>

  <div class="blog-wrap">
    <p class="blog-crumb"><a href="preview-home-textlist.html">홈</a> / <a href="preview-home-textlist.html">건강</a> / ${esc(post.crumb)}</p>
    <h1 class="blog-title">${esc(post.title)}</h1>
    <p class="blog-meta">${esc(post.meta)}</p>

    <article class="blog-body">
      ${introParas}
      <p>기사에서 언급되는 방법은 아래와 같습니다.</p>
      <ol class="tips">
        ${tips}
      </ol>
      ${after}
      <p class="blog-source">참고 기사: <a href="${esc(post.sourceHref)}" target="_blank" rel="noopener noreferrer">${esc(post.sourceLabel)}</a></p>
      <h2>기사 속 주요 표현</h2>
      <ol class="glance">
        ${words}
      </ol>
      <p class="blog-yt-simple">
        <a href="${esc(post.youtube)}" target="_blank" rel="noopener noreferrer">
          ${YT_ICON}
          유튜브로 듣기
        </a>
      </p>
    </article>

    <div class="rd-article-actions">
      <div class="rd-article-action-tools">
        <button type="button" class="os-cmt-toggle">댓글</button>
        <button type="button" class="os-cmt-write">글쓰기</button>
        <button type="button" class="rd-article-tool-btn">저장</button>
        <div class="rd-article-stats" id="rd-engagement-host" aria-label="조회와 추천">
          <span class="rd-article-stat">조회 <strong class="rd-stat-views" data-rd-views>2</strong></span>
          <div class="viewpost-like-row rd-article-stats-like">
            <div id="viewpost-like-box" class="viewpost-like-box" aria-live="polite">
              <button type="button" class="vp-like-btn" aria-label="추천" disabled>
                <span class="vp-like-icon" aria-hidden="true">♥</span>
                <span class="vp-like-label">추천</span>
                <strong class="vp-like-count">0</strong>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="blog-below">
      <section aria-label="함께 읽기">
        <h2 class="blog-related-title">함께 읽기</h2>
        <div class="blog-related">
          ${relatedHtml(post.file)}
        </div>
      </section>

      <a class="rd-yt-promo" href="https://www.youtube.com/@istudyeng" target="_blank" rel="noopener noreferrer" aria-label="시사영단어 유튜브 채널 @istudyeng 바로가기">
        <div class="rd-yt-promo-play">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg>
        </div>
        <div>
          <div class="rd-yt-promo-kicker">YOUTUBE</div>
          <div class="rd-yt-promo-title">유튜브로 학습하기</div>
          <div class="rd-yt-promo-handle">@istudyeng</div>
        </div>
        <span class="rd-yt-promo-cta">채널 보러 가기 ↗</span>
      </a>
    </div>
  </div>

  <p class="boards-divider" id="boards-nav"><strong>목록으로 이동</strong> — 메뉴에서 고른 게시판 · 필터 · 검색 · 페이지 번호</p>
  <div class="boards-wrap">
    <div id="boards-root"></div>
  </div>

  <script src="preview-local-href.js"></script>
  <script src="preview-board-real-data.js"></script>
  <script src="_preview-runtime.js"></script>
  <script src="site-footer.js?v=20261112dark2"></script>
</body>
</html>
`;
}

for (const post of posts) {
  const html = post.file === 'preview-health-buildable-blog.html' ? renderBuildable(post) : render(post);
  fs.writeFileSync(path.join(root, post.file), html);
  console.log('wrote', post.file);
}

fs.writeFileSync(
  path.join(root, 'backend/adsense-news-previews/README.md'),
  `# 시사·건강 뉴스 장문 미리보기

AdSense용으로 **뉴스 어휘 글**을 두껍게 만들기 전, 텍스트만 검토하는 폴더입니다.

| 순서 | 작업 |
|------|------|
| 1 | \`{slug}.md\` 텍스트 초안 |
| 2 | repo 루트 \`preview-health-*-blog.html\` 미리보기 |
| 3 | 검토·수정 |
| 4 | SEO HTML (\`health-news/{slug}/\` 등) + 필요 시 API |

## 현재 파일

| slug | md | Live Server |
|------|-----|-------------|
| buildable-… | \`buildable-….md\` | \`preview-health-buildable-blog.html\` |
| disc-bulge-… | \`disc-bulge-….md\` | \`preview-health-disc-bulge-blog.html\` |
| neuropathy-… | \`neuropathy-….md\` | \`preview-health-neuropathy-blog.html\` |

공통: 메뉴 헤더 · 블로그 본문 · 함께 읽기 · 목록·페이지 · \`site-footer.js\`

재생성: \`node _generate-preview-health-blogs.mjs\`
`
);

console.log('done');
