import articulos from '../config/faq-articulos.json';
import interiores from '../config/faq-interiores.json';
export { default as DEFAULT_CTA_FAQ } from '../config/preguntas-generales.json';

export type Pregunta = { q: string; a: string };
const paginas: Record<string, Pregunta[]> = { ...articulos, ...interiores };

export function preguntasDePagina(pathname: string): Pregunta[] {
  const preguntas = paginas[pathname.replace(/\/?$/, '/')];
  if (!preguntas) throw new Error(`Faltan las preguntas propias de ${pathname}`);
  return preguntas;
}
