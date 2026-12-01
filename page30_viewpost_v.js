// API 베이스 URL 설정 (로컬/프로덕션 자동 전환)
// URL 파라미터로 강제 설정 가능: ?api=local 또는 ?api=prod
let API_BASE_URL;
const urlParams = new URLSearchParams(window.location.search);
const apiMode = urlParams.get('api'); // 'local' 또는 'prod'로 강제 설정 가능

if (apiMode === 'prod') {
    // URL 파라미터로 프로덕션 강제 지정
    API_BASE_URL = 'https://port-0-englishwitheasyword-backend-1272llwoib16o.sel5.cloudtype.app';
    console.log('🟢 Production 모드 (강제) - API_BASE_URL:', API_BASE_URL);
} else if (apiMode === 'local') {
    // URL 파라미터로 로컬 강제 지정
    API_BASE_URL = `http://${window.location.hostname}:3000`;
    console.log('🔵 Localhost 모드 (강제) - API_BASE_URL:', API_BASE_URL);
} else if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    // 자동 감지: 로컬 호스트면 로컬 API 사용
    API_BASE_URL = `http://${window.location.hostname}:3000`;
    // console.log('🔵 Localhost 모드 (자동) - API_BASE_URL:', API_BASE_URL);
    // console.log('💡 프로덕션 API를 사용하려면 URL에 ?api=prod 를 추가하세요');
} else {
    // 자동 감지: 프로덕션 호스트면 프로덕션 API 사용
    API_BASE_URL = 'https://port-0-englishwitheasyword-backend-1272llwoib16o.sel5.cloudtype.app';
    console.log('🟢 Production 모드 (자동) - API_BASE_URL:', API_BASE_URL);
}

window.VIEWPOST_SEO = {
    boardPath: 'english-synonym',
    boardLabel: 'English Synonym',
    fallbackHtml: 'english-synonym.html',
    listPath: '/vocabulary',
    bySlugPath: '/vocabulary/by-slug',
};

// HTML 이스케이프 헬퍼 함수 (전역)
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 안전한 HTML 태그만 허용 (nv 블로그 마크업 포함)
const VV_ALLOWED_TAGS = [
    'article', 'header', 'footer', 'section', 'nav', 'aside', 'main',
    'h1', 'h2', 'h3', 'h4', 'p', 'br', 'hr',
    'strong', 'b', 'em', 'i', 'u', 'mark', 'small', 'sub', 'sup', 'abbr', 'cite', 'q',
    'ol', 'ul', 'li', 'dl', 'dt', 'dd',
    'span', 'div', 'a', 'img', 'button', 'time', 'figure', 'figcaption', 'blockquote', 'svg', 'path',
];
const VV_ALLOWED_ATTRS = [
    'style', 'href', 'target', 'rel', 'src', 'alt', 'loading', 'decoding', 'onerror',
    'type', 'class', 'id', 'aria-label', 'aria-hidden', 'title', 'data-vv-tts',
    'role', 'width', 'height', 'viewBox', 'fill', 'focusable',
];

function sanitizeHtml(html) {
    if (!html) return html;
    const div = document.createElement('div');
    div.innerHTML = html;

    const allElements = div.querySelectorAll('*');
    allElements.forEach((el) => {
        const tag = el.tagName.toLowerCase();
        if (!VV_ALLOWED_TAGS.includes(tag)) {
            el.replaceWith(el.textContent);
            return;
        }
        Array.from(el.attributes).forEach((attr) => {
            const name = attr.name.toLowerCase();
            if (name.startsWith('on') && name !== 'onerror') {
                el.removeAttribute(attr.name);
                return;
            }
            if (!VV_ALLOWED_ATTRS.includes(name)) {
                el.removeAttribute(attr.name);
            }
        });
    });

    return div.innerHTML;
}

