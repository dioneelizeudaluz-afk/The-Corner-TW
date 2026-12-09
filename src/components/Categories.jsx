import { Grid2x2, Beef, Sparkles, Sandwich, UtensilsCrossed, Flame, CupSoda } from 'lucide-react'
import { CATEGORIES } from '../lib/categories.js'

const ICONS = { Grid2x2, Beef, Sparkles, Sandwich, UtensilsCrossed, Flame, CupSoda }

export function Categories({ active, onChange }) {
  return (
    <div
      className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0"
      role="tablist"
      aria-label="Categorias do menu"
    >
      {CATEGORIES.map((cat) => {
        const Icon = ICONS[cat.icon] || Grid2x2
        const isActive = active === cat.id
        return (
          <button
            key={cat.id}
            onClick={() => onChange(cat.id)}
            role="tab"
            aria-selected={isActive}
            aria-pressed={isActive}
            className={
              'inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ' +
              (isActive
                ? 'border-corner-red bg-corner-red text-white shadow-glow'
                : 'border-white/10 bg-white/5 text-white/80 hover:bg-white/10')
            }
            style={{ minHeight: 40 }}
          >
            <Icon size={16} aria-hidden="true" />
            {cat.label}
          </button>
        )
      })}
    </div>
  )
}
