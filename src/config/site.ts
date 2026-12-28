import { VACANTES } from '@/lib/vacantes';


export const publicacion = {
  modoDemo: false,
};

export const SITE = "https://seguridadeventos.com";
export const SITE_NAME = "SEPRIEV";
export const SITE_DESC = "Empresa líder en seguridad privada para eventos en México. Conciertos, corporativos, ferias, VIP y eventos masivos. +500 eventos protegidos. Licencia DGSSP.";

export const PHONE_PRIMARY   = "+525547868402";
export const PHONE_DISPLAY   = "55 4786 8402";
export const WHATSAPP_NUMBER = "5215547868402";
export const WHATSAPP_DISPLAY = "55 4786 8402";
export const ADDRESS_DISPLAY = "Ciudad de México, CDMX";

export const WHATSAPP_URL = (msg = "Hola%2C+necesito+seguridad+para+mi+evento") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;

export const STATS = [
  { valor: "500+",  etiqueta: "Eventos protegidos" },
  { valor: "1,200+", etiqueta: "Guardias certificados" },
  { valor: "15+",   etiqueta: "Años de experiencia" },
  { valor: "0",     etiqueta: "Incidentes graves" },
];

export const SERVICIOS_NAV = [
  { slug: "seguridad-conciertos-festivales",   nombre: "Conciertos y Festivales" },
  { slug: "seguridad-eventos-corporativos",    nombre: "Eventos Corporativos" },
  { slug: "control-acceso-eventos",            nombre: "Control de Acceso" },
  { slug: "seguridad-vip",                     nombre: "Seguridad VIP" },
  { slug: "proteccion-ejecutiva",              nombre: "Protección Ejecutiva" },
  { slug: "seguridad-ferias-exposiciones",     nombre: "Ferias y Exposiciones" },
  { slug: "seguridad-eventos-sociales",        nombre: "Eventos Sociales" },
  { slug: "seguridad-eventos-deportivos",      nombre: "Eventos Deportivos" },
  { slug: "seguridad-masivos",                 nombre: "Eventos Masivos" },
  { slug: "seguridad-montaje-desmontaje",      nombre: "Montaje y Desmontaje" },
];

export const ZONAS_NAV = [
  { slug: "cdmx",          nombre: "Ciudad de México" },
  { slug: "guadalajara",   nombre: "Guadalajara" },
  { slug: "monterrey",     nombre: "Monterrey" },
  { slug: "puebla",        nombre: "Puebla" },
  { slug: "cancun",        nombre: "Cancún" },
];

export const waUrl = WHATSAPP_URL;
export const telUrl = () => `tel:${PHONE_PRIMARY}`;
export const schedule = 'lunes a sábado de 8:00 a 20:00 horas';
export const LEGAL = [
  { href: '/aviso-de-privacidad/', label: 'Aviso de Privacidad' },
  { href: '/terminos/', label: 'Términos y Condiciones' },
];
export const SOCIAL: { href: string; label: string }[] = [];

const VAC_CORTO: Record<string, string> = {
  'guardia-de-seguridad-para-eventos': 'Guardia de Seguridad',
  'supervisor-operativo': 'Supervisor Operativo',
  'escolta-proteccion-vip': 'Escolta / Protección VIP',
  'monitorista-cctv': 'Monitorista CCTV',
  'coordinador-de-eventos-logistica': 'Coordinador de Eventos',
  'personal-control-acceso-acreditacion': 'Control de Acceso',
};
export const vacantesNav = VACANTES.map(v => ({ href: `/bolsa-de-trabajo/${v.slug}/`, label: VAC_CORTO[v.slug] ?? v.puesto }));

export const NAV = [
  { href: "/",                label: "Inicio",          dropdown: null },
  { href: "/servicios/",       label: "Servicios",       dropdown: SERVICIOS_NAV.map(s => ({ href: `/servicios/${s.slug}/`, label: s.nombre })) },
  { href: "/nosotros/",        label: "Nosotros",        dropdown: null },
  { href: "/certificaciones/", label: "Certificaciones", dropdown: null },
  { href: "/bolsa-de-trabajo/", label: "Bolsa de Trabajo", dropdown: vacantesNav },
  { href: "/blog/",            label: "Blog",            dropdown: null },
  { href: "/contacto/",        label: "Contacto",        dropdown: null },
];

export const RAZONES = [
  { title: 'Planeación con el recinto', href: '/servicios/seguridad-conciertos-festivales/coordinacion-institucional/', link: 'Coordinación institucional', text: 'Policía Municipal, Protección Civil, Bomberos y servicios médicos de emergencia no son actores externos al operativo: son parte del mismo.' },
  { title: 'Atención al público', href: '/servicios/seguridad-conciertos-festivales/control-de-multitudes/', link: 'Control de multitudes', text: 'Actuar en los primeros segundos es la diferencia entre una situación controlada y un incidente con consecuencias.' },
  { title: 'Accesos diferenciados', href: '/servicios/seguridad-conciertos-festivales/backstage-seguro/', link: 'Backstage seguro', text: 'El acceso a camerinos, plataformas técnicas y zonas de producción se regula mediante credencialización por niveles: cada persona entra solo a donde su función lo justifica.' },
];

export const CONTENIDO_PORTADA = {
  title: 'Cómo preparar la seguridad privada para eventos',
  acceso: 'Para calcular cuántos filtros necesitas, compara el aforo con el número de personas que llegarán en la hora de mayor demanda. Si hay distintas zonas, identifica qué boleto o acreditación permite entrar a cada una.',
  emergencia: 'Revisa los protocolos de Protección Civil con el responsable del recinto. Conviene acordar quién da el aviso de emergencia, qué rutas deben quedar libres y cómo orientar a los asistentes hacia los puntos de reunión.',
};
