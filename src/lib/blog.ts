// src/lib/blog.ts — utilidades del blog (paginación + categorías)

export const POSTS_PER_PAGE = 16;

/** Convierte un nombre de categoría en slug URL-safe. Ej: "Casos de Éxito" → "casos-de-exito". */
export function catSlug(cat: string): string {
  return (cat || 'Blog')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** Número total de páginas del listado (16 cards por página). */
export function totalBlogPages(totalPosts: number): number {
  return Math.max(1, Math.ceil(totalPosts / POSTS_PER_PAGE));
}

/** Posts del grid para una página dada (1-indexada). Exactamente POSTS_PER_PAGE por página. */
export function postsForPage<T>(posts: T[], page: number): T[] {
  const start = (page - 1) * POSTS_PER_PAGE;
  return posts.slice(start, start + POSTS_PER_PAGE);
}

/** Temas vecinos para completar las recomendaciones cuando hay pocos artículos. */
export const categoriasAfines: Record<string, string[]> = {
  'Corporativos': ['VIP y Ejecutivos', 'Protocolos'],
  'VIP y Ejecutivos': ['Corporativos', 'Protocolos'],
  'Eventos Deportivos': ['Eventos Masivos', 'Protocolos'],
  'Eventos Masivos': ['Eventos Deportivos', 'Protocolos'],
  'Eventos Sociales': ['Casos de Éxito', 'Guías'],
  'Tecnología': ['Operación', 'Protocolos'],
  'Operación': ['Protocolos', 'Tecnología'],
};

export const titulosCategoria: Record<string, string> = {
  'Guías': 'Guías para contratar seguridad para eventos',
  'Casos de Éxito': 'Casos de éxito en seguridad para eventos',
  'Corporativos': 'Guías de seguridad para eventos corporativos',
  'Especialidades': 'Seguridad para eventos especiales: guías por tipo',
  'Eventos Deportivos': 'Guías de seguridad para eventos deportivos',
  'Eventos Masivos': 'Guías de seguridad en eventos masivos',
  'Eventos Sociales': 'Guías de seguridad para bodas y fiestas privadas',
  'Legal': 'Requisitos legales de seguridad para eventos',
  'Operación': 'Cómo opera la seguridad en un evento',
  'Protocolos': 'Protocolos de seguridad para eventos',
  'Tecnología': 'Tecnología de seguridad para eventos: guías',
  'VIP y Ejecutivos': 'Guías de seguridad VIP para artistas y directivos',
};

export const encabezadosCategoria: Record<string, string> = {
  'Guías': 'Guías de seguridad para eventos',
  'Casos de Éxito': 'Casos de éxito en seguridad para eventos',
  'Corporativos': 'Seguridad en convenciones y juntas de consejo',
  'Especialidades': 'Seguridad para eventos con necesidades específicas',
  'Eventos Deportivos': 'Seguridad para eventos deportivos: artículos',
  'Eventos Masivos': 'Artículos sobre seguridad en eventos masivos',
  'Eventos Sociales': 'Seguridad en bodas y celebraciones privadas',
  'Legal': 'Requisitos legales para la seguridad de eventos',
  'Operación': 'La operación de seguridad en los eventos',
  'Protocolos': 'Protocolos de seguridad para eventos',
  'Tecnología': 'Tecnología de seguridad aplicada a eventos',
  'VIP y Ejecutivos': 'Protección VIP de artistas y directivos en eventos',
};
