/**
 * home-board-data.js 의 날짜·조회수·추천을 운영 API 값으로 채운다.
 * 홈 첫 화면에 '—' 대신 값이 바로 보이게 하기 위한 것. 최신 숫자는 홈에서 API로 다시 갱신된다.
 *
 * 실행: node scripts/refresh-home-board-stats.mjs [--dry-run]
 *
 * 항목 추가·삭제·순서·주석은 건드리지 않고 date/views/likes 값만 바꾼다.
 * API가 실패한 게시판은 기존 값을 그대로 둔다.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const API = 'https://port-0-englishwitheasyword-backend-1272llwoib16o.sel5.cloudtype.app';
const FILES = ['home-board-data.js', 'frontend/home-board-data.js'];
const DRY_RUN = process.argv.includes('--dry-run');

/* 글 폴더 → API 경로 (home-text-boards.js PATH_POST 와 동일) */
const FOLDER_API = {
  'news-voca': '/guestbook',
  'korea-news': '/korea-news',
  'defense-news': '/defense-news',
  'economy-news': '/economy-news',
  'travel-news': '/travel-news',
  'sports-news': '/sports-news',
  'us-news': '/us-news',
  'industry-news': '/industry-news',
  'culture-voca': '/culture-voca',
  'health-news': '/health-news',
  'word-of-the-day': '/wordofday',
  'english-synonym': '/vocabulary',
  'popular-voca': '/easy-voca',
  'situational-english': '/situational-english',
  'pros-cons': '/pros-cons',
  'photo-english': '/photo-english',
  'english-opinions': '/opinions',
  'shorts-bg-image': '/shorts-bg-image',
  'calm-mind': '/calm-mind',
  'english-quotes': '/english-quotes',
};

/* 중첩 없는 { ... "href": ... } 블록 = 목록 항목 하나 */
const ITEM_RE = /\{[^{}]*"href"\s*:[^{}]*\}/g;

function parseItem(block) {
  try {
    return JSON.parse(block);
  } catch {
    return null; // 주석 처리된 항목 등
  }
}

function postRef(href) {
  const m = String(href || '')
    .replace(/^https?:\/\/[^/]+/i, '')
    .match(/^\/?([^/?#]+)\/([^/?#]+)/);
  if (!m || !FOLDER_API[m[1]]) return null;
  return { folder: m[1], slug: decodeURIComponent(m[2]).toLowerCase() };
}

async function fetchStats(folder) {
  const res = await fetch(API + FOLDER_API[folder], { signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const bySlug = new Map();
  for (const e of data.entries || []) {
    const slug = String(e.slug || '').trim().toLowerCase();
    if (slug) bySlug.set(slug, { date: e.date, views: e.views, likes: e.likes });
  }
  return bySlug;
}

function setValue(block, key, value) {
  return block.replace(
    new RegExp(`("${key}"\\s*:\\s*)("[^"]*"|-?\\d+(?:\\.\\d+)?|null)`),
    (_, head) => head + JSON.stringify(value)
  );
}

const sources = FILES.filter((f) => fs.existsSync(path.join(ROOT, f))).map((file) => ({
  file,
  text: fs.readFileSync(path.join(ROOT, file), 'utf8'),
}));

const folders = new Set();
for (const { text } of sources) {
  for (const block of text.match(ITEM_RE) || []) {
    const ref = postRef(parseItem(block)?.href);
    if (ref) folders.add(ref.folder);
  }
}

const stats = {};
let failed = 0;
await Promise.all([...folders].map(async (folder) => {
  try {
    stats[folder] = await fetchStats(folder);
  } catch (err) {
    failed += 1;
    console.warn(`건너뜀(기존 값 유지): ${folder} — ${err.message}`);
  }
}));

for (const { file, text } of sources) {
  let filled = 0;
  const missing = [];
  const next = text.replace(ITEM_RE, (block) => {
    const ref = postRef(parseItem(block)?.href);
    if (!ref || !stats[ref.folder]) return block;
    const hit = stats[ref.folder].get(ref.slug);
    if (!hit) {
      missing.push(`${ref.folder}/${ref.slug}`);
      return block;
    }
    filled += 1;
    let out = block;
    if (hit.date) out = setValue(out, 'date', hit.date);
    out = setValue(out, 'views', Number(hit.views) || 0);
    out = setValue(out, 'likes', Number(hit.likes) || 0);
    return out;
  });
  if (!DRY_RUN && next !== text) fs.writeFileSync(path.join(ROOT, file), next);
  console.log(`${file}: ${filled}개 채움, API에 없는 글 ${missing.length}개${DRY_RUN ? ' (dry-run)' : ''}`);
  if (missing.length) console.log('  ' + missing.join('\n  '));
}

if (failed) process.exitCode = 1;
