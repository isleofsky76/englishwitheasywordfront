/**
 * smolder 블로그 장문 동기화
 * - 소스: word-of-the-day-drafts/smolder.md
 * - 양식: .cursor/rules/word-of-the-day-blog.mdc (animosity/plead)
 * - writeSeoPage 후 voca-seo.js WOTD jsVersion = ASSET_VER(wotd6) 유지
 *
 *   cd backend && node scripts/upgrade-smolder-longform.mjs
 */
import { writeSeoPage } from './voca-seo.js';

const TITLE = 'smolder | (불꽃을 내지 않고) 서서히 타다; 마음속에서 들끓다';
const META =
  'smolder(smoulder) 뜻과 예문. 불꽃 없이 서서히 타다, 마음속에서 쌓이다, The bonfire was still smouldering.';

const message =
  '<div class="wotd-word">' +
  '<img class="wotd-hero-image" src="/resources/smolder.png" alt="smolder" loading="lazy">' +
  '<span class="wotd-ipa">/ˈsmoʊldər/</span>' +
  '<span class="wotd-ipa-ko">스몰더</span>' +
  '<div class="wotd-pos" data-pos="동사" data-primary="1">' +
  '<span class="wotd-meaning">(불꽃을 내지 않고) 서서히 타다</span>' +
  '<span class="wotd-meaning-sub">그을려서 검게 하다 / 마음속에서 쌓이다[들끓다]</span>' +
  '</div>' +
  '<p class="wotd-nuance">' +
  '안개가 옅게 깔린 이른 아침, 돌담 너머로 오래된 석조 주택들이 보이는 시골 들판입니다. 전날 밤의 흔적처럼 나무 기둥에는 꺼진 전구 줄이 걸려 있고, 풀밭에는 담요가 아무렇게나 놓여 있습니다. 동네 어른들은 흩어진 벤치와 의자를 하나둘 정리하고, 바구니를 든 할머니는 천천히 걸음을 옮깁니다. 화면 앞쪽에서는 두툼한 니트를 입은 남자가 쪼그려 앉아 막대기로 모닥불 자리를 뒤적이고, 그 옆에서 담요를 두른 여자가 머그잔을 든 채 그 모습을 내려다봅니다. 불꽃은 이미 사라졌지만, 재 사이로 가느다란 연기가 아직 피어오르고 있습니다. 축제는 끝났어도 불씨만은 꺼지지 않은 채 조용히 남아 있는 아침입니다.' +
  '<br><br>' +
  '모닥불은 활활 타오르지도(burn brightly 또는 blaze), 완전히 꺼지지도(go out) 않았습니다. 불꽃은 보이지 않지만 재 속 깊은 곳에서는 여전히 열기가 남아 천천히 타고 있습니다. 바로 이런 상태를 영어로 smolder라고 합니다.' +
  '<br><br>' +
  'smolder는 불꽃 없이 연기를 내며 서서히 타는 것을 뜻하는 동사입니다. "The bonfire was still smouldering the next day(모닥불은 다음 날에도 여전히 불꽃 없이 서서히 타고 있었다)"' +
  '<br><br>' +
  '영영 사전에서는 smolder를 불꽃 없이 천천히 타는 것(<em>to burn sluggishly, without flame, and often with much smoke</em>), 그리고 강한 감정이 겉으로 완전히 드러나지 않은 채 속에서 계속 이어지는 것(<em>to exist in a state of suppressed activity</em>)으로 나와 있습니다.' +
  '<br><br>' +
  '<strong>예문</strong><br>' +
  'The bonfire was still <mark>smouldering</mark> the next day.<br>' +
  '(모닥불은 다음 날에도 여전히 불꽃 없이 서서히 타고 있었다.)<br><br>' +
  'The faggots simply <mark>smolder</mark> and do not burn.<br>' +
  '(그 나무다발은 그을리기만 할 뿐 타지는 않는다.)<br><br>' +
  'Her eyes <mark>smoldered</mark> with anger.<br>' +
  '(그녀의 눈은 분노로 이글거렸다.)' +
  '</p></div>';

writeSeoPage('word-of-the-day', {
  title: TITLE,
  slug: 'smolder',
  metaDescription: META,
  datePublished: '2026-11-15',
  message,
});

const noSpace = message.replace(/<[^>]+>/g, ' ').replace(/\s+/g, '').length;
console.log(`wrote word-of-the-day/smolder · no-space chars: ${noSpace}`);

const { API_BASE } = await import('./loadEnv.js');
const apiBase = (process.env.API_BASE || API_BASE || '').replace(/\/$/, '');
const password = process.env.WOTD_POST_PASSWORD || 'seed_password_smolder';

const listRes = await fetch(`${apiBase}/wordofday`, {
  headers: { Accept: 'application/json' },
  signal: AbortSignal.timeout(60000),
});
const listData = await listRes.json();
if (!listRes.ok) throw new Error(listData.error || `list HTTP ${listRes.status}`);
const entry = (listData.entries || []).find((e) => String(e.slug || '') === 'smolder');
if (!entry) throw new Error('smolder not found in API');

const body = {
  id: entry._id,
  password,
  title: TITLE,
  message,
  nickname: entry.nickname || 'admin',
  isSecret: false,
  slug: 'smolder',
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
