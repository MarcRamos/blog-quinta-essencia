// /assets/js/blog-manager.js
document.addEventListener('DOMContentLoaded', function () {
    // Sidebar
    const navContainer = document.getElementById('blog-nav');
    // Lista de artículos
    const listContainer = document.getElementById('blog-list');

    if (!navContainer && !listContainer) return;

    const blogType = document.body.dataset.blog;
    if (!blogType || (blogType !== 'disco' && blogType !== 'essencia')) {
        if (navContainer) navContainer.innerHTML = '<p class="nav-empty">Tipus de blog no especificat.</p>';
        if (listContainer) listContainer.innerHTML = '';
        return;
    }

    let articulos = [];
    if (blogType === 'disco') {
        articulos = window.articulosDisco || [];
    } else if (blogType === 'essencia') {
        articulos = window.articulosEssencia || [];
    }

    // Generar sidebar si existe
    if (navContainer) buildSidebar(articulos, navContainer);

    // Generar lista de artículos si existe
    if (listContainer) buildArticleList(articulos, listContainer);
});

function buildSidebar(articulos, container) {
    if (!articulos.length) {
        container.innerHTML = '<p class="nav-empty">Encara no hi ha articles.</p>';
        return;
    }

    const locale = document.documentElement.lang === 'es' ? 'es-ES' : 'ca-ES';
    const tree = {};
    articulos.forEach(art => {
        const fecha = new Date(art.fecha);
        if (isNaN(fecha.getTime())) return;
        const year = fecha.getFullYear();
        const month = fecha.getMonth();
        const monthName = fecha.toLocaleDateString(locale, { month: 'long' });
        const yearKey = year.toString();
        const monthKey = month.toString();

        if (!tree[yearKey]) tree[yearKey] = {};
        if (!tree[yearKey][monthKey]) {
            tree[yearKey][monthKey] = { nombre: monthName, articulos: [] };
        }
        tree[yearKey][monthKey].articulos.push(art);
    });

    let html = '<ul class="nav-tree">';
    const years = Object.keys(tree).sort((a, b) => b - a);
    years.forEach(year => {
        const months = tree[year];
        const monthKeys = Object.keys(months).sort((a, b) => parseInt(b) - parseInt(a));
        const totalYearArticles = monthKeys.reduce((acc, m) => acc + months[m].articulos.length, 0);

        html += `<li class="nav-year">
            <button class="nav-toggle" aria-expanded="true" data-target="year-${year}">
                <span class="toggle-icon" style="transform: rotate(90deg);">▸</span>
                <span class="nav-label">${year}</span>
                <span class="nav-count">(${totalYearArticles})</span>
            </button>
            <ul class="nav-months" id="year-${year}">`;

        monthKeys.forEach(monthIndex => {
            const monthData = months[monthIndex];
            const monthId = `month-${year}-${monthIndex}`;
            html += `<li class="nav-month">
                <button class="nav-toggle" aria-expanded="true" data-target="${monthId}">
                    <span class="toggle-icon" style="transform: rotate(90deg);">▸</span>
                    <span class="nav-label">${monthData.nombre}</span>
                    <span class="nav-count">(${monthData.articulos.length})</span>
                </button>
                <ul class="nav-articles" id="${monthId}">`;

            monthData.articulos.forEach(art => {
                html += `<li class="nav-article"><a href="${art.url}">${escapeHtml(art.titulo)}</a></li>`;
            });

            html += '</ul></li>';
        });

        html += '</ul></li>';
    });
    html += '</ul>';
    container.innerHTML = html;

    // Toggle interactividad
    container.addEventListener('click', function (e) {
        const toggle = e.target.closest('.nav-toggle');
        if (!toggle) return;
        const targetId = toggle.getAttribute('data-target');
        const target = document.getElementById(targetId);
        if (!target) return;

        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', !expanded);
        target.hidden = expanded;
        const icon = toggle.querySelector('.toggle-icon');
        if (icon) icon.style.transform = expanded ? 'rotate(0deg)' : 'rotate(90deg)';
    });
}

function buildArticleList(articulos, container) {
    if (!articulos.length) {
        container.innerHTML = '<p class="nav-empty">Encara no hi ha articles.</p>';
        return;
    }

    const locale = document.documentElement.lang === 'es' ? 'es-ES' : 'ca-ES';

    // Ordenados por fecha descendente (ya lo están desde el script, pero por si acaso)
    const sorted = [...articulos].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    let html = '';
    sorted.forEach(art => {
        const fecha = new Date(art.fecha);
        const fechaFormateada = fecha.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' });
        const resumen = art.resumen || 'Sense resum';
        const primaryCategory = categoriesOf(art)[0] || 'General';
        const minuts = Number(art.minuts) > 0
            ? `<span class="card-meta__sep" aria-hidden="true">·</span><span>${art.minuts} min de lectura</span>`
            : '';
        const media = art.imatge
            ? `<a class="card-media" href="${art.url}" tabindex="-1" aria-hidden="true">
                   <img src="${art.imatge}"${art.srcset ? ` srcset="${art.srcset}" sizes="(max-width: 640px) 100vw, 220px"` : ''} alt="" width="320" height="200" loading="lazy" decoding="async">
               </a>`
            : '';
        html += `
        <article class="blog-card${art.imatge ? ' blog-card--media' : ''}" data-category="${escapeHtml(primaryCategory)}">
            ${media}
            <div class="card-body">
                <header class="card-header">
                    <div class="card-tags">${tagsHtml(art)}</div>
                    <h3><a href="${art.url}">${escapeHtml(art.titulo)}</a></h3>
                    <p class="card-meta">
                        <time datetime="${art.fecha}">${fechaFormateada}</time>
                        ${minuts}
                    </p>
                </header>
                <p class="card-excerpt">${escapeHtml(resumen)}</p>
                <a href="${art.url}" class="read-more-link" aria-label="${escapeHtml(art.titulo)}">Llegeix més →</a>
            </div>
        </article>`;
    });
    container.innerHTML = html;
}

function categoriesOf(art) {
    return (art.categoria || 'General')
        .split(',')
        .map(cat => cat.trim())
        .filter(Boolean);
}

function tagsHtml(art) {
    return categoriesOf(art)
        .map(cat => `<span class="tag" data-category="${escapeHtml(cat)}">${escapeHtml(cat)}</span>`)
        .join('');
}

function escapeHtml(value) {
    return String(value ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}