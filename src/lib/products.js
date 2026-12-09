const IMG = {
  burger: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=70',
  burgerDouble: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=70',
  burgerCheese: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=70',
  burgerSpecial: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=70',
  hotdog: 'https://images.unsplash.com/photo-1612392062126-6f8f9e4f2d1b?auto=format&fit=crop&w=800&q=70',
  hotdog2: 'https://images.unsplash.com/photo-1599599810694-b5b37304c041?auto=format&fit=crop&w=800&q=70',
  prego: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=70',
  fries: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=70',
  wings: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=800&q=70',
  chicken: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=70',
  soda: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=800&q=70',
  juice: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=70',
  water: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=800&q=70'
}

export const PRODUCTS = [
  { id: 'b1', category: 'burgers', name: 'Hamburguer Simples', desc: 'Carne, ovo, salada de alface ou repolho e molhos.', price: 100, image: IMG.burger },
  { id: 'b2', category: 'burgers', name: 'Hamburguer Completo 01', desc: 'Carne, ovo, mortadela, queijo, salada e molhos.', price: 130, image: IMG.burgerCheese },
  { id: 'b3', category: 'burgers', name: 'Hamburguer Completo 02', desc: 'Carne, ovo, mortadela, queijo, salada, molhos e batata extra.', price: 160, image: IMG.burgerCheese },
  { id: 'b4', category: 'burgers', name: 'Hamburguer Duplo', desc: '2x carne, ovo, mortadela, queijo, salada, molhos e batata extra.', price: 210, image: IMG.burgerDouble },
  { id: 'b5', category: 'burgers', name: 'X-Monstro', desc: 'Hamburguer com tudo duplo, batata extra e refresco em lata.', price: 310, image: IMG.burgerDouble },
  { id: 's1', category: 'special', name: 'Hamburguer Especial Simples', desc: 'Carne especial, ovo, fiambre, queijo, salada e molhos especiais.', price: 140, image: IMG.burgerSpecial },
  { id: 's2', category: 'special', name: 'Hamburguer Especial Completo', desc: 'Carne especial, ovo, fiambre, queijo, salada, molhos especiais e batata extra.', price: 190, image: IMG.burgerSpecial },
  { id: 's3', category: 'special', name: 'Hamburguer Especial Duplo', desc: '2x carne especial, ovo, fiambre, queijo, salada, molhos especiais e batata extra.', price: 220, image: IMG.burgerSpecial },
  { id: 's4', category: 'special', name: 'X-Monstro Especial', desc: 'Hamburguer especial com tudo duplo, batata extra e refresco em lata.', price: 350, image: IMG.burgerSpecial },
  { id: 'h1', category: 'hotdogs', name: 'Dog do Bairro', desc: 'Com aquele local, cheio de molho e atitude.', price: 200, image: IMG.hotdog },
  { id: 'h2', category: 'hotdogs', name: 'Dog da Esquina', desc: 'O classico do The Corner, simples e saboroso.', price: 225, image: IMG.hotdog2 },
  { id: 'h3', category: 'hotdogs', name: 'Dog do Chef', desc: 'Versao especial com ingredientes especiais.', price: 250, image: IMG.hotdog },
  { id: 'h4', category: 'hotdogs', name: 'The Corner Dogs', desc: 'Cachorro quente, batata extra e molhos especiais.', price: 250, image: IMG.hotdog2 },
  { id: 'p1', category: 'pregos', name: 'Prego Especial', desc: 'Filete de vaca, queijo mozzarella, queijo cheddar e batata extra.', price: 250, image: IMG.prego },
  { id: 'p2', category: 'pregos', name: 'Prego no Pao com Batata', desc: 'Prego servido no pao acompanhado de batata.', price: 260, image: IMG.prego },
  { id: 'f1', category: 'sides', name: 'Dose de Batata', desc: 'Dose de batata frita crocante.', price: 100, image: IMG.fries },
  { id: 'f2', category: 'sides', name: 'Dose de Batata com Rachel', desc: 'Batata frita com Rachel.', price: 100, image: IMG.fries },
  { id: 'f3', category: 'sides', name: 'Dose de Batata com Babalaza', desc: 'Batata frita com Babalaza.', price: 130, image: IMG.fries },
  { id: 'f4', category: 'sides', name: 'Dose de Batata com 4 Asinhas', desc: 'Batata frita com quatro asinhas.', price: 160, image: IMG.wings },
  { id: 'f5', category: 'sides', name: 'Dose de Batata e Frango Panado', desc: 'Batata frita acompanhada de frango panado.', price: 180, image: IMG.chicken },
  { id: 'd1', category: 'drinks', name: 'Refresco 300 ml', desc: 'Refrigerante em garrafa de 300 ml.', price: 25, image: IMG.soda },
  { id: 'd2', category: 'drinks', name: 'Refresco 350 ml', desc: 'Refrigerante em garrafa de 350 ml.', price: 30, image: IMG.soda },
  { id: 'd3', category: 'drinks', name: 'Refresco Lata 330 ml', desc: 'Refrigerante em lata de 330 ml.', price: 50, image: IMG.soda },
  { id: 'd4', category: 'drinks', name: 'Refresco 1 L', desc: 'Refrigerante em garrafa de 1 litro.', price: 60, image: IMG.soda },
  { id: 'd5', category: 'drinks', name: 'Refresco 2 L', desc: 'Refrigerante em garrafa de 2 litros.', price: 100, image: IMG.soda },
  { id: 'd6', category: 'drinks', name: 'Cappy Lata 330 ml', desc: 'Sumo Cappy em lata de 330 ml.', price: 55, image: IMG.juice },
  { id: 'd7', category: 'drinks', name: 'Cappy 350 ml', desc: 'Sumo Cappy em garrafa de 350 ml.', price: 35, image: IMG.juice },
  { id: 'd8', category: 'drinks', name: 'Compal 500 ml', desc: 'Nectar Compal de 500 ml.', price: 60, image: IMG.juice },
  { id: 'd9', category: 'drinks', name: 'Compal 1 L', desc: 'Nectar Compal de 1 litro.', price: 110, image: IMG.juice },
  { id: 'd10', category: 'drinks', name: 'Dragon', desc: 'Bebida energetica Dragon.', price: 50, image: IMG.soda },
  { id: 'd11', category: 'drinks', name: 'Agua 600 ml', desc: 'Agua mineral 600 ml.', price: 25, image: IMG.water },
  { id: 'd12', category: 'drinks', name: 'Agua 1,75 L', desc: 'Agua mineral 1,75 L.', price: 40, image: IMG.water }
]

export function findProduct(id) {
  return PRODUCTS.find((p) => p.id === id) || null
}
