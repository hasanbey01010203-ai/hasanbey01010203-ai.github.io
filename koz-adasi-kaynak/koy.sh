# derle → siteye koy (oyun: koz-adasi/, kaynak: koz-adasi-kaynak/)
set -e; S=/tmp/claude-0/s/992365255659/scratchpad/koz; W=/home/user/hasanbey01010203-ai.github.io; cd $S/oyun; node node_modules/vite/bin/vite.js build --outDir ../cik --emptyOutDir | tail -3
python3 - <<'P'
p='/tmp/claude-0/s/992365255659/scratchpad/koz/cik/index.html'; s=open(p).read(); a='<title>Koz Adası</title>'; assert a in s
s=s.replace(a,a+'''
<meta property="og:title" content="Koz Adası · Kryze"><meta property="og:description" content="On iki özgün dövüşçü, açık bir ada ve tek ortak sunucu. Çubuğunu doldur, Üstün Değişim’e geç, adanın şampiyonunu yen."><meta property="og:image" content="https://hasanbey01010203-ai.github.io/site/img/koz-adasi.webp"><meta property="og:type" content="website">
<script src="/cihaz.js?v=koz1"></script><script src="/online.js"></script>
<link rel="icon" href="/kryze-192.png">'''); open(p,'w').write(s)
P
rm -rf $W/koz-adasi $W/koz-adasi-kaynak; mkdir -p $W/koz-adasi-kaynak/oyun $W/koz-adasi-kaynak/test; cp -r $S/cik $W/koz-adasi; cp -r $S/oyun/src $S/oyun/*.html $S/oyun/vite.config.js $W/koz-adasi-kaynak/oyun/; cp -r $S/pisir $W/koz-adasi-kaynak/; cp $S/test/*.cjs $S/test/*.mjs $S/test/kapak.json $S/test/*.sh $S/test/oto.js $W/koz-adasi-kaynak/test/; cp $S/koy.sh $W/koz-adasi-kaynak/; du -sh $W/koz-adasi $W/koz-adasi-kaynak
