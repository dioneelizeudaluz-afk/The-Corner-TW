import { useState, useEffect } from 'react'
import { ShoppingBag, Home, UtensilsCrossed, Phone, Search, Plus, Minus, Trash2, MapPin, ArrowRight, X } from 'lucide-react'

const PRODUTOS = [
  { id: 1, cat: 'hamburguer', nome: 'Hamburguer Simples', desc: 'Carne, ovo, salada e molhos.', preco: 100, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=70' },
  { id: 2, cat: 'hamburguer', nome: 'Hamburguer Completo 01', desc: 'Carne, ovo, mortadela, queijo, salada e molhos.', preco: 130, img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=70' },
  { id: 3, cat: 'hamburguer', nome: 'Hamburguer Completo 02', desc: 'Carne, ovo, mortadela, queijo, salada, molhos e batata.', preco: 160, img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=70' },
  { id: 4, cat: 'hamburguer', nome: 'Hamburguer Duplo', desc: '2x carne, ovo, mortadela, queijo, salada, molhos e batata.', preco: 210, img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=70' },
  { id: 5, cat: 'hamburguer', nome: 'X-Monstro', desc: 'Hamburguer com tudo duplo, batata extra e refresco.', preco: 310, img: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=70' },
  { id: 6, cat: 'especial', nome: 'Hamburguer Especial Simples', desc: 'Carne especial, ovo, fiambre, queijo, salada e molhos.', preco: 140, img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=70' },
  { id: 7, cat: 'especial', nome: 'Hamburguer Especial Completo', desc: 'Carne especial, ovo, fiambre, queijo, salada, molhos e batata.', preco: 190, img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=70' },
  { id: 8, cat: 'especial', nome: 'Hamburguer Especial Duplo', desc: '2x carne especial, ovo, fiambre, queijo, salada e molhos.', preco: 220, img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=70' },
  { id: 9, cat: 'especial', nome: 'X-Monstro Especial', desc: 'Hamburguer especial com tudo duplo, batata e refresco.', preco: 350, img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=70' },
  { id: 10, cat: 'hotdog', nome: 'Dog do Bairro', desc: 'Com aquele local, cheio de molho e atitude.', preco: 200, img: 'https://images.unsplash.com/photo-1612392062126-6f8f9e4f2d1b?auto=format&fit=crop&w=600&q=70' },
  { id: 11, cat: 'hotdog', nome: 'Dog da Esquina', desc: 'O classico do The Corner, simples e saboroso.', preco: 225, img: 'https://images.unsplash.com/photo-1599599810694-b5b37304c041?auto=format&fit=crop&w=600&q=70' },
  { id: 12, cat: 'hotdog', nome: 'Dog do Chef', desc: 'Versao especial com ingredientes especiais.', preco: 250, img: 'https://images.unsplash.com/photo-1612392062126-6f8f9e4f2d1b?auto=format&fit=crop&w=600&q=70' },
  { id: 13, cat: 'hotdog', nome: 'The Corner Dogs', desc: 'Cachorro quente, batata extra e molhos especiais.', preco: 250, img: 'https://images.unsplash.com/photo-1599599810694-b5b37304c041?auto=format&fit=crop&w=600&q=70' },
  { id: 14, cat: 'prego', nome: 'Prego Especial', desc: 'Filete de vaca, queijo mozzarella, cheddar e batata.', preco: 250, img: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=70' },
  { id: 15, cat: 'prego', nome: 'Prego no Pao', desc: 'Prego no pao com batata.', preco: 260, img: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=70' },
  { id: 16, cat: 'batata', nome: 'Dose de Batata', desc: 'Batata frita crocante.', preco: 100, img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=70' },
  { id: 17, cat: 'batata', nome: 'Batata com Rachel', desc: 'Batata frita com Rachel.', preco: 100, img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=70' },
  { id: 18, cat: 'batata', nome: 'Batata com Babalaza', desc: 'Batata frita com Babalaza.', preco: 130, img: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=70' },
  { id: 19, cat: 'batata', nome: 'Batata com 4 Asinhas', desc: 'Batata frita com quatro asinhas.', preco: 160, img: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=70' },
  { id: 20, cat: 'batata', nome: 'Batata com Frango Panado', desc: 'Batata frita com frango panado.', preco: 180, img: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=70' },
  { id: 21, cat: 'bebida', nome: 'Refresco 300 ml', desc: 'Refrigerante 300 ml.', preco: 25, img: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=600&q=70' },
  { id: 22, cat: 'bebida', nome: 'Refresco 350 ml', desc: 'Refrigerante 350 ml.', preco: 30, img: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=600&q=70' },
  { id: 23, cat: 'bebida', nome: 'Refresco Lata 330 ml', desc: 'Refrigerante lata 330 ml.', preco: 50, img: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=600&q=70' },
  { id: 24, cat: 'bebida', nome: 'Refresco 1 L', desc: 'Refrigerante 1 litro.', preco: 60, img: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=600&q=70' },
  { id: 25, cat: 'bebida', nome: 'Refresco 2 L', desc: 'Refrigerante 2 litros.', preco: 100, img: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=600&q=70' },
  { id: 26, cat: 'bebida', nome: 'Cappy Lata 330 ml', desc: 'Sumo Cappy lata 330 ml.', preco: 55, img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=70' },
  { id: 27, cat: 'bebida', nome: 'Cappy 350 ml', desc: 'Sumo Cappy 350 ml.', preco: 35, img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=70' },
  { id: 28, cat: 'bebida', nome: 'Compal 500 ml', desc: 'Nectar Compal 500 ml.', preco: 60, img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=70' },
  { id: 29, cat: 'bebida', nome: 'Compal 1 L', desc: 'Nectar Compal 1 litro.', preco: 110, img: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=70' },
  { id: 30, cat: 'bebida', nome: 'Dragon', desc: 'Bebida energetica.', preco: 50, img: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=600&q=70' },
  { id: 31, cat: 'bebida', nome: 'Agua 600 ml', desc: 'Agua mineral 600 ml.', preco: 25, img: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=70' },
  { id: 32, cat: 'bebida', nome: 'Agua 1,75 L', desc: 'Agua mineral 1,75 L.', preco: 40, img: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=600&q=70' },
]

const CATS = [
  { id: 'all', label: 'Tudo' },
  { id: 'hamburguer', label: 'Hamburgueres' },
  { id: 'especial', label: 'Especiais' },
  { id: 'hotdog', label: 'Hot Dogs' },
  { id: 'prego', label: 'Pregos' },
  { id: 'batata', label: 'Batatas' },
  { id: 'bebida', label: 'Bebidas' },
]

export default function App() {
  const [page, setPage] = useState('home')
  const [cart, setCart] = useState([])
  const [cat, setCat] = useState('all')
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem('cart')
      if (saved) setCart(JSON.parse(saved))
    } catch (e) {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('cart', JSON.stringify(cart))
    } catch (e) {}
  }, [cart])

  function add(id) {
    const p = PRODUTOS.find(x => x.id === id)
    if (!p) return
    setCart(prev => {
      const ex = prev.find(i => i.id === id)
      if (ex) return prev.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i)
      return [...prev, { ...p, qty: 1 }]
    })
  }

  function inc(id) {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i))
  }

  function dec(id) {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i).filter(i => i.qty > 0))
  }

  function rem(id) {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  const total = cart.reduce((s, i) => s + i.preco * i.qty, 0)
  const count = cart.reduce((s, i) => s + i.qty, 0)

  const filtered = PRODUTOS.filter(p => {
    const okCat = cat === 'all' || p.cat === cat
    const okSearch = !search || p.nome.toLowerCase().includes(search.toLowerCase())
    return okCat && okSearch
  })

  function renderHome() {
    return (
      <>
        <section className="relative min-h-[85vh] flex items-center justify-center text-center px-4" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1600&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="absolute inset-0 bg-black/70" />
          <div className="relative z-10 max-w-2xl">
            <div className="mb-6 h-32 w-32 mx-auto rounded-full overflow-hidden border-4 border-black bg-orange-500 flex items-center justify-center">
              <img src="/assets/images/logo.png" alt="Logo" className="h-full w-full object-cover" />
            </div>
            <p className="text-xs font-bold tracking-[0.3em] text-orange-400 mb-3">THE CORNER TAKE AWAY</p>
            <h1 className="text-5xl sm:text-6xl font-black text-white leading-tight mb-4">O SABOR QUE NAO SE ESQUECE.</h1>
            <p className="text-white/80 mb-8">Hamburgueres, hot dogs e muito mais!</p>
            <button onClick={() => { setPage('menu'); window.scrollTo(0,0) }} className="bg-orange-500 text-black font-bold px-8 py-3 rounded-full uppercase tracking-wider hover:bg-yellow-500 transition">Explorar Menu</button>
          </div>
        </section>
        <section className="max-w-6xl mx-auto px-4 py-12">
          <h2 className="text-3xl font-black text-white mb-6">OS MAIS PEDIDOS</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUTOS.slice(0, 4).map(p => (
              <div key={p.id} className="bg-neutral-900 rounded-2xl overflow-hidden border border-white/5">
                <img src={p.img} alt={p.nome} className="w-full h-40 object-cover" />
                <div className="p-4">
                  <h3 className="text-white font-bold">{p.nome}</h3>
                  <p className="text-xs text-white/50 mt-1 line-clamp-2">{p.desc}</p>
                  <div className="flex justify-between items-center mt-3">
                    <span className="text-orange-400 font-bold">{p.preco} MT</span>
                    <button onClick={() => add(p.id)} className="bg-white text-black text-xs font-bold px-3 py-2 rounded-full hover:bg-orange-500">Adicionar</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </>
    )
  }

  function renderMenu() {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-black text-white mb-2">O NOSSO MENU</h1>
        <p className="text-white/50 mb-6">Escolhe a categoria e adiciona ao carrinho.</p>
        <div className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-2 mb-4 border border-white/10">
          <Search size={16} className="text-white/50" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Pesquisar..." className="bg-transparent text-white text-sm outline-none w-full" />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          {CATS.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)} className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${cat === c.id ? 'bg-orange-500 text-black' : 'bg-white/5 text-white/70'}`}>{c.label}</button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(p => (
            <div key={p.id} className="bg-neutral-900 rounded-2xl overflow-hidden border border-white/5">
              <img src={p.img} alt={p.nome} className="w-full h-40 object-cover" loading="lazy" />
              <div className="p-4">
                <h3 className="text-white font-bold">{p.nome}</h3>
                <p className="text-xs text-white/50 mt-1 line-clamp-2">{p.desc}</p>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-orange-400 font-bold">{p.preco} MT</span>
                  <button onClick={() => add(p.id)} className="bg-white text-black text-xs font-bold px-3 py-2 rounded-full hover:bg-orange-500">Adicionar</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  function renderContact() {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-black text-white mb-6">CONTACTOS</h1>
        <div className="bg-neutral-900 rounded-2xl p-6 border border-white/5 mb-6">
          <h2 className="text-white font-bold text-xl mb-4">The Corner Take Away</h2>
          <ul className="space-y-3 text-white/80">
            <li className="flex items-start gap-3"><MapPin size={18} className="text-orange-500 mt-0.5" /> Av. Josina Machel, Machava-Sede, Matola 1112</li>
            <li className="flex items-start gap-3"><Phone size={18} className="text-orange-500 mt-0.5" /> +258 87 845 0338</li>
          </ul>
          <button disabled className="mt-6 w-full bg-green-600/50 text-white font-bold py-3 rounded-full cursor-not-allowed">ENCOMENDAR PELO WHATSAPP</button>
          <p className="text-xs text-white/40 mt-2 text-center">Funcionalidade disponivel apos aprovacao.</p>
        </div>
      </div>
    )
  }

  function renderCart() {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-black text-white mb-6">O TEU CARRINHO</h1>
        {cart.length === 0 ? (
          <div className="bg-neutral-900 rounded-2xl p-10 text-center border border-white/5">
            <ShoppingBag size={40} className="text-white/20 mx-auto mb-4" />
            <p className="text-white/60 mb-4">O carrinho esta vazio.</p>
            <button onClick={() => { setPage('menu'); window.scrollTo(0,0) }} className="bg-orange-500 text-black font-bold px-6 py-2 rounded-full">Explorar Menu</button>
          </div>
        ) : (
          <div className="space-y-3">
            {cart.map(i => (
              <div key={i.id} className="bg-neutral-900 rounded-2xl p-4 border border-white/5 flex gap-3 items-center">
                <img src={i.img} alt={i.nome} className="h-16 w-16 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="text-white font-bold">{i.nome}</p>
                  <p className="text-orange-400 text-sm">{i.preco} MT</p>
                </div>
                <div className="flex items-center gap-2 bg-black/40 rounded-full px-2 py-1">
                  <button onClick={() => dec(i.id)} className="text-white p-1"><Minus size={14} /></button>
                  <span className="text-white text-sm font-bold w-6 text-center">{i.qty}</span>
                  <button onClick={() => inc(i.id)} className="text-white p-1"><Plus size={14} /></button>
                </div>
                <button onClick={() => rem(i.id)} className="text-white/40 hover:text-red-500 p-2"><Trash2 size={16} /></button>
              </div>
            ))}
            <div className="bg-neutral-900 rounded-2xl p-4 border border-white/5 flex justify-between items-center">
              <span className="text-white/60">Total</span>
              <span className="text-orange-400 font-black text-2xl">{total} MT</span>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black pb-20">
      <header className="sticky top-0 z-40 bg-black/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <button onClick={() => { setPage('home'); window.scrollTo(0,0) }} className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-full overflow-hidden bg-orange-500">
              <img src="/assets/images/logo.png" alt="Logo" className="h-full w-full object-cover" />
            </div>
            <span className="text-white font-black hidden sm:block">THE CORNER</span>
          </button>
          <div className="flex items-center gap-2">
            <button onClick={() => { setPage('menu'); window.scrollTo(0,0) }} className="hidden sm:block text-white/70 hover:text-white px-3 py-2 text-sm">Menu</button>
            <button onClick={() => { setPage('contact'); window.scrollTo(0,0) }} className="hidden sm:block text-white/70 hover:text-white px-3 py-2 text-sm">Contactos</button>
            <button onClick={() => { setPage('cart'); window.scrollTo(0,0) }} className="relative bg-white/5 border border-white/10 rounded-full h-10 w-10 flex items-center justify-center text-white">
              <ShoppingBag size={18} />
              {count > 0 && <span className="absolute -top-1 -right-1 bg-orange-500 text-black text-[10px] font-black rounded-full h-5 min-w-[20px] px-1 flex items-center justify-center">{count}</span>}
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="sm:hidden bg-white/5 border border-white/10 rounded-full h-10 w-10 flex items-center justify-center text-white">
              {menuOpen ? <X size={18} /> : <Home size={18} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="sm:hidden border-t border-white/10 p-4 space-y-2">
            <button onClick={() => { setPage('home'); setMenuOpen(false) }} className="w-full text-left text-white py-2">Inicio</button>
            <button onClick={() => { setPage('menu'); setMenuOpen(false) }} className="w-full text-left text-white py-2">Menu</button>
            <button onClick={() => { setPage('contact'); setMenuOpen(false) }} className="w-full text-left text-white py-2">Contactos</button>
          </div>
        )}
      </header>

      {page === 'home' && renderHome()}
      {page === 'menu' && renderMenu()}
      {page === 'contact' && renderContact()}
      {page === 'cart' && renderCart()}

      <nav className="fixed bottom-0 inset-x-0 bg-black/95 backdrop-blur-xl border-t border-white/10 z-40 sm:hidden">
        <div className="flex justify-around items-center px-2 py-2 max-w-lg mx-auto">
          <button onClick={() => { setPage('home'); window.scrollTo(0,0) }} className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] ${page === 'home' ? 'text-white' : 'text-white/50'}`}><Home size={18} />Inicio</button>
          <button onClick={() => { setPage('menu'); window.scrollTo(0,0) }} className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] ${page === 'menu' ? 'text-white' : 'text-white/50'}`}><UtensilsCrossed size={18} />Menu</button>
          <button onClick={() => { setPage('cart'); window.scrollTo(0,0) }} className="relative -mt-5 h-14 w-14 rounded-full bg-orange-500 text-black flex items-center justify-center shadow-lg"><ShoppingBag size={22} />{count > 0 && <span className="absolute -top-1 -right-1 bg-white text-black text-[10px] font-black rounded-full h-5 min-w-[20px] px-1 flex items-center justify-center">{count}</span>}</button>
          <button onClick={() => { setPage('contact'); window.scrollTo(0,0) }} className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] ${page === 'contact' ? 'text-white' : 'text-white/50'}`}><Phone size={18} />Contactos</button>
        </div>
      </nav>
    </div>
  )
}