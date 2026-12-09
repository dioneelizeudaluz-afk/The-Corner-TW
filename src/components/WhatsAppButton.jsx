import { MessageCircle } from 'lucide-react'

export function WhatsAppButton({ fullWidth = false }) {
  return (
    <div className={fullWidth ? 'w-full' : 'inline-block'}>
      <button
        type="button"
        disabled
        aria-disabled="true"
        className={
          'inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366]/90 px-6 py-3 text-sm font-bold uppercase tracking-wider text-corner-black opacity-70 cursor-not-allowed ' +
          (fullWidth ? 'w-full' : '')
        }
        style={{ minHeight: 44 }}
      >
        <MessageCircle size={18} aria-hidden="true" />
        Encomendar pelo WhatsApp
      </button>
      <p className="mt-2 text-[11px] text-white/40">Funcionalidade disponivel apos aprovacao.</p>
    </div>
  )
}