/** Vocabulary View: Web Speech API(브라우저 TTS) */
function vvEscapeAttr(s) {
    return String(s)
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function vvStripTagsToText(html) {
    const d = document.createElement('div');
    d.innerHTML = html;
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
}

function vvIsMostlyEnglish(text) {
    const t = String(text || '').trim();
    if (t.length < 8) return false;
    if (/[가-힣]/.test(t)) return false;
    const letters = t.replace(/[^a-zA-Z]/g, '');
    if (letters.length < 6) return false;
    const nonLatin = t.replace(/[a-zA-Z0-9\s.,;:'"!?\-—–…()[\]{}«»‹›\/\\\u2018\u2019\u201c\u201d]/g, '').length;
    return letters.length / (letters.length + nonLatin + 1) > 0.6;
}

function vvPickEnglishVoice() {
    const voices = speechSynthesis.getVoices();
    return (
        voices.find((v) => v.lang && /^en-US/i.test(v.lang)) ||
        voices.find((v) => v.lang && /^en(-|$)/i.test(v.lang)) ||
        null
    );
}

function vvStopTtsQueue(container) {
    if (container) container._vvAllToken = (container._vvAllToken || 0) + 1;
    if (container) {
        const allBtn = container.querySelector('.vv-tts-all-btn');
        if (allBtn) allBtn.classList.remove('vv-tts-playing');
    }
    if (window.speechSynthesis) speechSynthesis.cancel();
}

function vvStartEnglishTTS(text, btn) {
    if (!text || !window.speechSynthesis) return;
    try {
        speechSynthesis.cancel();
        if (speechSynthesis.paused) speechSynthesis.resume();
        const run = () => {
            const u = new SpeechSynthesisUtterance(text);
            u.lang = 'en-US';
            u.rate = 0.92;
            u.volume = 1;
            u.pitch = 1;
            const en = vvPickEnglishVoice();
            if (en) u.voice = en;
            const done = () => {
                if (btn) btn.classList.remove('vv-tts-playing');
            };
            u.onend = done;
            u.onerror = done;
            speechSynthesis.speak(u);
            try { if (speechSynthesis.paused) speechSynthesis.resume(); } catch (_) {}
        };
        setTimeout(run, 60);
    } catch (e) {
        if (btn) btn.classList.remove('vv-tts-playing');
        console.warn('Vocabulary TTS:', e);
    }
}

function vvTtsButtonHtml(speakText) {
    const t = String(speakText || '').trim();
    if (!t) return '';
    /* 연관단어·어휘: 기존 🔊 이모지 유지 (SVG 아이콘 사용 안 함) */
    return `<button type="button" class="vv-tts-btn" data-vv-tts="${vvEscapeAttr(t)}" aria-label="영어 읽기, 다시 누르면 멈춤" title="듣기 / 다시 누르면 멈춤" style="margin-left:4px;padding:0;border:0;background:transparent;box-shadow:none;line-height:1;cursor:pointer;vertical-align:baseline;">🔊</button>`;
}

function vvAppendTtsInlineAfterEnglish(lineHtml, speak) {
    if (/vv-tts-btn/i.test(lineHtml)) return lineHtml;
    const btn = vvTtsButtonHtml(speak);
    if (!btn) return lineHtml;
    const s = lineHtml.trimEnd();
    const endRe = /([.!?])((?:\s*<\/[a-zA-Z][a-zA-Z0-9]*\s*>\s*)*)$/;
    const m = s.match(endRe);
    if (m) {
        const prefix = s.slice(0, s.length - m[0].length);
        return prefix + m[1] + btn + m[2];
    }
    return s + btn;
}

function vvBindTtsButtons(container) {
    if (!container) return;
    if (!window.speechSynthesis) {
        container.querySelectorAll('.vv-tts-btn').forEach((btn) => {
            if (btn.dataset.vvTtsListener === '1') return;
            btn.dataset.vvTtsListener = '1';
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                alert('현재 브라우저에서는 음성 읽기를 지원하지 않습니다.');
            });
        });
        return;
    }
    container.querySelectorAll('.vv-tts-btn').forEach((btn) => {
        if (btn.dataset.vvTtsListener === '1') return;
        btn.dataset.vvTtsListener = '1';
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            let raw = (btn.getAttribute('data-vv-tts') || '').trim();
            if (!raw) {
                const card = btn.closest('.rd-expr--synonym,[data-rd-word]');
                raw = card ? (card.getAttribute('data-rd-word') || '').trim() : '';
            }
            if (!raw) return;

            const playing =
                btn.classList.contains('vv-tts-playing') &&
                (speechSynthesis.speaking || speechSynthesis.pending);
            vvStopTtsQueue(container);
            container.querySelectorAll('.vv-tts-btn.vv-tts-playing').forEach((b) =>
                b.classList.remove('vv-tts-playing')
            );
            if (playing) return;

            btn.classList.add('vv-tts-playing');
            vvStartEnglishTTS(raw, btn);
        });
    });
}

