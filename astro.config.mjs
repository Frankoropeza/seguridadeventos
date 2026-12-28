import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import { tablasDesplazables } from './src/lib/tablas.mjs';
import sitemap from '@astrojs/sitemap';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { existsSync, statSync, readFileSync, readdirSync } from 'node:fs';
import { isRedirectOrigin, stripSlash } from './src/lib/canonical';

// ─── Sitemap lastmod dinámico ──────────────────────────────────────────────
// Resuelve URL → archivo fuente → fecha real (git log → mtime → omitir).
// Mejor omitir lastmod que mentir con la fecha del build.
// Requiere fetch-depth: 0 en el checkout del workflow (si no, git log da HEAD).
const ROOT = dirname(fileURLToPath(import.meta.url));
const _dateCache = new Map();

/**
 * Fechas de git en UNA llamada (COD-08), sin shell (COD-03): archivo → fecha ISO
 * del último commit (%cI). Sin git o en clon superficial queda vacío y manda
 * el resto de la cadena (frontmatter, lastmod.json, mtime).
 * @returns {Map<string, string>}
 */
function gitDates() {
  /** @type {Map<string, string>} */
  const map = new Map();
  try {
    const out = execFileSync('git', ['log', '--format=%x00%cI', '--name-only', '--', 'src'], {
      cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024,
    });
    for (const block of out.split('\0')) {
      const [date, ...files] = block.split('\n').map((l) => l.trim()).filter(Boolean);
      if (!date) continue;
      for (const f of files) if (!map.has(f)) map.set(f, date);
    }
  } catch { /* sin git */ }
  return map;
}
const GIT_DATES = gitDates();

function sourceDate(relPath) {
  if (_dateCache.has(relPath)) return _dateCache.get(relPath);
  let date = null;
  const abs = join(ROOT, relPath);
  if (existsSync(abs)) {
    try {
      const out = GIT_DATES.get(relPath) ?? '';
      if (out) date = new Date(out);
    } catch {}
    if (!date) {
      try {
        date = statSync(abs).mtime;
      } catch {}
    }
  }
  _dateCache.set(relPath, date);
  return date;
}

/**
 * Archivo de src/pages que genera una ruta (COD-04): literal primero, luego
 * carpetas y archivos dinámicos ([x], [...x]). Cubre las URLs generadas sin .md
 * propio (paginación del blog, vacantes…).
 * @param {string[]} segs
 * @param {string} [dir]
 * @returns {string | null}
 */
function archivoDeRuta(segs, dir = 'src/pages') {
  const abs = join(ROOT, dir);
  if (!existsSync(abs)) return null;
  if (segs.length === 0) return existsSync(join(abs, 'index.astro')) ? `${dir}/index.astro` : null;
  const [h, ...t] = segs;
  if (t.length === 0) {
    if (existsSync(join(abs, `${h}.astro`))) return `${dir}/${h}.astro`;
    if (existsSync(join(abs, h, 'index.astro'))) return `${dir}/${h}/index.astro`;
  }
  if (existsSync(join(abs, h)) && statSync(join(abs, h)).isDirectory()) {
    const r = archivoDeRuta(t, `${dir}/${h}`);
    if (r) return r;
  }
  const dyn = readdirSync(abs).filter((n) => n.startsWith('['))
    .sort((a, b) => Number(a.startsWith('[...')) - Number(b.startsWith('[...')));
  for (const n of dyn) {
    if (n.startsWith('[...') && n.endsWith('.astro')) return `${dir}/${n}`;
    if (n.endsWith('.astro') && t.length === 0) return `${dir}/${n}`;
    if (statSync(join(abs, n)).isDirectory()) {
      const r = archivoDeRuta(t, `${dir}/${n}`);
      if (r) return r;
    }
  }
  return null;
}

