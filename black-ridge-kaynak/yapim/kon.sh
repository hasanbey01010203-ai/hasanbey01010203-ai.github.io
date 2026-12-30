cd /tmp/claude-0/s/992365255659/scratchpad/br; for f in oyun/src/*.js; do b=$(basename $f .js); cp $f kon/$b.mjs; node --check kon/$b.mjs 2>&1 | grep -E "Error|mjs:" | cut -c1-300; done
