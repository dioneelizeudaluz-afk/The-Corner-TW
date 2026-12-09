export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-corner-black">
      <div className="container-x py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-xl tracking-wide">THE CORNER TAKE AWAY</p>
            <p className="mt-1 text-xs text-white/50">Onde o sabor e o ingrediente principal.</p>
          </div>
          <p className="text-[11px] text-white/40">
            (c) {new Date().getFullYear()} The Corner Take Away. Machava-Sede, Matola, Mocambique.
          </p>
        </div>
      </div>
    </footer>
  )
}
