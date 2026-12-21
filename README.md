# 19 Laboratorio

Sitio web de **19 Laboratorio** (El Bosque, Santiago, Chile), estudio de producción musical de **SailRapper**.

> **Proyecto para cliente (propietario / privado).**  
> Este proyecto fue desarrollado para **19 Laboratorio / SailRapper** y su contenido (código, diseño, imágenes, marcas y materiales) es de su propiedad.  
> No está autorizado su uso, copia, redistribución o publicación sin permiso expreso del propietario.

## Comandos

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo (http://localhost:4321)
npm run build    # build de producción en dist/
npm run preview  # previsualizar el build
npm run check    # chequeo de tipos TypeScript (tsc --noEmit)
```

## Estructura

```text
19Laboratorio/
├─ recursos/                     # materiales fuente ordenados
│  ├─ logo/
│  │  ├─ logo-original.png       # logo original entregado
│  │  └─ logo-19-laboratorio.png # logo recortado para el sitio
│  ├─ imagenes/                  # fotografías del sitio (se optimizan en build)
│  └─ mockup/                    # mockup HTML de referencia
├─ public/                       # archivos estáticos (favicon, og-image, robots)
├─ src/
│  ├─ components/
│  │  ├─ Header.astro            # hero + navegación integrada + menú móvil
│  │  ├─ CatalogToolbar.astro    # barra sticky de filtros y orden
│  │  ├─ catalog/
│  │  │  ├─ CatalogGrid.astro    # grilla editorial asimétrica
│  │  │  ├─ RowFeatured.astro    # fila 1: sesión vocal + contador de beats
│  │  │  ├─ RowBeats.astro       # fila 2: cabina + beats destacados
│  │  │  ├─ RowEquipment.astro   # fila 3: producción integral
│  │  │  ├─ RowStudio.astro      # fila 4: mastering + contador + micrófono
│  │  │  └─ CatalogMeta.astro    # pie de tarjeta (nombre + precio)
│  │  ├─ HistoryBanner.astro     # banner editorial "Laboratorio 19, Chile"
│  │  ├─ Footer.astro            # footer oscuro + watermark gigante
│  │  ├─ AudioBar.astro          # reproductor flotante
│  │  └─ Toast.astro             # notificaciones
│  ├─ data/
│  │  ├─ studio.ts               # datos del estudio, navegación, tracks y stats
│  │  └─ catalog.ts              # ítems del catálogo con imágenes importadas
│  ├─ layouts/BaseLayout.astro   # head, SEO, fuentes y scripts globales
│  ├─ pages/
│  │  ├─ index.astro             # landing
│  │  └─ 404.astro
│  ├─ scripts/studio.ts          # reproductor, filtros, orden, carrito y menú móvil
│  └─ styles/global.css          # tema Tailwind 4, fuentes y utilidades
├─ astro.config.mjs
└─ package.json
```

## Criterios de diseño

- **Paleta del logo**: rojo `#FE0000` y blanco, sobre los neutros editoriales del mockup (`bone #ECEAE4`, `ink #0A0A0A`, `carbon #1F1F22`).
- **Tipografías**: Anton (display), Inter (texto), JetBrains Mono (metadatos), autoalojadas con Fontsource.
- **Imágenes**: se importan desde `recursos/imagenes` y Astro las optimiza a WebP con `srcset` responsive.

## Propiedad

Proyecto desarrollado para **19 Laboratorio** (cliente).  
Todos los derechos sobre la marca, contenido y materiales del proyecto pertenecen a su propietario.
