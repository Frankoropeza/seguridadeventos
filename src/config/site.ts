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
