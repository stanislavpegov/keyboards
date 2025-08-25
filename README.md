# SEO Keyboard Catalog (Next.js + Tailwind)

- **SEO fuerte**: Metadata, OpenGraph/Twitter, canonical, robots, sitemap.
- **JSON-LD** por página: `FAQPage`, `Organization`, `WebSite`, `BreadcrumbList`, y `Product`.
- **UI**: Filtros por modelo (AG61/TK68/TK61), botón **MercadoLibre**, imágenes con **zoom + carrusel**.
- **Enlazado interno inteligente (Markov)** en páginas de producto.

## Ejecutar
```bash
npm i
npm run dev
```

## Cambios recomendados
- Reemplaza `https://example.com` por tu dominio en `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts`.
- Cambia `mlUrl` a tus enlaces reales de MercadoLibre en `components/data.ts`.
- Sustituye imágenes por las reales de cada modelo.
