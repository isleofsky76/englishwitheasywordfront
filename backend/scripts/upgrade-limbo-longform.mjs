/**
 * limbo 블로그 장문 동기화
 * - 소스: word-of-the-day-drafts/limbo.md (사용자가 확정한 문장)
 * - 양식: .cursor/rules/word-of-the-day-blog.mdc
 * - writeSeoPage 후 voca-seo.js WOTD jsVersion = ASSET_VER(wotd4) 유지
 *
 *   cd backend
 *   node scripts/upgrade-limbo-longform.mjs
 *   node scripts/upgrade-limbo-longform.mjs --sync-api
 */
import { writeSeoPage } from './voca-seo.js';

const TITLE = 'limbo | 이도 저도 아닌 상태, 교착 상태';
const META =
  'limbo 뜻과 예문. 이도 저도 아닌 상태, 교착 상태, in limbo, left in limbo, stuck in limbo, 인셉션 림보.';

const message =
  '<div class="wotd-word">' +
  '<img class="wotd-hero-image" src="/resources/limbo.png" alt="limbo" loading="lazy">' +
  '<span class="wotd-ipa">/ˈlɪmboʊ/</span>' +
  '<span class="wotd-ipa-ko">림보</span>' +
  '<div class="wotd-pos" data-pos="명사" data-primary="1">' +
  '<span class="wotd-meaning">이도 저도 아닌 상태, 교착 상태</span>' +
  '<span class="wotd-meaning-sub">앞으로도 뒤로도 못 가는 불확실·정체 상태</span>' +
  '</div>' +
  '<p class="wotd-nuance">' +
  '짙은 안개가 자욱하게 내려앉은 돌다리 한가운데, 어두운 색 코트에 머플러를 두르고 서류 가방을 든 한 남성이 걸음을 멈춘 채 서 있습니다. 다리가 시작되는 곳도, 건너편 목적지도 뿌연 안개에 가려 전혀 보이지 않습니다. 뒤로 돌아갈 수도, 선뜻 앞으로 나아갈 수도 없는 채 허공을 응시하는 그의 모습에는 깊은 막막함과 정적만이 감돕니다.' +
  '<br><br>' +
  '이 장면 속 남성이 처한 상황은 단순한 기다림(waiting)이나 휴식(rest)이 아닙니다. 출발점은 이미 멀어졌지만 다음 목적지로는 넘어가지 못한 채 허공에 붕 떠 있는 불확실한 정체 상태, 즉 limbo에 갇혀 있는 것입니다.' +
  '<br><br>' +
  '안개 속에 멈춰 선 이 남성의 처지는 "His life seemed stuck in limbo; he could not go forward and he could not go back(그의 삶은 이도 저도 아닌 상태에 갇혀 있는 듯했다. 그는 앞으로 나아갈 수도, 뒤로 돌아갈 수도 없었다)"라는 문장 그대로입니다. "We felt that we were left in limbo wondering what was happening(무슨 일이 벌어지고 있는지도 모른 채, 우리는 이도 저도 아닌 상태로 남겨진 기분이었다)"이라는 말처럼, 그는 아무런 결정권 없이 오도 가도 못하는 막막한 시간을 견디고 있는 것입니다.' +
  '<br><br>' +
  '뉴스나 영화, 원어민의 일상 대화에서 stuck이나 uncertain 대신 limbo라는 단어가 쓰일 때가 있습니다. 단순히 "잠시 멈췄다"거나 "잘 모르겠다"는 수준을 넘어, 앞으로 나아갈 수도 뒤로 돌아갈 수도 없는 교착 상태를 표현할 때 주로 쓰는 어휘입니다.' +
  '<br><br>' +
  '영화 《인셉션》(Inception)에서 코브(레오나르도 디카프리오 분)와 맬(마리옹 코티야르 분)이 갇혔던 꿈의 가장 깊은 층, 즉 현실로 쉽게 빠져나올 수 없고 시간이 극단적으로 늘어지는 가공되지 않은 무의식의 공간(unconstructed dream space)을 가리키는 "림보" 역시 바로 이 개념에서 비롯되었습니다.' +
  '<br><br>' +
  "'림보(limbo)'는 본래 '경계' 또는 '가장자리'를 뜻하는 라틴어 '림부스(limbus)'에서 유래한 말입니다. 중세 가톨릭 신학에서는 천국과 지옥 사이의 경계에 놓인 중간 지대를 가리켰는데, 이후 이러지도 저러지도 못한 채 멈춰 있는 불확실한 상태를 뜻하게 되었고, 이것이 영화 속 꿈과 현실의 경계에 갇힌 공간의 이름으로 차용된 것입니다." +
  '<br><br>' +
  '영영 사전에서는 <em>an uncertain situation that you cannot control and in which there is no progress or improvement</em>(스스로 통제할 수 없고, 진전이나 개선도 없는 불확실한 상황)로 정의합니다. 즉, 결정권이 내 손에 없어 마냥 기다릴 수밖에 없는 답답한 정체 상태를 가리킵니다.' +
  '<br><br>' +
  "cf. 가로로 걸쳐 놓은 막대 아래를 몸을 뒤로 젖힌 채 통과하는 춤도 '림보'라고 부르지만, 이는 어원이 다른 동음이의어입니다." +
  '<br><br>' +
  '<strong>자주 쓰는 표현</strong><br>' +
  'in limbo — (이도 저도 아닌 상태에 놓인)<br>' +
  'left in limbo — (이도 저도 아닌 상태로 남겨지다)<br>' +
  'stuck / caught in limbo — (오도 가도 못하는 상태에 갇히다)<br><br>' +
  '<strong>예문</strong><br>' +
  'His life seemed stuck in <mark>limbo</mark>; he could not go forward and he could not go back.<br>' +
  '(그의 삶은 이도 저도 아닌 상태에 갇혀 있는 듯했다. 그는 앞으로 나아갈 수도, 뒤로 돌아갈 수도 없었다.)<br><br>' +
  "Until we have official permission to go ahead with the plans we're in <mark>limbo</mark>.<br>" +
  '(계획을 진행해도 된다는 공식 허가를 받기 전까지, 우리는 이러지도 저러지도 못하는 상태다.)<br><br>' +
  'We felt that we were left in <mark>limbo</mark> wondering what was happening.<br>' +
  '(무슨 일이 벌어지고 있는지도 모른 채, 우리는 이도 저도 아닌 상태로 남겨진 기분이었다.)' +
  '</p></div>';

writeSeoPage('word-of-the-day', {
  title: TITLE,
  slug: 'limbo',
  metaDescription: META,
  datePublished: '2026-11-25',
  message,
});

const noSpace = message.replace(/<[^>]+>/g, ' ').replace(/\s+/g, '').length;
console.log(`wrote word-of-the-day/limbo · no-space chars: ${noSpace}`);

async function syncApi() {
  const { API_BASE } = await import('./loadEnv.js');
  const apiBase = (process.env.API_BASE || API_BASE || '').replace(/\/$/, '');
  const password = process.env.WOTD_POST_PASSWORD || 'seed_password_limbo';

  const listRes = await fetch(`${apiBase}/wordofday`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(60000),
  });
  const listData = await listRes.json();
  if (!listRes.ok) throw new Error(listData.error || `list HTTP ${listRes.status}`);
  const entry = (listData.entries || []).find((e) => String(e.slug || '') === 'limbo');
  if (!entry) throw new Error('limbo not found in API');

  const body = {
    id: entry._id,
    password,
    title: TITLE,
    message,
    nickname: entry.nickname || 'admin',
    isSecret: false,
    slug: 'limbo',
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

await syncApi();
