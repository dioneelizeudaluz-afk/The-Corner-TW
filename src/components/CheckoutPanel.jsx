import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Truck, Store } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { formatMT } from '../lib/format.js'

export function CheckoutPanel({ onBack }) {
  const { items, total, clear } = useCart()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [mode, setMode] = useState('pickup')
  const [address, setAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [done, setDone] = useState(false)

  function onSubmit(e) {
    e.preventDefault()
    setDone(true)
  }

  function finish() {
    clear()
    setDone(false)
    navigate('/menu')
  }

  if (done) {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
        <CheckCircle2 size={52} className="text-corner-red" aria-hidden="true" />
        <h3 className="mt-4 font-display text-2xl tracking-wide">DEMONSTRACAO CONCLUIDA</h3>
        <p className="mt-2 max-w-xs text-sm text-white/60">
          Este checkout e demonstrativo. Nenhuma encomenda real foi enviada.
        </p>
        <button onClick={finish} className="mt-6 btn-primary">Voltar ao Menu</button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col">
      <div className="border-b border-white/10 px-5 py-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 text-xs text-white/60 hover:text-white"
        >
          <ArrowLeft size={14} aria-hidden="true" /> Voltar ao carrinho
        </button>
      </div>

      <div className="space-y-4 px-5 py-4">
        <div>
          <label htmlFor="cx-name" className="text-xs font-semibold uppercase tracking-wider text-white/60">Nome</label>
          <input
            id="cx-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-corner-red"
            placeholder="O teu nome"
          />
        </div>
        <div>
          <label htmlFor="cx-phone" className="text-xs font-semibold uppercase tracking-wider text-white/60">Telefone</label>
          <input
            id="cx-phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-corner-red"
            placeholder="+258 ..."
            inputMode="tel"
          />
        </div>

        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-white/60">Tipo de pedido</span>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setMode('pickup')}
              className={
                'flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold uppercase tracking-wider transition ' +
                (mode === 'pickup' ? 'border-corner-red bg-corner-red text-white' : 'border-white/10 bg-white/5 text-white/70')
              }
            >
              <Store size={14} aria-hidden="true" /> Levantamento
            </button>
            <button
              type="button"
              onClick={() => setMode('delivery')}
              className={
                'flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold uppercase tracking-wider transition ' +
                (mode === 'delivery' ? 'border-corner-red bg-corner-red text-white' : 'border-white/10 bg-white/5 text-white/70')
              }
            >
              <Truck size={14} aria-hidden="true" /> Entrega
            </button>
          </div>
        </div>

        {mode === 'delivery' && (
          <div>
            <label htmlFor="cx-address" className="text-xs font-semibold uppercase tracking-wider text-white/60">Endereco</label>
            <input
              id="cx-address"
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-corner-red"
              placeholder="Rua, bairro, referencia"
            />
          </div>
        )}

        <div>
          <label htmlFor="cx-notes" className="text-xs font-semibold uppercase tracking-wider text-white/60">Observacoes</label>
          <textarea
            id="cx-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            className="mt-1 w-full resize-none rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm outline-none focus:border-corner-red"
            placeholder="Sem cebola, molho extra..."
          />
        </div>

        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/60">Resumo</p>
          <ul className="mt-2 space-y-1 text-xs text-white/70">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between gap-2">
                <span>{i.qty}x {i.name}</span>
                <span>{formatMT(i.subtotal)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 text-sm font-bold">
            <span>Total</span>
            <span className="text-corner-red">{formatMT(total)}</span>
          </div>
        </div>

        <p className="text-[11px] text-white/40">
          Checkout demonstrativo. Nenhuma encomenda sera enviada nesta versao.
        </p>
      </div>

      <div className="border-t border-white/10 px-5 py-4">
        <button type="submit" className="btn-primary w-full">Confirmar (demonstracao)</button>
      </div>
    </form>
  )
}
