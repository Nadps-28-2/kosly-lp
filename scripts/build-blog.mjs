import fs from 'node:fs';
import path from 'node:path';

const CONTENT_DIR = 'content/blog';
const OUT_DIR = 'blog';
const SITEMAP_PATH = 'sitemap.xml';
const SITE_URL = 'https://kosly.web.id';

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

function slugify(value = '') {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function blogArticleHref(slug = '') {
  const normalizedSlug = slugify(String(slug).replace(/^\/+|\/+$/g, ''));
  return `./${normalizedSlug}/index.html`;
}

function parseFrontmatter(raw, fallbackSlug) {
  const normalized = raw.replace(/^\uFEFF/, '').replace(/\r\n|\r/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { meta: { slug: fallbackSlug, title: fallbackSlug }, body: normalized.trim() };

  const meta = {};
  for (const line of match[1].split('\n')) {
    const index = line.indexOf(':');
    if (index > 0) {
      const key = line.slice(0, index).trim();
      meta[key] = line.slice(index + 1).trim().replace(/^["']|["']$/g, '');
    }
  }
  meta.slug = slugify(meta.slug || fallbackSlug);
  if (!meta.title) meta.title = fallbackSlug;
  return { meta, body: match[2].trim().replace(/\r\n|\r/g, '\n') };
}

function rewriteArticleLink(href) {
  if (href === '/') return '../../index.html';
  if (href === '/blog/') return '../index.html';
  if (href.startsWith('/blog/')) {
    const slug = href.replace(/^\/blog\/|\/$/g, '');
    return slug ? `../${slug}/index.html` : '../index.html';
  }
  return href;
}

function inlineMarkdown(text, articleLinks = false) {
  const chunks = [];
  const pattern = /(\*\*[^*]+\*\*|(?<!\*)\*[^*\n]+\*(?!\*)|\[[^\]]+\]\([^)]+\))/g;
  let cursor = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    chunks.push(escapeHtml(text.slice(cursor, match.index)));
    const token = match[0];
    if (token.startsWith('**')) {
      chunks.push(`<strong>${escapeHtml(token.slice(2, -2))}</strong>`);
    } else if (token.startsWith('*')) {
      chunks.push(`<em>${escapeHtml(token.slice(1, -1))}</em>`);
    } else {
      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link) {
        let href = link[2];
        if (articleLinks) href = rewriteArticleLink(href);
        chunks.push(`<a href="${escapeHtml(href)}">${escapeHtml(link[1])}</a>`);
      } else {
        chunks.push(escapeHtml(token));
      }
    }
    cursor = pattern.lastIndex;
  }
  chunks.push(escapeHtml(text.slice(cursor)));
  return chunks.join('').replace(/\n/g, ' ');
}

function parseRow(line) {
  return line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim());
}

