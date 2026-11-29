/**
 * animosity → redesign이 읽는 .wotd-word 구조로 장문 반영
 *   cd backend
 *   node scripts/upgrade-animosity-longform.mjs --sync-api
 *
 * 텍스트 초안: adsense-wotd-previews/animosity.md
 */
import { writeSeoPage } from './voca-seo.js';

const TITLE = 'animosity 뜻 — hate·hostility와 뭐가 다를까? (예문·뉘앙스)';
const META =
  'animosity 뜻과 뉘앙스. hate·hostility·resentment와 차이, towards/between 표현, 예문·용법·연관단어.';

/** redesign-word.js가 파싱하는 클래스만 사용 (.wotd-word 안에 전부) */
const message = `<div class="wotd-word"><img class="wotd-hero-image" src="/resources/animosity.png" alt="animosity" loading="lazy"><span class="wotd-ipa">/ˌænəˈmɑːsəti/</span><span class="wotd-ipa-ko">애니마서티</span><div class="wotd-pos" data-pos="명사" data-primary="1"><span class="wotd-meaning">반감, 적대감, 악의, 증오, 원한, 앙심</span><span class="wotd-meaning-sub">강한 미움·적대감 (against, toward, between)</span></div><p class="wotd-core">강한 미움·적대감. 단순 ‘싫다’가 아니라 쌓여 있는 원한에 가깝다.</p><p class="wotd-etym">라틴어 animus(정신, 마음, 열정)에 ‘~의 성질이 가득한’ 접미사 -osity가 결합되었습니다. 원래는 용기·기백이라는 긍정적 의미도 있었으나, 현대 영어에서는 감정이 격해진 적대적 마음이라는 부정적 의미로 굳어졌습니다.</p><p class="wotd-nuance">뉴스나 소설에서 <em>hate</em> 대신 <strong>animosity</strong>가 나오면, 단순 ‘싫다’보다 <strong>쌓여 있는 적개심·원한</strong>에 가깝습니다. 영영 사전 뜻은 <em>a strong feeling of dislike or hatred</em>(강한 혐오감 또는 증오심)입니다. 그들 사이에는 항상 적대감이 있었다, 그는 상사에 대해서 적개심을 느꼈다, 함께 일하며 개인적인 적대감을 접어두자 — 이런 식으로 씁니다. <strong>용법:</strong> I hate broccoli 같은 일상 취향에는 animosity가 어색합니다. 대상이 한쪽이면 towards/toward, 양쪽 관계면 between이 자연스럽습니다. animosity는 명사라서 “He animosity…”는 틀리고, feel/harbor/show animosity로 말합니다.</p><div class="wotd-col"><span class="wotd-col-en">animosity towards / toward</span><span class="wotd-col-ko">~에 대한 적개심 (대상이 분명할 때)</span></div><div class="wotd-col"><span class="wotd-col-en">animosity between A and B</span><span class="wotd-col-ko">A와 B 사이의 증오·대립</span></div><div class="wotd-col"><span class="wotd-col-en">feel / harbor / nurse animosity</span><span class="wotd-col-ko">적개심을 느끼다 / 품다 / 키우다</span></div><div class="wotd-col"><span class="wotd-col-en">no animosity</span><span class="wotd-col-ko">원한은 없다 (화해·쿨한 태도 강조)</span></div><section class="wotd-ex" data-tag="cf. nurse — 품다, 간직하다, 간호하다, 치료하다"><p class="wotd-ex-en">My father used to preach that life's too short to spend in nursing <mark>animosity</mark>.</p><p class="wotd-ex-ko">아버지는 원한을 키우며 살기엔 인생이 너무 짧다고 늘 말씀하시곤 했다.</p></section><section class="wotd-ex"><p class="wotd-ex-en">He felt no <mark>animosity</mark> towards his critics.</p><p class="wotd-ex-ko">그는 비판자들에게 적개심을 느끼지 않았다.</p></section><section class="wotd-ex"><p class="wotd-ex-en">I felt the <mark>animosity</mark> between them the moment they entered the room.</p><p class="wotd-ex-ko">그들이 방에 들어서는 순간, 둘 사이에 오가는 적개심이 느껴졌다.</p></section><section class="wotd-ex"><p class="wotd-ex-en">Years of rivalry had left deep <mark>animosity</mark> between the two neighboring towns.</p><p class="wotd-ex-ko">오랜 경쟁이 이웃한 두 마을 사이에 깊은 원한을 남겼다.</p></section><div class="wotd-endef"><p>Animosity means a strong feeling of dislike or hatred, especially one that lasts and builds between people or groups. It is closer to lasting ill will than to a momentary dislike.</p></div><div class="wotd-compare"><span class="wotd-cmp-en">hatred</span><span class="wotd-cmp-ko">더 직접적인 증오. 감정의 강도는 세지만, animosity처럼 쌓인 관계의 적대 뉘앙스는 약할 수 있습니다</span></div><div class="wotd-compare"><span class="wotd-cmp-en">hostility</span><span class="wotd-cmp-ko">적대적 태도·행동에 가깝습니다. 표정·말투·정책에도 잘 씁니다</span></div><div class="wotd-compare"><span class="wotd-cmp-en">resentment</span><span class="wotd-cmp-ko">억울함·분함에서 오는 원한. ‘부당하다’는 느낌이 강합니다</span></div><div class="wotd-compare" data-active="1"><span class="wotd-cmp-en">enmity</span><span class="wotd-cmp-ko">문어투의 깊은 적대. 소설·역사 서술에서 자주 보입니다</span></div><p class="wotd-takeaway">animosity는 단순 싫음이 아니라, 사람·집단 사이에 남아 있는 강한 적개심·원한입니다. towards/toward·between, feel/harbor/nurse와 함께 익히면 뉴스와 소설 문장이 훨씬 잘 읽힙니다.</p><div class="wotd-glance"><div><dt>품사</dt><dd>명사 (feel / harbor / show와 함께)</dd></div><div><dt>전치사</dt><dd>한쪽 → towards/toward · 양쪽 → between</dd></div><div><dt>주의</dt><dd>일상 취향(I hate broccoli)에는 어색</dd></div><div><dt>비슷한 말</dt><dd>hatred, hostility, resentment, enmity</dd></div></div></div>`;

