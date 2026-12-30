cd /tmp/claude-0/s/992365255659/scratchpad/br; for f in "$@"; do (timeout 100 node cek.cjs gl ${B:-960x540} ${K:-yuksek} $f 2>&1 | grep -vE "GL Driver|hazir|acilis" | cut -c1-500) & done; wait
