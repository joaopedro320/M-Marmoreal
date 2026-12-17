#!/bin/sh
# Uso: sh definir-dominio.sh marmoreal.com.br
[ -n "$1" ] || { echo "informe o dominio"; exit 1; }
cd "$(dirname "$0")" && for f in index.html obrigado.html 404.html sitemap.xml robots.txt site.webmanifest; do
  sed "s#DOMINIO-DA-MARMOREAL#$1#g" "$f" > "$f.tmp" && cat "$f.tmp" > "$f" && rm "$f.tmp"
done
echo "dominio aplicado: $1"