const noSpace = message.replace(/<[^>]+>/g, ' ').replace(/\s+/g, '').length;

writeSeoPage('word-of-the-day', {
  title: TITLE,
  slug: 'animosity',
  metaDescription: META,
  datePublished: '2026-11-25',
  message,
});

console.log(`wrote word-of-the-day/animosity · approx no-space chars: ${noSpace}`);
if (noSpace < 1500) {
  console.warn('WARNING: under 1500 — expand further');
  process.exitCode = 1;
} else {
  console.log('OK >= 1500');
}

async function syncApi() {
  const { API_BASE } = await import('./loadEnv.js');
  const apiBase = (process.env.API_BASE || API_BASE || 'http://localhost:3000').replace(/\/$/, '');
  const password = process.env.WOTD_POST_PASSWORD || 'seed_password_animosity';

  const listRes = await fetch(`${apiBase}/wordofday`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(60000),
  });
  const listData = await listRes.json();
  if (!listRes.ok) throw new Error(listData.error || `list HTTP ${listRes.status}`);
  const entry = (listData.entries || []).find((e) => String(e.slug || '') === 'animosity');
  if (!entry) throw new Error('animosity not found in API');

  const body = {
    id: entry._id,
    password,
    title: TITLE,
    message,
    nickname: entry.nickname || 'admin',
    isSecret: false,
    slug: 'animosity',
    metaDescription: META,
  };
  const upRes = await fetch(`${apiBase}/wordofday-updatepost`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(60000),
  });
  const upData = await upRes.json().catch(() => ({}));
  if (!upRes.ok) throw new Error(upData.error || `update HTTP ${upRes.status}`);
  console.log(`API synced: ${apiBase} id=${entry._id} msgLen=${String(upData.entry?.message || message).length}`);
}

if (process.argv.includes('--api') || process.argv.includes('--sync-api')) {
  syncApi().catch((err) => {
    console.error('API sync failed:', err.message);
    process.exitCode = 1;
  });
}
