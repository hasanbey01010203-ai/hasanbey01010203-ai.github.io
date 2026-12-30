#!/bin/bash
# yayinla.sh : oyunu derler, sitedeki black-ridge klasörüne koyar
set -e
S=/tmp/claude-0/s/992365255659/scratchpad/br; H=/home/user/hasanbey01010203-ai.github.io/black-ridge
cd $S/oyun; rm -rf dist; node_modules/.bin/vite build 2>&1 | tail -6
python3 - <<'P'
p='dist/index.html';s=open(p,encoding='utf8').read();a='<link rel="icon"';assert s.count(a)==1
s=s.replace(a,'<script src="/cihaz.js"></script><script src="/online.js"></script>\n'+a);open(p,'w',encoding='utf8').write(s)
P
mkdir -p $H; rm -rf $H/assets; cp -r dist/. $H/; du -sm $H; ls $H $H/assets
