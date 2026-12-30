# derle → siteye koy (oyun: son-ray/, kaynak: son-ray-kaynak/)
set -e; S=/tmp/claude-0/s/992365255659/scratchpad/sr; W=/home/user/hasanbey01010203-ai.github.io; cd $S/oyun; node node_modules/vite/bin/vite.js build --outDir ../cik --emptyOutDir | tail -3
sed -i 's#<title>Son Ray</title>#<title>Son Ray</title>\n<script src="/cihaz.js?v=sonray1"></script>\n<link rel="icon" href="/kryze-192.png">#' $S/cik/index.html
rm -rf $W/son-ray $W/son-ray-kaynak; mkdir -p $W/son-ray-kaynak/oyun $W/son-ray-kaynak/test; cp -r $S/cik $W/son-ray; cp -r $S/oyun/src $S/oyun/public $S/oyun/index.html $S/oyun/vite.config.js $W/son-ray-kaynak/oyun/; cp $S/ISTEK_OZET.md $W/son-ray-kaynak/PLAN.md; cp $S/test/*.cjs $W/son-ray-kaynak/test/; cp $S/koy.sh $W/son-ray-kaynak/; du -sh $W/son-ray $W/son-ray-kaynak
