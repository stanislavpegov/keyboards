'use client';

import ProductCard from '@/components/ProductCard';
import { PRODUCTS, type Product } from '@/components/data';
import { useMemo, useState } from 'react';

export default function Page() {
  const [filter, setFilter] = useState<'ALL'|'AG61'|'TK68'|'TK61'>('ALL');

  const filtered = useMemo(() => {
    if (filter === 'ALL') return PRODUCTS;
    return PRODUCTS.filter(p => p.model === filter);
  }, [filter]);

  // Global JSON-LD
  const faqJson = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: '¿Qué teclado mecánico gamer es mejor para mí (AG61, TK68, TK61)?',
        acceptedAnswer: { '@type': 'Answer', text: 'AG61 es 60% (compacto), TK68 es 65% (con extra de funciones) y TK61 es 60% clásico. Elige según tu espacio y preferencias.' }
      },
      {
        '@type': 'Question',
        name: '¿Puedo comprar en MercadoLibre en Chile?',
        acceptedAnswer: { '@type': 'Answer', text: 'Sí, cada producto incluye el botón “Comprar en MercadoLibre”.' }
      },
      {
        '@type': 'Question',
        name: '¿Tienen garantía?',
        acceptedAnswer: { '@type': 'Answer', text: 'Sí, la garantía es gestionada por el vendedor. Revisa los detalles en MercadoLibre.' }
      }
    ]
  };

  const orgJson = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'CompuElite Chile',
    url: 'https://example.com',
    logo: 'https://example.com/logo.svg',
    sameAs: ['https://www.mercadolibre.cl/']
  };

  const siteJson = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Teclados Mecánicos Gamer Chile',
    url: 'https://example.com',
    potentialAction: { '@type': 'SearchAction', target: 'https://example.com/?q={search_term_string}', 'query-input': 'required name=search_term_string' }
  };

  const breadcrumbJson = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://example.com' },
      { '@type': 'ListItem', position: 2, name: 'Teclados mecánicos gamer', item: 'https://example.com/' }
    ]
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJson) }} />

      <section className="bg-[radial-gradient(60rem_30rem_at_15%_0%,rgba(178,255,0,.12),transparent_60%)] py-14">
        <div className="container">
          <h1 className="text-center text-4xl font-extrabold tracking-tight md:text-5xl">
            Teclados mecánicos gamer en Chile (AG61 • TK68 • TK61)
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-center text-muted">
            Catálogo optimizado para SEO: filtros por modelo, galería con zoom, enlaces internos inteligentes y compra directa en MercadoLibre.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3">
            <div className="pills">
              {(['ALL','AG61','TK68','TK61'] as const).map(key => (
                <button key={key} className="pill" data-active={filter === key} onClick={() => setFilter(key)}>
                  {key === 'ALL' ? 'Todas' : key}
                </button>
              ))}
            </div>
            <a className="btn-outline" href="#productos">Ver productos</a>
          </div>
        </div>
      </section>

      <section id="productos" className="container py-10">
        <div className="grid3">
          {filtered.map((p: Product) => <ProductCard key={p.id} p={p} />)}
        </div>

        {/* SEO: enlaces internos temáticos (tags) */}
        <div className="mt-10 text-sm text-zinc-400">
          <p className="mb-2">Búsquedas populares: </p>
          <div className="flex flex-wrap gap-3">
            <a className="link" href="/?q=teclados-mecanicos-gamer">teclados mecánicos gamer</a>
            <a className="link" href="/?q=teclado-mecanico-chile">teclado mecánico chile</a>
            <a className="link" href="/?q=teclado-rgb-60">teclado RGB 60%</a>
            <a className="link" href="/?q=teclado-para-gaming">teclado para gaming</a>
          </div>
        </div>
      </section>
    </main>
  );
}
