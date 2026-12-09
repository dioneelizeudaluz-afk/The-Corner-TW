import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { formatMT } from '../lib/format.js'
import { CheckoutPanel } from './CheckoutPanel.jsx'

export function CartDrawer() {
  const {
    items, total, isOpen, closeCart, increment, decrement, removeItem, clear,
    checkoutMode, startCheckout, stopCheckout
  } = useCart()

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Carrinho de compras">
      <button className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={closeCart} aria-label="Fechar carrinho" />
      <aside className="relative flex h-full w-full max-w-md flex-col border-l border-white/10 bg-corner-black shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <h2 className="font-display text-xl tracking-wide">
            {checkoutMode ? 'FINALIZAR ENCOMENDA' : 'O TEU CARRINHO'}
          </h2>
          <button onClick={closeCart} className="grid h-10 w-10 place-items-center rounded-full bg-white/5 hover:bg-white/10" aria-label="Fechar">
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {checkoutMode ? (
          <CheckoutPanel onBack={stopCheckout} />
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="mt-16 flex flex-col items-center text-center">
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-white/5">
                    <ShoppingBag size={26} className="text-white/50" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-sm text-white/60">O teu carrinho esta vazio.</p>
                  <button onClick={closeCart} className="mt-4 btn-primary">Explorar Cardapio</button>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-3 rounded-2xl border border-white/5 bg-white/5 p-3">
                      <img src={item.image} alt="" className="h-16 w-16 rounded-lg object-cover" loading="lazy" />
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold">{item.name}</p>
                          <button onClick={() => removeItem(item.id)} className="text-white/40 hover:text-corner-red" aria-label={`Remover ${item.name}`}>
                            <Trash2 size={16} aria-hidden="true" />
                          </button>
                        </div>
                        <p className="mt-0.5 text-xs text-corner-red">{formatMT(item.price)}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-2 py-1">
                            <button onClick={() => decrement(item.id)} className="grid h-6 w-6 place-items-center rounded-full hover:bg-white/10" aria-label="Diminuir">
                              <Minus size={12} aria-hidden="true" />
                            </button>
                            <span className="min-w-[20px] text-center text-xs font-bold">{item.qty}</span>
                            <button onClick={() => increment(item.id)} className="grid h-6 w-6 place-items-center rounded-full hover:bg-white/10" aria-label="Aumentar">
                              <Plus size={12} aria-hidden="true" />
                            </button>
                          </div>
                          <span className="text-sm font-bold">{formatMT(item.subtotal)}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-white/10 px-5 py-4">
                <div className="mb-3 flex items-center justify-between text-sm">
                  <span className="text-white/60">Total</span>
                  <span className="font-display text-2xl text-corner-red">{formatMT(total)}</span>
                </div>
                <button onClick={startCheckout} className="btn-primary w-full">Finalizar Encomenda</button>
                <button onClick={clear} className="mt-2 w-full rounded-full border border-white/10 py-2 text-xs uppercase tracking-wider text-white/60 hover:bg-white/5">
                  Limpar carrinho
                </button>
              </div>
            )}
          </>
        )}
      </aside>
    </div>
  )
}