function attachVocabularyWebTTS(container) {
    if (!container) return;
    try {
        if (window.speechSynthesis) speechSynthesis.getVoices();
    } catch (_) {}

    const paragraphs = container.querySelectorAll('p');
    paragraphs.forEach((p) => {
        if (p.getAttribute('data-vv-tts') === '1') return;
        /* 연관단어 발음 줄은 redesign에서 스피커 1개를 이미 붙임 */
        if (p.classList.contains('rd-expr-en--pron') || p.closest('.rd-expr--synonym')) {
            p.setAttribute('data-vv-tts', '1');
            return;
        }

        const lines = p.innerHTML.split(/<br\s*\/?>/i);
        const newLines = lines.map((lineHtml) => {
            if (/vv-tts-btn/i.test(lineHtml)) return lineHtml;
            const plain = vvStripTagsToText(lineHtml);
            if (!plain) return lineHtml;
            if (!vvIsMostlyEnglish(plain)) return lineHtml;
            if (/^Source\b/i.test(plain) || /^https?:\/\//i.test(plain)) return lineHtml;
            return vvAppendTtsInlineAfterEnglish(lineHtml, plain);
        });

        p.innerHTML = newLines.join('<br>');
        p.setAttribute('data-vv-tts', '1');
    });

    /* 연관단어 카드: 🔊 1개 — 예문이면 문장 전체, 아니면 표제어 */
    container.querySelectorAll('.rd-expr--synonym').forEach((card) => {
        const word = (card.getAttribute('data-rd-word') || '').trim();
        if (!word) return;
        const enEl = card.querySelector('.rd-expr-en');
        let speak = word;
        if (enEl) {
            const sent = vvStripTagsToText(enEl.innerHTML)
                .replace(/\s+/g, ' ')
                .replace(/\s*\([^)]{0,80}\)\s*$/, '')
                .trim();
            const words = sent.match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || [];
            if (
                sent &&
                sent.toLowerCase() !== word.toLowerCase() &&
                (words.length >= 5 ||
                    (words.length >= 3 && /[.!?…]/.test(sent)) ||
                    words.length >= 3)
            ) {
                speak = sent;
            }
        }
        const host = enEl || card.querySelector('.rd-expr-word') || card;
        Array.from(card.querySelectorAll('.vv-tts-btn')).forEach((b) => b.remove());
        host.insertAdjacentHTML('beforeend', vvTtsButtonHtml(speak));
    });

    vvBindTtsButtons(container);
    if (window.speechSynthesis) vvAttachPlayAll(container);
}

