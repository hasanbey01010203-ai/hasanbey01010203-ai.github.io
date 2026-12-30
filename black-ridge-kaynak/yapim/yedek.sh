#!/bin/bash
# kaynak yedeği: site deposundaki black-ridge-kaynak klasörüne
S=/tmp/claude-0/s/992365255659/scratchpad/br; D=/home/user/hasanbey01010203-ai.github.io/black-ridge-kaynak; mkdir -p $D/oyun $D/yapim $D/test
mkdir -p $D/oyun/src; cp $S/oyun/src/* $D/oyun/src/; cp $S/oyun/*.html $S/oyun/vite.config.js $D/oyun/; cp $S/*.py $S/*.mjs $S/*.sh $S/esya.cfg $S/jobs.txt $S/esya.txt $S/doku.txt $D/yapim/ 2>/dev/null; cp $S/*.cjs $S/on.js $S/t?.json $S/m?.json $D/test/; du -sh $D
