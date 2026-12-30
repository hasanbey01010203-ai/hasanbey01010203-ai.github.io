cd /tmp/claude-0/s/992365255659/scratchpad/br; awk '{print $1}' esya.txt > idler; split -n l/3 idler idp.
for f in idp.*; do /opt/bpyenv/bin/python onizle.py -- on2 $(cat $f | tr '\n' ' ') 2>&1 | grep '##' > on2/$f.log & done; wait; echo BITTI > on2/bitti
