import { MapPin, Phone, Clock } from 'lucide-react'
import { WhatsAppButton } from './WhatsAppButton.jsx'

export function LocationSection() {
  return (
    <section id="contactos" className="container-x scroll-mt-20 py-14">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-corner-red">Onde estamos</p>
          <h2 className="mt-1 font-display text-3xl tracking-wide sm:text-4xl">THE CORNER TAKE AWAY</h2>
          <ul className="mt-6 space-y-4 text-sm text-white/80">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 text-corner-red" aria-hidden="true" />
              <span>Av. Josina Machel, Machava-Sede, Matola 1112</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone size={18} className="mt-0.5 text-corner-red" aria-hidden="true" />
              <span>+258 87 845 0338</span>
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
            className="h-72 w-full lg:h-full"
            src="https://www.google.com/maps?q=Machava-Sede,Matola,Mocambique&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
