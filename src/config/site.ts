import { SERVICIOS_NAV, PHONE_PRIMARY, WHATSAPP_URL } from '@/lib/config';
import { VACANTES } from '@/lib/vacantes';

export * from '@/lib/config';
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
  { title: 'Planeación con el recinto', href: '/servicios/seguridad-conciertos-festivales/coordinacion-institucional/', link: 'Coordinación institucional', text: 'Antes de abrir puertas, el equipo revisa con producción las rutas de evacuación y los puntos de reunión.' },
  { title: 'Seguimiento por zona', href: '/servicios/control-acceso-eventos/aforo-en-tiempo-real/', link: 'Aforo en tiempo real', text: 'El conteo por acceso permite detectar qué sección se acerca a su límite y redirigir al público.' },
  { title: 'Accesos diferenciados', href: '/servicios/seguridad-conciertos-festivales/backstage-seguro/', link: 'Backstage seguro', text: 'Las acreditaciones distinguen a artistas, prensa y proveedores para que cada persona entre solo a las áreas que le corresponden.' },
];

export const PROCESO = [
  { titulo: 'Cotización sin compromiso', desc: 'Comparte la fecha, el tipo de evento, el aforo estimado y el recinto para recibir una propuesta.', href: '/cotizar/', link: 'Cotizar seguridad para eventos' },
  { titulo: 'Diagnóstico de seguridad', desc: 'Revisamos los planos o visitamos el recinto para ubicar accesos, salidas y puntos donde se pueden formar filas.', href: '/servicios/control-acceso-eventos/', link: 'Control de acceso' },
  { titulo: 'Plan operativo', desc: 'Definimos puestos, turnos y protocolos de emergencia con el organizador y el personal del recinto.', href: '/blog/plan-contingencia-eventos-guia-completa/', link: 'Plan de contingencia para eventos' },
  { titulo: 'Operación del evento', desc: 'El equipo supervisa el ingreso, la circulación y la salida del público. Al cierre entrega el reporte de incidencias.', href: '/blog/checklist-seguridad-evento-antes-durante-despues/', link: 'Checklist de seguridad para eventos' },
];

export const CONTENIDO_PORTADA = {
  title: 'Cómo preparar la seguridad privada para eventos',
  acceso: 'Para calcular cuántos filtros necesitas, compara el aforo con el número de personas que llegarán en la hora de mayor demanda. Si hay distintas zonas, identifica qué boleto o acreditación permite entrar a cada una.',
  emergencia: 'Revisa los protocolos de Protección Civil con el responsable del recinto. Conviene acordar quién da el aviso de emergencia, qué rutas deben quedar libres y cómo orientar a los asistentes hacia los puntos de reunión.',
};
