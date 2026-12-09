# The Corner Take Away - Website

Website profissional para o restaurante **The Corner Take Away** (Machava-Sede, Matola, Mocambique).

## Stack

- React 18 + Vite
- Tailwind CSS 3
- lucide-react (icones)
- Sem dependencias pagas, sem base de dados, sem autenticacao

## Como executar

```bash
npm install
npm run dev
```

Abrir `http://localhost:5173`.

## Build de producao

```bash
npm run build
npm run preview
```

## Video do Hero (IMPORTANTE)

O video cinematografico do hamburguer deve ser colocado em:

```
public/assets/videos/burger.mp4
```

O componente `Hero.jsx` procura exatamente esse caminho. Se o ficheiro nao existir, e usado um **poster (imagem fallback)** automaticamente gracas ao atributo `poster` do elemento `<video>`.

Para colocar o video:

1. Cria a pasta `public/assets/videos/`.
2. Copia o teu ficheiro MP4 do hamburguer para la, com o nome `burger.mp4`.
3. Recarrega o site. O video toca automaticamente (autoplay, muted, loop, playsInline).

## Imagens dos produtos

As imagens dos produtos sao carregadas do Unsplash (gratuito, sem API key). Sao **ilustrativas** - nao representam oficialmente o restaurante. Cada `ProductCard` tem fallback SVG em caso de erro.

Para substituir por fotografias reais:

- Coloca os ficheiros em `public/assets/images/`
- Edita `src/lib/products.js` e troca os URLs do objeto `IMG` por caminhos `/assets/images/nome.jpg`

## Funcionalidades

- Cardapio real filtrado por categorias
- Pesquisa por nome/descricao (evento `corner:search`)
- Carrinho funcional com `localStorage` (chave `the-corner-cart-v1`)
- Aumentar/diminuir/remover itens
- Subtotal e total em MT
- Checkout demonstrativo (nao envia encomendas reais)
- Botao WhatsApp **desativado** propositadamente (aguarda aprovacao do proprietario)
- Navegacao mobile fixa com destaque central
- Respeita `prefers-reduced-motion`

## Estrutura

```
src/
  lib/         - dados puros (produtos, categorias, formatacao)
  context/     - CartContext
  components/  - UI
  App.jsx
  main.jsx
```

## Notas para o proprietario

- Precos provisorios - devem ser confirmados.
- WhatsApp nao esta ligado nesta versao de demonstracao.
- Nenhuma encomenda e enviada a servidores.
- O botao `ENCOMENDAR PELO WHATSAPP` apenas demonstra o design futuro.
