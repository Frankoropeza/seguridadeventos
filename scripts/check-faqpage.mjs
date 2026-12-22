import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { decodeHTML } from 'entities';
import { parse, TEXT_NODE } from 'ultrahtml';
import { querySelector, querySelectorAll } from 'ultrahtml/selector';

const dist = process.argv[2] ?? 'dist';
const files = readdirSync(dist, { recursive: true }).filter(file => file.endsWith('.html'));
if (!files.length) throw new Error('No hay HTML para verificar.');

function text(node) {
  if (node.type === TEXT_NODE) return node.value;
  return (node.children ?? []).map(text).join('');
}

function visibleText(item, selector) {
  const node = querySelector(item, selector);
  if (!node) throw new Error(`Falta ${selector} en la FAQ visible.`);
  return decodeHTML(text(node)).trim();
}

function* faqPages(value) {
  if (!value || typeof value !== 'object') return;
  if ([value['@type']].flat().includes('FAQPage')) yield value;
  for (const child of Object.values(value)) yield* faqPages(child);
}

let pages = 0;
let questions = 0;
let blocks = 0;
for (const file of files.sort()) {
  try {
    const doc = parse(readFileSync(join(dist, file), 'utf8'));
    const schemas = [];
    for (const script of querySelectorAll(doc, 'script')) {
      if (script.attributes.type?.toLowerCase() !== 'application/ld+json') continue;
      blocks++;
      schemas.push(...faqPages(JSON.parse(text(script))));
    }
    const items = [
      ...querySelectorAll(doc, 'details.cta-faq'),
      ...querySelectorAll(doc, '.faq-item'),
    ].sort((a, b) => a.loc[0].start - b.loc[0].start);
    if (schemas.length !== Number(items.length > 0)) {
      throw new Error(`${schemas.length} FAQPage para ${items.length} preguntas visibles.`);
    }
    if (!items.length) continue;
    const entities = schemas[0].mainEntity;
    if (!Array.isArray(entities) || entities.length !== items.length) {
      throw new Error(`mainEntity contiene ${entities?.length} preguntas, se esperaban ${items.length}.`);
    }
    items.forEach((item, index) => {
      const details = item.name === 'details';
      const q = visibleText(item, details ? 'summary' : 'button');
      const a = visibleText(item, details ? 'p' : '.faq-answer');
      const entity = entities[index];
      if (entity?.['@type'] !== 'Question' || entity.name !== q ||
          entity.acceptedAnswer?.['@type'] !== 'Answer' || entity.acceptedAnswer.text !== a) {
        throw new Error(`La pregunta o respuesta ${index + 1} difiere del HTML: ${q}`);
      }
    });
    pages++;
    questions += items.length;
  } catch (error) {
    console.error(`${file}: ${error.message}`);
    process.exitCode = 1;
  }
}
console.log(`check-faqpage: ${files.length} HTML, ${blocks} bloques JSON-LD, ${pages} páginas y ${questions} pares FAQ validados.`);
