// Inventario de rutas, títulos y canónicas de SEPRIEV; títulos revisados el 2026-12-30.
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'ultrahtml';
import { querySelector } from 'ultrahtml/selector';
import { decodeHTML } from 'entities';

const base = JSON.parse(readFileSync(new URL('./rutas-publicadas.json', import.meta.url), 'utf8'));
const archivos = readdirSync('dist', { recursive: true }).filter(ruta => ruta.endsWith('.html'));
const actuales = new Set(archivos);
const fallas = Object.keys(base).filter(ruta => !actuales.has(ruta)).map(ruta => 'Falta ' + ruta);
for (const ruta of archivos) {
  const doc = parse(readFileSync('dist/' + ruta, 'utf8'));
  const titulo = querySelector(doc, 'title')?.children[0]?.value ?? '';
  const canonical = querySelector(doc, 'link[rel="canonical"]')?.attributes.href ?? null;
  const descripcion = decodeHTML(querySelector(doc, 'meta[name="description"]')?.attributes.content ?? '');
  if (!base[ruta] || base[ruta][0] !== decodeHTML(titulo) || base[ruta][1] !== canonical) fallas.push('Cambió la URL, el título o el canonical de ' + ruta);
  if (descripcion.length < 140 || descripcion.length > 160 || !/[.!?]$/u.test(descripcion)) fallas.push('Descripción fuera de rango o sin cierre en ' + ruta);
}
if (fallas.length) {
  fallas.forEach(falla => console.error(falla));
  process.exitCode = 1;
} else {
  console.log(`check-publicado: ${archivos.length} URL, títulos, canonical y descripciones verificados.`);
}
