import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PRODUCTS } from '@/components/data';
import { recommendByMarkov } from '@/components/markov';

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return PRODUCTS.map(p => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const p = PRODUCTS.find(x => x.slug === params.slug)!;
  const title = `${p.name} ${p.model} — Comprar en Chile`;
  const description = `${p.name} ${p.model}: ${p.subtitle}. Teclado mecánico gamer en Chile con RGB, envío rápido y compra vía MercadoLibre.`;
  const images = p.images.map(i => ({ url: i.url, width: 1200, height: 675, alt: i.alt }));
  return {
    title,
    description,
    alternates: { canonical: `https://example.com/producto/${p.slug}` },
    openGraph: { title, description, images, type: 'product' },
    twitter: { card: 'summary_large_image', title, description, images: images.map(i=>i.url) },
    keywords: ['teclado mecanico', 'gamer', p.model, 'RGB', 'Chile', 'MercadoLibre'],
  };
}

export default function Page({ params }: Params) {
  const p = PRODUCTS.find(x => x.slug === params.slug)!;
  const related = recommendByMarkov(p, PRODUCTS, 3);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${p.name} ${p.model}`,
    description: p.subtitle,
    sku: p.id,
    brand: { '@type': 'Brand', name: 'SaintGeek' },
    image: p.images.map(img => img.url),
    offers: {
      '@type': 'Offer',
      url: p.mlUrl,
      priceCurrency: 'CLP',
      price: p.priceCLP,
      availability: p.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: { '@type': 'Organization', name: 'CompuElite Chile' }
    },
  };

  const breadcrumbJson = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://example.com' },
      { '@type': 'ListItem', position: 2, name: 'Teclados mecánicos', item: 'https://example.com/' },
      { '@type': 'ListItem', position: 3, name: `${p.name} ${p.model}`, item: `https://example.com/producto/${p.slug}` },
    ]
  };

  return (
    <main className="container py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJson) }} />

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-3">
          {p.images.map((img, i) => (
            <Image key={i} src={img.url} alt={img.alt} width={1200} height={675} className="rounded-xl ring-1 ring-zinc-800" />
          ))}
        </div>
        <div>
          <h1 className="text-3xl font-extrabold">{p.name} — {p.model}</h1>
          <p className="mt-2 text-zinc-400">{p.subtitle}</p>
          <div className="mt-4 text-2xl font-extrabold">{p.priceCLP.toLocaleString('es-CL')} CLP</div>
          <div className="mt-2 text-sm text-zinc-500">{p.perMonth}</div>
          <a className="btn-ml mt-4 inline-flex" href={p.mlUrl} target="_blank" rel="noopener sponsored nofollow">Comprar en MercadoLibre</a>

          <div className="mt-8 text-sm text-zinc-400">
            <p>Etiquetas: {p.tags.join(' • ')}</p>
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-bold mb-4">También te puede interesar</h2>
        <div className="grid3">
          {related.map(r => (
            <article key={r.id} className="card">
              <Image className="thumb" src={r.images[0].url} alt={r.images[0].alt} width={778} height={438} />
              <h3 className="title">{r.name} — {r.model}</h3>
              <p className="subtitle">{r.subtitle}</p>
              <div className="mt-3 flex items-center justify-between">
                <div className="price">{r.priceCLP.toLocaleString('es-CL')} CLP</div>
                <Link href={`/producto/${r.slug}`} className="link">Ver detalles</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
