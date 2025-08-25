'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { Product } from './data';

export default function ProductCard({ p }: { p: Product }) {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  const openAt = (i: number) => { setIdx(i); setOpen(true); };
  const next = () => setIdx((i) => (i + 1) % p.images.length);
  const prev = () => setIdx((i) => (i - 1 + p.images.length) % p.images.length);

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

  return (
    <article className="card">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <span className="badge">{p.inStock ? 'En stock' : 'Sin stock'}</span>

      {/* Click to open modal */}
      <button className="w-full" onClick={() => openAt(0)} aria-label={`Abrir galería de ${p.name}`}>
        <Image className="thumb" src={p.images[0].url} alt={p.images[0].alt} width={778} height={438} sizes="(max-width:768px) 100vw, 33vw" />
      </button>

      <h3 className="title">{p.name} — {p.model}</h3>
      <p className="subtitle">{p.subtitle}</p>

      <div className="mt-3 flex items-center justify-between gap-3">
        <div>
          <div className="price">{p.priceCLP.toLocaleString('es-CL')} CLP</div>
          {p.perMonth && <div className="per">{p.perMonth}</div>}
        </div>
        <a className="btn-ml" href={p.mlUrl} target="_blank" rel="noopener sponsored nofollow" aria-label={`Comprar ${p.name} en MercadoLibre`}>
          Comprar en MercadoLibre
        </a>
      </div>

      <div className="mt-3 flex gap-2">
        {p.images.map((img, i) => (
          <button key={i} onClick={() => openAt(i)} aria-label={`Ver imagen ${i+1}`}>
            <Image src={img.url} alt={`${p.name} miniatura ${i+1}`} width={88} height={50} className="rounded-md ring-1 ring-zinc-800" />
          </button>
        ))}
      </div>

      <div className="mt-4 text-sm">
        <Link href={`/producto/${p.slug}`} className="link">Ver detalles y especificaciones</Link>
      </div>

      {/* Modal gallery */}
      <div className="modal-backdrop" data-open={open} aria-hidden={!open}>
        <div className="modal">
          <button className="modal-close" onClick={() => setOpen(false)} aria-label="Cerrar">×</button>
          <button className="modal-prev" onClick={prev} aria-label="Anterior">‹</button>
          <button className="modal-next" onClick={next} aria-label="Siguiente">›</button>
          <Image src={p.images[idx].url} alt={p.images[idx].alt} width={1200} height={675} className="w-full h-auto rounded-lg" />
        </div>
      </div>
    </article>
  );
}