function mdToHtml(markdown, articleLinks = false) {
  const lines = markdown.replace(/\r\n|\r/g, '\n').split('\n');
  const output = [];

  for (let i = 0; i < lines.length;) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    const heading = line.match(/^(#{2,3})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const title = heading[2].trim();
      const id = slugify(title);
      output.push(`<h${level} id="${id}">${escapeHtml(title)}<a class="heading-anchor" href="#${id}" aria-label="Tautan ke ${escapeHtml(title)}">#</a></h${level}>`);
      i++;
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quote = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        quote.push(lines[i].replace(/^>\s?/, '').trim());
        i++;
      }
      const quoteText = quote.join(' ');
      if (/^\*\*Unduh template:\*\*/.test(quoteText)) {
        output.push(`<aside class="blog-callout blog-download">${inlineMarkdown(quoteText, articleLinks)}</aside>`);
      } else {
        output.push(`<blockquote class="blog-blockquote"><p>${inlineMarkdown(quoteText, articleLinks)}</p></blockquote>`);
      }
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^[-*]\s+/, '').trim());
        i++;
      }
      const checklist = items.every((item) => /^\[[ xX]\]\s*/.test(item));
      if (checklist) {
        output.push(`<ul class="blog-checklist">${items.map((item) => {
          const checked = /^\[xX\]/.test(item);
          const text = item.replace(/^\[[ xX]\]\s*/, '');
          return `<li class="${checked ? 'is-checked' : ''}"><span aria-hidden="true">${checked ? '✓' : ''}</span>${inlineMarkdown(text, articleLinks)}</li>`;
        }).join('')}</ul>`);
      } else {
        output.push(`<ul>${items.map((item) => `<li>${inlineMarkdown(item, articleLinks)}</li>`).join('')}</ul>`);
      }
      continue;
    }

    if (/^\d+[.)]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+[.)]\s+/, '').trim());
        i++;
      }
      output.push(`<ol>${items.map((item) => `<li>${inlineMarkdown(item, articleLinks)}</li>`).join('')}</ol>`);
      continue;
    }

    if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:]*-{3,}/.test(lines[i + 1])) {
      const headers = parseRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      output.push(`<div class="blog-table-wrap"><table><thead><tr>${headers.map((cell) => `<th>${inlineMarkdown(cell, articleLinks)}</th>`).join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${inlineMarkdown(cell, articleLinks)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }

    const paragraph = [line.trim()];
    i++;
    while (i < lines.length && lines[i].trim() && !/^(#{2,3})\s+/.test(lines[i]) && !/^>\s?/.test(lines[i]) && !/^[-*]\s+/.test(lines[i]) && !/^\d+[.)]\s+/.test(lines[i])) {
      paragraph.push(lines[i].trim());
      i++;
    }
    output.push(`<p>${inlineMarkdown(paragraph.join(' '), articleLinks)}</p>`);
  }
  return output.join('\n');
}

function extractHeadings(markdown) {
  return markdown.replace(/\r\n|\r/g, '\n').split('\n')
    .map((line) => line.match(/^(#{2,3})\s+(.+)$/))
    .filter(Boolean)
    .map((match) => {
      const title = match[2].trim();
      return { level: match[1].length, title, id: slugify(title) };
    });
}

function writeWindowsFile(filePath, content) {
  fs.writeFileSync(filePath, content.replace(/\r?\n/g, '\r\n'), 'utf8');
}

function extractFirst(source, startPattern, endPattern) {
  const start = source.search(startPattern);
  if (start < 0) throw new Error(`Tidak menemukan blok ${startPattern}`);
  const rest = source.slice(start);
  const end = rest.match(endPattern);
  if (!end) throw new Error(`Tidak menemukan akhir blok ${endPattern}`);
  return rest.slice(0, end.index + end[0].length);
}

function extractLandingShell(indexSource) {
  const header = extractFirst(indexSource, /<header\b/, /<\/header>/);
  const drawerStart = indexSource.indexOf('    <div id="drawer"');
  const mainStart = indexSource.indexOf('    <main id="top"', drawerStart);
  if (drawerStart < 0 || mainStart < 0) throw new Error('Blok drawer atau main landing tidak ditemukan');
  const drawer = indexSource.slice(drawerStart, mainStart).trim();
  const footerStart = indexSource.indexOf('    <footer id="kontak"', indexSource.indexOf('    <main id="top"'));
  const footerEnd = indexSource.indexOf('    </footer>', footerStart);
  if (footerStart < 0 || footerEnd < 0) throw new Error('Footer landing tidak ditemukan');
  return { header, drawer, footer: indexSource.slice(footerStart, footerEnd + '    </footer>'.length) };
}

function rewriteLandingShell(shell, homePrefix, blogPrefix) {
  return shell
    .replace(/href="#([^"]+)"/g, `href="${homePrefix}#$1"`)
    .replace(/href="\.\/blog\/index\.html"/g, `href="${blogPrefix}"`);
}

function updateSitemap(postUrls) {
  if (!fs.existsSync(SITEMAP_PATH)) return;
  let xml = fs.readFileSync(SITEMAP_PATH, 'utf8').replace(/\r\n|\r/g, '\n');
  xml = xml.replace(/\s*<url>\s*<loc>https:\/\/kosly\.web\.id\/blog\/[^<]*<\/loc>[\s\S]*?<\/url>/g, '');
  const entries = postUrls.map((item) => `  <url>\n    <loc>${item.url}</loc>\n    <lastmod>${item.date || '2026-12-24'}</lastmod>\n  </url>`).join('\n');
  if (entries && xml.includes('</urlset>')) xml = xml.replace('</urlset>', `${entries}\n</urlset>`);
  writeWindowsFile(SITEMAP_PATH, xml);
}

const indexSource = fs.readFileSync('index.html', 'utf8');
const { header: landingHeader, drawer: landingDrawer, footer: landingFooter } = extractLandingShell(indexSource);

fs.mkdirSync(CONTENT_DIR, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const files = fs.readdirSync(CONTENT_DIR).filter((file) => file.endsWith('.md')).sort();
const posts = [];

for (const file of files) {
  const fallbackSlug = slugify(path.basename(file, '.md'));
  const raw = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8');
  const { meta, body } = parseFrontmatter(raw, fallbackSlug);
  const slug = meta.slug || fallbackSlug;
  if (!slug) continue;

  const url = `${SITE_URL}/blog/${slug}/`;
  const postDir = path.join(OUT_DIR, slug);
  fs.mkdirSync(postDir, { recursive: true });
  const description = meta.description || `Panduan ${meta.title} untuk pengelola kos di Indonesia.`;
  const datePublished = meta.date || '2026-12-24';
  const category = meta.category || 'Panduan';
  const tags = (meta.tags || '').split(',').map((tag) => tag.trim()).filter(Boolean);
  const plainText = body.replace(/[#>*_`\-[\]()|]/g, ' ').replace(/\r\n|\r/g, '\n');
  const wordCount = plainText.split(/\s+/).filter(Boolean).length;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 200));
  const headings = extractHeadings(body);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: meta.title,
    description,
    datePublished,
    mainEntityOfPage: url,
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  posts.push({ title: meta.title, description, date: datePublished, category, tags, slug, url, readingMinutes });
}