function lastmodForUrl(url) {
  const path = new URL(url).pathname.replace(/\/+$/, '');
  const rel = path === '' ? 'index' : path.replace(/^\//, '');
  const last = rel.split('/').pop();
  const candidates = [
    `src/pages/${rel}/index.astro`,
    `src/pages/${rel}.astro`,
    `src/pages/${rel}/index.md`,
  ];
  // Content collections: ruta completa bajo la colección y slug final
  for (const col of ['blog', 'servicios']) {
    const sub = rel.startsWith(`${col}/`) ? rel.slice(col.length + 1) : rel;
    for (const ext of ['md', 'mdx']) {
      candidates.push(`src/content/${col}/${sub}.${ext}`);
      candidates.push(`src/content/${col}/${sub}/index.${ext}`);
      candidates.push(`src/content/${col}/${last}.${ext}`);
    }
  }
  // Última opción: la plantilla de src/pages que genera la URL (COD-04).
  const ruta = archivoDeRuta(rel === 'index' ? [] : rel.split('/').map((x) => decodeURIComponent(x)));
  if (ruta) candidates.push(ruta);
  for (const c of candidates) {
    const d = sourceDate(c);
    if (d) return d;
  }
  return null;
}

// ─── Filtro del sitemap ────────────────────────────────────────────────────
// El sitemap solo debe listar URLs canónicas e indexables. Se excluye:
//   · /draft/ y /api/            → nunca son contenido público
//   · orígenes de redirect       → la URL viva es el destino, no el origen
//   · páginas con <meta robots noindex> → contradicen al propio sitemap
// El noindex se LEE del HTML ya emitido en dist (el hook del sitemap corre
// después de escribir las páginas), así no hay lista que mantener a mano:
// hoy eso saca /aviso-de-privacidad/ y /terminos/, que iban en el sitemap
// declarándose noindex.
const EXCLUDE = new Set(['/404']);

function esNoindex(pathname) {
  const rel = stripSlash(pathname).replace(/^\//, '');
  for (const f of [join(ROOT, 'dist', rel, 'index.html'), join(ROOT, 'dist', `${rel}.html`)]) {
    try {
      if (existsSync(f)) {
        return /<meta[^>]+name="robots"[^>]*content="[^"]*noindex/i.test(readFileSync(f, 'utf8'));
      }
    } catch {
      // Si no se puede leer, no se excluye: mejor un sitemap de más que vacío.
    }
  }
  return false;
}

function sitemapFilter(page) {
  const pathname = new URL(page).pathname;
  const bare = stripSlash(pathname);
  if (pathname.includes('/draft/') || pathname.includes('/api/')) return false;
  if (EXCLUDE.has(bare)) return false;
  if (isRedirectOrigin(bare)) return false;
  if (esNoindex(bare)) return false;
  return true;
}

export default defineConfig({
  // Astro 7 cambió el default a 'jsx' (quita espacios entre texto y elementos en
  // línea, como React). true conserva el comportamiento de Astro 6.
  compressHTML: true,
  // Fuentes desde el propio dominio (Fonts API de Astro, como la plantilla EJEMPLOS):
  // sin fonts.googleapis.com/gstatic en el camino del LCP, fallback con métricas
  // ajustadas (CLS ≈ 0) y compatible con la CSP de la flota (COD-05).
  fonts: [
    {
      name: 'Inter',
      cssVariable: '--font-inter',
      provider: fontProviders.fontsource(),
      weights: ['400', '500', '600', '700', '800', '900'],
      styles: ['normal'],
      subsets: ['latin'],
      display: 'swap',
    },
  ],

  // COD-05: ningún <script> ejecutable se incrusta en el HTML: los .js salen a
  // /_astro/ (caché de un año) y la CSP puede exigir script-src 'self'.
  vite: {
    build: {
      assetsInlineLimit: (file) => (file.endsWith('.js') ? false : undefined),
    },
  },
  site: 'https://seguridadeventos.com',
  output: 'static',
  // Explícitos, no heredados del default: seguridadeventos.com responde 308 de
  // `/ruta` a `/ruta/` (verificado con `curl -sI`). 'directory' + 'always' es
  // lo único coherente con lo que sirve el dominio y con el canonical emitido.
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => sitemapFilter(page),
      serialize: (item) => {
        // lastmod real por archivo fuente; si no se resuelve, se omite
        const lm = lastmodForUrl(item.url);
        if (lm) {
          item.lastmod = lm.toISOString();
        } else {
          delete item.lastmod;
        }
        // Prioridad por tipo de página: home > servicios > zonas > resto > blog
        const p = new URL(item.url).pathname;
        if (p === '/') item.priority = 1.0;
        else if (p.startsWith('/servicios/')) item.priority = 0.9;
        else if (p.startsWith('/zonas/')) item.priority = 0.8;
        else if (p.startsWith('/blog/')) item.priority = 0.6;
        else item.priority = 0.7;
        return item;
      },
    }),
  ],
  markdown: {
    processor: satteri({ hastPlugins: [tablasDesplazables] }),
    shikiConfig: {
      theme: 'dracula',
    },
  },
});
