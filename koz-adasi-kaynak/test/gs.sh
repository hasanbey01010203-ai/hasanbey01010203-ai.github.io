# genel hareket şeritleri: gs.sh çıktı 'json liste' [boyut]
cd /tmp/claude-0/s/992365255659/scratchpad/koz/test; export NODE_PATH=$(npm root -g); L=$(E="$1" X="$2" node -e "console.log(JSON.stringify([{ad:process.env.E,L:eval(process.env.X)}]))"); timeout 110 node gs.cjs "$L" "${3:-w=184&h=190&s=10}" 2>&1 | grep -v GL_INV | cut -c1-400
