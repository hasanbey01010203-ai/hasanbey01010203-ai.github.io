#!/bin/bash
# sira.sh dosyalar… : testleri tek tek koşar (aynı anda en çok bir tarayıcı)
cd /tmp/claude-0/s/992365255659/scratchpad/br
for f in "$@"; do echo "== $f"; Q="&test${Q}" timeout ${T:-170} node cek.cjs gl ${B:-480x270} ${K:-dusuk} $f 2>&1 | grep -vE "GL Driver|acilis" | cut -c1-900; done; echo bitti
