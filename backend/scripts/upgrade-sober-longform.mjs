/**
 * sober 블로그 장문 동기화
 * - 소스: word-of-the-day-drafts/sober.md
 * - 양식: .cursor/rules/word-of-the-day-blog.mdc
 *
 *   cd backend && node scripts/upgrade-sober-longform.mjs
 */
import { writeSeoPage } from './voca-seo.js';

const TITLE = 'sober | 술에 취하지 않은, 맑은 정신의';
const META =
  'sober 뜻과 예문. 맨정신, 냉철·진지한, 수수한, sober up, stay sober, stone-cold sober, sober assessment.';

const message =
  '<div class="wotd-word">' +
  '<img class="wotd-hero-image" src="/resources/sober.png" alt="sober" loading="lazy">' +
  '<span class="wotd-ipa">/ˈsoʊ.bɚ/</span>' +
  '<span class="wotd-ipa-ko">소버</span>' +
  '<div class="wotd-pos" data-pos="형용사 · 동사" data-primary="1">' +
  '<span class="wotd-meaning">술에 취하지 않은, 맑은 정신의</span>' +
  '<span class="wotd-meaning-sub">(형) 맨정신 / 냉철·진지 / 수수 · (동) 정신을 들게 하다, 냉정해지다</span>' +
  '</div>' +
  '<p class="wotd-nuance">' +
  '따뜻한 촛불과 노란 조명이 은은하게 비추는 와인 바, 주변 사람들은 모두 붉은 와인이 담긴 잔을 들고 기분 좋게 취해 웃고 떠들고 있습니다. 양옆의 두 친구가 그의 어깨에 기대어 즐겁게 말을 건네지만, 바 스툴에 앉은 남자는 회색 셔츠 차림으로 레몬 조각을 띄운 투명한 물잔만 쥔 채 담담한 표정으로 정면을 응시합니다. 뒤편에서 잔을 닦는 바텐더와 건배하는 손님들로 한껏 들뜬 분위기 속에서도, 그 혼자만 술기운 없이 또렷하고 차분하게 sober한 상태입니다.' +
  '<br><br>' +
  'sober는 형용사로 (1) 술에 취하지 않은·맨정신인, (2) 사람이나 행동이 냉철하고 진지한, (3) 색깔·옷차림이 수수한 뜻을 갖습니다. 동사로는 정신을 들게 만들다, 냉정해지다(<em>sober up</em> 등)의 의미로도 쓰입니다.' +
  '<br><br>' +
  '이 단어는 라틴어 sobrius에서 왔습니다. ‘~이 없는(without)’을 뜻하는 접두사 so-와 ‘술에 취한(drunk)’을 뜻하는 ebrius가 합쳐진 말로 보며, 말 그대로 ‘취하지 않은’이라는 뜻입니다. 반대로 술에 취한 상태를 뜻하는 inebriated 역시 같은 뿌리에서 나온 단어입니다.' +
  '<br><br>' +
  'cf. serious(진지한)가 가볍지 않고 진중한 태도 전반에 초점을 둔다면, sober는 술기운이나 들뜬 흥분이 가라앉은 ‘맑고 냉철한 이성’과 ‘절제된 차분함’에 무게를 둡니다.' +
  '<br><br>' +
  '<strong>자주 쓰는 표현</strong><br>' +
  'stay sober — (맨정신을 유지하다 / 금주를 이어 가다)<br>' +
  'stone-cold sober — (술기운이 전혀 없는, 완전히 맨정신인)<br>' +
  'sober assessment — (냉철한 평가)<br><br>' +
  '<strong>예문</strong><br>' +
  'I promised him that I’d stay <mark>sober</mark> tonight.<br>' +
  '(내가 오늘 밤에는 술에 취하지 않기로 그와 약속을 했어.)<br><br>' +
  "I've been clean and <mark>sober</mark> for four years.<br>" +
  '(나는 4년째 술과 약물을 완전히 끊고 지내고 있다.)<br><br>' +
  'The euphoria is giving way to a more <mark>sober</mark> assessment of the situation.<br>' +
  '(들떴던 분위기가 가라앉고, 상황을 좀 더 냉철하게 바라보는 시각이 자리 잡고 있다.)' +
  '</p></div>';

writeSeoPage('word-of-the-day', {
  title: TITLE,
  slug: 'sober',
  metaDescription: META,
  datePublished: '2026-11-25',
  message,
});

const noSpace = message.replace(/<[^>]+>/g, ' ').replace(/\s+/g, '').length;
console.log(`wrote word-of-the-day/sober · no-space chars: ${noSpace}`);

const { API_BASE } = await import('./loadEnv.js');
const apiBase = (process.env.API_BASE || API_BASE || '').replace(/\/$/, '');
const password = process.env.WOTD_POST_PASSWORD || 'seed_password_sober';

const listRes = await fetch(`${apiBase}/wordofday`, {
  headers: { Accept: 'application/json' },
  signal: AbortSignal.timeout(60000),
});
const listData = await listRes.json();
if (!listRes.ok) throw new Error(listData.error || `list HTTP ${listRes.status}`);
const entry = (listData.entries || []).find((e) => String(e.slug || '') === 'sober');
if (!entry) throw new Error('sober not found in API');

const body = {
  id: entry._id,
  password,
  title: TITLE,
  message,
  nickname: entry.nickname || 'admin',
  isSecret: false,
  slug: 'sober',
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
