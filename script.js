const ARROW_SVG = `<svg viewBox="0 0 14 14"><path d="M2 7h10M7 2l5 5-5 5" /></svg>`;

function escHtml(str) {
    return str.replace(/[&<>"']/g, c =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function buildCard(item, index) {
    const a = document.createElement('a');
    a.href = item.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('role', 'listitem');
    a.className = 'link-card';
    a.style.animation = `fadeUp .48s ${0.42 + index * 0.07}s forwards`;
    a.innerHTML = `
        <div class="card-icon-wrap">${item.svg || ''}</div>
        <div class="card-text">
            <div class="card-platform">${escHtml(item.platform)}</div>
            <div class="card-desc">${escHtml(item.description)}</div>
        </div>
        <div class="card-arrow">${ARROW_SVG}</div>
        `;
    return a;
}

async function init() {
    const list = document.getElementById('links-list');
    try {
        const res = await fetch('./links.json');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        list.innerHTML = '';
        (data.links || []).forEach((item, i) => list.appendChild(buildCard(item, i)));
    } catch (err) {
        console.error('Failed to load links.json:', err);
        list.innerHTML = `
        <div class="error-state">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="1.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <p style="font-weight:600;margin-bottom:6px;color:#0f172a">Could not load links</p>
            <p style="font-size:13px">Make sure <code>links.json</code> is in the same folder as this page.</p>
        </div>`;
    }
}

document.getElementById('year').textContent = new Date().getFullYear();
init();
