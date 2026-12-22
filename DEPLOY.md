# Colocar o site no ar

Site institucional da Emotiss: `emotiss.com.br` (este repositório).
Sistema de agendamento: `siage.emotiss.com.br` (repositório `emotiss`).

## 1. Domínio: decisão e situação

O domínio `emotiss.com.br` já está registrado e usa o DNS do Cloudflare.
O subdomínio `siage` aponta para o SiAGE. O site institucional vai no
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
- [ ] O registro `siage` do SiAGE está configurado.
- [ ] Os registros de e-mail (MX, SPF, DKIM) continuam intactos.

### Nameservers (importante)

O domínio está registrado no Registro.br e hoje aponta para
`bonnie.ns.cloudflare.com` e `nash.ns.cloudflare.com`, de uma conta
Cloudflare antiga. A conta Cloudflare atual usa
`jim.ns.cloudflare.com` e `journey.ns.cloudflare.com`.

Como a zona antiga não tem registros públicos relevantes (A, MX, TXT), o
caminho é trocar os servidores DNS no Registro.br para `jim` e `journey`.
Depois da troca, a zona atual ativa e os registros abaixo passam a valer.

## 2. Repositório no GitHub

Repositório criado e publicado:
`https://github.com/emotisspsicologia-clin/emotiss-site` (branch `main`).

Para enviar novas alterações:

```powershell
cd "C:\Users\gabri\Downloads\Siage - opencode\site-emotiss"
git add .
git commit -m "Atualiza o site"
git push
```

## 3. GitHub Pages

Já ativado em `main` / `/ (root)`, com o domínio `emotiss.com.br`
configurado pelo `CNAME` e **HTTPS ativo com Enforce HTTPS** desde 22/12/2026.

Se precisar reconfigurar:

1. Repositório → **Settings → Pages**.
2. Confirme a origem em `main` / `/ (root)`.
3. Em **Custom domain**, confirme `emotiss.com.br`.
4. Aguarde a verificação de DNS ficar verde.
5. Marque **Enforce HTTPS** quando a opção estiver disponível.

Se o certificado travar, remova o domínio personalizado, espere 1–2 minutos,
recoloque uma única vez e aguarde. Foi o que resolveu aqui.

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

**Não altere** os registros de e-mail.

Para o SiAGE, o registro é:

| Type  | Name  | Content                         | Proxy    |
|-------|-------|---------------------------------|----------|
| CNAME | siage | emotisspsicologia-clin.github.io | DNS only |

Se existir um registro antigo `agendar`, ele pode ser removido depois que o
`siage` estiver funcionando.

## 5. E-mail no domínio

O recebimento de `contato@emotiss.com.br` (encaminhando para o Gmail) segue o
guia já existente: `GUIA-DOMINIO-E-EMAIL.txt`, na pasta acima. Isso usa o
Email Routing do Cloudflare e não interfere no site.

## 6. Conferência final

- [x] `https://emotiss.com.br` abre o site com cadeado.
- [x] `https://www.emotiss.com.br` redireciona para o principal.
- [x] `https://siage.emotiss.com.br` abre o SiAGE.
- [ ] `contato@emotiss.com.br` recebe e encaminha para o Gmail.
- [ ] O formulário e os links de WhatsApp/SiAGE funcionam no celular.
- [ ] O blog abre em `/blog.html` e o post em `/post.html`.
- [ ] A central (`/admin.html`) continua com `noindex` e fora do menu.

## 7. Observações

- O site é estático: GitHub Pages serve os arquivos direto, sem servidor.
- A central salva no navegador. Para publicar as edições em todos os
  dispositivos, exporte `site-content.json` e substitua o arquivo no
  repositório.
- A central `admin.html` é uma ferramenta local e não é publicada no GitHub Pages; use pelo servidor local (`http://localhost:8080/admin.html`) ou abra o arquivo no navegador.
- Se o domínio principal mudar, atualize também `robots.txt`, `sitemap.xml`
  e o `CNAME`.
