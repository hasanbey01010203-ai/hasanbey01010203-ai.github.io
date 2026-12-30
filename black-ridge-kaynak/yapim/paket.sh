cd /tmp/claude-0/s/992365255659/scratchpad/br
bir() { IFS=';' read -r ad src reg tri tex har <<< "$1"; o=oyun/public/esya/$ad.glb; [ -s $o ] && [ $o -nt tmpm/$ad.glb ] && return; /opt/oyun-araclari/node_modules/.bin/gltfpack -i tmpm/$ad.glb -o $o -cc -kn -tc -tq 6 -tp -tl $tex -tj 1 2>&1 | grep -iE 'error|warn' | head -2; }
export -f bir; grep ';' esya.cfg | grep -v '^#' | xargs -d '\n' -P 4 -I{} bash -c 'bir "$1"' _ {}
