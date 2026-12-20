# Colocar o site no ar

Site institucional da Emotiss: `emotiss.com.br` (este repositório).
Sistema de agendamento: `agendar.emotiss.com.br` (repositório `emotiss`, não mexer).

## 1. Domínio: decisão e situação

O domínio `emotiss.com.br` já está registrado e usa o DNS do Cloudflare.
O subdomínio `agendar` aponta para o SiAGE. O site institucional vai no
domínio principal.

- Escolha atual: `emotiss.com.br` como endereço principal.
- `www.emotiss.com.br` fica como apelido (redireciona para o principal).
- O arquivo `CNAME` deste projeto já contém `emotiss.com.br`.
- Se preferir `www` como principal, troque o `CNAME` para `www.emotiss.com.br`
  e ajuste o campo em GitHub → Settings → Pages.

Antes de publicar, confirme no Cloudflare:

- [ ] O domínio está ativo e sem aviso de expiração.
- [ ] Não existe outro registro `A`, `AAAA` ou `CNAME` para `@` ou `www`
      conflitando com os abaixo.
- [ ] O registro `agendar` do SiAGE continua intacto.
- [ ] Os registros de e-mail (MX, SPF, DKIM) continuam intactos.

## 2. Repositório no GitHub

Sugestão de repositório novo: `emotisspsicologia-clin/emotiss-site`.
Não use o repositório `emotiss`, que é o do SiAGE.

O projeto local já está em `site-emotiss/`. Para criar o repositório:

```powershell
cd "C:\Users\gabri\Downloads\Siage - opencode\site-emotiss"
git remote add origin https://github.com/emotisspsicologia-clin/emotiss-site.git
git push -u origin main
```

Se o repositório ainda não existir, crie em github.com/new com o nome
`emotiss-site`, sem README, sem .gitignore e sem licença (o projeto já tem os
arquivos).

## 3. GitHub Pages

1. Repositório → **Settings → Pages**.
2. Em **Build and deployment**, escolha **Deploy from a branch**.
3. Branch `main`, pasta `/ (root)`. Salve.
4. Em **Custom domain**, informe `emotiss.com.br` e salve.
5. Aguarde a verificação de DNS ficar verde.
6. Marque **Enforce HTTPS** quando a opção estiver disponível.
   O certificado pode levar de minutos a algumas horas.

## 4. DNS no Cloudflare

No domínio `emotiss.com.br` → **DNS → Records**, crie (sem apagar os outros):

| Type  | Name | Content                    | Proxy    |
|-------|------|----------------------------|----------|
| A     | @    | 185.199.108.153            | DNS only |
| A     | @    | 185.199.109.153            | DNS only |
| A     | @    | 185.199.110.153            | DNS only |
| A     | @    | 185.199.111.153            | DNS only |
| AAAA  | @    | 2606:50c0:8000::153        | DNS only |
| AAAA  | @    | 2606:50c0:8001::153        | DNS only |
| AAAA  | @    | 2606:50c0:8002::153        | DNS only |
| AAAA  | @    | 2606:50c0:8003::153        | DNS only |
| CNAME | www  | emotisspsicologia-clin.github.io | DNS only |

Os `AAAA` são opcionais; os `A` são obrigatórios para o domínio principal.
A nuvem deve ficar **cinza (DNS only)** durante a emissão do certificado.
Depois, se quiser ligar o proxy do Cloudflare, use SSL/TLS em **Full (strict)**
e teste bem antes.

**Não altere** o registro `agendar` nem os registros de e-mail.

## 5. E-mail no domínio

O recebimento de `contato@emotiss.com.br` (encaminhando para o Gmail) segue o
guia já existente: `GUIA-DOMINIO-E-EMAIL.txt`, na pasta acima. Isso usa o
Email Routing do Cloudflare e não interfere no site.

## 6. Conferência final

- [ ] `https://emotiss.com.br` abre o site com cadeado.
- [ ] `https://www.emotiss.com.br` redireciona para o principal.
- [ ] `https://agendar.emotiss.com.br` continua abrindo o SiAGE.
- [ ] `contato@emotiss.com.br` recebe e encaminha para o Gmail.
- [ ] O formulário e os links de WhatsApp/SiAGE funcionam no celular.
- [ ] O blog abre em `/blog.html` e o post em `/post.html`.
- [ ] A central (`/admin.html`) continua com `noindex` e fora do menu.

## 7. Observações

- O site é estático: GitHub Pages serve os arquivos direto, sem servidor.
- A central salva no navegador. Para publicar as edições em todos os
  dispositivos, exporte `site-content.json` e substitua o arquivo no
  repositório.
- Se o domínio principal mudar, atualize também `robots.txt`, `sitemap.xml`
  e o `CNAME`.
