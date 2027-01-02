#!/usr/bin/env python3
"""Gera blog/p-<id>.html (prévia de compartilhamento) para cada post publicado.

Só lê o Firestore (leitura pública). Cria/apaga blog/p-*.html e img/share/*
e reescreve o sitemap.xml.
Uso de teste: gerar_paginas.py resposta.json
"""
import base64, glob, html, json, os, re, sys, urllib.parse, urllib.request

SITE = 'https://emotiss.com.br/'
API = 'https://firestore.googleapis.com/v1/projects/central-emotiss/databases/(default)/documents/emotiss_blog'

def baixar():
    if len(sys.argv) > 1:
        return json.load(open(sys.argv[1], encoding='utf-8')).get('documents', [])
    docs, token = [], ''
    while True:
        url = API + '?pageSize=50' + ('&pageToken=' + urllib.parse.quote(token) if token else '')
        with urllib.request.urlopen(url, timeout=60) as r:  # erro aqui interrompe sem alterar nada
            dados = json.load(r)
        docs += dados.get('documents', [])
        token = dados.get('nextPageToken', '')
        if not token:
            return docs

def texto(campos, nome):
    return campos.get(nome, {}).get('stringValue', '')

def imagem(pid, capa, usadas):
    m = re.match(r'data:image/(png|jpe?g|webp);base64,(.+)$', capa, re.S)
    if m:
        ext = 'jpg' if m.group(1) in ('jpg', 'jpeg') else m.group(1)
        nome = 'img/share/%s.%s' % (pid, ext)
        os.makedirs('img/share', exist_ok=True)
        with open(nome, 'wb') as f:
            f.write(base64.b64decode(m.group(2)))
        usadas.add(nome)
        return SITE + nome
    if capa.startswith('https://'):
        return capa
    if capa and ':' not in capa:
        return SITE + urllib.parse.quote(capa.lstrip('/'))
    return SITE + 'img/espaco-luz.jpg'

MODELO = '''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t} · Blog Emotiss</title>
<meta name="description" content="{d}">
<link rel="canonical" href="{c}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Emotiss">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:url" content="{u}">
<meta property="og:image" content="{i}">
<meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="0;url=../post.html?post={p}">
</head>
<body>
<p>Abrindo <a href="../post.html?post={p}">{t}</a>...</p>
</body>
</html>
'''

docs = baixar()
if not docs:
    print('Nenhum post recebido; nada foi alterado.')
    sys.exit(0)

paginas, usadas, enderecos = set(), set(), []
os.makedirs('blog', exist_ok=True)
for doc in docs:
    pid = doc['name'].rsplit('/', 1)[-1]
    c = doc.get('fields', {})
    if not re.fullmatch(r'[A-Za-z0-9_-]{1,100}', pid) or (texto(c, 'status') or 'published') != 'published':
        continue
    nome = 'blog/p-%s.html' % pid
    pagina = MODELO.format(
        t=html.escape(texto(c, 'title') or 'Blog Emotiss'),
        d=html.escape(texto(c, 'excerpt') or 'Blog Emotiss'),
        u=SITE + nome, p=pid, c=SITE + 'post.html?post=' + pid,
        i=html.escape(imagem(pid, texto(c, 'featuredImage'), usadas)))
    with open(nome, 'w', encoding='utf-8') as f:
        f.write(pagina)
    paginas.add(nome)
    enderecos.append(SITE + 'post.html?post=' + pid)

for antiga in glob.glob('blog/p-*.html'):
    if antiga not in paginas:
        os.remove(antiga)
for antiga in glob.glob('img/share/*'):
    if antiga not in usadas:
        os.remove(antiga)
# sitemap: páginas fixas + um endereço por post publicado
with open('sitemap.xml', 'w', encoding='utf-8') as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
    for u in [SITE, SITE + 'blog.html', SITE + 'privacidade.html'] + sorted(enderecos):
        f.write('  <url><loc>%s</loc></url>\n' % html.escape(u))
    f.write('</urlset>\n')

print(len(paginas), 'página(s) de compartilhamento.')