posts.sort((a, b) => (a.date < b.date ? 1 : -1));

for (let index = 0; index < posts.length; index++) {
  const post = posts[index];
  const file = files.find((name) => slugify(path.basename(name, '.md')) === post.slug);
  if (!file) continue;
  const raw = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8');
  const { meta, body } = parseFrontmatter(raw, post.slug);
  const postDir = path.join(OUT_DIR, post.slug);
  const headings = extractHeadings(body);
  const toc = headings.map((heading) => `<a class="${heading.level === 3 ? 'toc-h3' : ''}" href="#${heading.id}">${escapeHtml(heading.title)}</a>`).join('\n');
  const previous = posts[index + 1];
  const next = posts[index - 1];
  const related = posts.filter((item) => item.slug !== post.slug).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    mainEntityOfPage: post.url,
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  const header = rewriteLandingShell(landingHeader, '../../index.html', '../index.html');
  const drawer = rewriteLandingShell(landingDrawer, '../../index.html', '../index.html');
  const footer = rewriteLandingShell(landingFooter, '../../index.html', '../index.html');
  const html = `<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(post.title)} | Kosly</title>
  <meta name="description" content="${escapeHtml(post.description)}">
  <link rel="canonical" href="${post.url}">
  <link rel="icon" type="image/svg+xml" href="../../assets/favicon.svg">
  <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
  <script src="../../js/tailwind-config.js"></script>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&family=Spline+Sans+Mono:wght@500&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" crossorigin="anonymous" referrerpolicy="no-referrer">
  <link rel="stylesheet" href="../../styles.css">
  <script src="../../js/script.js"></script>
  <script type="application/ld+json">${escapeJsonLd(jsonLd)}</script>
</head>
<body class="kosly-body text-light-on-surface dark:text-dark-on-surface font-body antialiased">
  <div class="min-h-[1024px] flex flex-col">
${header}
${drawer}
    <main id="top" class="flex-1">
      <div class="reading-progress" aria-hidden="true"><span></span></div>
      <div class="editorial-page">
        <div class="editorial-layout">
          <article class="editorial-main">
            <nav class="blog-breadcrumb editorial-breadcrumb" aria-label="Breadcrumb"><a href="../../index.html">Beranda</a><span>/</span><a href="../index.html">Blog</a><span>/</span><span>${escapeHtml(post.title)}</span></nav>
            <div class="editorial-copy">
              <header class="editorial-header">
                <span class="blog-category">${escapeHtml(post.category)}</span>
                <h1>${escapeHtml(post.title)}</h1>
                <div class="editorial-meta"><time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time><span>${post.readingMinutes} menit baca</span><button type="button" data-copy-link><span class="material-symbols-outlined" aria-hidden="true" data-copy-icon>content_copy</span><span data-copy-text>Salin tautan</span></button></div>
                <div class="editorial-tldr"><strong>Ringkasan</strong><p>${escapeHtml(post.description)}</p></div>
              </header>
              <div class="blog-prose">${mdToHtml(body, true)}</div>
            </div>
            <nav class="article-pagination" aria-label="Navigasi artikel">
              ${previous ? `<a href="../${previous.slug}/index.html"><small>Sebelumnya</small><strong>${escapeHtml(previous.title)}</strong></a>` : '<span></span>'}
              ${next ? `<a href="../${next.slug}/index.html"><small>Berikutnya</small><strong>${escapeHtml(next.title)}</strong></a>` : '<span></span>'}
            </nav>
            <section class="blog-pricing-cta" aria-label="Paket Kosly">
              <p class="blog-cta-kicker">Kelola kos 1–40 kamar lebih rapi</p>
              <h2>Mulai kelola kos dengan Kosly</h2>
              <div class="blog-plan-grid">
                <a class="blog-plan" href="https://app.kosly.web.id/daftar"><span class="blog-plan-name">Trial 7 Hari Gratis</span><strong>Gratis</strong><span>Coba tanpa kartu kredit</span></a>
                <a class="blog-plan" href="https://app.kosly.web.id/daftar"><span class="blog-plan-name">Paket Bulanan</span><strong>Rp79.000</strong><span><del>Rp99.000</del> / bulan</span></a>
                <a class="blog-plan blog-plan-featured" href="https://app.kosly.web.id/daftar"><span class="blog-plan-name">Paket Tahunan</span><strong>Rp750.000</strong><span><del>Rp948.000</del> / tahun</span></a>
              </div>
            </section>
          </article>
          <aside class="editorial-sidebar">
            <section class="sidebar-card"><h2>Daftar Isi</h2><nav class="toc">${toc || '<span>Belum ada subjudul</span>'}</nav></section>
            <section class="sidebar-card"><h2>Artikel Terkait</h2>${related.map((item) => `<a class="related-link" href="../${item.slug}/index.html"><strong>${escapeHtml(item.title)}</strong><span>${item.readingMinutes} menit baca</span></a>`).join('')}</section>
            <section class="sidebar-card sidebar-plan">
              <h2>Paket Kosly</h2>
              <div class="sidebar-plan-list">
                <a class="sidebar-plan-item" href="https://app.kosly.web.id/daftar"><span>Trial 7 Hari Gratis</span><strong>Gratis</strong></a>
                <a class="sidebar-plan-item" href="https://app.kosly.web.id/daftar"><span>Paket Bulanan</span><strong>Rp79.000 <del>Rp99.000</del></strong></a>
                <a class="sidebar-plan-item" href="https://app.kosly.web.id/daftar"><span>Paket Tahunan</span><strong>Rp750.000 <del>Rp948.000</del></strong></a>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
${footer}
  </div>
  <div class="copy-toast" role="status" aria-live="polite">Tautan tersalin</div>
  <button type="button" class="back-to-top" aria-label="Kembali ke atas"><span class="material-symbols-outlined" aria-hidden="true">arrow_upward</span></button>
  <script>
  (()=>{const bar=document.querySelector('.reading-progress span');const topButton=document.querySelector('.back-to-top');const update=()=>{const el=document.documentElement;const max=el.scrollHeight-el.clientHeight;bar.style.width=(max>0?(scrollY/max)*100:0)+'%';topButton.classList.toggle('is-visible',scrollY>400);};addEventListener('scroll',update,{passive:true});topButton.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));update();})();
  (()=>{const headings=[...document.querySelectorAll('.blog-prose h2[id], .blog-prose h3[id]')];const links=[...document.querySelectorAll('.toc a')];const setActive=()=>{let current=headings[0]?.id;if(!headings.length)return;for(const heading of headings){if(heading.getBoundingClientRect().top<=120)current=heading.id;}links.forEach(link=>link.classList.toggle('is-active',link.getAttribute('href')=== '#'+current));};addEventListener('scroll',setActive,{passive:true});setActive();})();
  document.querySelectorAll('.toc a').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();const target=document.querySelector(link.getAttribute('href'));target?.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'',link.getAttribute('href'));}));
  document.querySelector('[data-copy-link]')?.addEventListener('click',async()=>{const button=document.querySelector('[data-copy-link]');const icon=button.querySelector('[data-copy-icon]');const text=button.querySelector('[data-copy-text]');const toast=document.querySelector('.copy-toast');try{await navigator.clipboard.writeText(location.href);icon.textContent='check';text.textContent='Tersalin';toast.classList.add('is-visible');setTimeout(()=>{icon.textContent='content_copy';text.textContent='Salin tautan';toast.classList.remove('is-visible')},1800)}catch{}});
  </script>
</body>
</html>`;
  writeWindowsFile(path.join(postDir, 'index.html'), html);
}

