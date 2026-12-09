import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { formatMT } from '../lib/format.js'
import { CheckoutPanel } from '../components/CheckoutPanel.jsx'

export default function CartPage() {
  const { items, total, increment, decrement, removeItem, clear } = useCart()
  const [checkout, setCheckout] = useState(false)

  if (checkout) {
    return (
      <div className="container-x py-8">
        <header className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-corner-red">Checkout</p>
          <h1 className="mt-1 font-display text-4xl tracking-wide sm:text-5xl">FINALIZAR ENCOMENDA</h1>
        </header>
        <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-white/5">
          <CheckoutPanel onBack={() => setCheckout(false)} />
        </div>
      </div>
    )
  }

  return (
    <div className="container-x py-8">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-corner-red">Carrinho</p>
        <h1 className="mt-1 font-display text-4xl tracking-wide sm:text-5xl">O TEU PEDIDO</h1>
      </header>

      {items.length === 0 ? (
        <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-white/5 p-10 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white/5">
            <ShoppingBag size={26} className="text-white/50" aria-hidden="true" />
          </div>
          <p className="mt-4 text-sm text-white/60">O teu carrinho esta vazio.</p>
          <Link to="/menu" className="mt-6 btn-primary">Explorar Menu</Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item.id} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <img
                  src={item.image}
                  alt=""
                  className="h-20 w-20 rounded-xl object-cover"
                  loading="lazy"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="mt-0.5 text-xs text-corner-red">{formatMT(item.price)}</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-white/40 hover:text-corner-red"
                      aria-label={`Remover ${item.name}`}
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-2 py-1">
                      <button
                        onClick={() => decrement(item.id)}
                        className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/10"
                        aria-label="Diminuir quantidade"
                      >
                        <Minus size={12} aria-hidden="true" />
                      </button>
                      <span className="min-w-[22px] text-center text-sm font-bold">{item.qty}</span>
                      <button
                        onClick={() => increment(item.id)}
                        className="grid h-7 w-7 place-items-center rounded-full hover:bg-white/10"
                        aria-label="Aumentar quantidade"
                      >
                        <Plus size={12} aria-hidden="true" />
                      </button>
                    </div>
                    <span className="text-sm font-bold">{formatMT(item.subtotal)}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 className="font-display text-xl tracking-wide">Resumo</h2>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-white/60">Total</span>
              <span className="font-display text-2xl text-corner-red">{formatMT(total)}</span>
            </div>
            <button onClick={() => setCheckout(true)} className="mt-6 btn-primary w-full">
              Finalizar Encomenda <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button
              onClick={clear}
              className="mt-2 w-full rounded-full border border-white/10 py-2 text-xs uppercase tracking-wider text-white/60 hover:bg-white/5"
            >
              Limpar carrinho
            </button>
            <Link
              to="/menu"
              className="mt-2 block text-center text-xs text-white/50 hover:text-white"
            >
              Continuar a explorar o menu
            </Link>
          </aside>
        </div>
      )}
    </div>
  )
}
