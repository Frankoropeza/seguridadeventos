// Banners de la barra lateral. Cada uno lleva a una página propia del sitio;
// el titular y el apoyo salen de lo que esa página ya dice.
export interface BannerLateral {
  id: string;
  titular: string;
  apoyo: string;
  /** Palabra clave de la página de destino. */
  ancla: string;
  href: string;
  alt: string;
  /** Se comparan con la dirección de la página: primero el producto, después la ocasión. */
  producto?: RegExp;
  ocasion?: RegExp;
}

export const BANNERS: BannerLateral[] = [
  { id: 'acceso', titular: 'Entra quien debe entrar', apoyo: 'Boletos, credenciales y control de aforo.', ancla: 'Control de acceso para eventos', href: '/servicios/control-acceso-eventos/', alt: 'Gafetes con cordón azul, rojo y gris junto a pulseras de tela', producto: /(?:^|-)(?:aforo|multitudes|masivo|masivos|ferias|expo|industriales|deportivos|maratones|gastronomicos|tecnologia|backstage)(?=-|$)/, ocasion: /(?:^|-)(?:exposiciones)(?=-|$)/ },
  { id: 'conciertos', titular: 'El público también se cuida', apoyo: 'Aforo, áreas VIP y backstage.', ancla: 'Seguridad para conciertos y festivales', href: '/servicios/seguridad-conciertos-festivales/', alt: 'Personal con chaleco reflejante vigila un concierto al atardecer', producto: /(?:^|-)(?:concierto|conciertos|rock|artistas|pantallaled|escenario|detectores|escaneo|festivales|coordinacion|brincolins|inflables)(?=-|$)/, ocasion: /(?:^|-)(?:nocturnos)(?=-|$)/ },
  { id: 'corporativos', titular: 'Un registro sin filas revueltas', apoyo: 'Convenciones, lanzamientos, juntas y galas.', ancla: 'Seguridad para eventos corporativos', href: '/servicios/seguridad-eventos-corporativos/', alt: 'Mesa de registro con postes de fila en un vestíbulo', producto: /(?:^|-)(?:corporativos|consejo|gubernamentales|internacionales|podium|presidium|moda|cctv|montaje|acceso)(?=-|$)/, ocasion: /(?:^|-)(?:certificaciones|confidencialidad)(?=-|$)/ },
  { id: 'sociales', titular: 'Cuidar la fiesta con discreción', apoyo: 'Bodas, XV años y lista de invitados.', ancla: 'Seguridad para bodas y eventos sociales', href: '/servicios/seguridad-eventos-sociales/', alt: 'Agente de traje vigila una boda al aire libre', producto: /(?:^|-)(?:bodas|quinces|sociales|graduaciones|escolares|discrecion|dress|condominios)(?=-|$)/, ocasion: /(?:^|-)(?:cuantos|tipo)(?=-|$)/ },
  { id: 'vip', titular: 'Cerca, pero sin robar atención', apoyo: 'Escoltas, avanzada y bajo perfil.', ancla: 'Seguridad VIP para eventos', href: '/servicios/seguridad-vip/', alt: 'Escoltas de traje acompañan a invitados en una gala', producto: /(?:^|-)(?:vip|ejecutiva|escolta|bilingue|galas)(?=-|$)/ },
  { id: 'ejecutiva', titular: 'Protección más allá del evento', apoyo: 'Seguridad para directivos y sus traslados.', ancla: 'Protección ejecutiva', href: '/servicios/proteccion-ejecutiva/', alt: 'Tres escoltas de traje junto a una camioneta', producto: /(?:^|-)(?:close|blindado|protection)(?=-|$)/ },
  { id: 'servicios', titular: 'Cada evento pide su operativo', apoyo: 'Desde una boda hasta un festival.', ancla: 'Servicios de seguridad para eventos', href: '/servicios/', alt: 'Uniforme azul doblado junto a un radio con audífono', producto: /(?:^|-)(?:costo|cotizar|elegir|empresa|agencias|guardias|errores|checklist|formacion|uniforme|organizar|planificar|contingencia|emergencia|proteccion|requisitos|ley)(?=-|$)/, ocasion: /(?:^|-)(?:bienvenida)(?=-|$)/ },
];

/** Páginas breves donde la barra ya rebasa al texto: otro bloque solo alargaría el hueco. */
const SIN_BANNER = new Set([
  '/blog/resguardo-del-escenario-presidium-y-podium',
]);

const limpia = (ruta: string) => ruta.replace(/#.*$/, '').replace(/\.html$/, '').replace(/\/+$/, '') || '/';

/** Primero por producto y después por ocasión; si ninguno coincide, reparte según la dirección. Nunca enlaza a la página actual. */
export function elegirBanner(ruta: string, excluir: string[] = []): BannerLateral | undefined {
  const actual = limpia(ruta);
  if (SIN_BANNER.has(actual)) return undefined;
  const fuera = new Set([actual, ...excluir.map(limpia)]);
  const libres = BANNERS.filter((b) => !fuera.has(limpia(b.href)));
  const slug = actual.split('/').pop() ?? '';
  const suma = [...actual].reduce((t, c) => t + c.charCodeAt(0), 0);
  // Entre varios productos gana el que se nombra antes en la dirección.
  const nombrado = libres
    .map((b) => ({ b, en: b.producto ? slug.search(b.producto) : -1 }))
    .filter((x) => x.en >= 0)
    .sort((x, y) => x.en - y.en)[0]?.b;
  return nombrado ?? libres.find((b) => b.ocasion?.test(slug)) ?? libres[suma % libres.length];
}
