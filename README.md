# The Corner Take Away - Website (v2)

Website profissional para o restaurante **The Corner Take Away** (Machava-Sede, Matola, Mocambique).

## Stack

- React 18 + Vite
- React Router DOM 6 (navegacao por paginas reais)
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

## Paginas

| Rota | Descricao |
|---|---|
| `/` | Inicio (Hero com video + destaques + promo) |
| `/menu` | Menu completo com filtros e pesquisa |
| `/contactos` | Contactos, mapa e WhatsApp (desativado) |
| `/carrinho` | Carrinho e checkout demonstrativo |

## Video do Hero (IMPORTANTE)

O video cinematografico do hamburguer deve ser colocado em:

```
public/assets/videos/burger.mp4
```

O componente `Hero.jsx` procura exatamente esse caminho. Se o ficheiro nao existir, aparece um aviso visivel no Hero a indicar o caminho exato (verde no topo da area escura).

Passos:

1. Cria a pasta `public/assets/videos/` na raiz do projeto.
2. Copia o teu MP4 do hamburguer para la, com o nome `burger.mp4`.
3. Recarrega o site. O video toca automaticamente (autoplay, muted, loop, playsInline).

Formatos suportados: MP4 (H.264) - compatibilidade maxima com Android e iPhone.

## Imagens dos produtos

As imagens sao carregadas do Unsplash (gratuito, sem API key). Sao **ilustrativas** - nao representam oficialmente o restaurante. Cada `ProductCard` tem fallback SVG se a imagem falhar.

Para substituir por fotografias reais:

- Coloca os ficheiros em `public/assets/images/`
- Edita `src/lib/products.js` e troca os URLs do objeto `IMG` por caminhos `/assets/images/nome.jpg`

## Funcionalidades

- Navegacao por paginas reais (React Router)
- Menu com filtros por categoria e pesquisa
- Carrinho funcional com `localStorage` (chave `the-corner-cart-v1`)
- Aumentar/diminuir/remover itens na pagina do carrinho
- Subtotal e total em MT
- Checkout demonstrativo (nao envia encomendas reais)
- Botao WhatsApp **desativado** propositadamente (aguarda aprovacao)
- Navegacao mobile fixa com 4 destinos (Inicio, Menu, Carrinho, Contactos)
- Respeita `prefers-reduced-motion`

## Estrutura

```
src/
  lib/         - dados puros (produtos, categorias, formatacao)
  context/     - CartContext
  components/  - UI reutilizavel
  pages/       - paginas (Home, Menu, Contact, Cart)
  App.jsx      - rotas
  main.jsx     - bootstrap com BrowserRouter
```

## Notas para o proprietario

- Precos provisorios - devem ser confirmados.
- WhatsApp nao esta ligado nesta versao de demonstracao.
- Nenhuma encomenda e enviada a servidores.
- O botao `ENCOMENDAR PELO WHATSAPP` apenas demonstra o design futuro.
