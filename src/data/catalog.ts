import type { ImageMetadata } from 'astro';

import sesionVocalImg from '../../recursos/imagenes/sesion-vocal.jpg';
import microfonoPreamplificadorImg from '../../recursos/imagenes/microfono-preamplificador.jpg';
import cabinaProductorImg from '../../recursos/imagenes/cabina-productor.jpg';
import beatSubsueloImg from '../../recursos/imagenes/beat-subsuelo-90s.jpg';
import beatCodigoRojoImg from '../../recursos/imagenes/beat-codigo-rojo.jpg';
import produccionIntegralImg from '../../recursos/imagenes/produccion-integral.jpg';
import masteringAudifonosImg from '../../recursos/imagenes/mastering-audifonos.jpg';
import microfonoValvularImg from '../../recursos/imagenes/microfono-valvular.jpg';

export type CatalogCategory = 'servicio' | 'beat' | 'estudio';

export type CatalogItem = {
  id: string;
  category: CatalogCategory;
  label: string;
  priceLabel: string;
  priceValue: number;
  popularity: number;
  publishedAt: string;
  image: ImageMetadata;
  imageAlt: string;
};

export const catalogItems: Record<string, CatalogItem> = {
  sesionVocal: {
    id: 'sesion-vocal',
    category: 'servicio',
    label: 'SESIÓN DE GRABACIÓN VOCAL',
    priceLabel: '$35.000/HR',
    priceValue: 35000,
    popularity: 92,
    publishedAt: '2026-01-15',
    image: sesionVocalImg,
    imageAlt: 'Sesión de grabación vocal',
  },
  microfonoU87: {
    id: 'microfono-u87',
    category: 'estudio',
    label: 'NEUMANN U87 + MPC',
    priceLabel: 'INCLUIDO',
    priceValue: 0,
    popularity: 80,
    publishedAt: '2026-01-10',
    image: microfonoPreamplificadorImg,
    imageAlt: 'Micrófono y preamplificador',
  },
  cabinaProductor: {
    id: 'cabina-productor',
    category: 'estudio',
    label: 'CABINA 19',
    priceLabel: 'INCLUIDO',
    priceValue: 0,
    popularity: 75,
    publishedAt: '2026-01-08',
    image: cabinaProductorImg,
    imageAlt: 'Productor en cabina',
  },
  beatSubsuelo: {
    id: 'beat-subsuelo-90s',
    category: 'beat',
    label: 'SUBSUELO 90S · 90 BPM',
    priceLabel: '$29.990',
    priceValue: 29990,
    popularity: 88,
    publishedAt: '2026-02-10',
    image: beatSubsueloImg,
    imageAlt: 'Beat Vinilo Oscuro',
  },
  beatCodigoRojo: {
    id: 'beat-codigo-rojo',
    category: 'beat',
    label: 'CÓDIGO ROJO · 134 BPM',
    priceLabel: '$39.990',
    priceValue: 39990,
    popularity: 95,
    publishedAt: '2026-02-01',
    image: beatCodigoRojoImg,
    imageAlt: 'Beat Sintetizador Rojo',
  },
  produccionIntegral: {
    id: 'produccion-integral',
    category: 'servicio',
    label: 'PRODUCCIÓN INTEGRAL DE SINGLE (BEAT + VOCAL + MASTER)',
    priceLabel: '$220.000',
    priceValue: 220000,
    popularity: 90,
    publishedAt: '2026-01-20',
    image: produccionIntegralImg,
    imageAlt: 'Artista grabando en estudio',
  },
  mastering: {
    id: 'mastering',
    category: 'estudio',
    label: 'MASTERING ESTÉREO / STEMS',
    priceLabel: '$45.000',
    priceValue: 45000,
    popularity: 84,
    publishedAt: '2026-01-05',
    image: masteringAudifonosImg,
    imageAlt: 'Audífonos de monitoreo profesional',
  },
  microfonoValvular: {
    id: 'microfono-valvular',
    category: 'estudio',
    label: 'MICRÓFONO VALVULAR · SALA A',
    priceLabel: 'INCLUIDO',
    priceValue: 0,
    popularity: 70,
    publishedAt: '2026-01-01',
    image: microfonoValvularImg,
    imageAlt: 'Micrófono valvular en cabina',
  },
};
