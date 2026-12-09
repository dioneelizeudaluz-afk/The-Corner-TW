# The Corner Take Away - Website (v2.1)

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

## Video do Hero - resolucao do aviso "Video nao encontrado"

O Hero procura o video exatamente em:

```
public/assets/videos/burger.mp4
```

E o referencia no HTML como `/assets/videos/burger.mp4` (sem `public` no URL). Isto e uma regra do Vite: tudo o que esta dentro de `public/` e servido a partir da raiz `/`.

### Checklist se o aviso continuar a aparecer

1. O ficheiro esta em `public/assets/videos/burger.mp4` (na raiz do projeto, nao dentro de `src/`)?
2. O nome e exatamente `burger.mp4` (minusculas, sem espacos)?
3. Depois de o colocar, reiniciaste o servidor (`Ctrl+C` e `npm run dev` outra vez)? O Vite nao deteta ficheiros novos em `public/` sem reiniciar em alguns casos.
4. O ficheiro e um MP4 H.264 real? (testa abrindo o ficheiro diretamente no browser: `http://localhost:5173/assets/videos/burger.mp4` deve reproduzir).
5. Testa em modo `npm run build && npm run preview` para confirmar que o ficheiro e copiado para `dist/assets/videos/burger.mp4`.

Se colocaste em `src/assets/videos/burger.mp4`, move para `public/assets/videos/burger.mp4`. Ficheiros em `src/assets` sao processados pelo bundler e o URL nao sera `/assets/videos/burger.mp4`.

## Como o aviso funciona agora

- O Hero faz `fetch HEAD` ao URL do video ao montar.
- Se o servidor responder com erro (404/500) ou falhar rede, mostra o aviso com botao **Retry**.
- Se responder OK, chama `video.load()` e `video.play()`. Se o autoplay for bloqueado pelo browser, fica o `poster` visivel - sem aviso falso.
- A verificacao e feita uma vez por montagem e novamente a cada clique em Retry.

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
public/
  assets/
    videos/    - burger.mp4 (o teu video do Hero)
    images/    - (opcional) fotos reais dos produtos
```

## Notas para o proprietario

- Precos provisorios - devem ser confirmados.
- WhatsApp nao esta ligado nesta versao de demonstracao.
- Nenhuma encomenda e enviada a servidores.
- O botao `ENCOMENDAR PELO WHATSAPP` apenas demonstra o design futuro.
