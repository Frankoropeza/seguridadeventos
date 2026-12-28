import { readFileSync, readdirSync } from 'node:fs';
import { decodeHTML } from 'entities';
import { parse, TEXT_NODE } from 'ultrahtml';
import { querySelector, querySelectorAll } from 'ultrahtml/selector';

const generales = JSON.parse(readFileSync('src/config/preguntas-generales.json', 'utf8'));
const compartidas = new Set(['index.html', 'servicios/index.html']);
const preguntas = new Map();
const respuestas = new Map();
const errores = [];

function texto(node) {
  if (!node) return '';
  return node.type === TEXT_NODE ? node.value : (node.children ?? []).map(texto).join('');
}

const normalizar = valor => valor.normalize('NFC').replace(/\s+/gu, ' ').trim().toLocaleLowerCase('es-MX');

function registrar(mapa, valor, archivo) {
  const clave = normalizar(valor);
  if (!mapa.has(clave)) mapa.set(clave, new Set());
  mapa.get(clave).add(archivo);
}

for (const archivo of readdirSync('dist', { recursive: true }).filter(f => f.endsWith('.html'))) {
  if (archivo === '404.html') continue;
  const doc = parse(readFileSync('dist/' + archivo, 'utf8'));
  const pares = [...querySelectorAll(doc, 'details.cta-faq'), ...querySelectorAll(doc, '.faq-item')].map(item => ({
    q: decodeHTML(texto(querySelector(item, item.name === 'details' ? 'summary' : 'button'))).trim(),
    a: decodeHTML(texto(querySelector(item, item.name === 'details' ? 'p' : '.faq-answer'))).trim(),
  }));
  if (pares.length < 8) errores.push(archivo + ': ' + pares.length + ' preguntas');
  if (new Set(pares.map(p => normalizar(p.q))).size !== pares.length) errores.push(archivo + ': pregunta duplicada');
  if (new Set(pares.map(p => normalizar(p.a))).size !== pares.length) errores.push(archivo + ': respuesta duplicada');
  if (pares.some(p => !p.q || !p.a)) errores.push(archivo + ': pregunta o respuesta vacía');
  if (compartidas.has(archivo) && generales.some(g => !pares.some(p => g.q === p.q && g.a === p.a))) {
    errores.push(archivo + ': faltan pares generales íntegros');
  }
  for (const par of pares) {
    registrar(preguntas, par.q, archivo);
    if (compartidas.has(archivo) && generales.some(g => g.q === par.q && g.a === par.a)) continue;
    if (generales.some(g => normalizar(g.q) === normalizar(par.q) || normalizar(g.a) === normalizar(par.a))) errores.push(archivo + ': FAQ general fuera de los dos destinos');
    registrar(respuestas, par.a, archivo);
  }
}
for (const [mapa, limite] of [[preguntas, 3], [respuestas, 1]]) {
  for (const [valor, rutas] of mapa) {
    if (rutas.size > limite) errores.push(`«${valor}» se repite en ${[...rutas].join(', ')}`);
  }
}
if (errores.length) {
  [...new Set(errores)].forEach(error => console.error(error));
  process.exitCode = 1;
} else {
  console.log(`check-faq-editorial: ${preguntas.size} preguntas distintas, mínimos y repeticiones verificados.`);
}
