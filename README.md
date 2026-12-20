# Emotiss. — novo site

Propostas de site inspiradas no conteúdo publicado em
`emotisspsicologia.wixsite.com/emotiss`.

## Arquivos

- `index.html` — **direção atual**: layout imersivo, sem serifa
  (Manrope nos títulos e Figtree nos textos), com imagens trazidas do site
  atual, popup de boas-vindas e paleta da marca.
- `proposta-imersiva.html` — redireciona para `index.html` (links antigos).
- `admin.html` — protótipo da central de gestão: posts do blog (com editor de texto rico), FAQ/wiki, imagens por categoria (com upload, arrastar, ampliar e lightbox), textos e perfil do autor, com exportar/importar JSON.
- `post.html` / `blog.html` — post individual e índice do blog, no mesmo desenho do site.
- `content.js` / `site-content.json` — camada de conteúdo compartilhada: o site lê do JSON (ou do navegador, na prévia local).
- `index.html` / `proposta-1.html` — primeira proposta (editorial, com serifa).

## Direção atual (proposta imersiva)

- Tipografia 100% sans-serif: Manrope (títulos) + Figtree (textos), hospedadas
  localmente em `fonts/` + `fonts.css`.
- Paleta extraída do site atual: creme `#F4EFE5`, terracota `#C7603A`,
  preto `#0C0B0B`, oliva `#474742`, cinza `#757575`.
- Hero com a foto da cadeira (como no Wix), texto branco, logo adaptativa e
  cabeçalho flutuante que aparece ao rolar para cima.
- Carrosséis no hero e na galeria de fotos, com controles.
- Blog em pilha de cartões, FAQ/wiki em pasta de cartões de vidro expansíveis e serviços/equipe em cartões-carteira que abrem com movimento suave.
- Movimento suave: respiração lenta das imagens do hero, revelações ao rolar, transições entre páginas e brilho que acompanha o ponteiro nos cartões do FAQ.
- Superfícies variadas: faixa de imagem, slab em tom areia nos serviços, faixa
  escura, carta branca do blog e painel de contato sobre fundo blush.
- Títulos com mistura de pesos (negrito em trechos-chave).
- Popup de boas-vindas no formato editorial: texto à esquerda, imagem com cartão de vidro à direita e três destaques na base.
- Seção "Considerações importantes" em carrossel de cartões, entre o blog e o FAQ.
- Logo oficial em `img/emotiss-logo.svg` (cabeçalho e rodapé).
- Imagens do site atual otimizadas em `img/`.

## Conexão da central com o site

- `admin.html` salva tudo em `localStorage` (chave `emotiss-editor-v1`).
- `content.js` lê primeiro esse estado local e, se não existir, busca `site-content.json`.
- Já conectados: blog (home, índice e post), FAQ, textos principais e imagens do hero.
- Na prévia local, o site aberto no mesmo navegador já mostra as edições da central.
- Para publicar em outros dispositivos, exporte `site-content.json` na central e substitua o arquivo do site.
- O blog do Wix tinha uma única publicação (“Boas vindas à Emotiss.”), já migrada; `blog.html` é o índice local.

## Pendências / próximos passos

- [ ] Imagem própria para o cartão Emotiss Social (hoje repete um detalhe da cadeira).
- [ ] Link do formulário Emotiss Social.
- [ ] Publicação real do blog: conectar o painel a um CMS git-based (Pages CMS / Decap) ou backend.
- [ ] Imagem de compartilhamento (Open Graph) final.
- [ ] Ícone/favicon oficial (o atual é provisório, Ψ).
- [ ] Enviar as demais logos oficiais, se houver.

## Publicação sugerida: GitHub Pages

O SiAGE já roda em GitHub Pages, então o caminho é o mesmo:

1. Criar um repositório (ex.: `emotiss-site`) e enviar estes arquivos.
2. No repositório: **Settings → Pages → Deploy from a branch** (`main`, `/root`).
3. Em **Custom domain**, informar o domínio e configurar os registros DNS
   indicados pela documentação oficial do GitHub Pages.
4. Ativar **Enforce HTTPS**.

Alternativa igualmente gratuita e rápida: Cloudflare Pages ou Netlify
(domínio próprio + HTTPS nos planos gratuitos).

WordPress só compensa se for essencial ter um painel de administração para
editar conteúdo; para um site institucional como este, hospedagem estática
é mais rápida, segura e sem custo.