const header = rewriteLandingShell(landingHeader, '../index.html', './index.html');
const drawer = rewriteLandingShell(landingDrawer, '../index.html', './index.html');
const footer = rewriteLandingShell(landingFooter, '../index.html', './index.html');
const cards = posts.map((post) => `      <article class="blog-card" data-title="${escapeHtml(post.title.toLowerCase())}" data-category="${escapeHtml(post.category)}" data-tags="${escapeHtml(post.tags.join(' ').toLowerCase())}" data-description="${escapeHtml(post.description.toLowerCase())}" data-date="${escapeHtml(post.date)}">
        <div class="blog-card-cover" aria-hidden="true"><span>Kosly</span></div>
        <div class="blog-card-body">
          <div class="blog-card-meta"><span>${escapeHtml(post.category)}</span><time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time><span>${post.readingMinutes} menit baca</span></div>
          <h2>${escapeHtml(post.title)}</h2>
          <p>${escapeHtml(post.description)}</p>
          <a class="blog-card-link" href="${blogArticleHref(post.slug)}">Baca artikel <span aria-hidden="true">&rarr;</span></a>
        </div>
      </article>`).join('\n');

const indexHtml = `<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Blog Kosly — Panduan Manajemen Kos Indonesia 1–40 Kamar</title>
  <meta name="description" content="Artikel praktis seputar rekap keuangan kos, tagihan, perawatan, dan pengelolaan kos 1–40 kamar di Indonesia.">
  <link rel="canonical" href="${SITE_URL}/blog/">
  <link rel="icon" type="image/svg+xml" href="../assets/favicon.svg">
  <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
  <script src="../js/tailwind-config.js"></script>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&family=Spline+Sans+Mono:wght@500&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" crossorigin="anonymous" referrerpolicy="no-referrer">
  <link rel="stylesheet" href="../styles.css">
  <script src="../js/script.js"></script>
</head>
<body class="kosly-body text-light-on-surface dark:text-dark-on-surface font-body antialiased">
  <div class="min-h-[1024px] flex flex-col">
${header}
${drawer}
    <main id="top" class="flex-1">
      <div class="blog-page">
        <section class="blog-list-hero">
          <span class="blog-location">Kosly &middot; Manajemen Kos 1–40 Kamar Indonesia</span>
          <h1>Wawasan untuk mengelola kos lebih rapi</h1>
          <p>Panduan operasional, keuangan, dan pengelolaan penghuni untuk pemilik kos di Indonesia.</p>
        </section>
        <section class="blog-tools" aria-label="Pencarian dan filter artikel">
          <label class="blog-search"><span class="material-symbols-outlined" aria-hidden="true">search</span><input id="blog-search" type="search" placeholder="Cari judul, ringkasan, kategori, atau tag"></label>
          <div class="blog-filter-pills" id="blog-category-filters"></div>
          <label class="blog-sort">Urutan <select id="blog-sort"><option value="newest">Terbaru</option><option value="oldest">Terlama</option></select></label>
        </section>
        <section class="blog-card-grid" id="blog-card-grid" aria-label="Daftar artikel">
${cards || '          <p>Belum ada artikel.</p>'}
        </section>
        <section class="blog-list-cta">
          <div><span>Mulai kelola kos lebih rapi</span><h2>Trial 7 Hari Gratis</h2><p>Coba Kosly untuk 1 properti hingga 40 kamar.</p></div>
          <a href="https://app.kosly.web.id/daftar" class="blog-primary-button">Mulai Trial 7 Hari Gratis</a>
        </section>
      </div>
    </main>
${footer}
  </div>
  <script>
  (()=>{const grid=document.querySelector('#blog-card-grid'),cards=[...grid.querySelectorAll('.blog-card')],search=document.querySelector('#blog-search'),sort=document.querySelector('#blog-sort'),filters=document.querySelector('#blog-category-filters');let active='Semua';const categories=['Semua',...new Set(cards.map(c=>c.dataset.category).filter(Boolean))];filters.innerHTML=categories.map(c=>'<button type="button" data-category="'+c+'">'+c+'</button>').join('');function apply(){const q=(search.value||'').toLowerCase().trim();const shown=cards.filter(c=>{const hay=[c.dataset.title,c.dataset.category,c.dataset.tags,c.dataset.description].join(' ').toLowerCase();return (active==='Semua'||c.dataset.category===active)&&(!q||hay.includes(q))}).sort((a,b)=>sort.value==='oldest'?a.dataset.date.localeCompare(b.dataset.date):b.dataset.date.localeCompare(a.dataset.date));cards.forEach(c=>c.hidden=true);shown.forEach(c=>{c.hidden=false;grid.append(c)});}filters.addEventListener('click',e=>{if(!e.target.matches('button'))return;active=e.target.dataset.category;filters.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===e.target));apply();});search.addEventListener('input',apply);sort.addEventListener('change',apply);filters.querySelector('button')?.classList.add('active');apply();})();
  </script>
</body>
</html>`;

writeWindowsFile(path.join(OUT_DIR, 'index.html'), indexHtml);
updateSitemap([{ url: `${SITE_URL}/blog/`, date: '2026-12-24' }, ...posts]);
console.log(`Selesai membangun ${posts.length} artikel + /blog/index.html.`);