function vvAttachPlayAll(container) {
    if (!container || !window.speechSynthesis) return;
    if (container.querySelector('.vv-tts-all-btn')) return;
    const sentenceBtns = Array.from(container.querySelectorAll('.vv-tts-btn:not(.vv-tts-all-btn)'));
    if (sentenceBtns.length < 2) return;

    const icon =
        '<svg class="vv-tts-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>';
    const wrap = document.createElement('p');
    wrap.className = 'vv-tts-all-wrap';
    wrap.innerHTML =
        '<button type="button" class="vv-tts-all-btn" aria-label="예문만 읽기, 다시 누르면 멈춤" title="예문만 읽기 / 다시 누르면 멈춤" style="display:inline-flex;align-items:center;gap:6px;margin:12px 0 16px;border:1px solid #2f80ed;background:#eef5fd;color:#1d4f91;cursor:pointer;border-radius:999px;padding:6px 12px;font-size:14px;font-weight:600;line-height:1.2;">' +
        icon +
        ' 예문만 읽기</button>';
    /* 본문·유튜브·댓글 아래 맨 마지막에 배치 */
    container.appendChild(wrap);

    const allBtn = wrap.querySelector('.vv-tts-all-btn');
    allBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const playing =
            allBtn.classList.contains('vv-tts-playing') &&
            (speechSynthesis.speaking || speechSynthesis.pending);
        vvStopTtsQueue(container);
        container.querySelectorAll('.vv-tts-btn.vv-tts-playing').forEach((b) =>
            b.classList.remove('vv-tts-playing')
        );
        if (playing) return;

        const texts = Array.from(container.querySelectorAll('.vv-tts-btn:not(.vv-tts-all-btn)'))
            .map((b) => b.getAttribute('data-vv-tts'))
            .filter(Boolean);
        if (!texts.length) return;

        allBtn.classList.add('vv-tts-playing');
        const my = container._vvAllToken;
        let i = 0;
        const playNext = () => {
            if (container._vvAllToken !== my) return;
            if (i >= texts.length) {
                allBtn.classList.remove('vv-tts-playing');
                return;
            }
            const u = new SpeechSynthesisUtterance(texts[i]);
            i += 1;
            u.lang = 'en-US';
            u.rate = 0.92;
            u.volume = 1;
            u.pitch = 1;
            const en = vvPickEnglishVoice();
            if (en) u.voice = en;
            u.onend = () => {
                if (container._vvAllToken !== my) return;
                setTimeout(playNext, 420);
            };
            u.onerror = () => {
                if (container._vvAllToken === my) setTimeout(playNext, 80);
            };
            /* Chrome: cancel() 직후 speak 묵음 방지 */
            setTimeout(() => {
                if (container._vvAllToken !== my) return;
                try {
                    speechSynthesis.speak(u);
                    if (speechSynthesis.paused) speechSynthesis.resume();
                } catch (_) {
                    if (container._vvAllToken === my) playNext();
                }
            }, 80);
        };
        setTimeout(playNext, 80);
    });
}

