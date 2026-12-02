/**
 * 글 상세 — 제목 아래 메타 (날짜 · 조회 · 추천수)
 * 업데이트일이 있으면: 최초게시일 (updated YYYY.MM.DD)
 */
(function () {
    function escapeMetaHtml(text) {
        if (!text) return '';
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function escapeMetaAttr(text) {
        return escapeMetaHtml(text).replace(/"/g, '&quot;');
    }

    function parseMetaDate(dateStr) {
        if (!dateStr) return null;
        try {
            const d = new Date(dateStr);
            return isNaN(d.getTime()) ? null : d;
        } catch {
            return null;
        }
    }

    function formatPostMetaDateTime(dateStr) {
        const d = parseMetaDate(dateStr);
        if (!d) return '-';
        const y = d.getFullYear();
        const m = ('0' + (d.getMonth() + 1)).slice(-2);
        const day = ('0' + d.getDate()).slice(-2);
        const h = ('0' + d.getHours()).slice(-2);
        const min = ('0' + d.getMinutes()).slice(-2);
        return y + '.' + m + '.' + day + '  ' + h + ':' + min;
    }

    function formatPostMetaDateOnly(dateStr) {
        const d = parseMetaDate(dateStr);
        if (!d) return '';
        const y = d.getFullYear();
        const m = ('0' + (d.getMonth() + 1)).slice(-2);
        const day = ('0' + d.getDate()).slice(-2);
        return y + '.' + m + '.' + day;
    }

    function sameCalendarDay(a, b) {
        const da = parseMetaDate(a);
        const db = parseMetaDate(b);
        if (!da || !db) return false;
        return (
            da.getFullYear() === db.getFullYear() &&
            da.getMonth() === db.getMonth() &&
            da.getDate() === db.getDate()
        );
    }

    function resolveUpdatedAt(post) {
        if (!post) return '';
        return post.updatedAt || post.dateModified || post.dateUpdated || '';
    }

    function formatPublishedLabel(post) {
        const published = post && post.date;
        const updated = resolveUpdatedAt(post);
        if (published && updated && !sameCalendarDay(published, updated)) {
            const pub = formatPostMetaDateOnly(published);
            const upd = formatPostMetaDateOnly(updated);
            if (pub && upd) return pub + ' (updated ' + upd + ')';
        }
        return formatPostMetaDateTime(published);
    }

    window.buildPostMetaHtml = function (post) {
        const dateTimeStr = formatPublishedLabel(post);
        const views = (post && post.views) || 0;
        const likes = parseInt(post && post.likes, 10) || 0;
        let isoMeta = '';
        if (post && post.date) {
            const d = parseMetaDate(post.date);
            if (d) isoMeta = d.toISOString();
        }

        return '<p id="post-meta">' +
            '<time datetime="' + escapeMetaAttr(isoMeta) + '">' + escapeMetaHtml(dateTimeStr) + '</time>' +
            '<span class="post-meta-sep" aria-hidden="true"> · </span>' +
            '<span class="post-meta-part">조회 <span class="post-meta-views-num">' + views + '</span></span>' +
            '<span class="post-meta-sep" aria-hidden="true"> · </span>' +
            '<span class="post-meta-part">추천수 <span class="post-meta-likes-num">' + likes + '</span></span>' +
            '</p>';
    };
})();
