import logo from '../../recursos/logo/logo-19-laboratorio.png';

export const site = {
  name: '19 Laboratorio Produce',
  shortName: '19 LAB',
  tagline: 'Estudio de Producción Urbana',
  description:
    'Estudio de producción musical en Santiago de Chile enfocado en rap, boom bap, trap y sonido urbano. Grabación vocal, mezcla, mastering, producción integral y licencias de beats.',
  url: 'https://19labproduce.cl',
  email: 'unasolacreenciausc@gmail.com',
  phoneDisplay: '+56 9 9856 7063',
  phoneHref: 'https://wa.me/56998567063',
  whatsappNumber: '56998567063',
  whatsappMessage: 'Hola, quiero agendar una sesión en 19 Laboratorio Produce.',
  location: 'El Bosque, Santiago, Chile',
  established: '2019',
  logo,
};

export const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
  site.whatsappMessage,
)}`;

export const primaryNav = [
  { href: '#catalogo', label: 'Servicios' },
  { href: '#historia', label: 'Estudio' },
];

export const secondaryNav = [
  { href: '#contacto', label: 'Contacto' },
];

export const mobileNav = [
  ...primaryNav,
  { href: '#contacto', label: 'Contacto' },
];

export const footerServices = [
  { href: '#catalogo', label: 'Grabación Vocal' },
  { href: '#catalogo', label: 'Mezcla & Mastering' },
  { href: '#catalogo', label: 'Producción Integral' },
  { href: '#contacto', label: 'Contacto' },
];

export const footerStudio = [
  { href: '#historia', label: 'Nuestra Historia' },
  { href: '#catalogo', label: 'Servicios' },
  { href: '#contacto', label: 'Agenda por WhatsApp' },
];

export const filterCategories = [
  { key: 'all', label: 'Todos' },
  { key: 'servicio', label: 'Servicios' },
  { key: 'beat', label: 'Beats' },
  { key: 'estudio', label: 'Equipamiento' },
] as const;

export type FilterKey = (typeof filterCategories)[number]['key'];

export const sortOptions = [
  { key: 'recientes', button: 'Recientes', label: 'RECIENTES' },
  { key: 'populares', button: 'Más Populares', label: 'POPULARES' },
  { key: 'precio', button: 'Menor Precio', label: 'PRECIO' },
] as const;

export type SortKey = (typeof sortOptions)[number]['key'];

export const tracks = [
  {
    id: 'demo-vocal',
    title: 'Demo Sesión Vocal',
    meta: 'Cabina A · Neumann U87',
    priceValue: 35000,
    priceLabel: '$35.000 / hr',
    bpm: 92,
  },
  {
    id: 'subsuelo-90s',
    title: 'Subsuelo 90s',
    meta: '90 BPM · Boom Bap Clásico',
    priceValue: 29990,
    priceLabel: '$29.990',
    bpm: 90,
  },
  {
    id: 'codigo-rojo',
    title: 'Código Rojo',
    meta: '134 BPM · Dark Trap / Drill',
    priceValue: 39990,
    priceLabel: '$39.990',
    bpm: 134,
  },
] as const;

export type Track = (typeof tracks)[number];

export const stats = {
  beats: 84,
  projects: 65,
};
