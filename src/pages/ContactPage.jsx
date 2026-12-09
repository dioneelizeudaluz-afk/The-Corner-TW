import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react'
import { WhatsAppButton } from '../components/WhatsAppButton.jsx'

export default function ContactPage() {
  return (
    <div className="container-x py-8">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-corner-red">Contactos</p>
        <h1 className="mt-1 font-display text-4xl tracking-wide sm:text-5xl">FALA COM O THE CORNER</h1>
        <p className="mt-2 max-w-xl text-sm text-white/60">
          Estamos em Machava-Sede, Matola. Liga-nos ou visita-nos.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="font-display text-xl tracking-wide text-white">The Corner Take Away</h2>
          <ul className="mt-4 space-y-4 text-sm text-white/80">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 text-corner-red" aria-hidden="true" />
              <span>Av. Josina Machel, Machava-Sede, Matola 1112</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone size={18} className="mt-0.5 text-corner-red" aria-hidden="true" />
              <span>+258 87 845 0338</span>
            </li>
            <li className="flex items-start gap-3">
              <MessageCircle size={18} className="mt-0.5 text-corner-red" aria-hidden="true" />
              <span>WhatsApp: +258 87 845 0338</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock size={18} className="mt-0.5 text-corner-red" aria-hidden="true" />
              <span>Horario: contactar o restaurante para confirmar.</span>
            </li>
          </ul>

          <div className="mt-6">
            <WhatsAppButton />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10">
          <iframe
            title="Localizacao The Corner Take Away"
            className="h-80 w-full lg:h-full"
            src="https://www.google.com/maps?q=Machava-Sede,Matola,Mocambique&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  )
}
