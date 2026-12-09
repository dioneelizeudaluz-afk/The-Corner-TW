import { Plus } from 'lucide-react'
import { formatMT } from '../lib/format.js'
import { useCart } from '../context/CartContext.jsx'

const FALLBACK =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#1a1a1a"/><text x="200" y="150" fill="#D52B20" font-family="sans-serif" font-size="20" text-anchor="middle" dominant-baseline="middle">THE CORNER</text></svg>'
  )

export function ProductCard({ product }) {
  const { addItem } = useCart()

  function handleError(e) {
    if (e.currentTarget.src !== FALLBACK) e.currentTarget.src = FALLBACK
  }

  return (
    <article className="card group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          onError={handleError}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-corner-black/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
          {formatMT(product.price)}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg tracking-wide text-white">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-xs text-white/60">{product.desc}</p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="text-sm font-bold text-corner-red">{formatMT(product.price)}</span>
          <button
            onClick={() => addItem(product.id)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-corner-black transition-transform active:scale-90 hover:bg-corner-red hover:text-white"
            aria-label={`Adicionar ${product.name} ao carrinho`}
            style={{ minHeight: 36 }}
          >
            <Plus size={14} aria-hidden="true" /> Adicionar
          </button>
        </div>
      </div>
    </article>
  )
}