// 이미지/동영상 링크를 HTML로 변환하는 함수
function convertMediaLinks(text) {
    if (!text) return text;

    // 이미 HTML이면 URL 정규식 치환 금지(href/src 속성이 깨짐) — sanitize만
    if (/<[^>]+>/.test(text)) {
        return sanitizeHtml(text);
    }

    let result = escapeHtml(text);
    
    // URL 패턴 찾기 (더 정확한 패턴: 공백, 줄바꿈, 괄호, 따옴표 전까지)
    const urlPattern = /(https?:\/\/[^\s<>"'\n\r()]+)/g;
    
    // URL을 찾아서 링크로 변환
    result = result.replace(urlPattern, (url, offset) => {
        // 이미 <a> 태그 안에 있는 URL은 건너뛰기
        const beforeMatch = result.substring(0, offset);
        const lastATagOpen = beforeMatch.lastIndexOf('<a');
        const lastATagClose = beforeMatch.lastIndexOf('</a>');
        // <a> 태그가 열려있고 닫히지 않았다면 이미 링크 안에 있는 것
        if (lastATagOpen > lastATagClose) {
            return url;
        }
        // YouTube 링크 처리 (일반 동영상, Shorts, youtu.be 모두 포함)
        const youtubeRegex = /(?:youtube\.com\/(?:watch\?v=|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]+)/;
        const youtubeMatch = url.match(youtubeRegex);
        if (youtubeMatch) {
            const videoId = youtubeMatch[1];
            const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
            const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
            return `<div class="video-preview-container" style="position: relative; max-width: 100%; margin: 8px 0 0; cursor: pointer; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); z-index: 1; line-height: 0;">
                <a href="${youtubeUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: none; display: block; padding: 0; margin: 0; line-height: 0; -webkit-tap-highlight-color: rgba(0, 0, 0, 0.3); touch-action: manipulation; position: relative; z-index: 10;">
                    <div class="video-thumbnail" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; background: #000;">
                        <img src="${thumbnailUrl}" alt="YouTube Video" loading="eager" fetchpriority="high" decoding="async" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; margin: 0; object-fit: cover; pointer-events: none;" onload="var p=this.nextElementSibling;if(p)p.style.opacity='1'" onerror="this.onerror=null;this.src='https://img.youtube.com/vi/${videoId}/mqdefault.jpg';var p=this.nextElementSibling;if(p)p.style.opacity='1'">
                        <div class="play-button" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 68px; height: 48px; background: rgba(23, 35, 34, 0.9); border-radius: 14px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.3s; opacity:0; transition: opacity 0.2s; pointer-events: none; z-index: 2;">
                            <div style="width: 0; height: 0; border-left: 24px solid white; border-top: 14px solid transparent; border-bottom: 14px solid transparent; margin-left: 6px;"></div>
                        </div>
                    </div>
                </a>
            </div>`;
        }
        
        // Vimeo 링크 처리
        const vimeoRegex = /vimeo\.com\/(\d+)/;
        const vimeoMatch = url.match(vimeoRegex);
        if (vimeoMatch) {
            const videoId = vimeoMatch[1];
            const vimeoUrl = `https://vimeo.com/${videoId}`;
            return `<div class="video-preview-container" style="position: relative; max-width: 100%; margin: 10px 0; cursor: pointer; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); z-index: 1;">
                <a href="${vimeoUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration: none; display: block; -webkit-tap-highlight-color: rgba(0, 0, 0, 0.3); touch-action: manipulation; position: relative; z-index: 10;">
                    <div class="video-thumbnail" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; background: #000; display: flex; align-items: center; justify-content: center;">
                        <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); pointer-events: none;"></div>
                        <div class="play-button" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 68px; height: 48px; background: rgba(255, 255, 255, 0.9); border-radius: 14px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: background 0.3s; pointer-events: none; z-index: 2;">
                            <div style="width: 0; height: 0; border-left: 20px solid #667eea; border-top: 12px solid transparent; border-bottom: 12px solid transparent; margin-left: 4px;"></div>
                        </div>
                        <div style="position: absolute; bottom: 10px; left: 10px; color: white; font-size: 14px; font-weight: 600; pointer-events: none;">Vimeo Video</div>
                    </div>
                </a>
            </div>`;
        }
        
        // Base64 이미지 처리 (data:image로 시작)
        if (url.startsWith('data:image/')) {
            return `<img src="${url}" alt="Image" style="max-width: 100%; height: auto; border-radius: 8px; margin: 10px 0; display: block;">`;
        }
        
        // 이미지 링크 처리 (지연 로딩 최적화)
        const imageExtensions = /\.(jpg|jpeg|png|gif|webp|svg)(\?.*)?$/i;
        if (imageExtensions.test(url)) {
            return `<img src="${url}" alt="Image" loading="lazy" decoding="async" style="max-width: 100%; height: auto; border-radius: 8px; margin: 10px 0; display: block;" onerror="this.style.display='none';">`;
        }
        
        // 일반 링크는 그대로 유지 (모바일 터치 최적화)
        return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 4px 6px; margin: 2px; -webkit-tap-highlight-color: rgba(43, 108, 176, 0.3); touch-action: manipulation; cursor: pointer; position: relative; z-index: 10;">${url}</a>`;
    });
    
    // 줄바꿈 처리 (sanitizeHtml 전에 처리)
    result = result.replace(/\n/g, '<br>');
    
    // 안전한 HTML만 허용 (이모지와 특수 문자는 유지, 링크도 유지)
    result = sanitizeHtml(result);
    
    return result;
}

// 로딩 상태 표시 함수
function showLoading() {
    const postContainer = document.getElementById('post-container');
    postContainer.innerHTML = `
        <div class="vp-skeleton" aria-hidden="true" style="padding: 8px 0 24px;">
            <div style="height: 22px; width: 72%; max-width: 420px; border-radius: 6px; background: #e8edf2; margin-bottom: 14px;"></div>
            <div style="height: 12px; width: 40%; max-width: 180px; border-radius: 6px; background: #eef2f6; margin-bottom: 28px;"></div>
            <div style="height: 12px; width: 100%; border-radius: 6px; background: #eef2f6; margin-bottom: 10px;"></div>
            <div style="height: 12px; width: 96%; border-radius: 6px; background: #eef2f6; margin-bottom: 10px;"></div>
            <div style="height: 12px; width: 88%; border-radius: 6px; background: #eef2f6; margin-bottom: 10px;"></div>
            <div style="height: 12px; width: 92%; border-radius: 6px; background: #eef2f6;"></div>
        </div>
    `;
}

// 에러 메시지 표시 함수
function showError(message, details = '', listPage = 'english-synonym-list.html') {
    const postContainer = document.getElementById('post-container');
    const apiParam = apiMode ? `?api=${apiMode}` : '';
    const listUrl = listPage + apiParam;
    postContainer.innerHTML = `
        <div style="text-align: center; padding: 30px; color: #d32f2f; background-color: #ffebee; border-radius: 8px; margin: 20px;">
            <p style="font-size: 1.2em; font-weight: bold; margin-bottom: 10px;">⚠️ ${message}</p>
            ${details ? `<p style="font-size: 0.9em; color: #666; margin-top: 10px;">${details}</p>` : ''}
            <a href="${listUrl}" class="btn btn-primary mt-3">목록으로 돌아가기</a>
        </div>
    `;
}

async function loadPost() {
    showLoading();

    try {
        if (!window.ViewpostSeo) {
            showError('게시글을 불러올 수 없습니다', 'viewpost-seo.js 가 필요합니다.', 'english-synonym-list.html');
            return;
        }
        const result = await window.ViewpostSeo.fetchPostBySlugOrIndex(API_BASE_URL, window.VIEWPOST_SEO);
        if (result.error === 'missing-param') {
            showError('게시글을 찾을 수 없습니다', 'slug 또는 index가 없습니다.', 'english-synonym-list.html');
            return;
        }
        if (result.error === 'slug-not-found') {
            showError('게시글을 찾을 수 없습니다', `slug "${result.slug}" 글이 없습니다.`, 'english-synonym-list.html');
            return;
        }
        if (result.error) {
            showError('게시글을 불러올 수 없습니다', String(result.error), 'english-synonym-list.html');
            return;
        }
        const post = result.post;
        window.ViewpostSeo.updatePageSeo(post, window.VIEWPOST_SEO);

        // 조회수 증가 API 호출
        try {
            const viewResponse = await fetch(`${API_BASE_URL}/vocabulary/${post._id}/view`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (viewResponse.ok) {
                const viewData = await viewResponse.json();
                // 조회수가 업데이트된 경우 게시글 정보 업데이트
                if (viewData.entry && viewData.entry.views !== undefined) {
                    post.views = viewData.entry.views;
                    console.log('👁️ 조회수 업데이트:', post.views);
                }
            }
        } catch (viewError) {
            console.warn('조회수 증가 실패 (무시):', viewError);
            // 조회수 증가 실패해도 게시글은 표시
        }

        console.log('📝 로드된 게시글:', post);
        console.log('📅 게시글 날짜 정보:', post.date, typeof post.date);

        // 게시글 표시 - HTML 구조를 다시 생성
        const postContainer = document.getElementById('post-container');
        
        // 이미지/동영상 링크 변환하여 표시
        const convertedMessage = convertMediaLinks(post.message || '');
        console.log('원본 메시지:', post.message);
        console.log('변환된 메시지:', convertedMessage);

        const metaHtml = typeof buildPostMetaHtml === 'function'
            ? buildPostMetaHtml(post)
            : '';
        // HTML 구조 재생성
                let usedRedesign = false;
        if (typeof mountRedesignArticle === 'function') {
            usedRedesign = await mountRedesignArticle(postContainer, post, {
                boardKey: 'english-synonym',
                apiBaseUrl: API_BASE_URL,
                convertedMessage: convertedMessage
            });
        }
        if (!usedRedesign) {postContainer.innerHTML = `
            <div id="post-header">
                <h2 id="post-title">${escapeHtml(post.title || '제목 없음')}</h2>
                ${metaHtml}
            </div>
            <div id="post-content">
                <div id="post-message" class="post-message-body">${convertedMessage || '<span style="color: #999;">내용이 없습니다.</span>'}</div>
            </div>
        `;
        
                }
        if (typeof markArticleReady === 'function') markArticleReady();

        // 게시글 내용 복사 시 HTML 태그 제거하고 순수 텍스트만 복사
        const postMessage = document.getElementById('post-message');
        if (postMessage) {
            postMessage.addEventListener('copy', (e) => {
                const selection = window.getSelection();
                if (selection.rangeCount > 0) {
                    const range = selection.getRangeAt(0);
                    // 선택된 영역의 순수 텍스트만 추출
                    const selectedText = range.toString();
                    
                    // 클립보드에 순수 텍스트만 넣기
                    e.clipboardData.setData('text/plain', selectedText);
                    e.preventDefault(); // 기본 동작 방지 (HTML 복사 방지)
                }
            });
        }
        const postContent = document.getElementById('post-content');
        if (postContent) attachVocabularyWebTTS(postContent);

        if (typeof initViewpostLike === 'function') {
            initViewpostLike({
                entryId: post._id,
                likes: post.likes,
                views: post.views,
                apiBaseUrl: API_BASE_URL,
                board: 'vocabulary',
                commentsBoard: (document.body && document.body.dataset.nvBoard) || 'vocabulary',
                contentKey: post.slug || post._id,
                title: post.title || ''
            });
        }

    } catch (error) {
        console.error('❌ Error while loading post:', error);
        showError('게시글을 불러올 수 없습니다', 
            `백엔드 서버(${API_BASE_URL})가 실행 중인지 확인해주세요.<br><br>
            <strong>에러 메시지:</strong> ${error.message}`);
    }
}

function rdAssetBase() {
    const scripts = document.querySelectorAll('script[src]');
    for (let i = 0; i < scripts.length; i += 1) {
        const src = scripts[i].getAttribute('src') || '';
        if (/page30_viewpost_v\.js/.test(src)) return src.replace(/[^/]+$/, '');
    }
    return '';
}
function rdLoadScript(src) {
    return new Promise((resolve, reject) => {
        if (document.querySelector('script[src="' + src + '"]')) { resolve(); return; }
        const s = document.createElement('script');
        s.src = src; s.onload = () => resolve(); s.onerror = () => reject(new Error(src));
        document.head.appendChild(s);
    });
}
(async function rdBoot() {
    const base = rdAssetBase();
    try {
        if (!window.BoardListConfig) await rdLoadScript(base + 'board-list-config.js?v=20261020auto2');
        await rdLoadScript(base + 'redesign-article.js?v=20261201blog15');
    } catch (e) { console.warn(e); }
    loadPost();
})();
